// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * Shared helpers for collecting unlisted Gasho releases, validating generated change log entries, and deterministically
 * merging them into src/data/changelog.yaml and src/locales/en/changelog.yaml.
 */

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { parse } from "yaml";
import { type Author, authors } from "./authors.ts";

/** Where a change is seen, with the text that says it on the page (src/locales/). The names of programs are the same in every language. */
export const places = {
	アプリ: "changelog-word-app",
	"Gasho Canary": undefined,
	"Web 版": "changelog-word-web",
	サーバー: "changelog-word-server",
	daemon: undefined,
	プラグイン: "changelog-word-plugin",
	Senju: undefined,
	インストーラー: "changelog-word-installer",
} as const;
export type Place = keyof typeof places;

export const SUMMARY_MAX_JA = 34;
export const SUMMARY_MAX_EN = 64;
export const REF_PATTERN = /^[A-Z][A-Za-z]+#\d+$/;
export const VERSION_PATTERN = /^\d+\.\d+$/;
export const DEFAULT_FROM = "1.129";

export const versionCollator = new Intl.Collator("en", { numeric: true });
const placeSet = new Set<string>(Object.keys(places));
const authorSet = new Set<string>(authors);

export class StopError extends Error {
	constructor(message: string) {
		super(message);
		this.name = "StopError";
	}
}

export function githubToken(): string {
	if (process.env.GH_TOKEN) return process.env.GH_TOKEN;
	try {
		const token = execFileSync("gh", ["auth", "token"], {
			encoding: "utf8",
			stdio: ["ignore", "pipe", "ignore"],
		}).trim();
		if (token) return token;
	} catch {
		// fall through
	}
	throw new StopError(
		"GitHub CLI（gh）をインストールして gh auth login を実行するか、GH_TOKEN にトークンを設定してください",
	);
}

export async function askGitHub<T>(token: string, query: string): Promise<T> {
	const response = await fetch("https://api.github.com/graphql", {
		method: "POST",
		headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
		body: JSON.stringify({ query }),
	}).catch(() => {
		throw new StopError("GitHub につながりません。ネットワークにつないで、もう一度実行してください");
	});
	if (response.status === 401) {
		throw new StopError("GitHub のトークンが無効です。gh auth login を実行するか、GH_TOKEN を設定し直してください");
	}
	if (!response.ok) {
		throw new StopError(`GitHub が ${response.status} を返しました。しばらく待って、もう一度実行してください`);
	}
	const { data, errors } = (await response.json()) as { data: T; errors?: { message: string }[] };
	if (errors) throw new StopError(`GitHub から読めませんでした（${errors[0]?.message}）`);
	return data;
}

interface Release {
	tagName: string;
	publishedAt: string;
	isDraft: boolean;
	description: string;
	tagCommit: { committedDate: string };
}

const releaseVersion = ({ tagName }: Release) => /-v(\d+\.\d+)\.\d+$/.exec(tagName)?.[1] ?? "";

async function fetchReleases(token: string, repository: string, wanted: (release: Release) => boolean) {
	const all: Release[] = [];
	let after: string | null = null;
	do {
		type Page = { nodes: Release[]; pageInfo: { hasNextPage: boolean; endCursor: string } };
		const page: { repository: { releases: Page } } = await askGitHub(
			token,
			`{ repository(owner: "4rtofl", name: "Gasho.${repository}") {
				releases(first: 100, after: ${JSON.stringify(after)}, orderBy: { field: CREATED_AT, direction: DESC }) {
					pageInfo { hasNextPage endCursor }
					nodes { tagName publishedAt isDraft description tagCommit { committedDate } }
				}
			} }`,
		);
		const { nodes, pageInfo } = page.repository.releases;
		const published = nodes.filter(({ isDraft }) => !isDraft);
		all.push(...published.filter(wanted));
		after = pageInfo.hasNextPage && published.every(wanted) ? pageInfo.endCursor : null;
	} while (after);
	return all;
}

/** A pull request as the refs write it, `GPUI#25`, with the version it came out in. */
export interface UnlistedChange {
	in: string;
	ref: string;
	title: string;
	author: string;
	issues: string[];
}

export interface UnlistedResult {
	/** Version (e.g. "1.162") -> first published UTC ISO timestamp. */
	versions: Map<string, string>;
	/** Version (e.g. "1.162") -> first published date in Asia/Tokyo (YYYY-MM-DD). */
	dates: Map<string, string>;
	/** Versions already present in src/data/changelog.yaml (without leading "v"). */
	written: Set<string>;
	/** Unlisted changes, deduplicated by PR ref. */
	unlisted: UnlistedChange[];
	/** Release tags whose PR list could not be read. */
	unread: string[];
}

export function extractEpicIssues(title: string): string[] {
	return [...new Set([...title.matchAll(/4rtofl\/Gasho\.Epic#(\d+)/g)].map(([, number = ""]) => number))];
}

export function parseListedChangelog(yamlText: string): { written: Set<string>; listed: Map<string, string> } {
	const written = new Set<string>();
	const listed = new Map<string, string>();
	let current = "";
	for (const line of yamlText.split("\n")) {
		const matched = /^v([\d.]+):/.exec(line)?.[1];
		if (matched) {
			current = matched;
			written.add(current);
		}
		for (const ref of /^ +refs: \[(.+)\]/.exec(line)?.[1]?.split(/, */) ?? []) {
			if (versionCollator.compare(listed.get(ref) ?? "", current) < 0) listed.set(ref, current);
		}
	}
	return { written, listed };
}

export function toTokyoDate(isoDate: string): string {
	return new Date(isoDate).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
}

export async function collectUnlisted(
	token: string,
	from = DEFAULT_FROM,
	changelogPath: URL | string = new URL("data/changelog.yaml", import.meta.url),
): Promise<UnlistedResult> {
	if (!VERSION_PATTERN.test(from)) {
		throw new StopError("調べ始めるバージョンは、1.120 のように書きます");
	}

	const rawChanges: { in: string; ref: string; title: string }[] = [];
	const versions = new Map<string, string>();
	const unread: string[] = [];

	const [daemon = [], ...others] = await Promise.all(
		["Daemon", "Hub", "Web", "GPUI", "Senju", "Installer"].map(async (repository) => {
			const all = await fetchReleases(
				token,
				repository,
				(release) => versionCollator.compare(releaseVersion(release), from) >= 0,
			);
			for (const release of all) {
				const merged = release.description.split(/^## /m).find((part) => part.startsWith("マージした PR"));
				if (!merged) unread.push(release.tagName);
				for (const [, number, title = ""] of merged?.matchAll(/^- #(\d+) (.+)$/gm) ?? [])
					rawChanges.push({ in: releaseVersion(release), ref: `${repository}#${number}`, title });
			}
			return all;
		}),
	);
	for (const release of [daemon, ...others].flat()) {
		const ver = releaseVersion(release);
		const first = versions.get(ver);
		if (!first || release.publishedAt < first) versions.set(ver, release.publishedAt);
	}

	// A plugin has a number of its own, so its changes are of the version that gasho-daemon, which runs it, had by then.
	// Its releases do not say what is in them: that is what changed in its folder since the release before.
	const versionAt = (date: string) =>
		daemon
			.filter(({ publishedAt }) => publishedAt <= date)
			.map(releaseVersion)
			.sort(versionCollator.compare)
			.at(-1);
	const plugins = Object.entries(
		Object.groupBy(await fetchReleases(token, "Plugins", () => true), ({ tagName }) =>
			tagName.replace(/-v[\d.]+$/, ""),
		),
	).filter(([, all = []]) => all.some(({ publishedAt }) => versionAt(publishedAt)));
	if (plugins.length > 0) {
		type History = {
			nodes: { committedDate: string; associatedPullRequests: { nodes: { number: number; title: string }[] } }[];
		};
		const { repository } = await askGitHub<{ repository: { object: Record<string, History> } }>(
			token,
			`{ repository(owner: "4rtofl", name: "Gasho.Plugins") { object(expression: "HEAD") { ... on Commit {
				${plugins.map(
					([folder], index) => `p${index}: history(first: 100, path: ${JSON.stringify(folder)}) {
					nodes { committedDate associatedPullRequests(first: 1) { nodes { number title } } }
				}`,
				)}
			} } } }`,
		);
		for (const [index, [, all = []]] of plugins.entries()) {
			const oldestFirst = all.toSorted((a, b) => versionCollator.compare(a.tagName, b.tagName));
			for (const { committedDate, associatedPullRequests } of repository.object[`p${index}`]?.nodes ?? []) {
				const release = oldestFirst.find(({ tagCommit }) => tagCommit.committedDate >= committedDate);
				const at = release && versionAt(release.publishedAt);
				if (!at) continue;
				for (const { number, title } of associatedPullRequests.nodes)
					rawChanges.push({ in: at, ref: `Plugins#${number}`, title });
			}
		}
	}

	const { written, listed } = parseListedChangelog(readFileSync(changelogPath, "utf8"));
	const filtered = [...new Map(rawChanges.map((change) => [change.ref, change])).values()]
		.map((change) => ({ ...change, issues: extractEpicIssues(change.title) }))
		.filter(
			(change) =>
				![change.ref, ...change.issues].some((ref) => versionCollator.compare(listed.get(ref) ?? "", change.in) >= 0),
		);

	const authorMap = new Map<string, string>();
	for (let i = 0; i < filtered.length; i += 40) {
		const chunk = filtered.slice(i, i + 40);
		const data = await askGitHub<Record<string, { pullRequest: { author: { login: string } | null } | null }>>(
			token,
			`{ ${chunk
				.map(({ ref }, index) => {
					const [repository, number] = ref.split("#");
					return `c${index}: repository(owner: "4rtofl", name: "Gasho.${repository}") {
						pullRequest(number: ${number}) { author { login } }
					}`;
				})
				.join("\n")} }`,
		);
		for (const [index, change] of chunk.entries()) {
			authorMap.set(change.ref, data[`c${index}`]?.pullRequest?.author?.login ?? "作成者は不明");
		}
	}

	const unlisted: UnlistedChange[] = filtered.map((change) => ({
		...change,
		author: authorMap.get(change.ref) ?? "作成者は不明",
	}));
	const dates = new Map<string, string>();
	for (const [ver, iso] of versions) dates.set(ver, toTokyoDate(iso));

	return { versions, dates, written, unlisted, unread };
}

export interface EpicIssueDetail {
	number: number;
	title: string;
	state: string;
	labels: string[];
	body: string;
}

export interface PullRequestDetail {
	ref: string;
	title: string;
	author: string;
	body: string;
}

export async function fetchChangeDetails(
	token: string,
	changes: UnlistedChange[],
): Promise<{ issues: Map<number, EpicIssueDetail>; pullRequests: Map<string, PullRequestDetail> }> {
	const issueNumbers = [...new Set(changes.flatMap((c) => c.issues.map(Number)))].sort((a, b) => a - b);
	const issues = new Map<number, EpicIssueDetail>();
	for (let i = 0; i < issueNumbers.length; i += 25) {
		const chunk = issueNumbers.slice(i, i + 25);
		const data = await askGitHub<{
			repository: Record<
				string,
				{ number: number; title: string; state: string; labels: { nodes: { name: string }[] }; body: string } | null
			>;
		}>(
			token,
			`{ repository(owner: "4rtofl", name: "Gasho.Epic") { ${chunk
				.map((num) => `i${num}: issue(number: ${num}) { number title state labels(first: 20) { nodes { name } } body }`)
				.join("\n")} } }`,
		);
		for (const num of chunk) {
			const issue = data.repository[`i${num}`];
			if (!issue) continue;
			issues.set(num, {
				number: issue.number,
				title: issue.title,
				state: issue.state,
				labels: issue.labels.nodes.map((l) => l.name),
				body: issue.body.slice(0, 1200),
			});
		}
	}

	const pullRequests = new Map<string, PullRequestDetail>();
	for (let i = 0; i < changes.length; i += 25) {
		const chunk = changes.slice(i, i + 25);
		const data = await askGitHub<
			Record<string, { pullRequest: { title: string; body: string; author: { login: string } | null } | null }>
		>(
			token,
			`{ ${chunk
				.map(({ ref }, idx) => {
					const [repo, num] = ref.split("#");
					return `p${idx}: repository(owner: "4rtofl", name: "Gasho.${repo}") {
						pullRequest(number: ${num}) { title body author { login } }
					}`;
				})
				.join("\n")} }`,
		);
		for (const [idx, change] of chunk.entries()) {
			const pr = data[`p${idx}`]?.pullRequest;
			if (!pr) continue;
			pullRequests.set(change.ref, {
				ref: change.ref,
				title: pr.title,
				author: pr.author?.login ?? change.author,
				body: pr.body.slice(0, 600),
			});
		}
	}
	return { issues, pullRequests };
}

export type RefValue = number | string;

export interface GeneratedChangeItem {
	text: string;
	text_en: string;
	in: Place[];
	by: Author[];
	refs: RefValue[];
}

export interface GeneratedInternal {
	by: Author[];
	refs: RefValue[];
}

export interface GeneratedVersionEntry {
	/** Version without leading "v" (e.g. "1.163"). "v1.163" is normalized to "1.163". */
	version: string;
	summary?: string | undefined;
	summary_en?: string | undefined;
	major?: true | undefined;
	added?: GeneratedChangeItem[] | undefined;
	fixed?: GeneratedChangeItem[] | undefined;
	internal?: GeneratedInternal | undefined;
}

export interface GeneratedPayload {
	versions: GeneratedVersionEntry[];
}

function normalizeVersionKey(raw: unknown): string | null {
	if (typeof raw !== "string") return null;
	const stripped = raw.startsWith("v") ? raw.slice(1) : raw;
	return VERSION_PATTERN.test(stripped) ? stripped : null;
}

function isValidRef(ref: unknown): ref is RefValue {
	if (typeof ref === "number") return Number.isInteger(ref) && ref > 0;
	if (typeof ref === "string") return REF_PATTERN.test(ref);
	return false;
}

function refKey(ref: RefValue): string {
	return String(ref);
}

/**
 * Validates and normalizes Claude's generated JSON against src/content.config.ts rules and coverage of all unlisted changes.
 */
export function validateGenerated(
	raw: unknown,
	expectedByVersion: Map<string, UnlistedChange[]>,
	existingVersions: Set<string>,
): { ok: true; data: GeneratedPayload } | { ok: false; errors: string[] } {
	const errors: string[] = [];
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
		return { ok: false, errors: ['トップレベルは { "versions": [...] } の JSON オブジェクトにしてください'] };
	}
	const record = raw as Record<string, unknown>;
	if (!Array.isArray(record.versions)) {
		return { ok: false, errors: ['"versions" 配列がありません'] };
	}

	const normalized: GeneratedVersionEntry[] = [];
	const seenVersions = new Set<string>();
	const allowedVersionKeys = new Set(["version", "summary", "summary_en", "major", "added", "fixed", "internal"]);
	const allowedChangeKeys = new Set(["text", "text_en", "in", "by", "refs"]);
	const allowedInternalKeys = new Set(["by", "refs"]);

	for (const [idx, item] of record.versions.entries()) {
		const prefix = `versions[${idx}]`;
		if (!item || typeof item !== "object" || Array.isArray(item)) {
			errors.push(`${prefix}: オブジェクトにしてください`);
			continue;
		}
		const obj = item as Record<string, unknown>;
		for (const key of Object.keys(obj)) {
			if (!allowedVersionKeys.has(key)) errors.push(`${prefix}: 未知のキー "${key}" があります`);
		}
		const ver = normalizeVersionKey(obj.version);
		if (!ver) {
			errors.push(`${prefix}.version: "1.163" のようなバージョン形式にしてください`);
			continue;
		}
		if (seenVersions.has(ver)) {
			errors.push(`${prefix}: バージョン v${ver} が重複しています`);
			continue;
		}
		seenVersions.add(ver);
		if (!expectedByVersion.has(ver)) {
			errors.push(`${prefix}: v${ver} は今回の更新対象ではありません`);
			continue;
		}

		const isExisting = existingVersions.has(ver);
		let summary: string | undefined;
		let summaryEn: string | undefined;
		if (obj.summary !== undefined && obj.summary !== null) {
			if (typeof obj.summary !== "string" || obj.summary.trim() === "") {
				errors.push(`v${ver}.summary: 空でない文字列にしてください`);
			} else if ([...obj.summary].length > SUMMARY_MAX_JA) {
				errors.push(
					`v${ver}.summary: ${SUMMARY_MAX_JA} 文字以内にしてください（現在 ${[...obj.summary].length} 文字）`,
				);
			} else {
				summary = obj.summary.trim();
			}
		} else if (!isExisting) {
			errors.push(`v${ver}.summary: 新規バージョンには summary が必須です`);
		}

		if (obj.summary_en !== undefined && obj.summary_en !== null) {
			if (typeof obj.summary_en !== "string" || obj.summary_en.trim() === "") {
				errors.push(`v${ver}.summary_en: 空でない文字列にしてください`);
			} else if ([...obj.summary_en].length > SUMMARY_MAX_EN) {
				errors.push(
					`v${ver}.summary_en: ${SUMMARY_MAX_EN} 文字以内にしてください（現在 ${[...obj.summary_en].length} 文字）`,
				);
			} else {
				summaryEn = obj.summary_en.trim();
			}
		} else if (!isExisting) {
			errors.push(`v${ver}.summary_en: 新規バージョンには summary_en が必須です`);
		}

		let major: true | undefined;
		if (obj.major !== undefined) {
			if (obj.major === true) major = true;
			else if (obj.major !== false) errors.push(`v${ver}.major: true のみ指定できます（通常は省略）`);
		}

		const parseChanges = (field: "added" | "fixed"): GeneratedChangeItem[] | undefined => {
			const val = obj[field];
			if (val === undefined) return undefined;
			if (!Array.isArray(val)) {
				errors.push(`v${ver}.${field}: 配列にしてください`);
				return undefined;
			}
			if (val.length === 0) return undefined;
			const out: GeneratedChangeItem[] = [];
			for (const [ci, entry] of val.entries()) {
				const cp = `v${ver}.${field}[${ci}]`;
				if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
					errors.push(`${cp}: オブジェクトにしてください`);
					continue;
				}
				const e = entry as Record<string, unknown>;
				for (const key of Object.keys(e)) {
					if (!allowedChangeKeys.has(key)) errors.push(`${cp}: 未知のキー "${key}" があります`);
				}
				if (typeof e.text !== "string" || e.text.trim() === "") {
					errors.push(`${cp}.text: 空でない日本語文字列にしてください`);
				}
				if (typeof e.text_en !== "string" || e.text_en.trim() === "") {
					errors.push(`${cp}.text_en: 空でない英語文字列にしてください`);
				}
				const inList: Place[] = [];
				if (!Array.isArray(e.in) || e.in.length === 0) {
					errors.push(`${cp}.in: 1 件以上の配列にしてください`);
				} else {
					for (const p of e.in) {
						if (typeof p !== "string" || !placeSet.has(p)) {
							errors.push(`${cp}.in: "${String(p)}" は使用できません（使用可能: ${Object.keys(places).join(", ")}）`);
						} else if (!inList.includes(p as Place)) {
							inList.push(p as Place);
						}
					}
				}
				const byList: Author[] = [];
				if (!Array.isArray(e.by) || e.by.length === 0) {
					errors.push(`${cp}.by: 1 件以上の配列にしてください`);
				} else {
					for (const a of e.by) {
						if (typeof a !== "string" || !authorSet.has(a)) {
							errors.push(`${cp}.by: "${String(a)}" は使用できません（使用可能: ${authors.join(", ")}）`);
						} else if (!byList.includes(a as Author)) {
							byList.push(a as Author);
						}
					}
				}
				const refList: RefValue[] = [];
				if (!Array.isArray(e.refs) || e.refs.length === 0) {
					errors.push(`${cp}.refs: 1 件以上の配列にしてください`);
				} else {
					for (const r of e.refs) {
						if (!isValidRef(r)) {
							errors.push(`${cp}.refs: "${String(r)}" は正の整数か "GPUI#25" の形式にしてください`);
						} else if (!refList.some((x) => refKey(x) === refKey(r))) {
							refList.push(r);
						}
					}
				}
				if (typeof e.text === "string" && typeof e.text_en === "string") {
					out.push({
						text: e.text.trim(),
						text_en: e.text_en.trim(),
						in: inList,
						by: sortAuthors(byList),
						refs: sortRefs(refList),
					});
				}
			}
			return out.length > 0 ? out : undefined;
		};

		const added = parseChanges("added");
		const fixed = parseChanges("fixed");

		let internal: GeneratedInternal | undefined;
		if (obj.internal !== undefined && obj.internal !== null) {
			if (typeof obj.internal !== "object" || Array.isArray(obj.internal)) {
				errors.push(`v${ver}.internal: オブジェクトにしてください`);
			} else {
				const intObj = obj.internal as Record<string, unknown>;
				for (const key of Object.keys(intObj)) {
					if (!allowedInternalKeys.has(key)) errors.push(`v${ver}.internal: 未知のキー "${key}" があります`);
				}
				const byList: Author[] = [];
				if (!Array.isArray(intObj.by) || intObj.by.length === 0) {
					errors.push(`v${ver}.internal.by: 1 件以上の配列にしてください`);
				} else {
					for (const a of intObj.by) {
						if (typeof a !== "string" || !authorSet.has(a)) {
							errors.push(`v${ver}.internal.by: "${String(a)}" は使用できません（使用可能: ${authors.join(", ")}）`);
						} else if (!byList.includes(a as Author)) {
							byList.push(a as Author);
						}
					}
				}
				const refList: RefValue[] = [];
				if (!Array.isArray(intObj.refs) || intObj.refs.length === 0) {
					errors.push(`v${ver}.internal.refs: 1 件以上の配列にしてください`);
				} else {
					for (const r of intObj.refs) {
						if (!isValidRef(r)) {
							errors.push(`v${ver}.internal.refs: "${String(r)}" は正の整数か "GPUI#25" の形式にしてください`);
						} else if (!refList.some((x) => refKey(x) === refKey(r))) {
							refList.push(r);
						}
					}
				}
				internal = { by: sortAuthors(byList), refs: sortRefs(refList) };
			}
		}

		normalized.push({
			version: ver,
			...(summary !== undefined ? { summary } : {}),
			...(summaryEn !== undefined ? { summary_en: summaryEn } : {}),
			...(major ? { major } : {}),
			...(added ? { added } : {}),
			...(fixed ? { fixed } : {}),
			...(internal ? { internal } : {}),
		});
	}

	for (const ver of expectedByVersion.keys()) {
		if (!seenVersions.has(ver)) errors.push(`バージョン v${ver} が結果に含まれていません`);
	}

	// Verify coverage: every unlisted change must be covered by a ref in its version or a newer version
	// (matching src/unlisted.ts semantics).
	const newestVersionForRef = new Map<string, string>();
	for (const entry of normalized) {
		const allRefs = [
			...(entry.added ?? []).flatMap((c) => c.refs),
			...(entry.fixed ?? []).flatMap((c) => c.refs),
			...(entry.internal?.refs ?? []),
		];
		for (const r of allRefs) {
			const key = refKey(r);
			const prev = newestVersionForRef.get(key) ?? "";
			if (versionCollator.compare(prev, entry.version) < 0) newestVersionForRef.set(key, entry.version);
		}
	}
	for (const [ver, changes] of expectedByVersion) {
		for (const change of changes) {
			const candidates = [change.ref, ...change.issues];
			const covered = candidates.some(
				(candidate) => versionCollator.compare(newestVersionForRef.get(candidate) ?? "", ver) >= 0,
			);
			if (!covered) {
				const issueHint = change.issues.length > 0 ? `（親 Issue: ${change.issues.join(", ")}）` : "";
				errors.push(`v${ver} の未記載変更 ${change.ref}${issueHint} が refs に含まれていません`);
			}
		}
	}

	if (errors.length > 0) return { ok: false, errors };
	return { ok: true, data: { versions: normalized } };
}

function sortAuthors(list: Author[]): Author[] {
	return authors.filter((a) => list.includes(a));
}

function sortRefs(list: RefValue[]): RefValue[] {
	const seen = new Set<string>();
	const unique = list.filter((r) => {
		const key = refKey(r);
		if (seen.has(key)) return false;
		seen.add(key);
		return true;
	});
	return unique.toSorted((a, b) => {
		if (typeof a === "number" && typeof b === "number") return a - b;
		if (typeof a === "number") return -1;
		if (typeof b === "number") return 1;
		return versionCollator.compare(a, b);
	});
}

/**
 * Formats a YAML scalar string matching src/data/changelog.yaml and src/locales/en/changelog.yaml style:
 * plain string whenever safe, double-quoted otherwise.
 */
export function formatYamlScalar(value: string, isKey = false): string {
	const needsQuotes =
		value === "" ||
		/^\s|\s$/.test(value) ||
		/[\r\n\t]/.test(value) ||
		/^[-?:,[\]{}#&*!|>'"%@`]/.test(value) ||
		/:(?:\s|$)/.test(value) ||
		/\s#/.test(value) ||
		(isKey && /[:[\]{},]/.test(value)) ||
		/^(?:true|false|null|~|yes|no|on|off|y|n|[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?|0x[0-9a-fA-F]+|0o[0-7]+|\.inf|-\.inf|\.nan)$/i.test(
			value,
		);
	if (!needsQuotes) return value;
	return JSON.stringify(value);
}

function formatFlowArray(items: (string | number)[]): string {
	return `[${items.map((item) => (typeof item === "number" ? String(item) : formatYamlScalar(item))).join(", ")}]`;
}

interface SerializableVersion {
	date: string;
	summary: string;
	major?: true | undefined;
	added?: { text: string; in?: string[] | undefined; by: Author[]; refs?: RefValue[] | undefined }[] | undefined;
	fixed?: { text: string; in?: string[] | undefined; by: Author[]; refs?: RefValue[] | undefined }[] | undefined;
	internal?: { by: Author[]; refs: RefValue[] } | undefined;
}

export function formatVersionBlock(version: string, entry: SerializableVersion): string {
	const lines: string[] = [`v${version}:`, `  date: ${entry.date}`, `  summary: ${formatYamlScalar(entry.summary)}`];
	if (entry.major) lines.push("  major: true");

	const pushChanges = (label: "added" | "fixed", list: SerializableVersion["added"]) => {
		if (!list || list.length === 0) return;
		lines.push(`  ${label}:`);
		for (const item of list) {
			lines.push(`    - text: ${formatYamlScalar(item.text)}`);
			if (item.in && item.in.length > 0) lines.push(`      in: ${formatFlowArray(item.in)}`);
			lines.push(`      by: ${formatFlowArray(item.by)}`);
			if (item.refs && item.refs.length > 0) lines.push(`      refs: ${formatFlowArray(item.refs)}`);
		}
	};

	pushChanges("added", entry.added);
	pushChanges("fixed", entry.fixed);

	if (entry.internal) {
		lines.push("  internal:");
		lines.push(`    by: ${formatFlowArray(entry.internal.by)}`);
		lines.push(`    refs: ${formatFlowArray(entry.internal.refs)}`);
	}
	return lines.join("\n");
}

function normalizeParsedDate(raw: unknown): string {
	if (raw instanceof Date) return raw.toISOString().slice(0, 10);
	return String(raw);
}

/**
 * Splits changelog.yaml into header (SPDX/comments before first top-level key) and ordered blocks of top-level entries.
 */
function splitTopLevelBlocks(yamlText: string): { header: string; blocks: { key: string; text: string }[] } {
	const lines = yamlText.split("\n");
	const starts: { key: string; line: number }[] = [];
	for (let i = 0; i < lines.length; i++) {
		const m = /^([a-zA-Z0-9._-]+):(?:\s|$)/.exec(lines[i] ?? "");
		if (m?.[1]) starts.push({ key: m[1], line: i });
	}
	if (starts.length === 0) return { header: yamlText.trimEnd(), blocks: [] };
	const firstStart = starts[0]?.line ?? 0;
	const header = lines.slice(0, firstStart).join("\n").trimEnd();
	const blocks: { key: string; text: string }[] = [];
	for (let i = 0; i < starts.length; i++) {
		const start = starts[i];
		if (!start) continue;
		const end = starts[i + 1]?.line ?? lines.length;
		blocks.push({ key: start.key, text: lines.slice(start.line, end).join("\n").trimEnd() });
	}
	return { header, blocks };
}

/**
 * Deterministically merges generated version entries into src/data/changelog.yaml,
 * preserving SPDX headers and untouched existing blocks byte-for-byte.
 */
export function mergeChangelogYaml(
	currentYaml: string,
	updates: GeneratedVersionEntry[],
	dates: Map<string, string>,
): string {
	const { header, blocks } = splitTopLevelBlocks(currentYaml);
	const blockMap = new Map(blocks.map((b) => [b.key, b]));

	const newBlocks: { key: string; version: string; text: string }[] = [];

	for (const update of updates) {
		const key = `v${update.version}`;
		const existing = blockMap.get(key);
		if (existing) {
			const parsed = parse(existing.text) as Record<string, SerializableVersion>;
			const prev = parsed[key];
			if (!prev) throw new Error(`${key} の既存エントリを解析できませんでした`);
			const mergedAdded = [
				...(prev.added ?? []),
				...(update.added ?? []).map(({ text, in: placesIn, by, refs }) => ({ text, in: placesIn, by, refs })),
			];
			const mergedFixed = [
				...(prev.fixed ?? []),
				...(update.fixed ?? []).map(({ text, in: placesIn, by, refs }) => ({ text, in: placesIn, by, refs })),
			];
			let mergedInternal = prev.internal;
			if (update.internal) {
				mergedInternal = {
					by: sortAuthors([...(prev.internal?.by ?? []), ...update.internal.by]),
					refs: sortRefs([...(prev.internal?.refs ?? []), ...update.internal.refs]),
				};
			}
			const merged: SerializableVersion = {
				date: normalizeParsedDate(prev.date),
				summary: prev.summary,
				...(prev.major || update.major ? { major: true } : {}),
				...(mergedAdded.length > 0 ? { added: mergedAdded } : {}),
				...(mergedFixed.length > 0 ? { fixed: mergedFixed } : {}),
				...(mergedInternal ? { internal: mergedInternal } : {}),
			};
			existing.text = formatVersionBlock(update.version, merged);
		} else {
			const date = dates.get(update.version);
			if (!date) throw new Error(`v${update.version} の公開日が不明です`);
			if (!update.summary) throw new Error(`v${update.version} の summary がありません`);
			const serializable: SerializableVersion = {
				date,
				summary: update.summary,
				...(update.major ? { major: true } : {}),
				...(update.added
					? { added: update.added.map(({ text, in: placesIn, by, refs }) => ({ text, in: placesIn, by, refs })) }
					: {}),
				...(update.fixed
					? { fixed: update.fixed.map(({ text, in: placesIn, by, refs }) => ({ text, in: placesIn, by, refs })) }
					: {}),
				...(update.internal ? { internal: update.internal } : {}),
			};
			newBlocks.push({
				key,
				version: update.version,
				text: formatVersionBlock(update.version, serializable),
			});
		}
	}

	// Insert new vX.Y blocks in descending version order at the right position among existing vX.Y blocks.
	newBlocks.sort((a, b) => versionCollator.compare(b.version, a.version));
	const resultBlocks = [...blocks];
	for (const nb of newBlocks) {
		let insertAt = resultBlocks.findIndex((b) => {
			const m = /^v(\d+\.\d+)$/.exec(b.key);
			if (!m?.[1]) return true; // before hub-v / daemon-v sections
			return versionCollator.compare(nb.version, m[1]) > 0;
		});
		if (insertAt === -1) insertAt = resultBlocks.length;
		resultBlocks.splice(insertAt, 0, { key: nb.key, text: nb.text });
	}

	const body = resultBlocks.map((b) => b.text).join("\n\n");
	return header ? `${header}\n\n${body}\n` : `${body}\n`;
}

/**
 * Deterministically prepends new Japanese -> English pairs into src/locales/en/changelog.yaml
 * under `summaries:` and `changes:`, preserving SPDX headers, comments, and all existing entries.
 */
export function mergeEnChangelogYaml(
	currentEnYaml: string,
	updates: GeneratedVersionEntry[],
	existingVersions: Set<string>,
): string {
	const parsed = (parse(currentEnYaml) ?? {}) as {
		summaries?: Record<string, string>;
		changes?: Record<string, string>;
	};
	const existingSummaries = new Set(Object.keys(parsed.summaries ?? {}));
	const existingChanges = new Set(Object.keys(parsed.changes ?? {}));

	const sortedUpdates = updates.toSorted((a, b) => versionCollator.compare(b.version, a.version));

	const newSummaryLines: string[] = [];
	const newChangeLines: string[] = [];

	for (const entry of sortedUpdates) {
		if (!existingVersions.has(entry.version) && entry.summary && entry.summary_en) {
			if (!existingSummaries.has(entry.summary)) {
				existingSummaries.add(entry.summary);
				newSummaryLines.push(`  ${formatYamlScalar(entry.summary, true)}: ${formatYamlScalar(entry.summary_en)}`);
			}
		}
		for (const item of [...(entry.added ?? []), ...(entry.fixed ?? [])]) {
			if (!existingChanges.has(item.text)) {
				existingChanges.add(item.text);
				newChangeLines.push(`  ${formatYamlScalar(item.text, true)}: ${formatYamlScalar(item.text_en)}`);
			}
		}
	}

	let out = currentEnYaml;
	if (newSummaryLines.length > 0) {
		if (!/^summaries:\s*$/m.test(out)) {
			throw new Error("src/locales/en/changelog.yaml に summaries: セクションが見つかりません");
		}
		out = out.replace(/^summaries:\s*$/m, `summaries:\n${newSummaryLines.join("\n")}`);
	}
	if (newChangeLines.length > 0) {
		if (!/^changes:\s*$/m.test(out)) {
			throw new Error("src/locales/en/changelog.yaml に changes: セクションが見つかりません");
		}
		out = out.replace(/^changes:\s*$/m, `changes:\n${newChangeLines.join("\n")}`);
	}
	return out;
}

/**
 * Extracts JSON from a Claude response that may be raw JSON or wrapped in markdown code fences.
 */
export function extractJsonFromResponse(text: string): unknown {
	const trimmed = text.trim();
	const fenceMatch = /```(?:json)?\s*\n([\s\S]*?)\n```/.exec(trimmed);
	const candidate = fenceMatch?.[1]?.trim() ?? trimmed;
	try {
		return JSON.parse(candidate);
	} catch {
		const firstBrace = candidate.indexOf("{");
		const lastBrace = candidate.lastIndexOf("}");
		if (firstBrace !== -1 && lastBrace > firstBrace) {
			return JSON.parse(candidate.slice(firstBrace, lastBrace + 1));
		}
		throw new Error("応答から JSON を読み取れませんでした");
	}
}

export function buildMessagesUrl(baseUrl: string): string {
	const trimmed = baseUrl.trim().replace(/\/+$/, "");
	if (trimmed.endsWith("/v1/messages")) return trimmed;
	if (trimmed.endsWith("/v1")) return `${trimmed}/messages`;
	return `${trimmed}/v1/messages`;
}

export interface RetryOptions {
	maxRetries: number;
	expectedByVersion: Map<string, UnlistedChange[]>;
	existingVersions: Set<string>;
	callModel: (messages: { role: "user" | "assistant"; content: string }[]) => Promise<string>;
	initialPrompt: string;
}

export async function generateWithRetry(options: RetryOptions): Promise<GeneratedPayload> {
	const messages: { role: "user" | "assistant"; content: string }[] = [
		{ role: "user", content: options.initialPrompt },
	];
	let lastErrors: string[] = [];

	for (let attempt = 0; attempt <= options.maxRetries; attempt++) {
		const rawText = await options.callModel(messages);
		let parsed: unknown;
		try {
			parsed = extractJsonFromResponse(rawText);
		} catch (err) {
			lastErrors = [err instanceof Error ? err.message : String(err)];
			if (attempt === options.maxRetries) break;
			messages.push({ role: "assistant", content: rawText });
			messages.push({
				role: "user",
				content: `出力の JSON 解析に失敗しました（${lastErrors[0]}）。説明文を省き、正しい JSON オブジェクトだけを返してください。`,
			});
			continue;
		}

		const result = validateGenerated(parsed, options.expectedByVersion, options.existingVersions);
		if (result.ok) return result.data;

		lastErrors = result.errors;
		if (attempt === options.maxRetries) break;
		messages.push({ role: "assistant", content: rawText });
		messages.push({
			role: "user",
			content: `生成された JSON に以下の違反があります。すべて修正した完全な JSON オブジェクトだけを返してください。\n\n${result.errors.map((e) => `- ${e}`).join("\n")}`,
		});
	}

	throw new StopError(
		`Change log の検証に ${options.maxRetries + 1} 回失敗しました:\n${lastErrors.map((e) => `  - ${e}`).join("\n")}`,
	);
}
