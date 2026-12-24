// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const request = "種類も、必須にして";

export const { scenes, still, during } = film(
	[
		{
			name: "同じ画面が、紺に替わる",
			about: "＋ を押すと、すぐ替わります。外せば、標準に戻ります。",
			length: 8800,
			beats: [
				{ at: 0, moment: "plain" },
				{ at: 1500, moment: "shelf", press: "menu-プラグイン" },
				{ at: 3100, moment: "going", press: "add" },
				{ at: 3900, moment: "worn" },
				{ at: 6100, moment: "back", press: "worktree-contact-form" },
			],
		},
		{
			name: "次に押すものが、黄で分かる",
			about: "送るボタンも、許可のボタンも、ayu の黄になります。",
			length: 9800,
			beats: [
				{ at: 0, moment: "ready", look: { at: "composer", zoom: 1.8, phone: 1 } },
				{ at: 2000, moment: "asked", press: "send" },
				{ at: 3900, moment: "wanted" },
				{ at: 6300, look: { over: 1300 } },
			],
		},
	],
	{ moment: "back" },
);
