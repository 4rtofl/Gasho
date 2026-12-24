// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const request = "README にも、使い方を書いておいて";

export const { scenes, still, during } = film(
	[
		{
			name: "入れると、隣の VS Code とそろう",
			about: "＋ を押すと、画面の全体が替わります。設定は要りません。",
			length: 7800,
			beats: [
				{ at: 0, moment: "shelf", look: {} },
				{ at: 1400, moment: "going", press: "add" },
				{ at: 2000, moment: "worn" },
			],
		},
		{
			name: "コミットも指示も、同じ青のボタン",
			about: "背景の灰色も、VS Code と同じ値です。",
			length: 9900,
			beats: [
				{ at: 0, moment: "talk" },
				{ at: 400, look: { at: "commit", zoom: 1.8, phone: 1.5, over: 1300 } },
				{ at: 3100, look: { at: "composer", zoom: 2.4, phone: 1, over: 2300 } },
				{ at: 7000, look: { over: 1500 } },
			],
		},
	],
	{ moment: "worn" },
);
