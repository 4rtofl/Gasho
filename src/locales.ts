// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { globSync, readFileSync } from "node:fs";
import { basename } from "node:path";
import { type BaseNode, parse, type TextElement, type VariableReference, Visitor } from "@fluent/syntax/esm/index.js";
import type { AstroIntegration } from "astro";
import { files, known, languages, written } from "./texts.ts";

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

/**
 * What has Japanese of its own: what builds and checks the site, with its messages and the values of facts.ts, the words
 * for the search, the catalog as the app has it, and the page of another design.
 */
const own = /^src\/(?:[\w.]+|components\/docs\/search|components\/plugins\/catalog|pages\/gasho)\.(?:ts|astro)$/;

/** The lines of code that have a text in them. Comments, errors, and links to a heading of docs/ may have Japanese. */
const saying = (code: string) =>
	code
		.replace(/\/\*.*?\*\/|<!--.*?-->/gs, (comment) => comment.replace(/[^\n]/g, ""))
		.replace(/(?<=^|\s)\/\/.*$|\bError\(.*$|"(?:\/docs\/[^"#]*)?#[^"]*"/gm, "")
		.split("\n")
		.flatMap((line, index) => (/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(line) ? index + 1 : []));

/** What is wrong with the texts: where to go, and what to do there. A text that is not translated yet is not. */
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

	for (const language of languages.filter((language) => language !== written)) {
		const others = read(language);
		wrong.push(...others.wrong);
		for (const { id, at, values } of others.texts.values()) {
			const from = texts.get(id);
			const more = values.filter((name) => !from?.values.includes(name) && !(name in known));
			if (!from) wrong.push(`${at}  ${id} は src/locales/${written}/ にありません。名前を直すか、消します`);
			else if (more.length > 0) wrong.push(`${at}  ${id} の { $${more[0]} } は、${from.at} の文にありません`);
		}
	}
	return wrong;
}

/** For text() and html(): each identifier, with the values that its text has to be given. */
const types = () => {
	const lines = [...read(written).texts.values()].map(({ id, values }) => {
		const given = values.filter((name) => !(name in known)).map((name) => JSON.stringify(name));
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
			for (const { path } of languages.flatMap(files)) addWatchFile(new URL(path, config.root));
			const wrong = problems();
			if (wrong.length === 0) return;
			const all = `直すところが ${wrong.length} 件あります\n${wrong.join("\n")}`;
			if (command === "dev") return logger.warn(all);
			// Not in the error: Astro takes a "window" in it, as in faq-windows-answer, for the browser's, and explains that.
			logger.error(all);
			throw new Error(
				"src/locales/ の文を直して、もう一度実行してください（書き方は README の「サイトの文を編集する」）",
			);
		},
		"astro:config:done": ({ injectTypes }) => {
			injectTypes({ filename: "texts.d.ts", content: types() });
		},
	},
});
