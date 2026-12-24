// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "タブの中の会話まで、左に並ぶ",
			about: "worktree とタブを順に選んでいたのが、1 回で済みます。上のタブは消えます。",
			length: 12600,
			beats: [
				{ at: 0, moment: "api", look: {} },
				{ at: 600, look: { at: "left", zoom: 1.6, phone: 1, over: 1200 } },
				{ at: 2600, moment: "other", press: "worktree-login-error" },
				{ at: 4300, moment: "login", press: "tab-login" },
				{ at: 5900, moment: "installed" },
				{ at: 7200, moment: "sessions" },
				{ at: 10200, moment: "one", press: "test" },
			],
		},
		{
			name: "リポジトリを畳んでも、返事待ちが分かる",
			about: "見出しに「確認」の数が出ます。会話を開くと、その場で答えられます。",
			length: 13400,
			beats: [
				{ at: 0, moment: "listed", look: { at: "left", zoom: 1.6, phone: 1 } },
				{ at: 1300, moment: "folded", press: "sample-app" },
				{ at: 3800, moment: "unfolded", press: "sample-app" },
				{ at: 5300, moment: "asked", press: "sign-up" },
				{ at: 5700, look: { at: ["sign-up", "permission"], zoom: 1.5, phone: 1, over: 1200 } },
				{ at: 9500, moment: "allowed", press: "allow" },
				{ at: 11100, moment: "resumed" },
			],
		},
	],
	{ moment: "sessions" },
);
