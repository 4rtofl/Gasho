// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "選ぶと、画面の全体が替わる",
			about: "設定の「表示」に並ぶので、いつでも標準に戻せます。",
			length: 6800,
			beats: [
				{ at: 0, moment: "plain" },
				{ at: 200, look: { at: "themes", zoom: 1.6, phone: 1.05 } },
				{ at: 2300, moment: "worn", press: "theme-ayu" },
				{ at: 3700, look: { over: 1300 } },
			],
		},
		{
			name: "次に押すものが、黄で目に入る",
			about: "地の紺は、どの画面へ移っても同じです。",
			length: 10000,
			beats: [
				{ at: 0, moment: "home" },
				{ at: 400, look: { at: "new-session", zoom: 2, phone: 1.4 } },
				{ at: 2700, look: { at: "home-問い合わせのフォーム", zoom: 1.4, phone: 1 } },
				{ at: 4300, moment: "talk", press: "home-問い合わせのフォーム" },
				{ at: 4500, look: { at: "answer", zoom: 1.6, phone: 1.05 } },
				{ at: 6500, look: { at: "composer", zoom: 1.9, phone: 1.05 } },
				{ at: 8300, look: {} },
			],
		},
	],
	{ moment: "talk", look: { at: "answer", zoom: 1.15, phone: 1 } },
);
