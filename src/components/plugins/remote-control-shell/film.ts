// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";

export const LETTER = 75;
export const look = "git status --short";
export const serve = "npm run dev";

export const { scenes, still, during } = film(
	[
		{
			name: "会話の横で、すぐ打てる",
			about: "別のマシンのセッションでも、そのフォルダーのまま開きます。",
			length: 7400 + typing(look, LETTER),
			beats: [
				{ at: 0, moment: "opened", look: { at: "both", zoom: 1.2, phone: 1 } },
				{ at: 900, moment: "looking" },
				{ at: 1100, look: { at: "terminal", zoom: 1.7, phone: 1.1, over: 1400 } },
				{ at: 1300 + typing(look, LETTER), moment: "listed" },
				{ at: 4300 + typing(look, LETTER), look: { at: "both", zoom: 1.2, phone: 1 } },
				{ at: 4900 + typing(look, LETTER), moment: "checked" },
			],
		},
		{
			name: "閉じても、動き続ける",
			about: "開き直すと、続きから出ます。出力は会話に入りません。",
			length: 11200,
			beats: [
				{ at: 0, moment: "ready", look: { at: "terminal", zoom: 1.7, phone: 1.1 } },
				{ at: 700, moment: "serving" },
				{ at: 1100 + typing(serve, LETTER), moment: "started" },
				{ at: 1900 + typing(serve, LETTER), moment: "served" },
				{ at: 3000 + typing(serve, LETTER), look: { at: "both", zoom: 1.2, phone: 1 } },
				{ at: 4600 + typing(serve, LETTER), moment: "closed", press: "close" },
				{ at: 6300 + typing(serve, LETTER), moment: "again", press: "shell" },
				{ at: 6700 + typing(serve, LETTER), look: { at: "terminal", zoom: 1.7, phone: 1.1 } },
				{ at: 8300 + typing(serve, LETTER), moment: "reloaded" },
			],
		},
	],
	{ moment: "listed", look: { at: "both", zoom: 1.2, phone: 1 } },
);
