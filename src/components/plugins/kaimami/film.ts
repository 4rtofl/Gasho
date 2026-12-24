// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";

export const question = "なぜテストが落ちている？";
const typed = typing(question, 70);

export const { scenes, still, during } = film(
	[
		{
			name: "作業を止めずに、いまを聞く",
			about: "横のパネルに、いま・済んだこと・残りが出ます。",
			length: 9600,
			beats: [
				{ at: 0, moment: "working" },
				{ at: 600, look: { at: "header", zoom: 1.7, phone: 1 } },
				{ at: 2200, moment: "opened", press: "peek" },
				{ at: 2500, look: { at: "both", zoom: 1.2, phone: 1 } },
				{ at: 4100, moment: "peeking", press: "ask" },
				{ at: 5000, moment: "stepped" },
				{ at: 6000, moment: "answered" },
				{ at: 6300, look: { at: "answers", zoom: 1.9, phone: 1, over: 900 } },
			],
		},
		{
			name: "落ちた理由も、作業中に聞ける",
			about: "質問を書いて「覗く」を押すと、答えが上に足されます。",
			length: 12600 + typed,
			beats: [
				{ at: 0, moment: "checking", look: { at: "activity", zoom: 1.9, phone: 1 } },
				{ at: 1100, moment: "failed" },
				{ at: 2000, moment: "looking" },
				{ at: 2600, moment: "wondering", look: { at: "answers", zoom: 1.9, phone: 1 } },
				{ at: 4100, moment: "typing", press: "field" },
				{ at: 5100 + typed, moment: "asking", press: "ask" },
				{ at: 6500 + typed, moment: "told" },
				{ at: 8600 + typed, look: { at: "both", zoom: 1.2, phone: 1, over: 1200 } },
				{ at: 8900 + typed, moment: "fixing" },
				{ at: 9900 + typed, moment: "again" },
				{ at: 11100 + typed, moment: "passed" },
			],
		},
	],
	{ moment: "answered", look: { at: "both", zoom: 1.2, phone: 1 } },
);
