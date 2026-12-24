// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "タブの中の会話まで、左に並ぶ",
			about: "worktree とタブを順に選んでいたのが、1 回で済みます。上のタブは消えます。",
			length: 11000,
			beats: [
				{ at: 0, moment: "login", look: {} },
				{ at: 200, look: { at: "left", zoom: 1.7, phone: 1, over: 1200 } },
				{ at: 1900, moment: "installed" },
				{ at: 3500, moment: "sessions" },
				{ at: 5900, moment: "one", press: "test" },
				{ at: 7700, look: { over: 1300 } },
			],
		},
		{
			name: "リポジトリを畳んでも、返事待ちが分かる",
			about: "見出しに「確認」の数が出ます。会話を開くと、その場で答えられます。",
			length: 13100,
			beats: [
				{ at: 0, moment: "listed", look: { at: "left", zoom: 1.7, phone: 1 } },
				{ at: 1000, moment: "folded", press: "sample-app" },
				{ at: 3500, moment: "unfolded", press: "sample-app" },
				{ at: 5000, moment: "asked", press: "sign-up" },
				{ at: 5400, look: { at: ["sign-up", "permission"], zoom: 1.64, phone: 1, over: 1200 } },
				{ at: 9200, moment: "allowed", press: "allow" },
				{ at: 10800, moment: "resumed" },
			],
		},
	],
	{ moment: "sessions" },
);
