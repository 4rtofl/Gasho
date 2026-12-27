// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { readFileSync, renameSync, rmdirSync, writeFileSync } from "node:fs";
import type { AstroIntegration } from "astro";
import { leads } from "./docs.ts";
import { addressOf, fileOf, rootOf, shown, written } from "./languages.ts";

/** Gives the other languages what Cloudflare serves: their page for an address without one, and public/_redirects. */
export const cloudflare = (): AstroIntegration => ({
	name: "cloudflare",
	hooks: {
		"astro:build:done": ({ dir }) => {
			const others = shown().filter(({ id }) => id !== written);
			const redirects = new URL("_redirects", dir);
			const lines = readFileSync(redirects, "utf8").matchAll(/^(\/\S*)( +)(\/\S*)(.*)$/gm);
			const all = [...lines].flatMap(([, from = "", space, to = "", status]) =>
				others.map(({ id }) => {
					const [path = "", heading] = to.split("#");
					const there = leads(path, heading, id);
					return `${addressOf(id, from)}${space}${there.path}${there.slug && `#${there.slug}`}${status}`;
				}),
			);
			if (all.length > 0) writeFileSync(redirects, `${all.join("\n")}\n`, { flag: "a" });
			for (const { id } of others) {
				// Astro writes only the first one, /404, to the file that is looked for.
				const lost = `${rootOf(id).slice(1)}404/`;
				renameSync(new URL(`${lost}index.html`, dir), new URL(fileOf(lost), dir));
				rmdirSync(new URL(lost, dir));
			}
		},
	},
});
