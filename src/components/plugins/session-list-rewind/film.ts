// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "上のタブが、左の一覧に並ぶ",
			about: "worktree の中の会話まで、サイドバーに出ます。",
			length: 6800,
			beats: [
				{ at: 0, moment: "worktrees" },
				{ at: 700, look: { at: "left", zoom: 1.6, phone: 1 } },
				{ at: 3000, moment: "sessions" },
			],
		},
		{
			name: "1 回押すと、その会話が開く",
			about: "ほかの worktree の会話へも、そのまま移れます。",
			length: 7600,
			beats: [
				{ at: 0, moment: "first" },
				{ at: 1300, moment: "second", press: "tests" },
				{ at: 1700, look: { over: 1200 } },
				{ at: 4000, moment: "third", press: "top-page" },
			],
		},
		{
			name: "畳んでも、返事待ちは残る",
			about: "いくつ待っているかが、見出しの右に出ます。",
			length: 5600,
			beats: [
				{ at: 0, moment: "unfolded" },
				{ at: 100, look: { at: "list", zoom: 1.6, phone: 1.2 } },
				{ at: 2000, moment: "folded", press: "sample-app" },
			],
		},
	],
	{ moment: "sessions", look: { at: "left", zoom: 1.3, phone: 1 } },
);
