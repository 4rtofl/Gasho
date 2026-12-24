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
			name: "エージェントが直すと、隣のログに出る",
			about: "開発サーバーを、作業中の会話の横で動かせます。",
			length: 10400 + typed,
			beats: [
				{ at: 0, moment: "working", look: { at: "header", zoom: 1.7, phone: 1 } },
				{ at: 1500, moment: "opened", press: "shell" },
				{ at: 1600, look: { at: "terminal", zoom: 1.7, phone: 1 } },
				{ at: 2900, moment: "serving" },
				{ at: 3100 + typed, moment: "started" },
				{ at: 3700 + typed, moment: "served" },
				{ at: 4000 + typed, look: { at: "pair", zoom: 1.42, phone: 1, over: 1200 } },
				{ at: 4500 + typed, moment: "watched" },
				{ at: 5900 + typed, moment: "edited" },
				{ at: 8000 + typed, moment: "styled" },
			],
		},
		{
			name: "閉じても、動き続ける",
			about: "開き直すと、閉じていたあいだの出力も残っています。",
			length: 9000,
			beats: [
				{ at: 0, moment: "ready", look: { at: "both", zoom: 1.2, phone: 1 } },
				{ at: 1300, moment: "closed", press: "close" },
				{ at: 2300, moment: "repaired" },
				{ at: 3600, moment: "finished" },
				{ at: 5000, moment: "again", press: "shell" },
				{ at: 5200, look: { at: "terminal", zoom: 1.7, phone: 1 } },
			],
		},
	],
	{ moment: "styled", look: { at: "both", zoom: 1.2, phone: 1 } },
);
