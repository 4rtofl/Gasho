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
			length: 9400,
			beats: [
				{ at: 0, moment: "plain" },
				{ at: 1000, moment: "shelf", press: "menu-プラグイン" },
				{ at: 2500, moment: "going", press: "add" },
				{ at: 3200, moment: "worn" },
				{ at: 5000, moment: "back", press: "worktree-contact-form" },
				{ at: 5700, look: { at: "composer", zoom: 1.8, phone: 1, over: 1300 } },
			],
		},
		{
			name: "次に押すものが、黄で分かる",
			about: "送るボタンも、許可のボタンも、ayu の黄になります。",
			length: 8800,
			beats: [
				{ at: 0, moment: "ready", look: { at: "composer", zoom: 1.8, phone: 1 } },
				{ at: 1000, moment: "asked", press: "send" },
				{ at: 2900, moment: "wanted" },
				{ at: 5300, look: { over: 1300 } },
			],
		},
	],
	{ moment: "back" },
);
