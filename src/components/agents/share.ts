// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../texts.ts";
import { film, typing } from "../film/script.ts";

/** The worktrees that the app makes for the work: it ends their names with letters of its own. */
export const [PAGE, API] = ["page-21b1a3", "api-61e269"] as const;

/** One prompt, the agents that share its work, and their results in one answer (Share.astro). */
export const story = film(
	(sent: number = 1500 + typing(text("agents-share-request")) + 500) => [
		{
			name: text("agents-share-send"),
			length: sent + 1700,
			beats: [
				{ at: 0, moment: "empty" },
				// All of the screen beside the list.
				{ at: 300, look: { at: "composer", zoom: 1.25, phone: 1.6 } },
				{ at: 1500, moment: "asking", press: "ask" },
				{ at: sent, moment: "asked", press: "send" },
				{ at: sent + 300, look: { at: "opening", zoom: 1, phone: 1.6, over: 900 } },
			],
		},
		{
			name: text("agents-share-work"),
			length: 13_800,
			beats: [
				{ at: 0, moment: "designing" },
				{ at: 2200, moment: "designed" },
				// On a phone, there is no room for the list and the screen beside it together.
				{ at: 2400, look: { at: "worktree-sign-up", zoom: 1, phone: 1.6, over: 700 } },
				{ at: 3200, moment: "building" },
				{ at: 5200, moment: "opened", press: `worktree-${PAGE}` },
				{ at: 5300, look: { at: "opening", zoom: 1, phone: 1.6, over: 700 } },
				{ at: 7700, look: { at: "worktree-sign-up", zoom: 1, phone: 1.6, over: 700 } },
				{ at: 8800, moment: "returned", press: "worktree-sign-up" },
				{ at: 8900, look: { at: "opening", zoom: 1, phone: 1.6, over: 700 } },
				{ at: 9700, moment: "built" },
				{ at: 10_100, moment: "reviewing" },
				{ at: 12_400, moment: "reviewed" },
			],
		},
		{
			name: text("agents-share-get"),
			length: 7000,
			beats: [
				{ at: 0, moment: "ending" },
				{ at: 700, moment: "answered", look: { at: "answer", zoom: 1, phone: 1.6, over: 600 } },
			],
		},
	],
	{ moment: "answered", look: { at: "answer", zoom: 1, phone: 1.6 } },
);
