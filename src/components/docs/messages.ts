// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

interface Entry {
	heading: HTMLElement;
	name: string;
	/** The pairs of letters of its heading, and of what it says under it. */
	said: Set<string>;
	under: Set<string>;
}

/** Every two letters in a row. A message has numbers and names of its own, so that its words are not all in the page. */
const pairs = (text: string) => {
	const letters = text.toLowerCase().match(/[\p{L}✓✗]/gu) ?? [];
	return new Set(letters.slice(1).map((letter, i) => `${letters[i]}${letter}`));
};
const shared = (some: Set<string>, others: Set<string>) => [...some].filter((pair) => others.has(pair)).length;

/** The headings of the page that are messages or troubles, with what is written under each. */
function entries(page: HTMLElement): Entry[] {
	return [...page.querySelectorAll<HTMLElement>("h3[id]")].map((heading) => {
		let under = "";
		for (let next = heading.nextElementSibling; next && !/^H[23]$/.test(next.tagName); next = next.nextElementSibling)
			under += ` ${next.textContent}`;
		const name = heading.textContent.trim();
		return { heading, name, said: pairs(name), under: pairs(under) };
	});
}

/** The three that are the most like what is typed, the best first. */
function like(typed: string, all: Entry[]) {
	const wanted = pairs(typed);
	if (wanted.size < 2) return [];
	return all
		.map((entry) => {
			const inName = shared(wanted, entry.said) / Math.min(wanted.size, entry.said.size);
			const inText = shared(wanted, entry.under) / wanted.size;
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
	let all: Entry[] | undefined;
	const show = () => {
		all ??= entries(page);
		const typed = field.value.trim();
		const best = like(typed, all);
		root.dataset.state = typed === "" ? "" : best.length > 0 ? "found" : "none";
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
