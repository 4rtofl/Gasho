// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { existsSync, globSync, readFileSync } from "node:fs";
import { basename, dirname, join, relative } from "node:path";
import Slugger from "github-slugger";
import { addressOf, docAt, docFile, language, languages, nearest, written } from "./languages.ts";

/** A part of a page of docs/: a heading, with all that is under it up to the next one. */
export interface Part {
	/** Its id, which GitHub and the site make of the heading. */
	slug: string;
	depth: number;
	heading: string;
	/** Where it is, "docs/usage.md:12". */
	at: string;
	/** As it is written, with the heading. */
	source: string;
}

export function partsOf(file: string) {
	const slugger = new Slugger();
	const parts: Part[] = [];
	let code = false;
	for (const [i, line] of readFileSync(file, "utf8").split("\n").entries()) {
		if (/^ *```/.test(line)) code = !code;
		// In a block of code, a line that starts with # is not a heading.
		const [, marks = "", heading = ""] = (!code && /^(#{1,6}) (.+)$/.exec(line)) || [];
		const last = parts.at(-1);
		if (heading) {
			const slug = slugger.slug(heading.replaceAll("`", ""));
			parts.push({ slug, depth: marks.length, heading, at: `${file}:${i + 1}`, source: line });
		} else if (last) last.source += `\n${line}`;
	}
	return parts;
}

/** The pages of docs/ that a language has. */
export const translated = (id: string) =>
	globSync(docFile(id, "*"))
		.map((path) => basename(path, ".md"))
		.sort();

/**
 * Where a link leads from the pages of a language, and the language that it is in: the code and the texts have the
 * Japanese addresses, "/docs/usage/#設定を変更する". A heading of docs/ has another name in each language, and the same place.
 */
export function leads(path: string, slug = "", id = language().id) {
	const to = nearest(path, id);
	const doc = docAt(path);
	const from =
		doc && to !== written && slug ? partsOf(docFile(written, doc)).findIndex((part) => part.slug === slug) : -1;
	const own = doc && from >= 0 ? partsOf(docFile(to, doc))[from]?.slug : undefined;
	return { id: to, path: addressOf(to, path), slug: own ?? slug };
}

/** The links between the files of docs/ that GitHub would not follow, or that leave a language that has the page. */
export function astray() {
	const files = languages.flatMap(({ id }) => translated(id).map((name) => docFile(id, name)));
	return files.flatMap((file) =>
		readFileSync(file, "utf8")
			.split("\n")
			.flatMap((line, i) =>
				[...line.matchAll(/\]\((?!https?:)([^)#]+)/g)].flatMap(([, to = ""]) => {
					const own = join(dirname(file), basename(to));
					const right = [own, join("docs", basename(to))].find((path) => existsSync(path));
					const wanted = right && relative(dirname(file), right);
					if (to === wanted) return [];
					return [`${file}:${i + 1}  リンク先の ${to} ${wanted ? `は、${wanted} と書きます` : "がありません"}`];
				}),
			),
	);
}
