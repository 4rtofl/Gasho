// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const request = "README にも使い方を書いておいて";

export const { scenes, still, during } = film(
	[
		{
			name: "標準の送信ボタンは白",
			about: "隣の VS Code では、「コミット」ボタンが青色です。",
			length: 5300,
			beats: [
				{ at: 0, moment: "white", look: {} },
				{ at: 500, look: { at: "composer", zoom: 2.4, phone: 1, over: 1900 } },
				{ at: 3800, look: { over: 1500 } },
			],
		},
		{
			name: "インストールすると VS Code と同じ配色になる",
			about: "＋（入れる）を押すと、画面全体の配色が切り替わります。設定は不要です。",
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
			name: "ボタンも背景も VS Code と同じ色になる",
			about: "送信ボタンの青と背景のグレーは、VS Code と同じ値です。",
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
