// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** Leaves only one topic's line bright, in the dial and below the window. Without a line, all of them are. */
export function trace(line?: number) {
	for (const element of document.querySelectorAll<HTMLElement | SVGElement>("[data-line]")) {
		element.toggleAttribute("data-dim", line !== undefined && Number(element.dataset.line) !== line);
	}
}
