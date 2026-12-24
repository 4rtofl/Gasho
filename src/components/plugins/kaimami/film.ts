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
			length: 10300,
			beats: [
				{ at: 0, moment: "working", look: beside },
				{ at: 1000, moment: "opened", press: "peek" },
				{ at: 2600, moment: "peeking", press: "ask" },
				{ at: 3500, moment: "stepped" },
				{ at: 4500, moment: "answered" },
				{ at: 5000, look: { at: "answers", zoom: 1.8, phone: 1, over: 1100 } },
			],
		},
		{
			name: "落ちた理由も、作業中に聞ける",
			about: "質問を書いて「覗く」を押すと、答えが上に足されます。",
			length: 16100 + typed,
			beats: [
				{ at: 0, moment: "checking", look: beside },
				{ at: 600, moment: "failed" },
				{ at: 1500, moment: "looking" },
				{ at: 2600, moment: "wondering", look: { at: "answers", zoom: 1.8, phone: 1, over: 1100 } },
				{ at: 4600, moment: "typing", press: "field" },
				{ at: 5600 + typed, moment: "asking", press: "ask" },
				{ at: 6900 + typed, moment: "told" },
				{ at: 11500 + typed, look: { ...beside, over: 1100 } },
				{ at: 12800 + typed, moment: "fixing" },
				{ at: 13700 + typed, moment: "again" },
				{ at: 14700 + typed, moment: "passed" },
			],
		},
	],
	{ moment: "answered", look: beside },
);
