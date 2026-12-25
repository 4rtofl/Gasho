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
			name: "よく使う指示を配列に書く",
			about: "配列に書いた数だけ、ボタンが作られます。",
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
			name: "ビルドして Gasho にインストールする",
			about: "会話の下にボタンが表示され、押すと指示が送信されます。",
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
			name: "保存するとすぐに反映される",
			about: "ページを再読み込みしなくても、表示が更新されます。",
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
