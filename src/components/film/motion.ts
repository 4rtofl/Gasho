// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * Whether figures may move, on every page and also the next time. They do until the reader presses a button that stops
 * one, also where the system asks for less motion: a figure that stands still there does not tell that it can move. What
 * moves the page itself (scrolling, going to another page) does follow the system.
 */
const KEY = "motion";
const STOPPED = "stopped";

const listeners = new Set<(welcome: boolean) => void>();
let welcome = true;

function tell(next: boolean) {
	if (welcome === next) return;
	welcome = next;
	for (const listener of listeners) listener(welcome);
}
/** What was pressed the last time, in another tab, or while the page was away. */
function hear() {
	try {
		tell(localStorage.getItem(KEY) !== STOPPED);
	} catch {
		// Storage can be blocked. Then it holds for the page.
	}
}
hear();
addEventListener("storage", hear);
addEventListener("pageshow", ({ persisted }) => persisted && hear());

export const motion = {
	get welcome() {
		return welcome;
	},
	/** The reader has pressed play, or stop. */
	ask(plays: boolean) {
		if (plays === welcome) return;
		try {
			plays ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, STOPPED);
		} catch {}
		tell(plays);
	},
	onChange(listener: (welcome: boolean) => void) {
		listeners.add(listener);
	},
};
