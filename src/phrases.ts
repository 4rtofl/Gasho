// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { readFileSync, writeFileSync } from "node:fs";
import type { AstroIntegration } from "astro";

const words = new Intl.Segmenter("ja", { granularity: "word" });
/** What ends a phrase, unless what follows belongs to it too. */
const ends = /^(?:を|は|が|に|で|と|も|の|へ|や|から|まで|より|ので|これまで|それぞれ|[、。・」）：])$/;
const goesOn = /^[ぁ-ん、。・」）：！？\s]/;
/** What a number is of: "1 台". */
const counters = /^(?:つ|人|個|件|台|枚|行|回|度|本|体|字|秒|分|時間|日|章|種類)/;

export const phrases = (text: string) => {
	const all = [...words.segment(text)].map(({ segment }) => segment);
	return all
		.map((word, i) => {
			const next = all[i + 1];
			// "Claude Code の": a line does not start with a particle, nor with what the number before it is of.
			if (word === " ") {
				const counted = /^\d+$/.test(all[i - 1] ?? "") && counters.test(next ?? "");
				return next && (counted || /^[ぁ-ん]/.test(next)) ? "&nbsp;" : word;
			}
			return next && (next === "（" || (ends.test(word) && !goesOn.test(next))) ? `${word}<wbr>` : word;
		})
		.join("");
};

/**
 * Marks where the headings, and what has `data-phrases`, may break, for Safari and Firefox, which break Japanese in the middle of a word
 * (global.css). Chrome finds the phrases by itself. On the top page the other texts, which are short, too (index.astro).
 */
export const breaks = (): AstroIntegration => ({
	name: "breaks",
	hooks: {
		"astro:build:done": ({ dir, pages }) => {
			for (const { pathname } of pages) {
				const file = new URL(pathname === "404/" ? "404.html" : `${pathname}index.html`, dir);
				const texts =
					pathname === ""
						? /(<(h[1-4]|th|dt|p|li|dd|b|\w+(?=[^>]* data-phrases))\b[^>]*>)(.*?)(<\/\2>)/gs
						: /(<(h[1-4]|th|dt|\w+(?=[^>]* data-phrases))\b[^>]*>)(.*?)(<\/\2>)/gs;
				const html = readFileSync(file, "utf8").replace(
					texts,
					(_, open, _name, inside: string, close) =>
						open +
						inside.replace(/<svg.*?<\/svg>|<[^>]*>|[^<]+/gs, (part) => (part.startsWith("<") ? part : phrases(part))) +
						close,
				);
				writeFileSync(file, html);
			}
		},
	},
});
