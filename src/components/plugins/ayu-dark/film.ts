// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";

export const request = "README にも、使い方を書いておいて";
const typed = typing(request, 60);

export const { scenes, still, during } = film(
	[
		{
			name: "選ぶと、画面の全体が替わる",
			about: "設定の「表示」に並ぶので、いつでも標準に戻せます。",
			length: 7000,
			beats: [
				{ at: 0, moment: "plain" },
				{ at: 200, look: { at: "themes", zoom: 1.6, phone: 1.05 } },
				{ at: 2300, moment: "worn", press: "theme-ayu" },
				{ at: 4100, look: { over: 1300 } },
			],
		},
		{
			name: "どの画面へ移っても、同じ色",
			about: "ボタン・会話・コード・入力欄まで替わります。",
			length: 10900 + typed,
			beats: [
				{ at: 0, moment: "home" },
				{ at: 600, look: { at: "new-session", zoom: 2.2, phone: 1.4 } },
				{ at: 2500, look: { at: "home-API の型", zoom: 1.6, phone: 1 } },
				{ at: 4400, moment: "talk", press: "home-API の型" },
				{ at: 4600, look: { at: "answer", zoom: 1.7, phone: 1.05 } },
				{ at: 6900, look: { at: "composer", zoom: 1.7, phone: 1.05 } },
				{ at: 8200, moment: "writing", press: "field" },
				{ at: 9000 + typed, look: {} },
			],
		},
	],
	{ moment: "talk", look: { at: "answer", zoom: 1.2, phone: 1 } },
);
