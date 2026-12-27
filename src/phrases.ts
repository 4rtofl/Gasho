// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { readFileSync, writeFileSync } from "node:fs";
import type { AstroIntegration } from "astro";
import { apart, fileOf, inWritten, language, written } from "./languages.ts";

const words = new Intl.Segmenter("ja", { granularity: "word" });
/** What ends a phrase, unless what follows belongs to it too. */
const ends = /^(?:を|は|が|に|で|と|も|の|へ|や|から|まで|より|ので|これまで|それぞれ|[、。・」）：])$/;
const goesOn = /^[ぁ-ん、。・」）：！？\s]/;
/** After a comma or the end of a sentence, only what cannot begin a line. */
const closes = /^[、。・」）：！？\s]/;
/** What a number is of: "1 台". */
const counters = /^(?:つ|人|個|件|台|枚|行|回|度|本|体|字|秒|分|時間|日|章|種類)/;

/** Marks where a Japanese text may break. In the other languages, the browsers know. */
export const phrases = (text: string) => {
	if (language().id !== written) return text;
	const all = [...words.segment(text)].map(({ segment }) => segment);
	return all
		.map((word, i) => {
			const next = all[i + 1];
			// "Claude Code の": a line does not start with a particle, nor with what the number before it is of.
			if (word === " ") {
				const counted = /^\d+$/.test(all[i - 1] ?? "") && counters.test(next ?? "");
				return next && (counted || /^[ぁ-ん]/.test(next)) ? "&nbsp;" : word;
			}
			return next && (next === "（" || (ends.test(word) && !(/^[、。]$/.test(word) ? closes : goesOn).test(next)))
				? `${word}<wbr>`
				: word;
		})
		.join("");
};

/** The words, with the end of a verb that is cut off it put back: "確か" "め", "使" "え". */
const cut = (text: string) =>
	[...words.segment(text)].reduce<string[]>((all, { segment }) => {
		const before = all.at(-1) ?? "";
		if (/^[えけせねめれげべきしちみりぎびわらろま]$/.test(segment) && /[\p{sc=Han}ぁ-ん]$/u.test(before))
			all[all.length - 1] = before + segment;
		else all.push(segment);
		return all;
	}, []);

/** What belongs to the word before it: "作業中", "落ちるたび". */
const joined =
	/^(?:中|後|前|用|側|先|化|たび|とき|こと|もの|ところ|ため|まま|だけ|ほど|など|ごと|ずつ|でも|しか|あいだ|よう|なら|かも|どおり|とおり)$/;
/** What a line does not start with: a space, a particle, "ています", or the end of a word: "出続けます", "使えない", "かまいません", "置き換え". */
const follows = (word: string, before: string) =>
	(joined.test(word) && /[\p{L}]$/u.test(before)) ||
	/^(?:\s|(?:を|は|が|に|で|と|も|の|へ|や|か|て|から|まで|より|ので)$|て)/.test(word) ||
	(/^[ぁ-ん]/.test(word) && /[\p{sc=Han}\s]$/u.test(before)) ||
	(/^な(?:い|く|かっ|けれ)/.test(word) &&
		/[ぁ-ん]$/.test(before) &&
		!/^(?:は|が|も|に|で|と|を|の|しか)$/.test(before)) ||
	(/^[込換替直合付]/.test(word) && /.[いきしちみりぎびえけせめれげべ]$/.test(before)) ||
	before === "かま" ||
	(before === "つ" && word.startsWith("なが")) ||
	(/^\p{sc=Han}/u.test(word) && /^\p{sc=Han}$/u.test(before));
/** The end of a text, that goes to the next line together: so that no line is only "す。". */
export const end = (text: string) => {
	const all = cut(text);
	const taken: string[] = [];
	const letters = () => taken.join("").match(/[\p{L}\p{N}]/gu)?.length ?? 0;
	/** In the middle of a name, "gasho-daemon", which stays whole. */
	const named = () => taken[0] === "-" || (all.at(-1) === "-" && /^[a-z]/i.test(taken[0] ?? ""));
	/** "この端末": what points at the word after it stays with it. */
	const points = () => /^(?:この|その|あの|どの)$/.test(all.at(-1) ?? "");
	while (all.length > 0 && (named() || points() || letters() < 4 || follows(taken[0] ?? "", all.at(-1) ?? ""))) {
		const inside = named();
		const word = all.pop() ?? "";
		if (!inside && letters() > 2 && letters() + word.length > 12) break;
		taken.unshift(word);
	}
	return taken.join("").trimStart();
};
/** The last text in what holds a sentence, also when it is of a link. */
const lasts =
	/(?<=>)((?:[^<>]|<wbr>){2,})((?:<\/a>。?)?(?:<\/(?:p|dd|dt|li|td|th|h[1-4]|small|figcaption)>|<\/div><\/td>))/g;
/** Keeps the end of a text in one line. The text stays one box, for what lays its texts out side by side (a flex or a grid). */
const keep = (text: string) => {
	const said = text.slice(Math.max(text.lastIndexOf(";"), text.lastIndexOf(">")) + 1).trimEnd();
	const last = end(said);
	const at = text.lastIndexOf(last);
	const whole = `<span class="last-word">${text.slice(at)}</span>`;
	return last === "" ? text : at === 0 ? whole : `<span>${text.slice(0, at)}${whole}</span>`;
};

/** A text that may break. */
const breaking = /(?<=>)(?:[^<>]|<wbr>)*<wbr>(?:[^<>]|<wbr>)*(?=<(?!wbr)|$)/g;
/** What has `data-phrases`. No element of the same name is in it. */
const marked = /(<(\w+)\b[^>]* data-phrases\b[^>]*>)(.*?)(<\/\2>)/gs;
/** Firefox takes a <wbr> for an item of its own where the texts are laid out side by side: in a box, a text is one item. */
const boxed = (html: string) =>
	html.replace(
		marked,
		(_, open, _name, inside: string, close) => open + inside.replace(breaking, "<span>$&</span>") + close,
	);
/** On the top page, a text of any element may break. What `keep` has put in a box needs no other. */
const allBoxed = (html: string) =>
	html.replace(breaking, (text, at: number) => (html.startsWith("<span>", at - 6) ? text : `<span>${text}</span>`));

/** What is not a sentence, a tag, or a text. */
const pieces = /<(pre|code|script|style|svg|title)\b.*?<\/\1>|<[^>]*>|[^<]+/gs;
/** A number stays in the line of what it is of: "6 時間おき", "32 MB", "手順 3", "Ubuntu 22.04". And a name in that of its "版": "Web 版". */
const units =
	/(?<=(?<![\w.])\d+(?:[.,]\d+)*) (?=つ|人|個|件|台|枚|番|行|回|度|本|体|字|文字|秒|分|時間|日|週|か月|月|年|章|種類|段階|か所|ページ|ms|[KMG]B)|(?<=手順|Ubuntu|Debian) (?=\d)|(?<=[A-Za-z]) (?=版)/g;
const counted = (html: string) =>
	html.replace(pieces, (piece) => (piece.startsWith("<") ? piece : piece.replace(units, "\u00a0")));
/** The words in the middle of which Chrome's phrases end: "バージ" / "ョン", "方" / "法". And our names, which any browser breaks after the hyphen. */
const split =
	/gasho-(?:daemon|hub|senju|web)|ssh-agent|4rna-y|バージョン|バックグラウンド|方法|方式|部分|日時|[上下]書き|切り替え|割り当て|問い合わせ|見た目|一昨日|「はい」|（[\d.]+ で公開）/g;
const whole = (word: string) => `<span class="one-word">${word}</span>`;
/** What has a hyphen in a line of code, "gasho-daemon", "--resume", which browsers break after it, and what is to be filled in: "<登録コード>". A long path still breaks. */
const names =
	/(?<![\w.~/&;-])[\w.~/-]*-[\w.~/-]*(?![\w.~/-])|&(?:lt|#x3C);[^&<]{1,14}&(?:gt|#x3E);|&(?:lt|#x3C);[^&<>]{1,14}>/g;
/** Keeps them in one line. The text stays one box, as in `keep`. */
const unbroken = (html: string) =>
	html.replace(pieces, (piece) => {
		if (/^<code\b/.test(piece))
			return piece.replace(/(?<=>)[^<]+/g, (code) =>
				code.replace(names, (name) => (name.length > 1 && name.length <= 28 ? whole(name) : name)),
			);
		if (piece.startsWith("<")) return piece;
		const text = piece.replace(split, (word) => whole(word));
		return text === piece ? piece : `<span>${text}</span>`;
	});
/** A line may start with an option: "、--json を付けると". Browsers do not break before a hyphen. */
const options = (html: string) => html.replace(/(?<=[、。])(?=<code\b[^>]*>-)/g, "<wbr>");
/** In a table of the Docs, code and the marks around it: on a phone each is a box, and a line could start with the "、" after one. */
const marks = (html: string) =>
	html.replace(/<td\b.*?<\/td>/gs, (cell) =>
		cell.replace(/[（「]?<code\b[^>]*>[^<]*<\/code>[、。・）」]+/g, '<span class="with-mark">$&</span>'),
	);

/**
 * Marks where the headings, and what has `data-phrases`, may break, for Safari and Firefox, which break Japanese in the middle of a word
 * (global.css). Chrome finds the phrases by itself. On the top page the other texts, which are short, too (index.astro).
 */
export const breaks = (): AstroIntegration => ({
	name: "breaks",
	hooks: {
		"astro:build:done": inWritten(({ dir, pages }) => {
			for (const { pathname } of pages) {
				if (apart(`/${pathname}`).id !== written) continue;
				const file = new URL(fileOf(pathname), dir);
				const texts =
					pathname === ""
						? /(<(h[1-4]|th|dt|p|li|dd|b|\w+(?=[^>]* data-phrases))\b[^>]*>)(.*?)(<\/\2>)/gs
						: /(<(h[1-4]|th|dt|\w+(?=[^>]* data-phrases))\b[^>]*>)(.*?)(<\/\2>)/gs;
				const page = readFileSync(file, "utf8");
				const html = (pathname.startsWith("docs/") ? marks(page) : page).replace(
					texts,
					(_, open, _name, inside: string, close) =>
						open +
						inside.replace(/<svg.*?<\/svg>|<[^>]*>|[^<]+/gs, (part) => (part.startsWith("<") ? part : phrases(part))) +
						close,
				);
				const kept = html.replace(lasts, (_, text: string, close) => keep(text) + close);
				writeFileSync(file, options(unbroken(counted(pathname === "" ? allBoxed(kept) : boxed(kept)))));
			}
		}),
	},
});
