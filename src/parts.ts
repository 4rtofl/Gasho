// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { globSync, readdirSync, readFileSync } from "node:fs";
import type { AstroIntegration } from "astro";
import type { Look, Scene } from "./components/film/script.ts";
import { fileOf as at, shown as languages } from "./languages.ts";
import {
	type Block,
	blocks,
	type Element,
	elements,
	isScope,
	lines,
	matcher,
	plain,
	spaced,
	whole,
} from "./selectors.ts";

/** A style sheet as the browser gets it, with the lines of its source. */
interface Sheet {
	file: string;
	/** See `isScope`. */
	scope: string | undefined;
	/** `is:global`: for what no component has written, such as the Markdown of docs/. */
	open: boolean;
	blocks: Block[];
}

/** A style sheet of src/, as Vite reads it. /gasho/ has a design of its own. */
function sheet(id: string, css: string): Sheet | undefined {
	const [, file = "", index] = /\/(src\/(?!gasho\/)[^?]+)(?:\?astro&type=style&index=(\d+))?/.exec(id) ?? [];
	if (!/\.(?:css|astro)$/.test(file)) return;
	const built = blocks(css);
	if (index === undefined) return { file, scope: undefined, open: false, blocks: built };
	const code = readFileSync(file, "utf8");
	const style = [...code.matchAll(/^<style([^>]*)>(.*?)<\/style>/gms)][Number(index)];
	const before = lines(code.slice(0, style?.index)) - 1;
	const written = blocks(style?.[2] ?? "");
	for (const [i, block] of built.entries())
		block.line = before + (written.length === built.length ? (written[i]?.line ?? 1) : 1);
	return {
		file,
		scope: /data-astro-cid-\w+/.exec(css)?.[0],
		open: style?.[1]?.includes("is:global") ?? false,
		blocks: built,
	};
}

interface Page {
	path: string;
	all: Element[];
	/** What its style sheets have. */
	css: string;
}

const isRule = ({ head, says, around }: Block) =>
	says && ![head, ...around.map(({ head }) => head)].some((head) => /^@(?!media|supports|container|layer)/.test(head));
const shown = (selector: string) => spaced(selector.replace(/\[data-astro-cid-\w+\]/g, ""));

/** The rules that reach the elements of any component, and those that reach none. */
function strayed(sheets: Sheet[], reaches: (selector: string) => boolean) {
	return sheets
		.filter(({ open }) => !open)
		.flatMap(({ file, blocks }) =>
			blocks.filter(isRule).flatMap((block) =>
				whole(block).flatMap((selector) => {
					const at = `${file}:${block.line}  ${shown(selector)}`;
					if (file.endsWith(".astro") && !selector.includes("[data-astro-cid-"))
						return `${at} は、ほかのコンポーネントの要素にも当たります。このコンポーネントのクラスから書くか（.card :global(…)）、どこにでも当てるなら <style is:global> に移します`;
					return reaches(selector) ? [] : `${at} は、どの要素にも当たりません。消すか、選び方を直します`;
				}),
			),
		);
}

/** The animations of a page that have one name, and are not the same. */
function mistaken(sheets: Sheet[], pages: Page[]) {
	const named = Map.groupBy(
		sheets.flatMap(({ file, scope, blocks }) =>
			blocks.flatMap(({ head, body, line }) => {
				const [, name] = /^@keyframes (\S+)/.exec(head) ?? [];
				return name ? { name, body, scope, at: `${file}:${line}` } : [];
			}),
		),
		({ name }) => name,
	);
	return [...named].flatMap(([name, all]) => {
		if (new Set(all.map(({ body }) => body)).size < 2) return [];
		for (const { path, css } of pages) {
			const here = all.filter(({ scope }) => !scope || css.includes(`[${scope}]`));
			if (new Set(here.map(({ body }) => body)).size > 1)
				return `${here.map(({ at }) => at).join("・")}  @keyframes ${name} の中身が違います。${path} では、どれか 1 つしか使われません。名前を変えます`;
		}
		return [];
	});
}

/** What a page has twice, and may have once: an id, or a name for the choices of two components. */
function doubled({ path, all }: Page, fileOf: (element: Element) => string) {
	const files = (some: Element[]) => [...new Set(some.map(fileOf))].join("・");
	const ids = Map.groupBy(
		all.filter(({ values }) => values.has("id")),
		({ values }) => values.get("id"),
	);
	const choices = Map.groupBy(
		all.filter(({ values }) => values.get("type") === "radio"),
		({ values }) => values.get("name"),
	);
	return [
		...[...ids]
			.filter(([, some]) => some.length > 1)
			.map(([id, some]) => `${files(some)}  id="${id}" が、${path} に ${some.length} つあります。名前を変えます`),
		...[...choices]
			.filter(
				([, some]) =>
					new Set(some.map(fileOf)).size > 1 || some.filter(({ values }) => values.has("checked")).length > 1,
			)
			.map(
				([name, some]) =>
					`${files(some)}  選択肢の name="${name}" が、${path} の 2 か所にあります。片方を選ぶと、もう片方の選択が外れます。名前を変えます`,
			),
	];
}

/** The parts that the scenes of a film point to (film/script.ts), and its window does not have. The pointer and the camera would stay where they are, without an error. */
function missing({ path, all }: Page) {
	const inside = (element: Element, film: Element): boolean =>
		element === film || (element.parent !== undefined && inside(element.parent, film));
	return all
		.filter(({ values }) => values.has("data-scenes"))
		.flatMap((film) => {
			const there = new Set(
				all.filter((element) => inside(element, film)).map(({ values }) => values.get("data-spot")),
			);
			const read = (name: string) => JSON.parse(plain(film.values.get(name) ?? "null"));
			const scenes: readonly Scene[] = read("data-scenes");
			const still: { look: Look } = read("data-still");
			const named = [
				{ name: "still", spots: [still.look.at].flat() },
				...scenes.map(({ name, beats }) => ({
					name,
					spots: beats.flatMap(({ press, look }) => [press, look?.at].flat()),
				})),
			];
			const wanted = new Set(named.flatMap(({ spots }) => spots).filter((spot) => spot !== undefined));
			if (wanted.isSubsetOf(there)) return [];
			// The file that the film is written in has the most of its names.
			const has = (code: string) => [...wanted].filter((spot) => code.includes(`"${spot}"`)).length;
			const [source] = globSync("src/components/**/{film,scenes}.ts")
				.map((file) => ({ file, code: readFileSync(file, "utf8") }))
				.sort((a, b) => has(b.code) - has(a.code));
			return named.flatMap(({ name, spots }) =>
				[...new Set(spots)]
					.filter((spot) => spot !== undefined && !there.has(spot))
					.map((spot) => {
						const line = lines(source?.code.split(`"${spot}"`)[0] ?? "");
						return `${source?.file}:${line}  場面「${name}」が指す data-spot="${spot}" が、${path} の図の中にありません。どちらかの名前を直します`;
					}),
			);
		});
}

/**
 * Stops the build where the components of a page break each other, or a figure its own, without an error to see: by a
 * style, by a name that both have, or by one that nothing has any more.
 */
export const parts = (): AstroIntegration => {
	const sheets = new Map<string, Sheet>();
	return {
		name: "parts",
		hooks: {
			"astro:config:setup": ({ command, updateConfig }) => {
				if (command !== "build") return;
				const plugin = {
					name: "parts",
					// Before Vite puts them together.
					enforce: "pre" as const,
					transform(css: string, id: string) {
						const read = /\.css$/.test(id) && sheet(id, css);
						if (read) sheets.set(id, read);
					},
				};
				updateConfig({ vite: { plugins: [plugin] } });
			},
			"astro:build:done": ({ dir, pages, logger }) => {
				const file = (path: string) => readFileSync(new URL(`.${path}`, dir), "utf8");
				const inside = (html: string, tags: string) =>
					[...html.matchAll(RegExp(`<(${tags})\\b[^>]*>(.*?)</\\1>`, "gs"))].map(([, , text = ""]) => text);
				// What scripts add to a page is in them, or in a <template>.
				const scripts = readdirSync(new URL("_astro/", dir))
					.filter((name) => /^(?!gasho).*\.js$/.test(name))
					.map((name) => file(`/_astro/${name}`));
				const built = pages
					.filter(({ pathname }) => pathname !== "gasho/")
					.map(({ pathname }): Page => {
						const path = `/${pathname}`;
						const html = file(`/${at(pathname)}`);
						scripts.push(...inside(html, "script|template"));
						const linked = [...html.matchAll(/href="(\/_astro\/[^"]+\.css)"/g)].map(([, path = ""]) => file(path));
						return { path, all: elements(html), css: [...linked, ...inside(html, "style")].join("\n") };
					});
				// While there is one language, no page has what chooses one.
				const all = [...sheets.values()].filter(
					({ scope }) =>
						!scope || languages().length > 1 || built.some(({ all }) => all.some(({ values }) => values.has(scope))),
				);
				const files = new Map(all.map(({ scope = "", file }) => [scope, scope && file]));
				/** The component of an element, or, where it has no style, the one around it. */
				const fileOf = ({ tag, values, parent }: Element): string =>
					files.get([...values.keys()].find(isScope) ?? "") || (parent ? fileOf(parent) : `<${tag}>`);
				const wrong = [
					...strayed(
						all,
						matcher(
							built.flatMap(({ all }) => all),
							scripts.join("\n"),
						),
					),
					...mistaken(all, built),
					...built.flatMap((page) => [...doubled(page, fileOf), ...missing(page)]),
				];
				if (wrong.length === 0) return;
				logger.error(`直すところが ${wrong.length} 件あります\n${wrong.join("\n")}`);
				throw new Error("コンポーネントを直して、もう一度実行してください（上に、直すファイルがあります）");
			},
		},
	};
};
