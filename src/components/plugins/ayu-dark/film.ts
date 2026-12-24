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
			name: "標準の色と、見比べる",
			about: "左が標準、右が ayu Dark です。押すボタンは、白から黄に変わります。",
			length: 10600,
			beats: [
				{ at: 0, moment: "side" },
				{ at: 2200, look: { at: ["allow", "send"], zoom: 1.6, phone: 1, over: 1300 } },
				{ at: 4400, moment: "standard" },
				{ at: 6600, moment: "again" },
				{ at: 8600, look: { over: 1300 } },
			],
		},
	],
	{ moment: "side" },
);
