// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const request = "種類も必須にして";

export const { scenes, still, during } = film(
	[
		{
			name: "画面全体の配色が変わる",
			about: "＋（入れる）を押すとすぐに切り替わり、アンインストールすると標準の配色に戻ります。",
			length: 9400,
			beats: [
				{ at: 0, moment: "plain", look: {} },
				{ at: 900, moment: "shelf", press: "menu-プラグイン" },
				{ at: 1500, look: { at: ["menu-プラグイン", "card-vscode-dark-2026"], zoom: 1.4, phone: 1, over: 1200 } },
				{ at: 3700, moment: "going", press: "add" },
				{ at: 4300, moment: "worn" },
				{ at: 5700, look: { over: 1300 } },
				{ at: 7700, moment: "back", press: "worktree-contact-form" },
			],
		},
		{
			name: "標準の配色と見比べる",
			about: "左が標準、右が ayu Dark です。主要なボタンの色が白から黄色に変わります。",
			length: 8200,
			beats: [
				{ at: 0, moment: "side" },
				{ at: 1600, look: { at: ["allow", "send"], zoom: 1.6, phone: 1, over: 1300 } },
				{ at: 4400, moment: "all" },
				{ at: 6300, look: { over: 1300 } },
			],
		},
	],
	{ moment: "side" },
);
