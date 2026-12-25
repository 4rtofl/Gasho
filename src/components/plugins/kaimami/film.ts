// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../../texts.ts";
import { film, typing } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

export const question = text("plugins-kaimami-question");
const typed = typing(question, 70);

export const { scenes, still, during } = film(
	[
		{
			name: text("plugins-kaimami-film-now"),
			length: 11500,
			beats: [
				{ at: 0, moment: "working", look: beside },
				{ at: 1000, moment: "opened", press: "peek" },
				{ at: 2600, moment: "peeking", press: "ask" },
				{ at: 3500, moment: "stepped" },
				{ at: 4500, moment: "answered" },
				{ at: 5000, look: { at: "answers", zoom: 2.5, phone: 1, over: 1200 } },
				{ at: 8700, look: { ...beside, over: 1100 } },
				{ at: 9900, moment: "tested" },
			],
		},
		{
			name: text("plugins-kaimami-film-ask"),
			length: 17300 + typed,
			beats: [
				{ at: 0, moment: "checking", look: beside },
				{ at: 300, look: { at: "steps", zoom: 2.46, phone: 1, over: 1200 } },
				{ at: 1800, moment: "failed" },
				{ at: 2700, moment: "looking" },
				{ at: 3400, moment: "wondering", look: { at: "answers", zoom: 2.5, phone: 1, over: 1600 } },
				{ at: 5600, moment: "typing", press: "field" },
				{ at: 6500 + typed, moment: "asking", press: "ask" },
				{ at: 7800 + typed, moment: "told" },
				{ at: 12000 + typed, look: { ...beside, over: 1100 } },
				{ at: 13300 + typed, moment: "fixing" },
				{ at: 14200 + typed, moment: "again" },
				{ at: 15200 + typed, moment: "passed" },
			],
		},
	],
	{ moment: "answered", look: beside },
);
