// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * Whether figures may move, on every page and also the next time. They do, but not where the system asks for less motion.
 * There they wait until the reader presses a button that plays something. A press on one that stops holds everywhere.
 */
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const KEY = "motion";
/** `plays` is only for where the system asks for less motion. */
type Said = "plays" | "stopped" | undefined;

declare global {
	interface HTMLElementEventMap {
		/** A figure that moves once (Once.astro) goes to its start, moves from there, or, without either, is as drawn. */
		once: CustomEvent<"waits" | "on" | undefined>;
	}
}

function read(): Said {
	try {
		const said = localStorage.getItem(KEY);
		return said === "plays" || said === "stopped" ? said : undefined;
	} catch {
		// Storage can be blocked. Then it holds for the page.
		return said;
	}
}

let said: Said;
said = read();
const listeners = new Set<(welcome: boolean) => void>();
const isWelcome = () => (said ? said === "plays" : !calm.matches);
let welcome = isWelcome();

function tell() {
	if (welcome === isWelcome()) return;
	welcome = !welcome;
	for (const listener of listeners) listener(welcome);
}
/** In another tab, or while the page was away. */
function hear() {
	said = read();
	tell();
}
addEventListener("storage", hear);
addEventListener("pageshow", ({ persisted }) => persisted && hear());
calm.addEventListener("change", tell);

export const motion = {
	get welcome() {
		return welcome;
	},
	/** The reader has pressed play, or stop. */
	ask(plays: boolean) {
		if (plays === welcome) return;
		// Where nothing asks for less motion, nothing is kept, so that it does not count once the system does.
		said = plays ? (calm.matches ? "plays" : undefined) : "stopped";
		try {
			said ? localStorage.setItem(KEY, said) : localStorage.removeItem(KEY);
		} catch {}
		tell();
	},
	onChange(listener: (welcome: boolean) => void) {
		listeners.add(listener);
	},
};
