// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { AsyncLocalStorage } from "node:async_hooks";
import { existsSync, readFileSync } from "node:fs";

/** One of src/locales/languages.json. Its texts are in the folder of its id. */
export interface Language {
	/** As BCP 47 has it, "pt-BR". The addresses have it in small letters. */
	id: string;
	/** What it calls itself, and what it is called in Japanese and in English: all of them can be searched for. */
	name: string;
	japanese: string;
	english: string;
	direction: "ltr" | "rtl";
	/** Its pages are on the site. Then none of its texts may be missing, or older than the Japanese one (locales.ts). */
	published: boolean;
	/** The fonts that the systems have for its letters, where those of the site do not have them. */
	fonts?: string[];
}

/** The language that the site is written in. The others are translated from it. */
export const written = "ja";

/** All that the site is to have, by their own names. The path is from the root of the repository, where npm runs everything. */
export const languages: readonly Language[] = JSON.parse(readFileSync("src/locales/languages.json", "utf8"));

/** The ones that have pages: those that are published, and to look at them before, `LANGUAGES=en,de npm run build`, or `all`. */
export const shown = () => {
	const { LANGUAGES = "" } = process.env;
	const asked = LANGUAGES.split(",");
	const isAsked = (id: string) => asked.includes(id) || (LANGUAGES === "all" && existsSync(`src/locales/${id}/`));
	return languages.filter(({ id, published }) => published || isAsked(id));
};

const find = (id: string) => {
	const found = languages.find((language) => language.id === id);
	if (!found) throw new Error(`src/locales/languages.json に、言語 ${id} がありません`);
	return found;
};

const drawn = new AsyncLocalStorage<Language>();
/** Does something in a language: what reads a text in it, also later on, gets it in this one. middleware.ts draws the pages so. */
export const inLanguage = <T>(id: string, does: () => T) => drawn.run(find(id), does);
/** The same for a function, whatever it is given: it does it in Japanese. The checks of the build look at the Japanese texts. */
export const inWritten =
	<Given extends unknown[], T>(does: (...given: Given) => T) =>
	(...given: Given) =>
		inLanguage(written, () => does(...given));
/** The language of the page that is being drawn. */
export const language = () => {
	const now = drawn.getStore();
	// It would be in the first language that is drawn, on the pages of all of them.
	if (!now)
		throw new Error(
			"文は、ページを描いている間にだけ読めます。ファイルの一番外側で text() や html() を呼んでいる所を、関数の中に移します",
		);
	return now;
};

/** The file that a page is written to, by its address in the build: "404/" is 404.html, which the server looks for. */
export const fileOf = (pathname: string) =>
	/(?:^|\/)404\/$/.test(pathname) ? `${pathname.slice(0, -1)}.html` : `${pathname}index.html`;

/** What has texts in it, made once for every language, when the first of its pages asks. The types keep what is written there. */
export function perLanguage<const Value>(make: () => Value) {
	const made = new Map<string, Value>();
	return () => {
		const { id } = language();
		const value = made.get(id) ?? make();
		made.set(id, value);
		return value;
	};
}

/** Where the pages of a language start: "/en/", and "/" for Japanese. */
export const rootOf = (id: string) => (id === written ? "/" : `/${id.toLowerCase()}/`);
/** Where a language has a page: "/en/faq/" for "/faq/". */
export const addressOf = (id: string, path: string) => rootOf(id) + path.slice(1);
/** The language of an address, and the address without it: "/en/faq/" is "/faq/" in English. */
export function apart(path: string) {
	const { id = written } = languages.find(({ id }) => id !== written && path.startsWith(rootOf(id))) ?? {};
	return { id, path: `/${path.slice(rootOf(id).length)}` };
}

/** `getStaticPaths` of a page that every language has: the paths, asked for in each. src/pages/[...lang]/ has these pages. */
export const everyLanguage =
	<Path extends { params: Record<string, string | undefined> }>(paths: () => Path[] | Promise<Path[]>) =>
	async () => {
		const all = shown().map(async ({ id }) => {
			const lang = id === written ? undefined : rootOf(id).slice(1, -1);
			return (await inLanguage(id, paths)).map((path) => ({ ...path, params: { ...path.params, lang } }));
		});
		return (await Promise.all(all)).flat();
	};

/** The page of docs/ at an address: "usage" at "/docs/usage/", and as it is written at "/docs/usage.md". The first is at "/docs/". */
export const docAt = (path: string) => {
	const at = /^\/docs\/(?:([\w-]+)(?:\/|\.md))?$/.exec(path);
	return at && (at[1] ?? "getting-started");
};
/** Its file. The Japanese ones are right in docs/, where links from elsewhere lead. */
export const docFile = (id: string, name: string) => `docs/${id === written ? "" : `${id}/`}${name}.md`;
/** Whether a language has a page. The one of another design is in Japanese alone, and of docs/ those that are translated. */
export function has(id: string, path: string) {
	if (id === written) return true;
	const doc = docAt(path);
	return path !== "/gasho/" && (!doc || existsSync(docFile(id, doc)));
}
/** The languages that have a page, or none for /404/: it is served at the addresses that have no page. */
export const having = (path: string) => shown().filter(({ id }) => path !== "/404/" && has(id, path));
/** The language to read a page in: this one, where it has the page, or else English, or else Japanese. */
export const nearest = (path: string, id = language().id) =>
	[id, "en"].find((id) => has(id, path) && shown().some((language) => language.id === id)) ?? written;

/** The fonts of the system for the letters of a language, as CSS names them. */
export const systemFonts = ({ fonts = [] }: Language) => [...fonts.map((name) => `"${name}"`), "system-ui"].join(", ");
