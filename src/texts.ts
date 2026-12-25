// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { globSync, readFileSync } from "node:fs";
import { basename } from "node:path";
// Node takes the main file of the package for CommonJS, without the names in it.
import { FluentBundle, FluentResource } from "@fluent/bundle/esm/index.js";
import * as facts from "./facts.ts";

/** The language that the site is written in. The others are translated from it. */
export const written = "ja";

/** Each has a folder. The paths are from the root of the repository, where npm runs everything. */
export const languages = globSync("src/locales/*/")
	.map((folder) => basename(folder))
	.sort();

/** The files of a language. */
export const files = (language: string) =>
	globSync(`src/locales/${language}/*.ftl`)
		.sort()
		.map((path) => ({ path, source: readFileSync(path, "utf8") }));

type Value = string | number;

/**
 * What every text may name without being given it: `{ $sleepMinutes }` of facts.ts, and `{ $editionLater }` of its
 * `edition`. Numbers get their commas from Fluent. A port has none, so it goes as a text.
 */
export const known: Record<string, Value> = Object.fromEntries([
	...Object.entries(facts).flatMap(([name, value]) =>
		typeof value === "number" || typeof value === "string"
			? [[name, name.endsWith("Port") ? String(value) : value]]
			: [],
	),
	...Object.entries(facts.edition).map(([name, value]) => [
		`edition${name.charAt(0).toUpperCase()}${name.slice(1)}`,
		value,
	]),
]);

// Not isolating: Fluent would put invisible marks around every value, for languages written from right to left.
const bundle = new FluentBundle(written, { useIsolating: false });
for (const { source } of files(written)) bundle.addResource(new FluentResource(source));

function say(id: string, values: Record<string, Value> = {}) {
	const pattern = bundle.getMessage(id)?.value;
	if (!pattern) throw new Error(`識別子 ${id} の文が src/locales/${written}/ にありません`);
	const errors: Error[] = [];
	const said = bundle.formatPattern(pattern, { ...known, ...values }, errors);
	if (errors.length > 0) throw new Error(`${id} を表示できません：${errors.map(({ message }) => message).join("、")}`);
	return said;
}

/** `Texts` has the identifiers, each with what it has to be given. locales.ts writes it from the files. */
type Given<Id extends keyof Texts> = [Texts[Id]] extends [never] ? [] : [values: Record<Texts[Id], Value>];

/** A text by its identifier. Write the identifier out: the check looks for it in the code. */
export function text<Id extends keyof Texts>(id: Id, ...given: Given<Id>) {
	const said = say(id, given[0]);
	if (/<\/?[a-z]|&[a-z]+;/.test(said))
		throw new Error(`${id} には HTML があります。html() で読み、set:html に渡します`);
	return said;
}

const letters: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };

/** One with links or other elements in it, for `set:html`. The values are not HTML. */
export function html<Id extends keyof Texts>(id: Id, ...given: Given<Id>) {
	const safe = Object.entries<Value>(given[0] ?? {}).map(([name, value]) => [
		name,
		typeof value === "string" ? value.replace(/[&<>"]/g, (letter) => letters[letter] ?? letter) : value,
	]);
	const said = say(id, Object.fromEntries(safe));
	if (/<(?!\/?[a-z])/.test(said)) throw new Error(`${id} の、タグでない < は &lt; と書きます`);
	return said;
}
