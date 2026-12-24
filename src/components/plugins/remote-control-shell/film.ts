// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

export const LETTER = 75;
export const serve = "npm run dev";
const typed = typing(serve, LETTER);

export const { scenes, still, during } = film(
	[
		{
			name: "エージェントが直すと、隣のログに出る",
			about: "開発サーバーを、作業中の会話の横で動かせます。",
			length: 11700 + typed,
			beats: [
				{ at: 0, moment: "working", look: beside },
				{ at: 1500, moment: "opened", press: "shell" },
				{ at: 1900, look: { at: "terminal", zoom: 1.7, phone: 1 } },
				{ at: 3300, moment: "serving" },
				{ at: 3600 + typed, moment: "started" },
				{ at: 4300 + typed, moment: "served" },
				{ at: 5000 + typed, look: { ...beside, over: 1200 } },
				{ at: 6300 + typed, moment: "watched" },
				{ at: 7400 + typed, moment: "edited" },
				{ at: 9300 + typed, moment: "styled" },
			],
		},
		{
			name: "閉じても、動き続ける",
			about: "開き直すと、閉じていたあいだの出力も残っています。",
			length: 10000,
			beats: [
				{ at: 0, moment: "ready", look: beside },
				{ at: 1300, moment: "closed", press: "close" },
				{ at: 2500, moment: "repaired" },
				{ at: 3900, moment: "finished" },
				{ at: 5700, moment: "again", press: "shell" },
				{ at: 6100, look: { at: "terminal", zoom: 1.7, phone: 1 } },
			],
		},
	],
	{ moment: "styled", look: beside },
);
