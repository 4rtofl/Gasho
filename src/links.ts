// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { existsSync, readFileSync } from "node:fs";
import type { AstroIntegration } from "astro";

/** Stops the build when a link leads to a page, a file or a heading the site does not have: docs/ is full of them. */
export const links = (): AstroIntegration => ({
	name: "links",
	hooks: {
		"astro:build:done": ({ dir, pages }) => {
			const built = new Map(
				pages.map(({ pathname }) => {
					const html = readFileSync(new URL(pathname === "404/" ? "404.html" : `${pathname}index.html`, dir), "utf8");
					const values = (name: string) =>
						[...html.matchAll(RegExp(`\\s${name}="([^"]*)"`, "g"))].map((m) => m[1] ?? "");
					// The picture that a link to the page is shown with.
					const image = /property="og:image" content="([^"]*)"/.exec(html)?.[1];
					return [
						`/${pathname}`,
						{ ids: values("id"), hrefs: new Set([...values("href"), ...(image ? [image] : [])]) },
					];
				}),
			);
			const broken = [...built].flatMap(([path, { hrefs }]) =>
				[...hrefs]
					.filter((href) => {
						const url = new URL(href, `https://gasho.app${path}`);
						if (url.host !== "gasho.app") return false;
						const page = built.get(url.pathname);
						if (!page) return !existsSync(new URL(`.${url.pathname}`, dir));
						return url.hash !== "" && !page.ids.includes(decodeURIComponent(url.hash.slice(1)));
					})
					.map((href) => `${path} → ${decodeURIComponent(href)}`),
			);
			if (broken.length > 0) throw new Error(`These links lead nowhere:\n${broken.join("\n")}`);
		},
	},
});
