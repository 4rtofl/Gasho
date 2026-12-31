// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { createHash } from "node:crypto";
import { existsSync, globSync, readFileSync, writeFileSync } from "node:fs";
import { basename } from "node:path";
import { type BaseNode, parse, type TextElement, type VariableReference, Visitor } from "@fluent/syntax/esm/index.js";
import type { AstroIntegration } from "astro";
import { astray, type Part, partsOf, translated } from "./docs.ts";
import { docFile, type Language, languages, written } from "./languages.ts";
import { files, known } from "./texts.ts";

/** A text of src/locales/, as it is written there. */
interface Text {
	id: string;
	/** Its file and line. */
	at: string;
	source: string;
	/** The names of the values in it. */
	values: string[];
	/** The Issues that make it wrong when they are closed, "4rtofl/Gasho.Epic#1565": the `@until` over it. */
	until: string[];
}

/** What is in a text. Of Fluent, it may have what the app's texts have: values, and forms that are chosen by them. */
class Parts extends Visitor {
	values = new Set<string>();
	breaks = false;
	others = false;
	override visitVariableReference({ id }: VariableReference) {
		this.values.add(id.name);
	}
	override visitTextElement({ value }: TextElement) {
		this.breaks ||= value.includes("\n");
	}
	private readonly other = () => {
		this.others = true;
	};
	override visitMessageReference = this.other;
	override visitTermReference = this.other;
	override visitFunctionReference = this.other;
	override visitAttribute = this.other;
}
const parts = (node: BaseNode) => {
	const found = new Parts();
	found.visit(node);
	return found;
};

/** The first tag that is not closed, or closes nothing. */
function loose(html: string) {
	const open: string[] = [];
	for (const [tag, end, name = ""] of html.matchAll(/<(\/?)([a-z][a-z0-9]*)\b[^>]*>/g)) {
		if (/^(?:br|img|wbr)$/.test(name)) continue;
		if (!end) open.push(name);
		else if (open.pop() !== name) return tag;
	}
	const last = open.pop();
	return last && `<${last}>`;
}

/** The texts of a language, and what is wrong with its files. */
export function read(language: string) {
	const texts = new Map<string, Text>();
	const wrong: string[] = [];
	for (const { path, source } of files(language)) {
		const line = (at = 0) => `${path}:${source.slice(0, at).split("\n").length}`;
		const begins = `${basename(path, ".ftl")}-`;
		for (const entry of parse(source, { withSpans: true }).body) {
			if (entry.type === "Junk") {
				const [why] = entry.annotations;
				const at = why?.span?.start ?? entry.span?.start;
				wrong.push(`${line(at)}  「識別子 = 文」の形で読めません（${why?.message}）`);
				continue;
			}
			if (entry.type !== "Message") {
				const said = entry.type === "Term" ? "用語（-名前）は使えません" : "@until は、文のすぐ上の行に書きます";
				if (entry.type === "Term" || entry.content?.includes("@until"))
					wrong.push(`${line(entry.span?.start)}  ${said}`);
				continue;
			}
			const id = entry.id.name;
			const at = line(entry.id.span?.start);
			const tell = (what: string) => wrong.push(`${at}  ${id} ${what}`);
			const { values, breaks, others } = parts(entry);
			const text = source.slice(entry.value?.span?.start, entry.value?.span?.end);
			const until = [...(entry.comment?.content ?? "").matchAll(/@until\b *(.*)/g)].map(([, issue = ""]) => issue);

			const before = texts.get(id);
			if (before) tell(`は ${before.at} にもあります。どちらかを消すか、名前を変えます`);
			else texts.set(id, { id, at, source: text, values: [...values], until });
			if (!id.startsWith(begins)) tell(`の名前は、ファイルの名前に合わせて ${begins} で始めます`);
			if (others) tell("で、ほかの文の参照・関数・属性は使えません。使えるのは { $値 } と、値による書き分けだけです");
			if (breaks && language === written) tell("は、途中で改行すると空白が入って表示されます。1 行で書きます");
			const tag = loose(text);
			if (tag) tell(`の ${tag} は、始まりと終わりが合っていません`);
			for (const issue of until)
				if (!/^[\w.-]+\/[\w.-]+#\d+$/.test(issue)) tell("の @until は、4rtofl/Gasho.Epic#1565 の形で書きます");
		}
	}
	return { texts, wrong };
}

/** What each translation was made from: the texts of its language, and the parts of docs/, each with the hash of the Japanese one and its own. */
const recordOf = (language: string) => `src/locales/${language}/translated-from.txt`;
const header = `# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

# Which Japanese each text here, and each part of docs/, was translated from: its identifier, and the hashes of the Japanese
# and of the translation.
# "npm run translations" writes it.
`;
const hash = ({ source }: { source: string }) =>
	createHash("sha256")
		.update(source.replace(/\s*\n\s*/g, "\n"))
		.digest("hex")
		.slice(0, 8);

interface Recorded {
	id: string;
	from: string;
	to: string;
}

/**
 * The pages of docs/ that a language has, part by part: what `progress` says of the texts. The parts of a page are the
 * same in all languages, in the same order. Where they are not, `apart` says which one is only in one of them.
 */
function pages(language: string, before: Recorded[], fit: string[]) {
	const apart: string[] = [];
	const old: { id: string; from: Part; to: Part }[] = [];
	const lines: string[] = [];
	for (const name of translated(language)) {
		const [file, own] = [docFile(written, name), docFile(language, name)];
		if (!existsSync(file)) {
			apart.push(`${own} の日本語（${file}）がありません。消すか、名前を合わせます`);
			continue;
		}
		const [from, to] = [partsOf(file), partsOf(own)];
		const known = before.filter(({ id }) => id.startsWith(`${file}#`));
		const idOf = ({ slug }: Part) => `${file}#${slug}`;
		if (from.map(({ depth }) => depth).join() !== to.map(({ depth }) => depth).join()) {
			const added = from.filter((part) => !known.some(({ id }) => id === idOf(part)));
			const gone = to.filter((part) =>
				known.some((one) => one.to === hash(part) && !from.some((other) => idOf(other) === one.id)),
			);
			apart.push(
				...(known.length > 0 ? added : []).map(({ at, heading }) => `${at}「${heading}」の訳が、${own} にありません`),
				...gone.map(({ at, heading }) => `${at}「${heading}」の日本語が、${file} にもうありません。消すか、直します`),
			);
			if (known.length === 0 || added.length + gone.length === 0)
				apart.push(`${own} の見出しの数か深さが、${file} と違います。同じ節を、同じ順に並べます`);
			lines.push(...known.map(({ id, from, to }) => `${id} ${from} ${to}`));
			continue;
		}
		for (const [i, part] of from.entries()) {
			const there = to[i];
			if (!there) continue;
			// By the translation, and not by its place: the Japanese part can have another heading or another place by now.
			const last = known.filter((one) => one.to === hash(there));
			const [first] = last;
			const left = first && !last.some((one) => one.from === hash(part)) && !fit.includes(idOf(part));
			if (left) old.push({ id: idOf(part), from: part, to: there });
			lines.push(`${idOf(part)} ${left ? first.from : hash(part)} ${hash(there)}`);
		}
	}
	return { apart, old, lines };
}

/**
 * How far a language is: the Japanese texts that it does not have, and those that changed under a translation that did
 * not. One that did change is taken to be of the Japanese of now, as are the ones named in `fit`.
 */
export function progress(language: string, fit: string[] = []) {
	const { texts } = read(written);
	const own = read(language).texts;
	const file = recordOf(language);
	const record = existsSync(file) ? readFileSync(file, "utf8") : "";
	const all = [...record.matchAll(/^([^\s#]\S*) (\w+) (\w+)$/gm)].map(([, id = "", from = "", to = ""]) => ({
		id,
		from,
		to,
	}));
	const before = new Map(all.map((one) => [one.id, one]));
	const missing: Text[] = [];
	const old: { from: Text; to: Text }[] = [];
	const lines: string[] = [];
	for (const from of texts.values()) {
		const to = own.get(from.id);
		if (!to) {
			missing.push(from);
			continue;
		}
		const last = before.get(from.id);
		const left = last?.to === hash(to) && last.from !== hash(from) && !fit.includes(from.id);
		if (left) old.push({ from, to });
		lines.push(`${from.id} ${left ? last.from : hash(from)} ${hash(to)}`);
	}
	const docs = pages(language, all, fit);
	const now = `${header}\n${[...lines, ...docs.lines].join("\n")}\n`;
	return { all: texts.size, missing, old, docs, recorded: now === record, write: () => writeFileSync(file, now) };
}

/** What to do about a part of docs/ that changed under its translation. */
export const again = ({ id, from, to }: ReturnType<typeof pages>["old"][number]) =>
	`${from.at}「${from.heading}」が、訳したあとに変わっています。${to.at}「${to.heading}」を直します。今の訳で合っていれば、npm run translations -- --still-fits '${id}'`;

/** What a published language may not have: a text without a translation, or with that of an earlier Japanese text. A page of docs/ may have none. */
function behind({ id: language, japanese }: Language) {
	const { missing, old, docs, recorded } = progress(language);
	const at = `${language}（${japanese}）`;
	const fits = "訳を直します。今の訳で合っていれば、npm run translations -- --still-fits";
	return [
		...missing.map(({ id, source }) => `${at}  ${id} の訳がありません\n    ${source}`),
		...old.map(
			({ from: { id, source }, to }) =>
				`${at}  ${id} の日本語が、訳したあとに変わっています。${fits} ${id}\n    ${source}\n    ${to.source}（${to.at}）`,
		),
		...docs.apart.map((what) => `${at}  ${what}`),
		...docs.old.map((part) => `${at}  ${again(part)}`),
		...(recorded ? [] : [`${at}  ${recordOf(language)} が古いままです。npm run translations で書き直します`]),
	];
}

/** The links of a text to the pages of the site, and to what the code gives it. A heading has another name in each language. */
const linked = (source: string) => [...source.matchAll(/\shref="(\/[^"#]*|\{[^}]*\})/g)].map(([, href]) => href).sort();
/** What is wrong with a translation. */
function* unlike(from: Text, to: Text) {
	const lost = from.values.filter((name) => !to.values.includes(name));
	const more = to.values.filter((name) => !from.values.includes(name) && !known.has(name));
	if (lost.length > 0) yield `に { $${lost[0]} } がありません。${from.at} の文にはあります`;
	if (more.length > 0) yield `の { $${more[0]} } は、${from.at} の文にありません`;
	if (linked(from.source).join() !== linked(to.source).join()) yield `のリンクが、${from.at} の文と違います`;
	if (/[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(to.source.replace(/<[^>]*>/g, "")))
		yield "に、日本語が残っています";
}

/**
 * What has Japanese of its own: what builds and checks the site, with its messages and the values of facts.ts, the words
 * for the search, and the page of another design.
 */
const own = /^src\/(?:[\w.-]+|components\/docs\/search|pages\/gasho)\.(?:ts|astro)$/;

/** The lines of code that have a text in them. Comments, errors, and links to a heading of docs/ may have Japanese. */
const saying = (code: string) =>
	code
		.replace(/\/\*.*?\*\/|<!--.*?-->/gs, (comment) => comment.replace(/[^\n]/g, ""))
		.replace(/(?<=^|\s)\/\/.*$|\bError\(.*$|"(?:\/docs\/[^"#]*)?#[^"]*"/gm, "")
		.split("\n")
		.flatMap((line, index) => (/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(line) ? index + 1 : []));

/** What is wrong with the texts: where to go, and what to do there. A language that is not published may be behind. */
export function problems() {
	const { texts, wrong } = read(written);

	const named = new Set<string>();
	for (const file of globSync("src/**/*.{ts,astro}")) {
		const code = readFileSync(file, "utf8");
		if (!own.test(file))
			for (const line of saying(code))
				wrong.push(`${file}:${line}  文がコードに書かれています。src/locales/${written}/ に移して、識別子で読みます`);
		for (const [, name = ""] of code.matchAll(/"([\w-]+)"/g)) named.add(name);
		if (!/ from "[./]+\/texts(?:\.ts)?"/.test(code)) continue;
		for (const { 1: id = "", index } of code.matchAll(/\b(?:text|html)\(\s*"([^"]*)"/g)) {
			if (texts.has(id)) continue;
			const line = code.slice(0, index).split("\n").length;
			wrong.push(`${file}:${line}  ${id} は src/locales/${written}/ にありません。名前を直すか、文を足します`);
		}
	}
	for (const { id, at } of texts.values())
		if (!named.has(id)) wrong.push(`${at}  ${id} は、どこからも読まれていません。使わない文なら消します`);

	for (const folder of globSync("src/locales/*/").map((path) => basename(path)))
		if (!languages.some(({ id }) => id === folder))
			wrong.push(`src/locales/${folder}/  src/locales/languages.json に、この言語がありません。名前を直すか、足します`);
	for (const language of languages.filter(({ id }) => id !== written)) {
		const others = read(language.id);
		wrong.push(...others.wrong);
		for (const to of others.texts.values()) {
			const from = texts.get(to.id);
			if (!from) wrong.push(`${to.at}  ${to.id} は src/locales/${written}/ にありません。名前を直すか、消します`);
			else for (const what of unlike(from, to)) wrong.push(`${to.at}  ${to.id} ${what}`);
		}
		if (language.published) wrong.push(...behind(language));
	}
	return [...wrong, ...astray()];
}

/** For text() and html(): each identifier, with the values that its text has to be given. */
const types = () => {
	const lines = [...read(written).texts.values()].map(({ id, values }) => {
		const given = values.filter((name) => !known.has(name)).map((name) => JSON.stringify(name));
		return `\t${JSON.stringify(id)}: ${given.join(" | ") || "never"};`;
	});
	return `interface Texts {\n${lines.join("\n")}\n}\n`;
};

/**
 * Gives the code the identifiers as types, and stops `npm run check` and the build where something is wrong with the
 * texts. While someone writes them (`npm run dev`), it only says so.
 */
export const locales = (): AstroIntegration => ({
	name: "locales",
	hooks: {
		"astro:config:setup": ({ command, config, addWatchFile, logger }) => {
			for (const { path } of languages.flatMap(({ id }) => files(id))) addWatchFile(new URL(path, config.root));
			const wrong = problems();
			if (wrong.length === 0) return;
			const all = `直すところが ${wrong.length} 件あります\n${wrong.join("\n")}`;
			if (command === "dev") return logger.warn(all);
			// Not in the error: Astro takes a "window" in it, as in home-free-windows, for the browser's, and explains that.
			logger.error(all);
			throw new Error(
				"src/locales/ と docs/ の文を直して、もう一度実行してください（書き方は README の「サイトの文を編集する」と「Docs を編集する」）",
			);
		},
		"astro:config:done": ({ injectTypes }) => {
			injectTypes({ filename: "texts.d.ts", content: types() });
		},
	},
});
