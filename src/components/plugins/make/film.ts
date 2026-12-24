// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";
import { another, build, link, requests } from "./sample.ts";

/** What gets typed, and how long a letter takes, in ms. */
export const LETTER = 55;
export const COMMAND = 32;
export const written = requests.map((text) => `"${text}"`).join(", ");
export const added = `, "${another}"`;
const typed = typing(written, LETTER);
const more = typing(added, LETTER);
const built = typing(build, COMMAND);
const linked = typing(link, COMMAND);

export const { scenes, still, during } = film(
	[
		{
			name: "1 行に、よく送る指示を書く",
			about: "この配列に書いた数だけ、ボタンができます。",
			length: 5000 + typed + built,
			beats: [
				{ at: 0, moment: "empty" },
				{ at: 100, look: { at: "code", zoom: 1.6, phone: 1.05 } },
				{ at: 1400, moment: "writing" },
				{ at: 1700 + typed, moment: "saved" },
				{ at: 1900 + typed, look: { at: "terminal", zoom: 1.6, phone: 1.05 } },
				{ at: 3000 + typed, moment: "building" },
				{ at: 3300 + typed + built, moment: "built" },
			],
		},
		{
			name: "もう 1 行で、Gasho につなぐ",
			about: "会話の下に、そのまま出ます。押すと送ります。",
			length: 9400 + linked,
			beats: [
				{ at: 0, moment: "linking" },
				{ at: 300 + linked, moment: "linked" },
				{ at: 900 + linked, look: { at: "result", zoom: 1.5, phone: 1.05 } },
				{ at: 1900 + linked, moment: "shown" },
				{ at: 4300 + linked, moment: "sent", press: "test" },
				{ at: 6600 + linked, moment: "tested" },
			],
		},
		{
			name: "書き足して保存すると、すぐ増える",
			about: "開いている画面が、読み直さなくても入れ替わります。",
			length: 7300 + more,
			beats: [
				{ at: 0, moment: "ready" },
				{ at: 100, look: { at: "code", zoom: 1.6, phone: 1.05 } },
				{ at: 1300, moment: "adding" },
				{ at: 1600 + more, moment: "resaved" },
				{ at: 1700 + more, look: { over: 1200 } },
				{ at: 2500 + more, moment: "rebuilt" },
				{ at: 3300 + more, look: { at: "result", zoom: 1.5, phone: 1.05 } },
				{ at: 4300 + more, moment: "grown" },
			],
		},
	],
	{ moment: "grown" },
);
