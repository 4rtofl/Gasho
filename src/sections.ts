// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { readFileSync, writeFileSync } from "node:fs";
import type { AstroIntegration } from "astro";
import type { Part } from "./components/docs/index.ts";
import { pages } from "./components/site.ts";
import { addressOf, apart, having, inLanguage, language, written } from "./languages.ts";
import { text } from "./texts.ts";

const looked = () => [
	pages().agents,
	pages().screen,
	pages().how,
	pages().customize,
	{ label: text("pages-download"), href: "/download/" },
	{ label: text("pages-pricing"), href: "/pricing/" },
];
const names = () => new Map([...Object.values(pages()), ...looked()].map(({ label, href }) => [href, label]));

const alone = /^(?:br|hr|img|input|link|meta|source|wbr)$/;
/** What is said in one box, and apart from the next. */
const boxes = /^(?:p|dt|dd|th|td|li|h[1-4])$/;
const letters: Record<string, string> = { "&lt;": "<", "&gt;": ">", "&amp;": "&", "&quot;": '"', "&#39;": "'" };

const plain = (text: string) => text.replace(/&(?:lt|gt|amp|quot|#39);/g, (letter) => letters[letter] ?? letter);

/** A text to search, as the other languages set apart what is in one box and in the next. */
export const joined = (text: string) =>
	language().id === written
		? text
		: text
				.replace(/(?<=[.?!:])／/g, " ")
				.replaceAll("／", " · ")
				.replaceAll("・", ", ");

/** The sections of a page that have an id, without its pictures. */
export function sections(html: string) {
	const found: { id: string; heading: string; text: string }[] = [];
	const open: { name: string; id?: string; hidden: boolean }[] = [];
	for (const [, end, name = "", values = "", closed, text] of html.matchAll(
		/<(\/?)([a-z][a-z0-9-]*)\b((?:"[^"]*"|[^>"])*?)(\/?)>|([^<]+)/g,
	)) {
		const inside = open.at(-1);
		const section = open.findLast(({ name, id }) => name === "section" && id)?.id;
		if (text !== undefined) {
			const box = open.findLast(({ name }) => boxes.test(name))?.name;
			const part = found.find(({ id }) => id === section);
			if (!part || inside?.hidden || !box) continue;
			const words = plain(text);
			if (box === "h2") part.heading += words;
			else part.text += words;
		} else if (end) {
			const at = open.findLastIndex((element) => element.name === name);
			if (at >= 0) open.length = at;
			const part = found.find(({ id }) => id === section);
			if (!part || inside?.hidden || part.text === "") continue;
			if (/^(?:kbd|b|strong|small)$/.test(name)) part.text += " ";
			else if (boxes.test(name) && !/[。／]$/.test(part.text)) part.text += "／";
		} else if (!alone.test(name) && !closed) {
			const id = name === "section" ? /\sid="([^"]+)"/.exec(values)?.[1] : undefined;
			if (id) found.push({ id, heading: "", text: "" });
			const hidden = /^(?:svg|script|style|template|button)$/.test(name) || /\saria-hidden="true"/.test(values);
			open.push({ name, ...(id && { id }), hidden: Boolean(inside?.hidden) || hidden });
		}
	}
	return found.map(({ id, heading, text }) => ({
		id,
		heading: heading.trim(),
		text: text
			.replace(/\s+/g, " ")
			.replace(/\s*／\s*/g, "／")
			.replace(/／$/, "")
			.trim(),
	}));
}

/** Adds the pages of a language, and the sections of some, to what its search looks in. */
function add(dir: URL, pathnames: string[]) {
	const { id: now } = language();
	const file = new URL(`.${addressOf(now, "/docs/search.json")}`, dir);
	const parts: Part[] = JSON.parse(readFileSync(file, "utf8"));
	const own = pathnames.map((pathname) => apart(`/${pathname}`)).filter(({ id }) => id === now);
	// Of two that fit a search as well, the first one here comes first: by the alphabet, and not by the kind of route.
	const folder = (path: string) => path.split("/")[1] ?? "";
	for (const { path } of own.toSorted((a, b) => folder(a.path).localeCompare(folder(b.path), "en"))) {
		if (/^\/(?:$|404|gasho|docs)/.test(path)) continue;
		const href = addressOf(now, path);
		const html = readFileSync(new URL(`.${href}index.html`, dir), "utf8");
		const title = names().get(path) ?? /<title>(.*?)(?: — .*)?<\/title>/.exec(html)?.[1];
		const about = /<meta name="description" content="([^"]*)"/.exec(html)?.[1];
		if (!title || !about) throw new Error(`${href} has no title or no description`);
		parts.push({ href, page: plain(title), text: plain(about) });
		if (!looked().some((page) => page.href === path)) continue;
		for (const { id, heading, text } of sections(html)) {
			if (heading === "" || text === "") throw new Error(`${href}#${id} has no heading or no text to search`);
			parts.push({ href: `${href}#${id}`, page: plain(title), heading, text: joined(text) });
		}
	}
	writeFileSync(file, JSON.stringify(parts));
}

/** Adds the other pages to what the search of the Docs looks in, in each language that has the Docs. */
export const searched = (): AstroIntegration => ({
	name: "searched",
	hooks: {
		"astro:build:done": ({ dir, pages }) => {
			const all = pages.map(({ pathname }) => pathname);
			for (const { id } of having("/docs/")) inLanguage(id, () => add(dir, all));
		},
	},
});
