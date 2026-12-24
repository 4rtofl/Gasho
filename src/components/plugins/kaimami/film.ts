// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

export const question = "なぜテストが落ちている？";
const typed = typing(question, 70);

export const { scenes, still, during } = film(
	[
		{
			name: "作業を止めずに、いまを聞く",
			about: "横のパネルに、いま・済んだこと・残りが出ます。",
			length: 10800,
			beats: [
				{ at: 0, moment: "working", look: beside },
				{ at: 1500, moment: "opened", press: "peek" },
				{ at: 3100, moment: "peeking", press: "ask" },
				{ at: 4000, moment: "stepped" },
				{ at: 5000, moment: "answered" },
				{ at: 5500, look: { at: "answers", zoom: 1.8, phone: 1, over: 1100 } },
			],
		},
		{
			name: "落ちた理由も、作業中に聞ける",
			about: "質問を書いて「覗く」を押すと、答えが上に足されます。",
			length: 16500 + typed,
			beats: [
				{ at: 0, moment: "checking", look: beside },
				{ at: 1000, moment: "failed" },
				{ at: 1900, moment: "looking" },
				{ at: 3000, moment: "wondering", look: { at: "answers", zoom: 1.8, phone: 1, over: 1100 } },
				{ at: 5000, moment: "typing", press: "field" },
				{ at: 6000 + typed, moment: "asking", press: "ask" },
				{ at: 7300 + typed, moment: "told" },
				{ at: 11900 + typed, look: { ...beside, over: 1100 } },
				{ at: 13200 + typed, moment: "fixing" },
				{ at: 14100 + typed, moment: "again" },
				{ at: 15100 + typed, moment: "passed" },
			],
		},
	],
	{ moment: "answered", look: beside },
);
