// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";

export const request = "README にも、使い方を書いておいて";
const typed = typing(request, 60);

export const { scenes, still, during } = film(
	[
		{
			name: "入れると、隣の VS Code とそろう",
			about: "＋ を押すと、画面の全体が替わります。設定は要りません。",
			length: 6600,
			beats: [
				{ at: 0, moment: "shelf", look: {} },
				{ at: 1400, moment: "going", press: "add" },
				{ at: 2200, moment: "worn" },
			],
		},
		{
			name: "コミットも指示も、同じ青のボタン",
			about: "背景の灰色も、VS Code と同じ値です。",
			length: 9600 + typed,
			beats: [
				{ at: 0, moment: "talk" },
				{ at: 400, look: { at: "commit", zoom: 1.8, phone: 1, over: 1300 } },
				{ at: 2900, look: { at: "send", zoom: 1.8, phone: 1, over: 1700 } },
				{ at: 5300, moment: "writing", press: "field" },
				{ at: 6200 + typed, look: { over: 1300 } },
			],
		},
	],
	{ moment: "writing" },
);
