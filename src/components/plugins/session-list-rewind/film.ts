// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "会話をサイドバーから直接開く",
			about: "worktree を選んでからタブを選ぶ操作が、1 回で済みます。上のタブは表示されなくなります。",
			length: 13100,
			beats: [
				{ at: 0, moment: "other", look: { at: "left", zoom: 1.7, phone: 1 } },
				{ at: 1500, moment: "login", press: "worktree-login-error" },
				{ at: 3000, moment: "tabbed", press: "tab-test" },
				{ at: 4400, moment: "installed" },
				{ at: 5800, moment: "sessions" },
				{ at: 7300, look: { at: "rows", zoom: 1.7, phone: 1 } },
				{ at: 8900, moment: "one", press: "english" },
				{ at: 10500, look: { over: 1300 } },
			],
		},
		{
			name: "確認待ちのセッションを一覧で見つける",
			about: "確認待ちのセッションには「確認」と表示されます。開くと、その場で回答できます。",
			length: 10400,
			beats: [
				{ at: 0, moment: "listed", look: { at: "rows", zoom: 1.7, phone: 1 } },
				{ at: 900, moment: "waits" },
				{ at: 2800, moment: "asked", press: "sign-up" },
				{ at: 3200, look: { at: ["sign-up", "allow"], zoom: 1.5, phone: 1, over: 1200 } },
				{ at: 6400, moment: "allowed", press: "allow" },
				{ at: 8000, moment: "resumed" },
			],
		},
	],
	{ moment: "waits", look: { at: "rows", zoom: 1.7, phone: 1 } },
);
