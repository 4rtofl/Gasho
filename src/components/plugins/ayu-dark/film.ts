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
			length: 10400,
			beats: [
				{ at: 0, moment: "plain", look: { at: "composer", zoom: 1.8, phone: 1 } },
				{ at: 700, look: { over: 1200 } },
				{ at: 2300, moment: "shelf", press: "menu-プラグイン" },
				{ at: 3700, moment: "going", press: "add" },
				{ at: 4300, moment: "worn" },
				{ at: 6100, moment: "back", press: "worktree-contact-form" },
				{ at: 6700, look: { at: "composer", zoom: 1.8, phone: 1, over: 1200 } },
			],
		},
		{
			name: "次に押すものが、黄で分かる",
			about: "送るボタンも、許可のボタンも、ayu の黄になります。",
			length: 8800,
			beats: [
				{ at: 0, moment: "ready", look: { at: "composer", zoom: 1.55, phone: 1 } },
				{ at: 1000, moment: "asked", press: "send" },
				{ at: 2700, moment: "wanted" },
				{ at: 5000, moment: "allowed", press: "allow" },
				{ at: 6600, moment: "passed" },
			],
		},
	],
	{ moment: "back" },
);
