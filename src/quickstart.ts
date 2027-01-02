// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { readFileSync } from "node:fs";
import { docFile } from "./languages.ts";

/** Cuts a text before each line that begins so, and tells the line that each part is on. */
const cut = (text: string, begins: RegExp, line = 1) => {
	let next = line;
	return text.split(begins).map((source) => {
		const at = next;
		next += source.split("\n").length - 1;
		return { line: at, source };
	});
};

const sections = (id: string) => {
	const file = docFile(id, "getting-started");
	return { file, parts: cut(readFileSync(file, "utf8"), /^(?=##+ )/m) };
};
const stepsOf = (id: string, begins: RegExp) => {
	const { file, parts } = sections(id);
	return parts
		.filter(({ source }) => begins.test(source))
		.map(({ line, source }) => ({
			/** With its number: "2. Gasho サーバーをインストールする". */
			heading: source.slice(source.indexOf(" ") + 1, source.indexOf("\n")),
			at: `${file}:${line}`,
			source,
			/** What is typed in the terminal, block by block, with what the page says after it, up to the next one. */
			typed: cut(source, /^(?=```sh$)/m, line)
				.slice(1)
				.map(({ line, source }) => {
					const [, command = "", after = ""] = /^```sh\n(.*?)\n```\n(.*)$/s.exec(source) ?? [];
					return { at: `${file}:${line + 1}`, command, after };
				}),
		}));
};

/** The steps of docs/getting-started.md in a language that has the page: the headings with a number, and what is under them. */
export const quickStart = (id: string) => stepsOf(id, /^## \d+\. /);
/** The steps with commands alone, without the setup in the app: the headings with a number under the last part of the page. */
export const byCommand = (id: string) => stepsOf(id, /^### \d+\. /);
