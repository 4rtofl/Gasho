// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";

export const LETTER = 75;
export const serve = "npm run dev";
const typed = typing(serve, LETTER);

export const { scenes, still, during } = film(
	[
		{
			name: "直された瞬間が、隣のログに出る",
			about: "開発サーバーを、作業中の会話の横で動かせます。",
			length: 9600 + typed,
			beats: [
				{ at: 0, moment: "opened", look: { at: "terminal", zoom: 1.7, phone: 1.1 } },
				{ at: 700, moment: "serving" },
				{ at: 1000 + typed, moment: "started" },
				{ at: 1700 + typed, moment: "served" },
				{ at: 2100 + typed, look: { at: "both", zoom: 1.2, phone: 1, over: 1300 } },
				{ at: 4300 + typed, moment: "edited" },
				{ at: 6700 + typed, moment: "styled" },
			],
		},
		{
			name: "閉じても、動き続ける",
			about: "開き直すと、閉じていたあいだの出力も残っています。",
			length: 10200,
			beats: [
				{ at: 0, moment: "ready" },
				{ at: 1700, moment: "closed", press: "close" },
				{ at: 2900, moment: "repaired" },
				{ at: 4400, moment: "finished" },
				{ at: 6000, moment: "again", press: "shell" },
				{ at: 6200, look: { at: "terminal", zoom: 1.7, phone: 1.1 } },
			],
		},
	],
	{ moment: "styled", look: { at: "both", zoom: 1.2, phone: 1 } },
);
