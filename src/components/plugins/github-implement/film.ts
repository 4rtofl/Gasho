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
			length: 11400 + typed,
			beats: [
				{ at: 0, moment: "talking" },
				{ at: 600, look: { at: "tabs", zoom: 1.6, phone: 1 } },
				{ at: 2200, moment: "reviewed", press: "tab" },
				{ at: 2900, moment: "reading" },
				{ at: 2900, look: { at: "thread", zoom: 1.7, phone: 1 } },
				{ at: 6300, look: { at: "tabs", zoom: 1.6, phone: 1 } },
				{ at: 7700, moment: "back", press: "session" },
				{ at: 7900, look: { at: ["talk", "composer"], zoom: 1.3, phone: 1, over: 900 } },
				{ at: 9200, moment: "writing", press: "field" },
				{ at: 9700 + typed, moment: "sent", press: "send" },
			],
		},
		{
			name: "承認が届いたら、そのままマージ",
			about: "新しいレビューが付くと、開いていないタブに数が出ます。",
			length: 11000,
			beats: [
				{ at: 0, moment: "fixed", look: { at: "tabs", zoom: 1.6, phone: 1 } },
				{ at: 2000, moment: "arrived" },
				{ at: 3600, moment: "approved", press: "tab" },
				{ at: 3700, look: { ...beside, at: "review" } },
				{ at: 6200, moment: "confirming", press: "merge" },
				{ at: 6300, look: { at: "head", zoom: 1.7, phone: 1, over: 900 } },
				{ at: 7700, moment: "merging", press: "confirm" },
				{ at: 8700, moment: "merged" },
			],
		},
		{
			name: "worktree まで片付ける",
			about: "要らなくなった worktree を、中のセッションごと消します。",
			length: 9400,
			beats: [
				{ at: 0, moment: "leftover" },
				{ at: 900, moment: "asking", press: "remove" },
				{ at: 1100, look: { at: "dialog", zoom: 1.7, phone: 1, over: 800 } },
				{ at: 3000, moment: "removing", press: "delete" },
				{ at: 3500, look: { at: "worktree-login-error", zoom: 1.7, phone: 1, over: 1100 } },
				{ at: 5000, moment: "removed" },
				{ at: 6500, look: { over: 1200 } },
			],
		},
	],
	{ moment: "approved" },
);
