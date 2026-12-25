// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { finder } from "../docs/search.ts";

/** Leaves the versions, and in them the changes, that have every word of what is typed, and marks the words. */
export function find(list: HTMLElement, typed: string) {
	const words = typed.normalize("NFKC").trim().split(/\s+/).filter(Boolean).map(finder);
	const has = (element: Element | null) => {
		const text = element?.textContent?.normalize("NFKC") ?? "";
		return words.every((word) => text.search(word) >= 0);
	};
	let versions = 0;
	let changes = 0;
	// The rows are in the order of the page: a part, its days, and under each day its versions.
	let part: HTMLElement | undefined;
	let day: HTMLElement | undefined;
	for (const row of list.querySelectorAll<HTMLElement>(".part, .day, .release")) {
		if (!row.matches(".release")) {
			row.hidden = words.length > 0;
			if (row.matches(".part")) part = row;
			else day = row;
			continue;
		}
		const details = row.querySelector("details");
		const inSummary = has(row.querySelector(".version")) || has(row.querySelector(".summary, .nothing"));
		let inChanges = 0;
		for (const change of row.querySelectorAll<HTMLElement>("[data-change]")) {
			const found = has(change);
			if (found) inChanges += 1;
			change.hidden = words.length > 0 && !found;
		}
		for (const kind of row.querySelectorAll<HTMLElement>("[data-changes]"))
			kind.hidden = !kind.querySelector("[data-change]:not([hidden])");
		// Its changes are all shown when only its title has the words.
		if (inSummary && inChanges === 0)
			for (const hidden of row.querySelectorAll<HTMLElement>(".changes [hidden]")) hidden.hidden = false;
		const internal = row.querySelector<HTMLElement>(".internal");
		if (internal) internal.hidden = words.length > 0 && inChanges > 0;
		row.hidden = !inSummary && inChanges === 0;
		if (details) details.open = words.length > 0 && inChanges > 0;
		if (row.hidden) continue;
		versions += 1;
		changes += inChanges;
		if (day) day.hidden = false;
		if (part) part.hidden = false;
	}
	mark(list, words);
	return { versions, changes };
}

function mark(list: HTMLElement, words: RegExp[]) {
	if (!("highlights" in CSS)) return;
	const ranges: Range[] = [];
	const texts = document.createTreeWalker(list, NodeFilter.SHOW_TEXT);
	while (words.length > 0 && texts.nextNode()) {
		const text = texts.currentNode as Text;
		if (text.parentElement?.closest("[hidden], .day, .more")) continue;
		for (const word of words) {
			for (const { index, 0: found } of text.data.matchAll(word)) {
				const range = document.createRange();
				range.setStart(text, index);
				range.setEnd(text, index + found.length);
				ranges.push(range);
			}
		}
	}
	CSS.highlights.set("found", new Highlight(...ranges));
}
