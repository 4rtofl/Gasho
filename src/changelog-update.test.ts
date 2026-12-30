// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { parse } from "yaml";
import {
	buildMessagesUrl,
	extractJsonFromResponse,
	formatYamlScalar,
	type GeneratedVersionEntry,
	generateWithRetry,
	mergeChangelogYaml,
	mergeEnChangelogYaml,
	parseListedChangelog,
	type UnlistedChange,
	validateGenerated,
} from "./changelog-lib.ts";

const sampleJaYaml = `# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

v1.162:
  date: 2026-12-30
  summary: 既存の要約
  added:
    - text: 既存の追加項目です。
      in: [Gasho Canary]
      by: [totosuki]
      refs: [1979]
  internal:
    by: [yu1sh]
    refs: [1882]

v1.161:
  date: 2026-12-30
  summary: 1つ前の要約
`;

const sampleEnYaml = `# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

# The English of src/data/changelog.yaml.

summaries:
  既存の要約: Existing summary
  1つ前の要約: Previous summary

changes:
  既存の追加項目です。: Existing added item.
`;

describe("validateGenerated", () => {
	const baseChange: UnlistedChange = {
		in: "1.163",
		ref: "GPUI#1200",
		title: "新機能を追加する（4rtofl/Gasho.Epic#2100）",
		author: "totosuki",
		issues: ["2100"],
	};

	it("accepts a valid new version and zero-change version", () => {
		const expected = new Map<string, UnlistedChange[]>([
			["1.164", []],
			["1.163", [baseChange]],
		]);
		const res = validateGenerated(
			{
				versions: [
					{
						version: "v1.164",
						summary: "バージョン番号のみの更新（内容は 1.163 と同じ）",
						summary_en: "Version number only (same as 1.163)",
					},
					{
						version: "1.163",
						summary: "新しい表示モードを追加",
						summary_en: "Added a new display mode",
						added: [
							{
								text: "設定に新しい表示モードを追加しました。",
								text_en: "Added a new display mode in the settings.",
								in: ["Gasho Canary"],
								by: ["totosuki"],
								refs: [2100],
							},
						],
					},
				],
			},
			expected,
			new Set(["1.162"]),
		);
		assert.equal(res.ok, true);
		if (res.ok) {
			assert.equal(res.data.versions[0]?.version, "1.164");
			assert.equal(res.data.versions[1]?.version, "1.163");
		}
	});

	it("accepts appending to an existing version without summary", () => {
		const expected = new Map<string, UnlistedChange[]>([
			[
				"1.162",
				[
					{
						in: "1.162",
						ref: "Plugins#600",
						title: "プラグインの整理（4rtofl/Gasho.Epic#2099）",
						author: "4rna-y",
						issues: ["2099"],
					},
				],
			],
		]);
		const res = validateGenerated(
			{
				versions: [
					{
						version: "1.162",
						internal: { by: ["4rna-y"], refs: [2099] },
					},
				],
			},
			expected,
			new Set(["1.162"]),
		);
		assert.equal(res.ok, true);
	});

	it("rejects summary length overflow, invalid place, invalid author, bad ref, and missing coverage", () => {
		const expected = new Map<string, UnlistedChange[]>([
			[
				"1.163",
				[
					baseChange,
					{
						in: "1.163",
						ref: "Daemon#601",
						title: "漏れ検証用（4rtofl/Gasho.Epic#2101）",
						author: "yu1sh",
						issues: ["2101"],
					},
				],
			],
		]);
		const res = validateGenerated(
			{
				versions: [
					{
						version: "1.163",
						summary: "あ".repeat(35),
						summary_en: "a".repeat(65),
						added: [
							{
								text: "追加しました。",
								text_en: "Added.",
								in: ["未知の場所"],
								by: ["unknown-user"],
								refs: ["invalid-ref"],
							},
						],
					},
				],
			},
			expected,
			new Set(["1.162"]),
		);
		assert.equal(res.ok, false);
		if (!res.ok) {
			const joined = res.errors.join("\n");
			assert.match(joined, /34 文字以内/);
			assert.match(joined, /64 文字以内/);
			assert.match(joined, /未知の場所/);
			assert.match(joined, /unknown-user/);
			assert.match(joined, /invalid-ref/);
			assert.match(joined, /GPUI#1200/);
			assert.match(joined, /Daemon#601/);
		}
	});

	it("accepts coverage when a ref is listed in a newer version", () => {
		const expected = new Map<string, UnlistedChange[]>([
			["1.163", [baseChange]],
			[
				"1.164",
				[
					{
						in: "1.164",
						ref: "Hub#450",
						title: "同じ親の続き（4rtofl/Gasho.Epic#2100）",
						author: "totosuki",
						issues: ["2100"],
					},
				],
			],
		]);
		const res = validateGenerated(
			{
				versions: [
					{
						version: "1.164",
						summary: "新機能を公開",
						summary_en: "Released the new feature",
						added: [
							{
								text: "新機能が使えるようになりました。",
								text_en: "The new feature is now available.",
								in: ["Gasho Canary", "サーバー"],
								by: ["totosuki"],
								refs: [2100],
							},
						],
					},
					{
						version: "1.163",
						summary: "新機能の準備",
						summary_en: "Preparation for the new feature",
						internal: { by: ["totosuki"], refs: ["GPUI#1200"] },
					},
				],
			},
			expected,
			new Set(["1.162"]),
		);
		assert.equal(res.ok, true);
	});
});

describe("mergeChangelogYaml", () => {
	it("prepends new versions in descending order and merges into existing versions while preserving SPDX header", () => {
		const updates: GeneratedVersionEntry[] = [
			{
				version: "1.163",
				summary: "新しい検索機能を追加",
				summary_en: "Added a new search feature",
				major: true,
				added: [
					{
						text: "検索欄でフィルタ: タグを使えるようになりました。",
						text_en: "You can now filter by tag: in the search box.",
						in: ["Gasho Canary"],
						by: ["totosuki"],
						refs: [2100],
					},
				],
			},
			{
				version: "1.162",
				fixed: [
					{
						text: "起動時に落ちる問題を修正しました。",
						text_en: "Fixed a crash on startup.",
						in: ["アプリ"],
						by: ["4rna-y"],
						refs: [2098],
					},
				],
				internal: {
					by: ["4rna-y", "yu1sh"],
					refs: [1882, 2099],
				},
			},
		];
		const dates = new Map([
			["1.163", "2026-12-31"],
			["1.162", "2026-12-30"],
		]);

		const merged = mergeChangelogYaml(sampleJaYaml, updates, dates);
		assert.ok(merged.startsWith("# SPDX-FileCopyrightText: 2026 4rtofl\n#\n# SPDX-License-Identifier: MPL-2.0\n\n"));

		const parsed = parse(merged) as Record<
			string,
			{
				date: string;
				summary: string;
				major?: boolean;
				added?: { text: string; in: string[]; by: string[]; refs: (number | string)[] }[];
				fixed?: { text: string; in: string[]; by: string[]; refs: (number | string)[] }[];
				internal?: { by: string[]; refs: (number | string)[] };
			}
		>;
		assert.deepEqual(Object.keys(parsed), ["v1.163", "v1.162", "v1.161"]);
		assert.equal(parsed["v1.163"]?.summary, "新しい検索機能を追加");
		assert.equal(parsed["v1.163"]?.major, true);
		assert.equal(parsed["v1.163"]?.added?.[0]?.text, "検索欄でフィルタ: タグを使えるようになりました。");

		// Existing v1.162 keeps original summary & added, adds fixed, deduplicates internal by & refs.
		assert.equal(parsed["v1.162"]?.summary, "既存の要約");
		assert.equal(parsed["v1.162"]?.added?.length, 1);
		assert.equal(parsed["v1.162"]?.fixed?.length, 1);
		assert.deepEqual(parsed["v1.162"]?.internal, { by: ["4rna-y", "yu1sh"], refs: [1882, 2099] });

		// Untouched v1.161 stays intact and parseListedChangelog sees all new refs.
		const listed = parseListedChangelog(merged);
		assert.equal(listed.written.has("1.163"), true);
		assert.equal(listed.listed.get("2100"), "1.163");
		assert.equal(listed.listed.get("2099"), "1.162");
	});
});

describe("mergeEnChangelogYaml", () => {
	it("prepends new summaries and changes without duplicating existing keys and preserves comments", () => {
		const updates: GeneratedVersionEntry[] = [
			{
				version: "1.163",
				summary: "新しい検索: タグに対応",
				summary_en: "New search: supports tags",
				added: [
					{
						text: "検索欄でフィルタ: タグを使えるようになりました。",
						text_en: "“Filter” now works: use tags in search.",
						in: ["Gasho Canary"],
						by: ["totosuki"],
						refs: [2100],
					},
					{
						text: "既存の追加項目です。",
						text_en: "Should not overwrite existing.",
						in: ["アプリ"],
						by: ["totosuki"],
						refs: [2101],
					},
				],
			},
			{
				version: "1.162",
				summary: "既存の要約",
				summary_en: "Should not add summary for existing version",
				fixed: [
					{
						text: "起動時に落ちる問題を修正しました。",
						text_en: "Fixed a crash on startup.",
						in: ["アプリ"],
						by: ["4rna-y"],
						refs: [2098],
					},
				],
			},
		];

		const merged = mergeEnChangelogYaml(sampleEnYaml, updates, new Set(["1.162"]));
		assert.ok(merged.includes("# The English of src/data/changelog.yaml."));

		const parsed = parse(merged) as { summaries: Record<string, string>; changes: Record<string, string> };
		assert.equal(parsed.summaries["新しい検索: タグに対応"], "New search: supports tags");
		assert.equal(parsed.summaries.既存の要約, "Existing summary");
		assert.equal(
			parsed.changes["検索欄でフィルタ: タグを使えるようになりました。"],
			"“Filter” now works: use tags in search.",
		);
		assert.equal(parsed.changes["既存の追加項目です。"], "Existing added item.");
		assert.equal(parsed.changes["起動時に落ちる問題を修正しました。"], "Fixed a crash on startup.");
	});
});

describe("extractJsonFromResponse, buildMessagesUrl, formatYamlScalar, generateWithRetry", () => {
	it("extracts raw JSON and fenced JSON", () => {
		assert.deepEqual(extractJsonFromResponse('{"versions": []}'), { versions: [] });
		assert.deepEqual(extractJsonFromResponse('Here it is:\n```json\n{"versions": []}\n```'), { versions: [] });
	});

	it("normalizes Anthropic base URLs", () => {
		assert.equal(
			buildMessagesUrl("https://si.sigw.4rtofl.org/anthropic"),
			"https://si.sigw.4rtofl.org/anthropic/v1/messages",
		);
		assert.equal(
			buildMessagesUrl("https://si.sigw.4rtofl.org/anthropic/"),
			"https://si.sigw.4rtofl.org/anthropic/v1/messages",
		);
		assert.equal(buildMessagesUrl("https://api.anthropic.com"), "https://api.anthropic.com/v1/messages");
		assert.equal(buildMessagesUrl("https://api.anthropic.com/v1/messages"), "https://api.anthropic.com/v1/messages");
	});

	it("quotes YAML scalars when necessary and leaves safe text plain", () => {
		assert.equal(formatYamlScalar("普通の日本語テキスト"), "普通の日本語テキスト");
		assert.equal(formatYamlScalar("A: B"), '"A: B"');
		assert.equal(formatYamlScalar("“Quoted” start"), "“Quoted” start");
		assert.equal(formatYamlScalar('"ASCII quoted"'), '"\\"ASCII quoted\\""');
	});

	it("retries up to maxRetries when validation fails, then succeeds", async () => {
		const expected = new Map<string, UnlistedChange[]>([
			[
				"1.163",
				[
					{
						in: "1.163",
						ref: "GPUI#1200",
						title: "修正（4rtofl/Gasho.Epic#2100）",
						author: "yu1sh",
						issues: ["2100"],
					},
				],
			],
		]);
		let calls = 0;
		const result = await generateWithRetry({
			maxRetries: 2,
			expectedByVersion: expected,
			existingVersions: new Set(["1.162"]),
			initialPrompt: "draft",
			callModel: async (messages) => {
				calls++;
				if (calls === 1) {
					// Invalid: summary too long
					return JSON.stringify({
						versions: [
							{
								version: "1.163",
								summary: "あ".repeat(40),
								summary_en: "Fixed a bug",
								fixed: [
									{
										text: "修正しました。",
										text_en: "Fixed.",
										in: ["アプリ"],
										by: ["yu1sh"],
										refs: [2100],
									},
								],
							},
						],
					});
				}
				assert.match(messages.at(-1)?.content ?? "", /34 文字以内/);
				return JSON.stringify({
					versions: [
						{
							version: "1.163",
							summary: "不具合を修正",
							summary_en: "Fixed a bug",
							fixed: [
								{
									text: "修正しました。",
									text_en: "Fixed.",
									in: ["アプリ"],
									by: ["yu1sh"],
									refs: [2100],
								},
							],
						},
					],
				});
			},
		});
		assert.equal(calls, 2);
		assert.equal(result.versions[0]?.summary, "不具合を修正");
	});

	it("throws StopError after exhausting maxRetries", async () => {
		const expected = new Map<string, UnlistedChange[]>([["1.163", []]]);
		let calls = 0;
		await assert.rejects(
			() =>
				generateWithRetry({
					maxRetries: 2,
					expectedByVersion: expected,
					existingVersions: new Set(["1.162"]),
					initialPrompt: "draft",
					callModel: async () => {
						calls++;
						return JSON.stringify({ versions: [] });
					},
				}),
			/3 回失敗/,
		);
		assert.equal(calls, 3);
	});
});
