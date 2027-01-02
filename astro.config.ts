// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { satteri } from "@astrojs/markdown-satteri";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { cloudflare } from "./src/cloudflare";
import { finds } from "./src/finds";
import { fonts } from "./src/fonts";
import { apart, rootOf, shown, written } from "./src/languages";
import { links } from "./src/links";
import { locales as texts } from "./src/locales";
import { parts } from "./src/parts";
import { breaks } from "./src/phrases";
import { searched } from "./src/sections";
import { sentences } from "./src/sentences";
import { setup } from "./src/setup";

/** For the sitemap, which then says of each page in which languages it is, too. */
const locales = Object.fromEntries(shown().map(({ id }) => [rootOf(id).slice(1, -1) || id, id]));

export default defineConfig({
	site: "https://gasho.app",
	trailingSlash: "always",
	integrations: [
		texts(),
		sentences(),
		cloudflare(),
		sitemap(Object.keys(locales).length > 1 ? { i18n: { defaultLocale: written, locales } } : {}),
		searched(),
		finds(),
		breaks(),
		links(),
		setup(),
		parts(),
		fonts(),
	],
	// The pictures of the authors. The build copies them, so that visitors' browsers do not ask GitHub.
	image: { domains: ["avatars.githubusercontent.com"] },
	// For docs/, whose links and tables GitHub shows as they are.
	markdown: {
		shikiConfig: { theme: "css-variables" },
		processor: satteri({
			features: { smartPunctuation: false },
			hastPlugins: [
				{
					name: "docs",
					element: [
						{
							filter: ["a"],
							visit(node, ctx) {
								// As the code writes them, without the language: middleware.ts puts in that of the page. But not in the
								// address of a file, "/en/llms.txt".
								const href = String(node.properties.href)
									.replace(/^https:\/\/gasho\.app(\/[^#]*)/, (_, path) =>
										path.endsWith("/") ? apart(path).path : path,
									)
									.replace(/^(?:\.\.\/)?([a-z-]+)\.md/, "/docs/$1/")
									.replace("/docs/getting-started/", "/docs/");
								ctx.setProperty(node, "href", href);
							},
						},
						{
							// The others do not break within a line. 28 letters fit the narrowest phone.
							filter: ["code"],
							visit(node, ctx) {
								if (ctx.textContent(node).length > 28) ctx.setProperty(node, "className", ["long"]);
							},
						},
						{
							filter: ["table"],
							visit(node, ctx) {
								// A phone shows the cells of a row one under another. From three on, each says its column.
								const elements = (parent = node) => parent.children.filter((child) => child.type === "element");
								const [head, body] = elements();
								const names = elements(elements(head)[0]).map((name) => ctx.textContent(name));
								const answers = elements(body).flatMap((row) => elements(row).slice(1));
								const marks = answers.every((cell) => /^[○✓×]$/.test(ctx.textContent(cell)));
								for (const cell of answers)
									if (ctx.textContent(cell) === "×") ctx.setProperty(cell, "className", ["no"]);
								if (names.length > 2) {
									for (const row of elements(body)) {
										for (const [column, cell] of elements(row).entries()) {
											if (column > 0) ctx.setProperty(cell, "dataLabel", names[column]);
										}
									}
								}
								// A wide one scrolls by itself, also with the keys.
								ctx.wrapNode(node, {
									type: "element",
									tagName: "div",
									properties: { className: marks ? ["scroll", "marks"] : ["scroll"], tabIndex: 0 },
									children: [],
								});
							},
						},
					],
				},
			],
		}),
	},
});
