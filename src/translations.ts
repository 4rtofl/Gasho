// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** `npm run translations`: prints the texts that a language does not have yet, for each language but the written one. */

import { read } from "./locales.ts";
import { languages, written } from "./texts.ts";

const texts = [...read(written).texts.values()];
const others = languages.filter((language) => language !== written);
if (others.length === 0)
	console.log(`言語は ${written} だけです。src/locales/en/ のようなフォルダーを足すと、訳の無い文を表示します`);
for (const language of others) {
	const own = read(language).texts;
	const left = texts.filter(({ id }) => !own.has(id));
	if (left.length > 0) {
		console.log(
			`${language} に無い文\n\n${left.map(({ id, at, source }) => `${id}（${at}）\n  ${source}`).join("\n")}\n`,
		);
		process.exitCode = 1;
	}
	console.log(`${language}：訳のある文 ${texts.length - left.length}・無い文 ${left.length}`);
}
