// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { existsSync, readFileSync } from "node:fs";
import type { AstroIntegration } from "astro";
import { apart, fileOf } from "./languages.ts";

/** Every page that the site has had. */
const published: string[] =
	readFileSync(new URL("data/published.txt", import.meta.url), "utf8").match(/^\/.*$/gm) ?? [];

/**
 * Stops the build when a link leads to a page, a file or a heading the site does not have: docs/ is full of them. So too
 * when a page is gone that others may have a link to, and nothing leads on from there.
 */
export const links = (): AstroIntegration => ({
	name: "links",
	hooks: {
		"astro:build:done": ({ dir, pages }) => {
			const built = new Map(
				pages.map(({ pathname }) => {
					const html = readFileSync(new URL(fileOf(pathname), dir), "utf8");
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
			const lost = (href: string, from = "/") => {
				const url = new URL(href, `https://gasho.app${from}`);
				if (url.host !== "gasho.app") return false;
				const page = built.get(url.pathname);
				if (!page) return !existsSync(new URL(`.${url.pathname}`, dir));
				return url.hash !== "" && !page.ids.includes(decodeURIComponent(url.hash.slice(1)));
			};
			const broken = [...built].flatMap(([path, { hrefs }]) =>
				[...hrefs].filter((href) => lost(href, path)).map((href) => `${path} → ${decodeURIComponent(href)}`),
			);
			// Where pages that are gone lead to.
			const redirects = new Map(
				[...readFileSync(new URL("_redirects", dir), "utf8").matchAll(/^(\/\S*)\s+(\S+)/gm)].map(
					([, from = "", to = ""]) => [from, to],
				),
			);
			for (const [from, to] of redirects)
				if (lost(to)) broken.push(`public/_redirects: ${from} → ${decodeURIComponent(to)}`);
			if (broken.length > 0) throw new Error(`These links lead nowhere:\n${broken.join("\n")}`);

			// Cloudflare leads on from "/faq" to "/faq/" only while there is a page.
			const gone = published
				.filter((path) => lost(path))
				.flatMap((path) => [...new Set([path.replace(/\/$/, ""), path])])
				.filter((path) => !redirects.has(path));
			if (gone.length > 0)
				throw new Error(
					`公開していたページがなくなっています。public/_redirects に、代わりのページを書きます：\n${gone
						.map((path) => `${path} /代わりのページ/ 301`)
						.join("\n")}`,
				);
			const unlisted = [...built.keys()].filter((path) => {
				const { path: japanese } = apart(path);
				return japanese !== "/404/" && !published.includes(japanese);
			});
			if (unlisted.length > 0)
				throw new Error(`新しいページがあります。src/data/published.txt に足します：\n${unlisted.join("\n")}`);
		},
	},
});
