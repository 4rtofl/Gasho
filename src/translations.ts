// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * `npm run translations`: writes down which Japanese text each translation is of (translated-from.txt), and prints how
 * far each language is. `npm run translations en` prints the texts that are left, too. Where a Japanese text changed and
 * its translation is still right, `npm run translations -- --still-fits faq-os-answer` says so.
 */

import { existsSync } from "node:fs";
import { parseArgs } from "node:util";
import { languages, written } from "./languages.ts";
import { progress } from "./locales.ts";

const { values, positionals } = parseArgs({
	allowPositionals: true,
	options: { "still-fits": { type: "string", multiple: true } },
});
const others = languages.filter(({ id }) => id !== written);
const unknown = positionals.find((asked) => !others.some(({ id }) => id === asked));
if (unknown) throw new Error(`訳す言語に ${unknown} はありません（src/locales/languages.json）`);

const begun = others.filter(({ id }) => existsSync(`src/locales/${id}/`));
if (begun.length === 0) console.log("訳がまだありません。src/locales/en/ のようなフォルダーを作り、文を書きます");
for (const { id: language, japanese, published } of begun) {
	const named = positionals.includes(language);
	if (positionals.length > 0 && !named) continue;
	const { all, missing, old, write } = progress(language, values["still-fits"]);
	write();
	if (named) for (const { id, at, source } of missing) console.log(`${id}（${at}）\n  ${source}`);
	for (const { from, to } of old) {
		console.log(`\n${from.id} の日本語が、訳したあとに変わっています`);
		console.log(`  今の日本語：${from.source}（${from.at}）\n  今の訳　　：${to.source}（${to.at}）`);
	}
	const counts = `訳のある文 ${all - missing.length}・訳の無い文 ${missing.length}・日本語が変わった文 ${old.length}`;
	console.log(`${language}（${japanese}${published ? "" : "、公開していない"}）：${counts}`);
	if (missing.length + old.length > 0) process.exitCode = 1;
}
