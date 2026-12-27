// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { defineMiddleware } from "astro:middleware";
import { leads } from "./docs.ts";
import { apart, inLanguage, language, written } from "./languages.ts";
import { inOther } from "./texts.ts";

/**
 * The links of a page to the others of the site, and to its own headings, at their addresses in its language: the code
 * and the texts of every language have the Japanese ones, "/faq/". Where the language has no such page, the link says
 * which one that page is in. What has an `hreflang` leads to a language by itself (LanguageMenu.astro).
 */
const linked = (html: string, here: string) =>
	html.replace(
		/(<a\b(?![^>]*\shreflang=)[^>]*?\shref=")(\/(?:[^"#]*\/)?)?(?:#([^"]+))?("[^>]*)>(.*?)<\/a>/gs,
		(whole, open, asked, heading, rest, inside) => {
			if (!asked && !heading) return whole;
			const { id, path, slug } = leads(asked ?? here, heading);
			const at = open + (asked ? path : "") + (slug && `#${slug}`) + rest;
			if (id === language().id) return `${at}>${inside}</a>`;
			// Before the arrow at its end.
			const icon = inside.lastIndexOf("<svg");
			const end = icon > 0 && inside.trimEnd().endsWith("</svg>") ? icon : inside.length;
			const said = `${inside.slice(0, end)} <small>${inOther(id)}</small>${inside.slice(end)}`;
			return `${at} hreflang="${id}">${said}</a>`;
		},
	);

/** Draws every page in the language of its address. */
export const onRequest = defineMiddleware(({ url }, next) => {
	const { id, path } = apart(url.pathname);
	return inLanguage(id, async () => {
		const response = await next();
		if (!response.headers.get("content-type")?.startsWith("text/html")) return response;
		// All of it is drawn here, while the language is known.
		const html = await response.text();
		return new Response(language().id === written ? html : linked(html, path), response);
	});
});
