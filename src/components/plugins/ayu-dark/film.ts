// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";

export const request = "種類も、必須にして";
const typed = typing(request, 70);

export const { scenes, still, during } = film(
	[
		{
			name: "同じ画面が、紺に替わる",
			about: "設定の「表示」で選びます。いつでも標準に戻せます。",
			length: 8800,
			beats: [
				{ at: 0, moment: "plain" },
				{ at: 1600, moment: "choosing", press: "menu-設定" },
				{ at: 1700, look: { at: "themes", zoom: 1.5, phone: 1.05 } },
				{ at: 3600, moment: "worn", press: "theme-ayu" },
				{ at: 4800, look: { over: 1100 } },
				{ at: 6300, moment: "back", press: "settings-back" },
			],
		},
		{
			name: "次に押すものが、黄で分かる",
			about: "書き始めると、送信のボタンが黄に変わります。",
			length: 7600 + typed,
			beats: [
				{ at: 0, moment: "ready", look: { at: "composer", zoom: 1.8, phone: 1.05 } },
				{ at: 1100, moment: "writing", press: "field" },
				{ at: 2400 + typed, moment: "asked", press: "send" },
				{ at: 2700 + typed, look: { over: 1300 } },
				{ at: 5200 + typed, moment: "answered" },
			],
		},
	],
	{ moment: "back" },
);
