// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "タブの中の会話まで、左に並ぶ",
			about: "worktree とタブを順に押していたのが、1 回で済みます。上のタブは消えます。",
			length: 12200,
			beats: [
				{ at: 0, moment: "other", look: { at: "left", zoom: 1.7, phone: 1 } },
				{ at: 1000, moment: "login", press: "worktree-login-error" },
				{ at: 2300, moment: "tabbed", press: "tab-test" },
				{ at: 3500, moment: "installed" },
				{ at: 4900, moment: "sessions" },
				{ at: 6400, look: { at: "rows", zoom: 1.7, phone: 1 } },
				{ at: 8000, moment: "one", press: "english" },
				{ at: 9600, look: { over: 1300 } },
			],
		},
		{
			name: "返事を待つ会話が、一覧で分かる",
			about: "行に「確認」が出ます。会話を開くと、その場で答えられます。",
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
