// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * Whether what moves may start by itself. Where the system asks for less motion it may not, until the reader presses a
 * button that plays something. From then on all of it may, on every page in this tab, until they stop something.
 */
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const KEY = "motion";
let asked = false;
try {
	asked = sessionStorage.getItem(KEY) !== null;
} catch {
	// Storage can be blocked. Then it holds for the page.
}

declare global {
	interface HTMLElementEventMap {
		/** A figure that moves once (Once.astro) goes to its start, moves from there, or, without either, is as drawn. */
		once: CustomEvent<"waits" | "on" | undefined>;
	}
}

const listeners = new Set<(welcome: boolean) => void>();

export const motion = {
	get welcome() {
		return !calm.matches || asked;
	},
	/** The reader has pressed play, or stop. */
	ask(plays: boolean) {
		if (!calm.matches || asked === plays) return;
		asked = plays;
		try {
			plays ? sessionStorage.setItem(KEY, "plays") : sessionStorage.removeItem(KEY);
		} catch {}
		for (const listener of listeners) listener(plays);
	},
	onChange(listener: (welcome: boolean) => void) {
		listeners.add(listener);
	},
};
