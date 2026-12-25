// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** A text, or what is put into a copy of the element. */
type Way = string | ((copy: HTMLElement) => void);

/**
 * Keeps an element as high as the highest of what a figure puts into it, so that what is below does not move when the
 * scenes change by themselves. Measured again when its width changes.
 */
export function reserve(element: HTMLElement, ways: readonly Way[]) {
	let width = 0;
	const measure = () => {
		const copy = element.cloneNode(true) as HTMLElement;
		copy.removeAttribute("aria-live");
		copy.ariaHidden = "true";
		Object.assign(copy.style, { position: "absolute", visibility: "hidden", minHeight: "0", width: `${width}px` });
		// Radio buttons of the same name would uncheck those of the element.
		for (const input of copy.querySelectorAll("input")) input.removeAttribute("name");
		element.after(copy);
		const heights = ways.map((way) => {
			if (typeof way === "string") copy.textContent = way;
			else way(copy);
			return copy.getBoundingClientRect().height;
		});
		copy.remove();
		element.style.minHeight = `${Math.max(...heights)}px`;
	};
	new ResizeObserver(() => {
		const now = element.getBoundingClientRect().width;
		if (now === width || now === 0) return;
		width = now;
		measure();
	}).observe(element);
	document.fonts.ready.then(() => {
		if (width > 0) measure();
	});
}
