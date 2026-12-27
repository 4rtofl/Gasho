// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * `npm run translations`: writes down which Japanese text each translation is of (translated-from.txt), and prints how
 * far each language is. `npm run translations en` prints the texts that are left, too. Where a Japanese text changed and
 * its translation is still right, `npm run translations -- --still-fits faq-os-answer` says so. The pages of docs/ and
 * the lines of the change log that a language does not have are on its pages in Japanese: they hold nothing up.
 */

import { existsSync, readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { parse } from "yaml";
import { translated } from "./docs.ts";
import { languages, written } from "./languages.ts";
import { again, progress } from "./locales.ts";

const { values, positionals } = parseArgs({
	allowPositionals: true,
	options: { "still-fits": { type: "string", multiple: true } },
});
const others = languages.filter(({ id }) => id !== written);
const unknown = positionals.find((asked) => !others.some(({ id }) => id === asked));
if (unknown) throw new Error(`訳す言語に ${unknown} はありません（src/locales/languages.json）`);

type Versions = Record<string, { summary: string; added?: { text: string }[]; fixed?: { text: string }[] }>;
const versions = Object.values<Versions[string]>(parse(readFileSync("src/data/changelog.yaml", "utf8")));
const said = {
	summaries: new Set(versions.map(({ summary }) => summary)),
	changes: new Set(versions.flatMap(({ added = [], fixed = [] }) => [...added, ...fixed]).map(({ text }) => text)),
};
/** The lines of the change log that a language does not have, and those whose Japanese is not there any more. */
function changes(language: string) {
	const file = `src/locales/${language}/changelog.yaml`;
	const own: Record<string, Record<string, string>> = existsSync(file) ? parse(readFileSync(file, "utf8")) : {};
	const all = Object.entries(said).map(([kind, japanese]) => ({ kind, japanese, own: own[kind] ?? {} }));
	return {
		file,
		missing: all.flatMap(({ kind, japanese, own }) =>
			[...japanese].filter((text) => !own[text]).map((text) => ({ kind, text })),
		),
		gone: all.flatMap(({ japanese, own }) => Object.keys(own).filter((text) => !japanese.has(text))),
	};
}

const begun = others.filter(({ id }) => existsSync(`src/locales/${id}/`));
if (begun.length === 0) console.log("訳がまだありません。src/locales/en/ のようなフォルダーを作り、文を書きます");
for (const { id: language, japanese, published } of begun) {
	const named = positionals.includes(language);
	if (positionals.length > 0 && !named) continue;
	const { all, missing, old, docs, write } = progress(language, values["still-fits"]);
	write();
	if (named) for (const { id, at, source } of missing) console.log(`${id}（${at}）\n  ${source}`);
	for (const { from, to } of old) {
		console.log(`\n${from.id} の日本語が、訳したあとに変わっています`);
		console.log(`  今の日本語：${from.source}（${from.at}）\n  今の訳　　：${to.source}（${to.at}）`);
	}
	for (const what of [...docs.apart, ...docs.old.map(again)]) console.log(`\n${what}`);
	const log = changes(language);
	if (named) for (const { kind, text } of log.missing) console.log(`Change log の ${kind}\n  ${text}`);
	for (const text of log.gone)
		console.log(
			`\n${log.file} の次の日本語が、src/data/changelog.yaml にありません。合わせて直すか、消します\n  ${text}`,
		);

	const own = translated(language);
	const left = translated(written).filter((name) => !own.includes(name));
	console.log(`${language}（${japanese}${published ? "" : "、公開していない"}）`);
	console.log(
		`  文：訳のある文 ${all - missing.length}・訳の無い文 ${missing.length}・日本語が変わった文 ${old.length}`,
	);
	const pages = `訳のあるページ ${own.length}・訳の無いページ ${left.length}${left.length > 0 ? `（${left.join("・")}）` : ""}`;
	console.log(`  Docs：${pages}・直す節 ${docs.apart.length + docs.old.length}`);
	console.log(`  Change log：訳の無い文 ${log.missing.length}・日本語が変わった文 ${log.gone.length}`);
	if (missing.length + old.length + docs.apart.length + docs.old.length + log.gone.length > 0) process.exitCode = 1;
}
