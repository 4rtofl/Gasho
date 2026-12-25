// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import type { APIRoute } from "astro";
import { docs } from "../components/docs/pages.ts";
import { pages } from "../components/site.ts";
import { text } from "../texts.ts";

/** What an agent asked about Gasho reads first (https://llmstxt.org). */
export const GET: APIRoute = async ({ site }) => {
	const at = (path: string) => new URL(path, site).href;
	const groups = (await docs()).map((group) => [
		`## ${group.name}`,
		group.docs.map(({ entry, title, about }) => `- [${title}](${at(`/docs/${entry.id}.md`)}): ${about}`).join("\n"),
	]);
	return new Response(
		[
			"# Gasho",
			`> ${text("llms-about")}`,
			text("llms-systems"),
			...groups.flat(),
			`## ${text("llms-pages")}`,
			[
				{ label: text("pages-download"), href: "/download/" },
				...Object.values(pages),
				{ label: text("pages-plugins"), href: "/plugins/" },
				{ label: text("pages-changelog"), href: "/changelog/" },
			]
				.map(({ label, href }) => `- [${label}](${at(href)})`)
				.join("\n"),
			`## ${text("llms-links")}`,
			[
				`- [4rtofl](https://github.com/4rtofl): ${text("llms-repositories")}`,
				`- [Issue](https://github.com/4rtofl/Gasho.Epic/issues/new/choose): ${text("llms-issues")}`,
				`- [Q&A](https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a): ${text("llms-questions")}`,
			].join("\n"),
		]
			.join("\n\n")
			.concat("\n"),
	);
};
