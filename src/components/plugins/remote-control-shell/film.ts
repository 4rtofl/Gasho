// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../../texts.ts";
import { film, typing } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

export const LETTER = 75;
export const serve = "npm run dev";
const typed = typing(serve, LETTER);

export const { scenes, still, during } = film(
	[
		{
			name: text("plugins-remote-control-shell-film-serve"),
			length: 12900 + typed,
			beats: [
				{ at: 0, moment: "working", look: beside },
				{ at: 1000, moment: "opened", press: "shell" },
				{ at: 1400, look: { at: "terminal", zoom: 2.07, phone: 1 } },
				{ at: 2800, moment: "serving" },
				{ at: 3100 + typed, moment: "started" },
				{ at: 3800 + typed, moment: "served" },
				{ at: 4800 + typed, look: { at: "both", zoom: 1.6, phone: 1, over: 1200 } },
				{ at: 6000 + typed, moment: "watched" },
				{ at: 6900 + typed, moment: "edited" },
				{ at: 7600 + typed, moment: "updated" },
				{ at: 9500 + typed, moment: "styled" },
				{ at: 10200 + typed, moment: "restyled" },
			],
		},
		{
			name: text("plugins-remote-control-shell-film-close"),
			length: 11900,
			beats: [
				{ at: 0, moment: "ready", look: beside },
				{ at: 1000, moment: "closed", press: "close" },
				{ at: 2300, moment: "repaired" },
				{ at: 4500, moment: "again", press: "shell" },
				{ at: 4900, look: { at: "recent", zoom: 2.6, phone: 1 } },
				{ at: 7900, look: { ...beside, over: 1200 } },
				{ at: 9300, moment: "finished" },
			],
		},
	],
	{ moment: "restyled", look: beside },
);
