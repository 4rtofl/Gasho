// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../../texts.ts";
import { film, typing } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

export const request = text("plugins-github-implement-request");
const typed = typing(request);

export const { scenes, still, during } = film(
	[
		{
			name: text("plugins-github-implement-film-fix"),
			length: 19500 + typed,
			beats: [
				{ at: 0, moment: "talking", look: beside },
				{ at: 1000, moment: "reviewed", press: "tab" },
				{ at: 2000, moment: "reading" },
				{ at: 3200, look: { at: ["mio", "thread"], zoom: 1.85, phone: 1 } },
				{ at: 8500, look: { ...beside, over: 1200 } },
				{ at: 10200, moment: "back", press: "session" },
				{ at: 10600, look: { at: "composer", zoom: beside.zoom, phone: 1 } },
				{ at: 12300, moment: "writing", press: "field" },
				{ at: 13200 + typed, moment: "sent", press: "send" },
				{ at: 15500 + typed, moment: "fixed" },
			],
		},
		{
			name: text("plugins-github-implement-film-merge"),
			length: 12700,
			beats: [
				{ at: 0, moment: "requested", look: { at: "tabs", zoom: 2.8, phone: 1 } },
				{ at: 900, moment: "arrived" },
				{ at: 2900, moment: "approved", press: "tab" },
				{ at: 3100, look: { at: "head", zoom: 1.8, phone: 1, over: 1200 } },
				{ at: 6400, moment: "confirming", press: "merge" },
				{ at: 8000, moment: "merging", press: "confirm" },
				{ at: 9000, moment: "merged" },
			],
		},
		{
			name: text("plugins-github-implement-film-remove"),
			length: 9900,
			beats: [
				{ at: 0, moment: "leftover", look: { at: "head", zoom: 1.8, phone: 1 } },
				{ at: 1000, moment: "asking", press: "remove" },
				{ at: 1400, look: { at: ["worktree-login-error", "dialog"], zoom: 1.45, phone: 1 } },
				{ at: 4700, moment: "removing", press: "delete" },
				{ at: 5800, moment: "gone" },
				{ at: 6800, moment: "removed" },
				{ at: 7100, look: { over: 1300 } },
			],
		},
	],
	{ moment: "approved" },
);
