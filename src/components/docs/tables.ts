// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** Says on which sides a table goes on past its box: `data-before`, `data-after`. */
export function fade(box: HTMLElement) {
	const mark = () => {
		const left = box.scrollWidth - box.clientWidth - box.scrollLeft;
		box.toggleAttribute("data-before", box.scrollLeft > 1);
		box.toggleAttribute("data-after", left > 1);
	};
	box.addEventListener("scroll", mark, { passive: true });
	const size = new ResizeObserver(mark);
	for (const each of [box, ...box.children]) size.observe(each);
}
