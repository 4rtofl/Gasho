// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../../texts.ts";
import { film } from "../../film/script.ts";
import { besideIn } from "../kit/look.ts";

const beside = besideIn(1400);

export const { scenes, still, during } = film(
	[
		{
			name: text("plugins-github-review-film-start"),
			length: 14300,
			beats: [
				{ at: 0, moment: "list" },
				{ at: 200, look: { at: "rows", zoom: 1.33, phone: 1 } },
				{ at: 1800, moment: "menu", press: "batch" },
				{ at: 3200, moment: "choosing", press: "template" },
				{ at: 3600, look: { at: "dialog", zoom: 1.9, phone: 1 } },
				{ at: 6600, moment: "first", press: "start" },
				{ at: 7400, moment: "second" },
				{ at: 8100, moment: "third" },
				{ at: 8800, moment: "fourth" },
				{ at: 9500, moment: "started" },
				{ at: 10700, moment: "begun", press: "shut" },
				{ at: 11000, look: { at: "started", zoom: 1.6, phone: 1, over: 1300 } },
			],
		},
		{
			name: text("plugins-github-review-film-read"),
			length: 12600,
			beats: [
				{ at: 0, moment: "waiting" },
				{ at: 100, look: { at: "rows", zoom: 1.33, phone: 1 } },
				{ at: 1300, moment: "good" },
				{ at: 2800, moment: "bad" },
				{ at: 5000, moment: "reading", press: "pull-49" },
				{ at: 5400, look: { at: "result", zoom: 2.7, phone: 1, over: 1400 } },
			],
		},
		{
			name: text("plugins-github-review-film-return"),
			length: 11200,
			beats: [
				{ at: 0, moment: "read", look: { at: "rows", zoom: 1.33, phone: 1 } },
				{ at: 1000, moment: "asking", press: "send-back" },
				{ at: 1300, look: { at: "confirm", zoom: 1.9, phone: 1 } },
				{ at: 5300, moment: "asked", press: "ask" },
				{ at: 5700, look: { at: "started", zoom: 1.6, phone: 1, over: 1300 } },
				{ at: 6300, moment: "sent" },
				{ at: 8000, moment: "leaving" },
				{ at: 8400, moment: "cleared" },
			],
		},
	],
	{ moment: "reading", look: beside },
);
