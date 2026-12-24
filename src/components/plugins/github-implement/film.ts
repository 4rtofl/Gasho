// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

export const request = "mio の指摘を直して";
const typed = typing(request);

export const { scenes, still, during } = film(
	[
		{
			name: "指摘を読んで、隣の会話で直させる",
			about: "レビューした人がコードに付けたコメントも、差分と一緒に出ます。",
			length: 14000 + typed,
			beats: [
				{ at: 0, moment: "talking", look: beside },
				{ at: 1500, moment: "reviewed", press: "tab" },
				{ at: 2500, moment: "reading" },
				{ at: 3700, look: { at: "thread", zoom: 1.7, phone: 1 } },
				{ at: 7700, look: beside },
				{ at: 9300, moment: "back", press: "session" },
				{ at: 9700, look: { at: ["talk", "composer"], zoom: beside.zoom, phone: 1, over: 800 } },
				{ at: 11100, moment: "writing", press: "field" },
				{ at: 12100 + typed, moment: "sent", press: "send" },
			],
		},
		{
			name: "承認が届いたら、そのままマージ",
			about: "新しいレビューが付くと、開いていないタブに数が出ます。",
			length: 11600,
			beats: [
				{ at: 0, moment: "fixed", look: beside },
				{ at: 1300, moment: "arrived" },
				{ at: 2900, moment: "approved", press: "tab" },
				{ at: 5700, moment: "confirming", press: "merge" },
				{ at: 6100, look: { at: "head", zoom: 1.7, phone: 1 } },
				{ at: 8000, moment: "merging", press: "confirm" },
				{ at: 9000, moment: "merged" },
			],
		},
		{
			name: "worktree まで片付ける",
			about: "要らなくなった worktree を、中のセッションごと消します。",
			length: 10000,
			beats: [
				{ at: 0, moment: "leftover", look: { at: "head", zoom: 1.7, phone: 1 } },
				{ at: 1100, moment: "asking", press: "remove" },
				{ at: 1500, look: { at: ["worktree-login-error", "dialog"], zoom: 1.45, phone: 1 } },
				{ at: 4600, moment: "removing", press: "delete" },
				{ at: 5700, moment: "removed" },
				{ at: 7600, look: { over: 1300 } },
			],
		},
	],
	{ moment: "approved" },
);
