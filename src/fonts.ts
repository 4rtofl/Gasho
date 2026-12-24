// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import type { AstroIntegration } from "astro";
import subset from "subset-font";

/** All of Noto Sans JP in one file. npm has it in 120 parts, and a part always comes with letters no page has. */
const noto = {
	url: "https://raw.githubusercontent.com/google/fonts/295d98a7a0c17c68f1341eaeea354e7960ea70d3/ofl/notosansjp/NotoSansJP%5Bwght%5D.ttf",
	sha256: "c2f3b4d463500a2ddcd3849cded1fceeb9fd6d1c32e6cbecd568453ba50fc68f",
	copy: new URL("../node_modules/.cache/NotoSansJP.ttf", import.meta.url),
};
/** The fonts of the site's Latin letters, whose packages' names are those of their files. */
const latin = { geist: "Geist Variable", "geist-mono": "Geist Mono Variable", inter: "Inter Variable" };
const packages = ["noto-sans-jp", ...Object.keys(latin)].map((name) => `@fontsource-variable/${name}`);
/** The weights the site uses. */
const weights = { min: 400, max: 700 };

const digest = (data: Uint8Array) => createHash("sha256").update(data).digest("hex");

const notoSansJp = async () => {
	if (existsSync(noto.copy)) {
		const copy = readFileSync(noto.copy);
		if (digest(copy) === noto.sha256) return copy;
	}
	const response = await fetch(noto.url);
	if (!response.ok) throw new Error(`Noto Sans JP: ${response.status} ${noto.url}`);
	const font = Buffer.from(await response.arrayBuffer());
	if (digest(font) !== noto.sha256) throw new Error(`Noto Sans JP is not the one expected: ${noto.url}`);
	mkdirSync(new URL(".", noto.copy), { recursive: true });
	writeFileSync(noto.copy, font);
	return font;
};

const written = (html: string) =>
	html.replace(/&#(?:x([0-9a-f]+)|(\d+));/gi, (_, hex, decimal) =>
		String.fromCodePoint(hex ? Number.parseInt(hex, 16) : Number(decimal)),
	);
/** What can be typed, and the marks of the packages' files for Latin letters. */
const isLatin = (letter: string) => letter < "\u0100" || /[\u2000-\u206f€™↑↓−]/.test(letter);
const typed = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i));

const face = (family: string, path: string, range?: string[]) =>
	`@font-face{font-family:"${family}";font-weight:${weights.min} ${weights.max};font-display:swap;src:url(${path}) format("woff2")${
		range ? `;unicode-range:${range.map((letter) => `U+${letter.codePointAt(0)?.toString(16)}`).join()}` : ""
	}}`;
const preload = (path: string) => `<link rel="preload" href="${path}" as="font" type="font/woff2" crossorigin>`;

/**
 * The fonts with only the letters the site has. Noto Sans JP is in two files for a page: the letters that many pages
 * have, and the page's others. `astro dev`, whose pages change, serves the packages' files as they are.
 */
export const fonts = (): AstroIntegration => ({
	name: "fonts",
	hooks: {
		"astro:config:setup": ({ command, updateConfig }) => {
			if (command !== "build") return;
			const nothing = "\0fonts";
			updateConfig({
				vite: {
					plugins: [
						{
							name: "fonts",
							enforce: "pre",
							resolveId: (id) => (packages.includes(id) ? nothing : undefined),
							load: (id) => (id === nothing ? "" : undefined),
						},
					],
				},
			});
		},
		"astro:build:done": async ({ dir, pages, logger }) => {
			const built = pages
				.map(({ pathname }) => {
					const file = new URL(pathname === "404/" ? "404.html" : `${pathname}index.html`, dir);
					const html = readFileSync(file, "utf8");
					// Its scripts and style sheets write letters too.
					const others = [...html.matchAll(/(?:src|href)="(\/_astro\/[^"]+\.(?:js|css))"/g)].map(([, path]) =>
						readFileSync(new URL(`.${path}`, dir), "utf8"),
					);
					// What the page reads and shows only later.
					const later = [...html.matchAll(/data-parts="(\/[^"]+)"/g)].map(([, path]) =>
						readFileSync(new URL(`.${path}`, dir), "utf8"),
					);
					return { file, html, has: new Set([written(html), ...others].join("")), later: new Set(later.join("")) };
				})
				// 🙏 Gasho has fonts of its own.
				.filter(({ html }) => html.includes("<header"));

			const count = new Map<string, number>();
			for (const { has } of built) for (const letter of has) count.set(letter, (count.get(letter) ?? 0) + 1);
			for (const letter of built.flatMap(({ later }) => [...later])) if (!count.has(letter)) count.set(letter, 1);
			const all = [...count].filter(([letter]) => letter >= " ");

			const write = async (name: string, font: Buffer, has: string[]) => {
				const data = await subset(font, has.sort().join(""), {
					targetFormat: "woff2",
					variationAxes: { wght: weights },
				});
				const path = `/_astro/${name}.${digest(data).slice(0, 8)}.woff2`;
				writeFileSync(new URL(`.${path}`, dir), data);
				return { path, size: data.length };
			};
			const letters = [...new Set([...typed, ...all.map(([letter]) => letter).filter(isLatin)])];
			const latinFiles = await Promise.all(
				Object.entries(latin).map(async ([name, family]) => {
					const file = `../node_modules/@fontsource-variable/${name}/files/${name}-latin-wght-normal.woff2`;
					return { family, ...(await write(name, readFileSync(new URL(file, import.meta.url)), letters)) };
				}),
			);

			const japanese = all.filter(([letter]) => letter >= "\u2000");
			// Kana and marks are always shared, so that two of them side by side are from one file.
			const shared = japanese
				.filter(([letter, pages]) => letter < "\u4e00" || pages * 3 >= built.length)
				.map(([letter]) => letter);
			const font = await notoSansJp();
			const first = await write("noto-sans-jp", font, shared);
			const sizes = [];
			for (const { file, html, has, later } of built) {
				const own = (letters: Set<string>) =>
					[...letters].filter((letter) => letter >= "\u2000" && !shared.includes(letter));
				const rest = own(has);
				const second = rest.length > 0 ? await write("noto-sans-jp", font, rest) : undefined;
				// The browser reads this one when a letter of it shows up.
				const more = own(later).filter((letter) => !has.has(letter));
				const third = more.length > 0 ? await write("noto-sans-jp", font, more) : undefined;
				sizes.push(second?.size ?? 0);
				const noto = "Noto Sans JP Variable";
				const faces = [
					...latinFiles.map(({ family, path }) => face(family, path)),
					face(noto, first.path),
					second && face(noto, second.path, rest),
					third && face(noto, third.path, more),
				];
				// The browser asks for these before it has the style sheets.
				const soon = [latinFiles[0], first, second].map((font) => font && preload(font.path));
				writeFileSync(
					file,
					html.replace("</head>", () => `${soon.join("")}<style>${faces.join("")}</style></head>`),
				);
			}
			const size = (bytes: number) => `${Math.round(bytes / 1024)} kB`;
			logger.info(
				`Noto Sans JP: ${size(first.size)} for every page, up to ${size(Math.max(...sizes))} for one; ${latinFiles
					.map(({ family, size: bytes }) => `${family}: ${size(bytes)}`)
					.join(", ")}`,
			);
		},
	},
});
