// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { globSync, readFileSync } from "node:fs";
// Node takes the main file of the package for CommonJS, without the names in it.
import { FluentBundle, FluentResource } from "@fluent/bundle/esm/index.js";
import * as facts from "./facts.ts";
import { inLanguage, language, perLanguage, written } from "./languages.ts";

/** The files of a language. */
export const files = (language: string) =>
	globSync(`src/locales/${language}/*.ftl`)
		.sort()
		.map((path) => ({ path, source: readFileSync(path, "utf8") }));

type Value = string | number;

/**
 * What every text may name without being given it: `{ $sleepMinutes }` of facts.ts, and `{ $editionLater }`, which is the
 * text `edition-later`. Numbers get their commas from Fluent. A port has none, so it goes as a text.
 */
const values: Record<string, Value> = Object.fromEntries(
	Object.entries(facts).flatMap(([name, value]) =>
		typeof value === "number" || typeof value === "string"
			? [[name, name.endsWith("Port") ? String(value) : value]]
			: [],
	),
);
const editions = { editionNow: "edition-now", editionLater: "edition-later", editionAnswer: "edition-answer" };
/**
 * What a step tells the reader to press or to look for: `{ $appRegister }` is the text `app-register`. The screens of the
 * app are in Japanese alone, so the other languages get what is on the screen as well: "Register (登録する)".
 */
const pressed = Object.fromEntries(
	[
		"app-home",
		"app-code",
		"app-register",
		"app-online",
		"app-setup-start",
		"app-setup-quick",
		"app-setup-servers",
		"app-setup-have-server",
		"app-setup-add",
		"app-setup-next",
		"app-setup-install",
		"app-setup-open",
		"app-add-repository",
		"app-clone",
		"app-trust",
		"app-terminals",
		"app-settings",
		"app-plugins",
		"app-browse",
		"app-put-in",
		"plugins-kit-settings-display",
		"plugins-kit-settings-theme",
		"app-reaction-new",
		"app-board",
		"app-board-repositories",
		"app-shell",
		"app-chat",
		"app-orchestration",
		"plugins-github-review-name",
		"plugins-github-review-make",
		"plugins-github-review-template",
		"plugins-kaimami-peek",
		"plugins-word-meaning-ask",
		"app-meeting-start",
	].map((id) => [id.replace(/-(\w)/g, (_, letter) => letter.toUpperCase()), id]),
);
export const known = new Set([...Object.keys(values), ...Object.keys(editions), ...Object.keys(pressed)]);

/** The texts of a language. */
const bundle = perLanguage(() => {
	const { id } = language();
	// Not isolating: Fluent would put invisible marks around every value, for languages written from right to left. The
	// numbers and plurals are those of English where the build does not know the language, such as Toki Pona.
	const bundle = new FluentBundle([id, "en"], { useIsolating: false });
	for (const { source } of files(id)) bundle.addResource(new FluentResource(source));
	return bundle;
});
const knownNow = perLanguage(() => ({
	...values,
	...Object.fromEntries(Object.entries(editions).map(([name, id]) => [name, format(id, values)])),
	...Object.fromEntries(Object.entries(pressed).map(([name, id]) => [name, onScreen(id)])),
}));

/** What Gasho shows, which is in Japanese alone, with that after it: "✗ Registration (✗ 登録)". */
// @until 4rtofl/Gasho.Epic#1290
export function onScreen(id: string) {
	const [here, there] = [format(id, values), inLanguage(written, () => format(id, values))];
	return here === there ? here : `${here} (${there})`;
}

function format(id: string, given: Record<string, Value>): string {
	const own = bundle();
	// Only in a language that is not published yet: the text is there in Japanese until it is translated.
	const from = own.hasMessage(id) ? own : inLanguage(written, bundle);
	const pattern = from.getMessage(id)?.value;
	if (!pattern) throw new Error(`識別子 ${id} の文が src/locales/${written}/ にありません`);
	const errors: Error[] = [];
	const said = from.formatPattern(pattern, given, errors);
	if (errors.length > 0) throw new Error(`${id} を表示できません：${errors.map(({ message }) => message).join("、")}`);
	return said;
}
const say = (id: string, given: Record<string, Value> = {}) => format(id, { ...knownNow(), ...given });

/** `Texts` has the identifiers, each with what it has to be given. locales.ts writes it from the files. */
type Given<Id extends keyof Texts> = [Texts[Id]] extends [never] ? [] : [values: Record<Texts[Id], Value>];

/** A text by its identifier. Write the identifier out: the check looks for it in the code. */
export function text<Id extends keyof Texts>(id: Id, ...given: Given<Id>) {
	const said = say(id, given[0]);
	if (/<\/?[a-z]|&[a-z]+;/.test(said))
		throw new Error(`${id} には HTML があります。html() で読み、set:html に渡します`);
	return said;
}

/** After a link to a page that is in another language: "(Japanese)". */
export const inOther = (id: string) =>
	text("common-in-language", {
		language: new Intl.DisplayNames([language().id, "en"], { type: "language" }).of(id) ?? id,
	});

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
