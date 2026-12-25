// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { loopChoices } from "../film/loop.ts";
import { DOWN, GOES_ON, STOPS } from "./rules.ts";

export function run(root: HTMLElement) {
	const screen = root.querySelector<HTMLElement>("[data-screen]");
	loopChoices(root, {
		draw(_, time, moves) {
			// Whenever it stands still, it is where it tells the most.
			const at = moves ? time : STOPS;
			const stopped = at >= STOPS && at < GOES_ON;
			const down = at >= GOES_ON ? GOES_ON : STOPS;
			root.toggleAttribute("data-pressed", at >= down && at < down + DOWN);
			screen?.toggleAttribute("data-locked", stopped);
			if (screen) screen.dataset.wanders = moves && !stopped ? "" : "paused";
		},
	});
}
