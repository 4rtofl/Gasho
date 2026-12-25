// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import * as hb from "harfbuzzjs";
import subset from "subset-font";
import { language, shown, written } from "../languages";
import { notoSansJp } from "../noto";
import { phrases } from "../phrases";

/** The colors of the site, and those of the app's screens on it. */
export const colors = {
	paper: "#0e0f11",
	ink: "#ecebe6",
	soft: "#a2a29d",
	rule: "#ecebe633",
	line: "#c4c3bf",
	app: "#0a0a0a",
	raised: "#181818",
	edge: "#ffffff2e",
	text: "#fafafa",
	dim: "#a1a1a1",
	busy: "#fe9a00",
	idle: "#00bc7d",
	good: "#34d399",
	bad: "#ff6467",
	asks: "#79b8ff",
};

interface Written {
	size?: number;
	weight?: number;
	fill?: string;
	mono?: boolean;
	/** The end of the text is at x, or its middle. */
	from?: "end" | "middle";
	/** Set closer, as the headings of the site are. */
	tight?: boolean;
}

const latin = (name: string) =>
	subset(
		readFileSync(resolve(`node_modules/@fontsource-variable/${name}/files/${name}-latin-wght-normal.woff2`)),
		Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i))
			.join("")
			.concat("·×…“”"),
		{ targetFormat: "truetype", variationAxes: { wght: { min: 400, max: 700 } } },
	);
/** The files that have the letters of the other languages. */
const wider = async (as: string, name: string) => {
	const options = { targetFormat: "truetype" as const, keepAllGlyphs: true };
	const all = ["latin", "latin-ext", "vietnamese", "cyrillic", "cyrillic-ext"].map(async (part) => {
		const file = resolve(`node_modules/@fontsource-variable/${name}/files/${name}-${part}-wght-normal.woff2`);
		return [`${as}-${part}`, await subset(readFileSync(file), "", options)] as const;
	});
	return Object.fromEntries(await Promise.all(all));
};
const faces = new Map(
	Object.entries({
		geist: await latin("geist"),
		mono: await latin("geist-mono"),
		noto: await notoSansJp(),
		...(shown().length > 1 && { ...(await wider("geist", "geist")), ...(await wider("mono", "geist-mono")) }),
	}).map(([name, data]) => {
		const face = new hb.Face(new hb.Blob(new Uint8Array(data).buffer));
		return [name, { face, has: new Set(face.collectUnicodes()) }];
	}),
);
/** The font of a letter. Japanese has the marks of Noto Sans JP. */
const faceOf = (letter: string, mono = false) => {
	const own = mono ? "mono" : "geist";
	if (/[ -~·×…“”]/.test(letter)) return own;
	const code = letter.codePointAt(0) ?? 0;
	const others = language().id === written ? [] : [...faces.keys()].filter((name) => name.startsWith(`${own}-`));
	const name = [...others, "noto"].find((name) => faces.get(name)?.has.has(code));
	if (!name) throw new Error(`OGP 画像のフォントに「${letter}」がありません（languages.json の fonts を見る）`);
	return name;
};
/** The text in parts, each of one font. */
const runs = (value: string, mono?: boolean) => {
	const all: { name: string; text: string }[] = [];
	for (const letter of value) {
		const name = faceOf(letter, mono);
		const last = all.at(-1);
		if (last?.name === name) last.text += letter;
		else all.push({ name, text: letter });
	}
	return all;
};
const fonts = new Map<string, hb.Font>();
const fontOf = (name: string, weight: number) => {
	const key = `${name} ${weight}`;
	const { face } = faces.get(name) ?? {};
	if (!face) throw new Error(`${name} is no font`);
	const font = fonts.get(key) ?? new hb.Font(face);
	if (!fonts.has(key)) {
		font.setVariations([new hb.Variation("wght", weight)]);
		fonts.set(key, font);
	}
	return font;
};

/** The letters as outlines, for no font has to be on the machine that builds, and how wide they are. */
function set(value: string, { size = 30, weight = 500, mono, tight }: Written) {
	const parts: string[] = [];
	let x = 0;
	for (const { name, text } of runs(value, mono)) {
		const isLatin = name !== "noto";
		const font = fontOf(name, weight);
		const scale = size / (faces.get(name)?.face.upem ?? 1000);
		const buffer = new hb.Buffer();
		buffer.addText(text);
		buffer.guessSegmentProperties();
		hb.shape(font, buffer, tight && !isLatin ? [new hb.Feature("palt", 1)] : []);
		const places = buffer.getGlyphPositions();
		for (const [i, { codepoint }] of buffer.getGlyphInfos().entries()) {
			const { xAdvance = 0, xOffset = 0, yOffset = 0 } = places[i] ?? {};
			const outline = font.glyphToPath(codepoint);
			if (outline)
				parts.push(
					`<path transform="translate(${(x + xOffset * scale).toFixed(2)} ${(-yOffset * scale).toFixed(2)}) scale(${scale.toFixed(5)} ${(-scale).toFixed(5)})" d="${outline}"/>`,
				);
			x += xAdvance * scale - (tight ? size * 0.03 : 0);
		}
	}
	return { outlines: parts.join(""), width: x };
}

export const width = (value: string, how: Written = {}) => set(value, how).width;
/** Text whose baseline is at y. */
export const text = (value: string, x: number, y: number, how: Written = {}) => {
	const { outlines, width } = set(value, how);
	const left = x - (how.from === "end" ? width : how.from === "middle" ? width / 2 : 0);
	return `<g transform="translate(${left.toFixed(2)} ${y})" fill="${how.fill ?? colors.text}">${outlines}</g>`;
};

export const box = (
	x: number,
	y: number,
	w: number,
	h: number,
	{ r = 14, fill = "none", stroke = "none", thick = 2 } = {},
) =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${thick}"/>`;
export const dot = (x: number, y: number, r: number, fill: string) =>
	`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
export const line = (d: string, stroke = colors.rule, thick = 2) =>
	`<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${thick}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const at = (x: number, y: number, ...parts: string[]) =>
	`<g transform="translate(${x} ${y})">${parts.join("")}</g>`;

/** An icon of Lucide, whose middle is at x and y. */
export const icon = (name: string, x: number, y: number, size = 30, stroke = colors.text) => {
	const source = readFileSync(resolve(`node_modules/@lucide/astro/src/icons/${name}.ts`), "utf8");
	const { node } = JSON.parse(/iconData: LucideIconData = (\{.*\});/.exec(source)?.[1] ?? "") as {
		node: [string, Record<string, string>][];
	};
	const shapes = node.map(
		([tag, attributes]) =>
			`<${tag} ${Object.entries(attributes)
				.map(([name, value]) => `${name}="${value}"`)
				.join(" ")}/>`,
	);
	return `<g transform="translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${shapes.join("")}</g>`;
};

/** A button or a mark, as wide as its text. Its left top is at x and y. */
export const chip = (
	value: string,
	x: number,
	y: number,
	{ fill = "#2a2a2a", stroke = "none", color = colors.text, size = 28, h = 58, pad = 22, r = 14, weight = 600 } = {},
) => {
	const how = { size, weight, fill: color };
	return (
		box(x, y, width(value, how) + pad * 2, h, { r, fill, stroke }) + text(value, x + pad, y + h / 2 + size * 0.36, how)
	);
};
export const chipWidth = (value: string, { size = 28, pad = 22, weight = 600 } = {}) =>
	width(value, { size, weight }) + pad * 2;

/** The text on lines of at most `most`, which end after a phrase, or, in one that is wider than that, after a letter. */
export const lines = (value: string, most: number, how: Written = {}) => {
	const parts = phrases(value)
		.split(/<wbr>|(?<= )/)
		.map((phrase) => phrase.replaceAll("&nbsp;", " "))
		.flatMap((phrase) =>
			width(phrase, how) > most ? (phrase.match(/[ -~]+?(?= |[^ -~]|$)|[^ -~][、。」）ー]*/g) ?? []) : phrase,
		);
	const all = [""];
	for (const part of parts) {
		const last = all.length - 1;
		if (all[last] && width((all[last] + part).trimEnd(), how) > most) all.push(part);
		else all[last] += part;
	}
	return all.map((line) => line.trim());
};
export const block = (value: string, x: number, y: number, most: number, how: Written = {}, step = 1.55) =>
	lines(value, most, how)
		.map((line, i) => text(line, x, y + i * (how.size ?? 30) * step, how))
		.join("");
