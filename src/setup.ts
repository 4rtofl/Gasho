// SPDX-FileCopyrightText: 2027 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { readFileSync } from "node:fs";
import type { AstroIntegration } from "astro";
import { apart, fileOf } from "./languages.ts";

/** What /download/ has to lead to on every system: the files that `releases/latest/download/` has, and the page with the others. */
const files = [
	/-darwin-arm64\.dmg$/,
	/-windows-x64\.msi$/,
	/-linux-x64\.AppImage$/,
	/\/Gasho\.GPUI\/releases\/latest$/,
];
/** What is on that page alone, as its name has the version in it. */
const packages = ["deb", "rpm"];
/** The parts of /download/ that others link to. `#installer` is of when Gasho.Installer was there, and leads to another machine. */
const parts = ["installer", "remote"];

/** The two ways of the app's setup, as its screen names them in every language of the site, and the pages that lead through each. */
const ways = {
	クイックセットアップ: ["/download/", "/docs/"],
	サーバーセットアップ: ["/download/", "/docs/daemon-setup/", "/docs/hub-setup/"],
};

/** The pages for whoever has Gasho.Installer still: its errors, and how to take away what it put in. And the list of the repositories, and what was new once. */
const past = /^\/(?:docs\/(?:troubleshooting|uninstall|development)|changelog)\//;
const installer = /.{0,20}(?:インストーラー|\binstallers?\b(?!\.json)).{0,20}/i;

/**
 * Stops the build when a page still sends someone to Gasho.Installer, which the setup in the app has taken the place of
 * (4rtofl/Gasho.Epic#2170), and when /download/ does not have a file for each system.
 */
export const setup = (): AstroIntegration => ({
	name: "setup",
	hooks: {
		"astro:build:done": ({ dir, pages }) => {
			const wrong: string[] = [];
			for (const { pathname } of pages) {
				const html = readFileSync(new URL(fileOf(pathname), dir), "utf8");
				const { path } = apart(`/${pathname}`);
				const says = html
					.replace(/<(script|style)\b.*?<\/\1>/gs, "")
					.replace(/<[^>]+>/g, " ")
					.replace(/\s+/g, " ");
				const found = past.test(path) ? undefined : installer.exec(says)?.[0];
				if (found) wrong.push(`/${pathname} は、Gasho.Installer を案内しています：…${found}…`);
				if (html.includes("/Gasho.Installer/releases"))
					wrong.push(`/${pathname} に、Gasho.Installer のダウンロードへのリンクがあります`);
				// A name can have a place to break a line in it.
				for (const [way, where] of Object.entries(ways))
					if (where.includes(path) && !says.replaceAll(" ", "").includes(way))
						wrong.push(`/${pathname} に、アプリの「${way}」の手順がありません`);
				if (path !== "/download/") continue;

				const hrefs = [...html.matchAll(/\shref="([^"]*)"/g)].map(([, href = ""]) => href);
				for (const file of files)
					if (!hrefs.some((href) => file.test(href))) wrong.push(`/${pathname} に、${file} へのリンクがありません`);
				for (const name of packages)
					if (!RegExp(`\\b${name}\\b`).test(says)) wrong.push(`/${pathname} に、${name} の案内がありません`);
				for (const id of parts) if (!html.includes(` id="${id}"`)) wrong.push(`/${pathname}#${id} がありません`);
			}
			if (wrong.length > 0) throw new Error(`インストールの案内を直します：\n${wrong.join("\n")}`);
		},
	},
});
