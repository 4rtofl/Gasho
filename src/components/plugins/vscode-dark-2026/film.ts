// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const request = "README にも、使い方を書いておいて";

export const { scenes, still, during } = film(
	[
		{
			name: "標準の送信は、白いボタン",
			about: "隣の VS Code は、コミットが青です。背景の灰色も違います。",
			length: 5300,
			beats: [
				{ at: 0, moment: "white", look: {} },
				{ at: 500, look: { at: "composer", zoom: 2.4, phone: 1, over: 1900 } },
				{ at: 3800, look: { over: 1500 } },
			],
		},
		{
			name: "入れると、隣の VS Code とそろう",
			about: "＋ を押すと、画面の全体が替わります。設定は要りません。",
			length: 7600,
			beats: [
				{ at: 0, moment: "open" },
				{ at: 900, moment: "shelf", press: "menu-プラグイン" },
				{ at: 2600, moment: "going", press: "add" },
				{ at: 3200, moment: "worn" },
				{ at: 6600, moment: "back", press: "worktree-api-types" },
			],
		},
		{
			name: "コミットも指示も、同じ青のボタン",
			about: "背景の灰色も、VS Code と同じ値です。",
			length: 8200,
			beats: [
				{ at: 0, moment: "blue" },
				{ at: 500, look: { at: "button", zoom: 2.4, phone: 1.5, over: 1900 } },
				{ at: 4900, look: { over: 1500 } },
			],
		},
	],
	{ moment: "worn" },
);
