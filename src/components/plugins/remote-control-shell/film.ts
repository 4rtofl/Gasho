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
			length: 14800 + typed,
			beats: [
				{ at: 0, moment: "working", look: beside },
				{ at: 1500, moment: "opened", press: "shell" },
				{ at: 1900, look: { at: "terminal", zoom: 1.7, phone: 1 } },
				{ at: 3300, moment: "serving" },
				{ at: 3600 + typed, moment: "started" },
				{ at: 4300 + typed, moment: "served" },
				{ at: 5300 + typed, look: { ...beside, over: 1200 } },
				{ at: 6600 + typed, moment: "watched" },
				{ at: 7700 + typed, moment: "edited" },
				{ at: 8300 + typed, moment: "updated" },
				{ at: 10000 + typed, moment: "styled" },
				{ at: 10600 + typed, moment: "restyled" },
				{ at: 11500 + typed, look: { at: "terminal", zoom: 1.7, phone: 1 } },
			],
		},
		{
			name: "閉じても、動き続ける",
			about: "開き直すと、閉じていたあいだの出力も残っています。",
			length: 11600,
			beats: [
				{ at: 0, moment: "ready", look: beside },
				{ at: 1500, moment: "closed", press: "close" },
				{ at: 2800, moment: "repaired" },
				{ at: 4300, moment: "finished" },
				{ at: 7300, moment: "again", press: "shell" },
				{ at: 7700, look: { at: "terminal", zoom: 1.7, phone: 1 } },
			],
		},
	],
	{ moment: "restyled", look: beside },
);
