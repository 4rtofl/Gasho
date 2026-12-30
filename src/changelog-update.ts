// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * `npm run changelog:update`: collects unlisted Gasho releases, asks Claude Messages API to draft Japanese and English
 * change log entries based on parent Epic Issues and PRs, validates the result against src/content.config.ts rules,
 * and deterministically updates src/data/changelog.yaml and src/locales/en/changelog.yaml.
 *
 * Options:
 *   --dry-run          Print the generated entries without writing files.
 *   --from <version>   Start scanning releases from this version (default: 1.129).
 */

import { readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { authors } from "./authors.ts";
import {
	buildMessagesUrl,
	collectUnlisted,
	DEFAULT_FROM,
	type EpicIssueDetail,
	fetchChangeDetails,
	generateWithRetry,
	githubToken,
	mergeChangelogYaml,
	mergeEnChangelogYaml,
	type PullRequestDetail,
	places,
	StopError,
	SUMMARY_MAX_EN,
	SUMMARY_MAX_JA,
	type UnlistedChange,
	VERSION_PATTERN,
	versionCollator,
} from "./changelog-lib.ts";

const DEFAULT_BASE_URL = "https://si.sigw.4rtofl.org/anthropic";
const DEFAULT_MODEL = "claude-sonnet-5-6";
const MAX_RETRIES = 2;

const CHANGELOG_PATH = new URL("data/changelog.yaml", import.meta.url);
const EN_CHANGELOG_PATH = new URL("locales/en/changelog.yaml", import.meta.url);

function stop(why: string): never {
	console.error(why);
	process.exit(1);
}

function extractRecentSample(yamlText: string, maxVersions = 5): string {
	const lines = yamlText.split("\n");
	const starts: number[] = [];
	for (let i = 0; i < lines.length; i++) {
		if (/^v\d+\.\d+:/.test(lines[i] ?? "")) starts.push(i);
	}
	const first = starts[0];
	if (first === undefined) return "";
	const end = starts[maxVersions] ?? lines.length;
	return lines.slice(first, end).join("\n").trimEnd();
}

function extractRecentEnSample(enYamlText: string, maxPerSection = 12): string {
	const lines = enYamlText.split("\n");
	const out: string[] = [];
	for (const section of ["summaries:", "changes:"]) {
		const idx = lines.findIndex((line) => line.trim() === section);
		if (idx === -1) continue;
		out.push(section);
		let count = 0;
		for (let i = idx + 1; i < lines.length && count < maxPerSection; i++) {
			const line = lines[i] ?? "";
			if (/^\S/.test(line)) break;
			if (line.trim() === "") continue;
			out.push(line);
			count++;
		}
		out.push("");
	}
	return out.join("\n").trimEnd();
}

function buildPrompt(params: {
	targetVersions: string[];
	expectedByVersion: Map<string, UnlistedChange[]>;
	dates: Map<string, string>;
	written: Set<string>;
	issues: Map<number, EpicIssueDetail>;
	pullRequests: Map<string, PullRequestDetail>;
	jaSample: string;
	enSample: string;
	latestExistingVersion: string;
}): string {
	const {
		targetVersions,
		expectedByVersion,
		dates,
		written,
		issues,
		pullRequests,
		jaSample,
		enSample,
		latestExistingVersion,
	} = params;

	const versionSections = targetVersions.map((ver) => {
		const changes = expectedByVersion.get(ver) ?? [];
		const day = dates.get(ver) ?? "";
		const status = written.has(ver)
			? "既存の系列への追記（summary / summary_en は省略するか既存を維持）"
			: "新規の系列";
		if (changes.length === 0) {
			return `### v${ver}（公開日: ${day} / ${status}）\n未記載の変更: 0 件（バージョン番号のみの更新）`;
		}
		const changeLines = changes.map((c) => {
			const pr = pullRequests.get(c.ref);
			const prBody = pr?.body ? `\n    PR 本文抜粋: ${pr.body.replace(/\s+/g, " ").slice(0, 300)}` : "";
			const issueDetails = c.issues
				.map((numStr) => {
					const detail = issues.get(Number(numStr));
					if (!detail) return `    親 Issue #${numStr}: （取得できず）`;
					const labels = detail.labels.length > 0 ? detail.labels.join(", ") : "なし";
					const excerpt = detail.body.replace(/\s+/g, " ").slice(0, 450);
					return `    親 Issue #${detail.number} [${detail.state}] (ラベル: ${labels}) ${detail.title}\n      本文抜粋: ${excerpt}`;
				})
				.join("\n");
			return `- ${c.ref}（作成者: ${c.author}）${c.title}${prBody}${issueDetails ? `\n${issueDetails}` : ""}`;
		});
		return `### v${ver}（公開日: ${day} / ${status}）\n${changeLines.join("\n")}`;
	});

	return `あなたは Gasho 公式サイト（https://gasho.app）の Change log を更新する編集者です。
以下の未記載リリース情報から、日本語と英語の Change log エントリを JSON 形式で生成してください。

## 必須ルール
1. 出力は純粋な JSON オブジェクトのみとし、前後に説明文を書かないでください。
2. 以下のスキーマと制約を厳守してください：
   - トップレベル: \`{ "versions": [ ... ] }\`
   - 各バージョン要素:
     - \`version\`: \`"1.163"\` のような x.y 形式（今回の更新対象をすべて漏れなく含める）
     - \`summary\`: 新規系列は必須。日本語で ${SUMMARY_MAX_JA} 文字以内（「〜できるように」「〜を追加」「〜を修正」など、普段の言葉で簡潔に）
     - \`summary_en\`: 新規系列は必須。英語で ${SUMMARY_MAX_EN} 文字以内（文頭のみ大文字、末尾ピリオドなし）
     - \`major\`: 対応エージェント・対応環境・多言語化などの大きな節目のときだけ \`true\`。通常は省略する
     - \`added\`: 追加・改善の配列（該当がなければ省略）
     - \`fixed\`: 不具合修正の配列（該当がなければ省略）
     - \`internal\`: \`{ "by": [...], "refs": [...] }\`（リファクタ・テスト・CI・AEL・README・画面未公開の内部基盤など、利用者に見える変化が無いものをまとめる。該当がなければ省略）
   - \`added\` / \`fixed\` の各要素:
     - \`text\`: 自然な日本語の 1〜2 文（過剰な読点や AI っぽい仰々しい表現を避け、既存の見本に合わせる）
     - \`text_en\`: 対応する自然な英語訳（引用符は “ ”、アポストロフィーは ’ を使う）
     - \`in\`: 次の中から 1 つ以上選ぶ: ${Object.keys(places).join(" / ")}
       - 親 Issue に \`beta\` ラベルが付いているアプリ（GPUI）の変更は \`"Gasho Canary"\` にする（\`"アプリ"\` ではない）
     - \`by\`: 次の中から 1 つ以上選ぶ: ${authors.join(" / ")}
     - \`refs\`: 親の \`4rtofl/Gasho.Epic\` Issue 番号（整数、例 \`1979\`）または PR 番号（例 \`"GPUI#25"\`）の配列
3. 同じ親 Issue に紐づく複数リポジトリの PR は 1 項目にまとめ、\`in\`・\`by\` を合わせて \`refs\` に親 Issue 番号（整数）を入れてください。
4. すべての未記載変更が、そのバージョン（またはそれ以降のバージョン）の \`added\` / \`fixed\` / \`internal\` のいずれかの \`refs\` で網羅されるようにしてください。
5. 未記載変更が 0 件の新規系列は、直前の系列（最新既存: v${latestExistingVersion}、または対象内の直前系列）を参照して \`summary\`: \`"バージョン番号のみの更新（内容は X.Y と同じ）"\`、\`summary_en\`: \`"Version number only (same as X.Y)"\` とし、\`added\`・\`fixed\`・\`internal\` を省略してください。
6. 既存の系列への追記では、その系列で新しく追加された項目だけを \`added\` / \`fixed\` / \`internal\` に書き、\`summary\` と \`summary_en\` は省略してください。

## 既存の src/data/changelog.yaml の見本（直近）
\`\`\`yaml
${jaSample}
\`\`\`

## 既存の src/locales/en/changelog.yaml の見本（直近）
\`\`\`yaml
${enSample}
\`\`\`

## 今回更新するバージョンと未記載変更
${versionSections.join("\n\n")}
`;
}

async function callClaude(params: {
	apiKey: string;
	baseUrl: string;
	model: string;
	messages: { role: "user" | "assistant"; content: string }[];
}): Promise<string> {
	const url = buildMessagesUrl(params.baseUrl);
	const response = await fetch(url, {
		method: "POST",
		headers: {
			"x-api-key": params.apiKey,
			"anthropic-version": "2023-06-01",
			"content-type": "application/json",
		},
		body: JSON.stringify({
			model: params.model,
			max_tokens: 8192,
			temperature: 0.2,
			messages: params.messages,
		}),
	}).catch((err) => {
		throw new StopError(
			`Claude API（${url}）に接続できませんでした: ${err instanceof Error ? err.message : String(err)}`,
		);
	});

	if (!response.ok) {
		const body = await response.text().catch(() => "");
		throw new StopError(`Claude API が ${response.status} を返しました: ${body.slice(0, 500)}`);
	}

	const json = (await response.json()) as {
		content?: { type: string; text?: string }[];
		error?: { message?: string };
	};
	if (json.error) {
		throw new StopError(`Claude API がエラーを返しました: ${json.error.message ?? JSON.stringify(json.error)}`);
	}
	const text = (json.content ?? [])
		.filter((block) => block.type === "text" && typeof block.text === "string")
		.map((block) => block.text ?? "")
		.join("\n")
		.trim();
	if (!text) throw new StopError("Claude API の応答にテキストが含まれていませんでした");
	return text;
}

const { values } = parseArgs({
	options: {
		"dry-run": { type: "boolean", default: false },
		from: { type: "string", default: DEFAULT_FROM },
	},
});

const dryRun = Boolean(values["dry-run"]);
const from = values.from ?? DEFAULT_FROM;

if (!VERSION_PATTERN.test(from)) {
	stop("調べ始めるバージョンは --from 1.129 のように x.y 形式で指定してください");
}

try {
	const ghToken = githubToken();
	const { versions, dates, written, unlisted, unread } = await collectUnlisted(ghToken, from, CHANGELOG_PATH);

	if (unread.length > 0) {
		stop(`PR の一覧を読めなかったリリースがあります: ${unread.join("・")}`);
	}

	const targetVersions = [...versions.keys()]
		.filter((ver) => !written.has(ver) || unlisted.some((c) => c.in === ver))
		.sort((a, b) => versionCollator.compare(b, a));

	if (targetVersions.length === 0 && unlisted.length === 0) {
		console.log("Change log に追加する変更はありません。");
		process.exit(0);
	}

	const apiKey = process.env.CHANGELOG_ANTHROPIC_API_KEY || process.env.CHUSAI_ANTHROPIC_API_KEY || "";
	if (!apiKey) {
		stop("CHANGELOG_ANTHROPIC_API_KEY（または CHUSAI_ANTHROPIC_API_KEY）を設定してください");
	}
	const baseUrl = process.env.CHANGELOG_ANTHROPIC_BASE_URL || DEFAULT_BASE_URL;
	const model = process.env.CHANGELOG_MODEL || DEFAULT_MODEL;

	const expectedByVersion = new Map<string, UnlistedChange[]>();
	for (const ver of targetVersions) {
		expectedByVersion.set(
			ver,
			unlisted.filter((c) => c.in === ver),
		);
	}

	console.log(`対象バージョン (${targetVersions.length}): ${targetVersions.map((v) => `v${v}`).join(", ")}`);
	console.log(`未記載変更: ${unlisted.length} 件`);

	const { issues, pullRequests } = await fetchChangeDetails(ghToken, unlisted);

	const currentJa = readFileSync(CHANGELOG_PATH, "utf8");
	const currentEn = readFileSync(EN_CHANGELOG_PATH, "utf8");
	const latestExistingVersion = [...written].sort((a, b) => versionCollator.compare(b, a))[0] ?? from;

	const prompt = buildPrompt({
		targetVersions,
		expectedByVersion,
		dates,
		written,
		issues,
		pullRequests,
		jaSample: extractRecentSample(currentJa),
		enSample: extractRecentEnSample(currentEn),
		latestExistingVersion,
	});

	const generated = await generateWithRetry({
		maxRetries: MAX_RETRIES,
		expectedByVersion,
		existingVersions: written,
		initialPrompt: prompt,
		callModel: (messages) => callClaude({ apiKey, baseUrl, model, messages }),
	});

	const nextJa = mergeChangelogYaml(currentJa, generated.versions, dates);
	const nextEn = mergeEnChangelogYaml(currentEn, generated.versions, written);

	if (dryRun) {
		console.log("\n--- 生成結果 (JSON) ---");
		console.log(JSON.stringify(generated, null, 2));
		console.log("\n--- 反映プレビュー (dry-run のためファイルは未変更) ---");
		console.log(`更新対象バージョン: ${generated.versions.map((v) => `v${v.version}`).join(", ")}`);
		process.exit(0);
	}

	writeFileSync(CHANGELOG_PATH, nextJa, "utf8");
	writeFileSync(EN_CHANGELOG_PATH, nextEn, "utf8");
	console.log(`更新しました: ${generated.versions.map((v) => `v${v.version}`).join(", ")}`);
} catch (error) {
	if (error instanceof StopError) stop(error.message);
	throw error;
}
