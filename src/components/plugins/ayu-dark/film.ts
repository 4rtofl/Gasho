// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const request = "種類も、必須にして";

export const { scenes, still, during } = film(
	[
		{
			name: "同じ画面が、紺に替わる",
			about: "入れるとすぐ替わります。無効にすれば、標準に戻ります。",
			length: 10400,
			beats: [
				{ at: 0, moment: "plain" },
				{ at: 1500, moment: "shelf", press: "menu-プラグイン" },
				{ at: 2900, moment: "detail", press: "card" },
				{ at: 4700, moment: "changing", press: "install" },
				{ at: 5000, moment: "worn" },
				{ at: 6800, moment: "closed", press: "install-close" },
				{ at: 8300, moment: "back", press: "worktree-contact-form" },
			],
		},
		{
			name: "次に押すものが、黄で分かる",
			about: "送るボタンも、許可のボタンも、ayu の黄になります。",
			length: 10700,
			beats: [
				{ at: 0, moment: "ready", look: { at: "composer", zoom: 1.8, phone: 1 } },
				{ at: 1900, moment: "asked", press: "send" },
				{ at: 3700, moment: "wanted" },
				{ at: 5900, moment: "allowed", press: "allow" },
				{ at: 6900, look: { over: 1300 } },
			],
		},
	],
	{ moment: "back" },
);
