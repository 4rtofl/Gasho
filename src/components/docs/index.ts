// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { partsOf } from "../../docs.ts";
import { addressOf, docFile, inLanguage, language } from "../../languages.ts";
import { joined } from "../../sections.ts";
import { inOther } from "../../texts.ts";
import { questions as faq, plain as html } from "../faq/questions.ts";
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
	/** The language that it is in, where that is not the one of the search. */
	lang?: string;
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

export async function parts(): Promise<Part[]> {
	const { id: now } = language();
	const pages = (await docs())
		.flatMap((group) => group.docs)
		.flatMap(({ file, id, title, href }) => {
			// One that is not translated yet can be found by its code, and by what is not a word: "gasho-plugin.json".
			const other = id !== now;
			return partsOf(docFile(id, file)).map(({ depth, slug, heading, source }) => ({
				href: addressOf(id, depth === 1 ? href : `${href}#${slug}`),
				page: other ? `${title}${inOther(id)}` : title,
				...(depth > 1 && { heading: heading.replaceAll("`", "") }),
				text: inLanguage(id, () => joined(plain(source.replace(/^.*/, "")))),
				...(other && { lang: id }),
			}));
		});
	const questions = faq().map(({ id, q, a }) => ({
		href: addressOf(now, `/faq/#${id}`),
		page: site().faq.label,
		heading: q,
		text: html(a.join(" ")),
	}));
	return [...pages, ...questions];
}
