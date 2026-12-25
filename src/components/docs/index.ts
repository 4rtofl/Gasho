// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { render } from "astro:content";
import { groups, plain as html } from "../faq/questions.ts";
import { pages as site } from "../site.ts";
import { docs } from "./pages.ts";

/** What the search looks in: a part of a page, from one heading to the next. */
export interface Part {
	href: string;
	/** The title of its page. */
	page: string;
	/** Its own heading. The first part of a page has none. */
	heading?: string;
	text: string;
}

/** The words of Markdown, without its marks. */
const plain = (markdown: string) =>
	markdown
		.replace(/<!--.*?-->/gs, "")
		.replace(/^ *```.*$/gm, "")
		.replace(/^\|[\s|:-]+\|$/gm, "")
		.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
		.replace(/\*\*|`/g, "")
		.replace(/^\s*(?:[-*>]|\d+\.)\s+/gm, "／")
		.replace(/^\| (.+) \|$/gm, (_, cells: string) => `／${cells.split(" | ").join("・")}`)
		.replace(/\s+/g, " ")
		.replace(/ ?／/g, "／")
		.replace(/^／|(?<=。)／/g, "")
		.trim();

/** The text under each heading, and before the first. A line that starts with # in a block of code is not a heading. */
function split(markdown: string) {
	const texts: string[] = [];
	let code = false;
	for (const line of markdown.split("\n")) {
		if (line.startsWith("```")) code = !code;
		if (!code && /^#{1,6} /.test(line)) texts.push("");
		else if (texts.length > 0) texts.push(`${texts.pop()}${line}\n`);
	}
	return texts;
}

export async function parts(): Promise<Part[]> {
	const pages = (await docs())
		.flatMap((group) => group.docs)
		.map(async ({ entry, title, href }) => {
			const { headings } = await render(entry);
			const texts = split(entry.body ?? "");
			if (texts.length !== headings.length)
				throw new Error(`${entry.id}: ${texts.length} texts for ${headings.length} headings`);
			return headings.map(({ depth, slug, text }, i) => ({
				href: depth === 1 ? href : `${href}#${slug}`,
				page: title,
				...(depth > 1 && { heading: text }),
				text: plain(texts[i] ?? ""),
			}));
		});
	const questions = groups.flatMap(({ questions }) =>
		questions.map(({ id, q, a }) => ({
			href: `/faq/#${id}`,
			page: site.faq.label,
			heading: q,
			text: html(a.join(" ")),
		})),
	);
	return [...(await Promise.all(pages)).flat(), ...questions];
}
