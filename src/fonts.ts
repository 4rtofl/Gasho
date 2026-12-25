// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { readFileSync, writeFileSync } from "node:fs";
import type { AstroIntegration } from "astro";
import subset from "subset-font";
import { apart, fileOf, written as japanese } from "./languages";
import { digest, notoSansJp } from "./noto";

/** The fonts of the site's Latin letters, whose packages' names are those of their files. */
const latin = { geist: "Geist Variable", "geist-mono": "Geist Mono Variable", inter: "Inter Variable" };
const packages = ["noto-sans-jp", ...Object.keys(latin)].map((name) => `@fontsource-variable/${name}`);
/** The weights the site uses. */
const weights = { min: 400, max: 700 };
/**
 * The features the site and the browsers use ("halt" closes up Japanese marks side by side). With all of them, half of
 * Noto Sans JP's glyphs would be for vertical text and for old forms of the letters.
 */
const features = ["kern", "palt", "halt", "tnum", "calt", "liga", "ccmp", "locl"];

const written = (html: string) =>
	html.replace(/&#(?:x([0-9a-f]+)|(\d+));/gi, (_, hex, decimal) =>
		String.fromCodePoint(hex ? Number.parseInt(hex, 16) : Number(decimal)),
	);
/** What can be typed, and the marks of the packages' files for Latin letters. */
const isLatin = (letter: string) => letter < "\u0100" || /[\u2000-\u206f€™↑↓−]/.test(letter);
const typed = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i));

const inPackage = (name: string, file: string) =>
	readFileSync(new URL(`../node_modules/@fontsource-variable/${name}/${file}`, import.meta.url));
/** The files of a font for more than those, "cyrillic", each with whether it has a letter. */
const wider = (name: string) =>
	Object.entries<string>(JSON.parse(inPackage(name, "unicode.json").toString())).flatMap(([subset, range]) => {
		const parts = range.split(",").map((part) => part.replace("U+", "").split("-"));
		const spans = parts.map(([from = "", to = from]) => [Number.parseInt(from, 16), Number.parseInt(to, 16)] as const);
		const has = (letter: string) => {
			const code = letter.codePointAt(0) ?? 0;
			return spans.some(([from, to]) => from <= code && code <= to);
		};
		return subset === "latin" ? [] : [{ file: `files/${name}-${subset}-wght-normal.woff2`, has }];
	});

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
			const all = pages
				.map(({ pathname }) => {
					const file = new URL(fileOf(pathname), dir);
					const html = readFileSync(file, "utf8");
					// Its scripts and style sheets write letters too.
					const others = [...html.matchAll(/(?:src|href)="(\/_astro\/[^"]+\.(?:js|css))"/g)].map(([, path]) =>
						readFileSync(new URL(`.${path}`, dir), "utf8"),
					);
					// What the page reads and shows only later.
					const later = [...html.matchAll(/data-parts="(\/[^"]+)"/g)].map(([, path]) =>
						readFileSync(new URL(`.${path}`, dir), "utf8"),
					);
					const { id } = apart(`/${pathname}`);
					return { id, file, html, has: new Set([written(html), ...others].join("")), later: new Set(later.join("")) };
				})
				// 🙏 Gasho has fonts of its own.
				.filter(({ html }) => html.includes("<header"));
			const built = all.filter(({ id }) => id === japanese);

			const count = new Map<string, number>();
			for (const { has } of built) for (const letter of has) count.set(letter, (count.get(letter) ?? 0) + 1);
			for (const letter of built.flatMap(({ later }) => [...later])) if (!count.has(letter)) count.set(letter, 1);
			const counted = [...count].filter(([letter]) => letter >= " ");

			const write = async (name: string, font: Buffer, has: string[]) => {
				// Apart from the call, since the package's types do not have keepFeatures.
				const options = { targetFormat: "woff2" as const, variationAxes: { wght: weights }, keepFeatures: features };
				const data = await subset(font, has.sort().join(""), options);
				const path = `/_astro/${name}.${digest(data).slice(0, 8)}.woff2`;
				writeFileSync(new URL(`.${path}`, dir), data);
				return { path, size: data.length };
			};
			const letters = [...new Set([...typed, ...counted.map(([letter]) => letter).filter(isLatin)])];
			const latinFiles = await Promise.all(
				Object.entries(latin).map(async ([name, family]) => {
					const file = inPackage(name, `files/${name}-latin-wght-normal.woff2`);
					return { family, ...(await write(name, file, letters)) };
				}),
			);

			const translated = all.filter(({ id }) => id !== japanese);
			const spoken = [...new Set(translated.flatMap(({ has }) => [...has]))].filter((letter) => letter >= " ");
			// Of the files for more than Latin letters, those with the letters of the other languages. A browser asks for one
			// when a page shows a letter of it.
			const widerFiles = await Promise.all(
				Object.entries(latin).flatMap(([name, family]) =>
					wider(name).map(async ({ file, has }) => {
						const letters = spoken.filter((letter) => !isLatin(letter) && has(letter));
						if (letters.length === 0) return;
						return { family, letters, path: (await write(name, inPackage(name, file), letters)).path };
					}),
				),
			);
			const widerFaces = (of: string, has?: Set<string>) =>
				widerFiles.flatMap((file) => {
					if (file?.family !== of) return [];
					const letters = has ? file.letters.filter((letter) => has.has(letter)) : file.letters;
					return letters.length > 0 ? face(of, file.path, letters) : [];
				});

			const others = counted.filter(([letter]) => letter >= "\u2000");
			// Kana and marks are always shared, so that two of them side by side are from one file.
			const shared = others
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
					// The names of the languages (LanguageMenu.astro) are in the font of the text.
					...widerFaces(latin.geist, has),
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

			// The other languages share theirs. What none of them has comes from the fonts of the system (Page.astro).
			if (translated.length > 0) {
				const latinLetters = [...new Set([...typed, ...spoken.filter(isLatin)])];
				const faces = await Promise.all(
					Object.entries(latin).map(async ([name, family]) => {
						const { path } = await write(name, inPackage(name, `files/${name}-latin-wght-normal.woff2`), latinLetters);
						return { path, css: [face(family, path), ...widerFaces(family)].join("") };
					}),
				);
				const head = `${preload(faces[0]?.path ?? "")}<style>${faces.map(({ css }) => css).join("")}</style></head>`;
				for (const { file, html } of translated)
					writeFileSync(
						file,
						html.replace("</head>", () => head),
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
