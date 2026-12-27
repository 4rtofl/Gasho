// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { hiragana } from "./search.ts";

interface Entry {
	/** Its heading, and what is written under it. */
	name: string;
	under: string;
}

/**
 * As it is compared: without spaces, which are often lost between Japanese and Latin letters, and without "’", typed as "'".
 * "Isn’t" is "is not".
 */
const flat = (text: string) =>
	hiragana(text.normalize("NFKC").toLowerCase())
		.replace(/\bcan['’]t\b/g, "cannot")
		.replace(/n['’]t\b/g, "not")
		.replace(/[\s'’]+/g, "");

/** Every two letters in a row. A message has numbers and names of its own, so that its words are not all in the page. */
const pairs = (text: string) => {
	const letters = flat(text).match(/[\p{L}✓✗]/gu) ?? [];
	return new Set(letters.slice(1).map((letter, i) => `${letters[i]}${letter}`));
};
const shared = (some: Set<string>, others: Set<string>) => [...some].filter((pair) => others.has(pair)).length;

/** The headings of the page with what is written under each, but not those that only have other headings under them. */
function entries(page: HTMLElement) {
	const all = [...page.querySelectorAll<HTMLElement>("h2[id], h3[id]")].map((heading) => {
		let under = "";
		for (let next = heading.nextElementSibling; next && !/^H[23]$/.test(next.tagName); next = next.nextElementSibling)
			under += ` ${next.textContent}`;
		return { heading, name: heading.textContent.trim(), under };
	});
	return all.filter(({ under }) => under.trim() !== "");
}

/** Those with what is typed in the heading, then those that say it under theirs, or else the three most like it. */
export function like<T extends Entry>(typed: string, all: T[]): T[] {
	const words = typed.split(/\s+/).map(flat).filter(Boolean);
	if (words.length === 0) return [];
	const has = (text: string) => words.every((word) => flat(text).includes(word));
	const named = all.filter(({ name }) => has(name));
	const told = all.filter((entry) => !named.includes(entry) && has(`${entry.name} ${entry.under}`));
	if (named.length + told.length > 0) return [...named.slice(0, 5), ...told.slice(0, Math.max(3 - named.length, 0))];

	const wanted = pairs(typed);
	if (wanted.size < 2) return [];
	return all
		.map((entry) => {
			const said = pairs(entry.name);
			const inName = shared(wanted, said) / Math.min(wanted.size, said.size);
			const inText = shared(wanted, pairs(entry.under)) / wanted.size;
			return { entry, score: Math.max(inName, inText * 0.85) };
		})
		.filter(({ score }) => score >= 0.6)
		.sort((a, b) => b.score - a.score)
		.slice(0, 3)
		.map(({ entry }) => entry);
}

/** Shows, under the field, where the message in it is written about. */
export function messages(root: HTMLElement) {
	const page = root.closest<HTMLElement>(".prose");
	const field = root.querySelector("input");
	const found = root.querySelector<HTMLElement>("[data-found]");
	if (!page || !field || !found) return;
	let all: ReturnType<typeof entries> | undefined;
	const show = () => {
		all ??= entries(page);
		const typed = field.value.trim();
		const best = like(typed, all);
		// One letter is only the beginning of what will be typed.
		root.dataset.state = best.length > 0 ? "found" : typed.length < 2 ? "" : "none";
		found.replaceChildren(
			...best.map(({ heading, name }) => {
				const link = document.createElement("a");
				link.href = `#${heading.id}`;
				link.textContent = name;
				return link;
			}),
		);
	};
	field.addEventListener("input", show);
	field.addEventListener("keydown", (event) => {
		if (event.key !== "Enter" || event.isComposing) return;
		event.preventDefault();
		found.querySelector("a")?.click();
	});
	if (field.value) show();
}
