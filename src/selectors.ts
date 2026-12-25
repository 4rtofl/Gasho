// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

// What parts.ts needs of CSS and HTML: the rules of a style sheet, the elements of a page, and which match.

/** What has braces in a style sheet: a rule, or an at-rule. */
export interface Block {
	/** Its selectors, or "@media …". */
	head: string;
	line: number;
	/** It has declarations of its own, not only other blocks. */
	says: boolean;
	body: string;
	/** Those around it, from the outermost. */
	around: Block[];
}
export const spaced = (text: string) =>
	text
		.replace(/\/\*.*?\*\//gs, " ")
		.replace(/\s+/g, " ")
		.trim();
export const lines = (text: string) => text.split("\n").length;

export function blocks(css: string) {
	const found: Block[] = [];
	const open: { block: Block; start: number }[] = [];
	let from = 0;
	for (const { 0: mark, index } of css.matchAll(/\/\*.*?\*\/|"[^"]*"|'[^']*'|[{};]/gs)) {
		if (mark.length > 1) continue;
		const text = css.slice(from, index);
		const inside = open.at(-1);
		if (mark === "{") {
			const line = lines(css.slice(0, index)) - lines(text.replace(/^(?:\s|\/\*.*?\*\/)+/s, "")) + 1;
			const block = { head: spaced(text), line, says: false, body: "", around: open.map(({ block }) => block) };
			found.push(block);
			open.push({ block, start: index + 1 });
		} else if (inside && spaced(text)) inside.block.says = true;
		if (mark === "}" && inside) {
			inside.block.body = spaced(css.slice(inside.start, index));
			open.pop();
		}
		from = index + 1;
	}
	return found;
}

export interface Element {
	tag: string;
	classes: string[];
	values: Map<string, string>;
	parent: Element | undefined;
	children: Element[];
}
const alone = /^(?:area|br|col|hr|img|input|link|meta|source|wbr)$/;
const letters: Record<string, string> = {
	"&lt;": "<",
	"&gt;": ">",
	"&amp;": "&",
	"&quot;": '"',
	"&#34;": '"',
	"&#39;": "'",
};
export const plain = (text: string) =>
	text.replace(/&(?:lt|gt|amp|quot|#34|#39);/g, (letter) => letters[letter] ?? letter);

/** All elements of a page, in their order. */
export function elements(html: string) {
	const all: Element[] = [];
	const open: Element[] = [];
	for (const [, , end, name = "", values = "", closed] of html.matchAll(
		/<!--.*?-->|<(script|style)\b.*?<\/\1>|<(\/?)([a-z][\w-]*)((?:"[^"]*"|[^>"])*?)(\/?)>/gis,
	)) {
		if (name === "") continue;
		if (end) {
			const at = open.findLastIndex(({ tag }) => tag === name);
			if (at >= 0) open.length = at;
			continue;
		}
		const given = new Map(
			[...values.matchAll(/([^\s"=]+)(?:="([^"]*)"|=([^\s"]+))?/g)].map(([, key = "", quoted, bare]) => [
				key,
				quoted ?? bare ?? "",
			]),
		);
		const parent = open.at(-1);
		const classes = given.get("class")?.split(/\s+/) ?? [];
		const element = { tag: name, classes, values: given, parent, children: [] };
		parent?.children.push(element);
		all.push(element);
		if (!closed && !alone.test(name)) open.push(element);
	}
	return all;
}

/** The attribute that Astro gives to the elements of a component, and to its selectors. */
export const isScope = (attribute: string) => attribute.startsWith("data-astro-cid-");

/** A part of a selector, ".card:hover", and how the one before it leads to it: " ", ">", "+" or "~". */
interface Step {
	by: string;
	/** What it surely has, to look it up by: its attribute of Astro's, a class or a tag. */
	key: string | undefined;
	fits: (element: Element) => boolean;
	/** The scripts may make it, or put its class on something. */
	made: boolean;
}
const nested = String.raw`\((?:[^()]|\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\))*\)`;
const listed = RegExp(`(?:[^,()]|${nested})+`, "g");
const stepped = RegExp(String.raw`(\s*[>+~]\s*|\s+)?((?:[^\s>+~()[\]]|\[[^\]]*\]|${nested})+)`, "g");
const simple = RegExp(String.raw`\[([\w-]+)[^\]]*\]|([.#]|::?)?([\w-]+|\*)(${nested})?`, "g");

/** Finds out which selectors match something in the pages. What only shows in a browser, `:hover`, is taken for true. */
export function matcher(all: Element[], scripts: string) {
	const words = new Set([...scripts.matchAll(/(?<=["'`])[\w\s-]+/g)].flatMap(([text]) => text.trim().split(/\s+/)));
	const tags = new Set(
		[...scripts.matchAll(/<([a-z]\w*)|createElement(?:NS)?\([^()]*?["'`](\w+)["'`]\)/g)].map(([, a, b]) => a ?? b),
	);
	const having = new Map<string, Element[]>();
	for (const element of all) {
		const scopes = [...element.values.keys()].filter(isScope);
		for (const key of [element.tag, ...element.classes.map((name) => `.${name}`), ...scopes]) {
			const some = having.get(key);
			if (some) some.push(element);
			else having.set(key, [element]);
		}
	}

	const read = (selector: string): Step[] =>
		[...selector.trim().matchAll(stepped)]
			.map(([, by = "", one = ""]) => {
				const tests: Step["fits"][] = [];
				let made = false;
				let scope: string | undefined;
				let key: string | undefined;
				for (const [, attribute, kind = "", name = "", inside] of one.matchAll(simple)) {
					if (attribute) {
						if (!isScope(attribute)) continue;
						scope = attribute;
						tests.push(({ values }) => values.has(attribute));
					} else if (kind === "." || kind === "") {
						if (name === "*") continue;
						const known = (kind === "." ? words : tags).has(name);
						made ||= known;
						if (kind === "" || !known) key ??= kind + name;
						tests.push(({ tag, classes }) => (kind === "." ? known || classes.includes(name) : tag === name));
					} else if (kind === "#") tests.push(({ values }) => values.get("id") === name);
					else if (name === "first-child") tests.push((element) => element.parent?.children[0] === element);
					else if (name === "last-child") tests.push((element) => element.parent?.children.at(-1) === element);
					else if (/^(?:is|where)$/.test(name) && inside) {
						const any = (inside.slice(1, -1).match(listed) ?? []).map(read);
						tests.push((element) => any.some((steps) => found(element, steps)));
					}
				}
				const fits = (element: Element) => tests.every((test) => test(element));
				return { by: by.trim(), key: scope ?? key, fits, made: made && !scope };
			})
			.reverse();
	const found = (element: Element, [step, ...before]: Step[]): boolean => {
		if (!step?.fits(element)) return false;
		const [next] = before;
		if (!next || next.made) return true;
		const { parent } = element;
		if (step.by === ">") return parent !== undefined && found(parent, before);
		if (step.by !== "")
			return parent?.children.slice(0, parent.children.indexOf(element)).some((one) => found(one, before)) ?? false;
		for (let one = parent; one; one = one.parent) if (found(one, before)) return true;
		return false;
	};
	return (selector: string) => {
		const steps = read(selector);
		while (steps[0]?.made) steps.shift();
		const [{ key } = {}] = steps;
		return steps.length === 0 || (key ? (having.get(key) ?? []) : all).some((element) => found(element, steps));
	};
}

/** The selectors of a rule, each with those of the rules around it. */
export const whole = ({ head, around }: Block) =>
	[...around.map(({ head }) => head), head]
		.filter((head) => !head.startsWith("@"))
		.reduce<string[]>((outer, head) => {
			const all = head.match(listed) ?? [];
			if (outer.length === 0) return all;
			const inside = `:is(${outer.join()})`;
			return all.map((one) => (one.includes("&") ? one.replaceAll("&", inside) : `${inside} ${one}`));
		}, []);
