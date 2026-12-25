// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../../texts.ts";
import { film, typing } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

export const request = text("plugins-github-request");
const typed = typing(request, 60);

export const { scenes, still, during } = film(
	[
		{
			name: text("plugins-github-film-log"),
			length: 7200,
			beats: [
				{ at: 0, moment: "runs", look: beside },
				{ at: 1000, moment: "failed", press: "run-82" },
				{ at: 2000, look: { at: "log", zoom: 2.5, phone: 1, over: 1350 } },
			],
		},
		{
			name: text("plugins-github-film-fix"),
			length: 15600 + typed,
			beats: [
				{ at: 0, moment: "read", look: { at: "log", zoom: 2.5, phone: 1 } },
				{ at: 700, moment: "ready", look: { at: ["composer", "log"], zoom: beside.zoom, phone: 1, over: 1200 } },
				{ at: 2700, moment: "writing", press: "field" },
				{ at: 3700 + typed, moment: "asked", press: "send" },
				{ at: 4500 + typed, look: beside },
				{ at: 6200 + typed, moment: "list", press: "back" },
				{ at: 7300 + typed, moment: "running" },
				{ at: 7800 + typed, look: { at: "newest", zoom: 2.5, phone: 1, over: 1450 } },
				{ at: 9900 + typed, moment: "passed" },
				{ at: 11600 + typed, look: { ...beside, over: 1200 } },
				{ at: 13000 + typed, moment: "answered" },
			],
		},
	],
	{ moment: "failed", look: beside },
);
