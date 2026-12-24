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
			length: 20000 + typed,
			beats: [
				{ at: 0, moment: "talking", look: beside },
				{ at: 1500, moment: "reviewed", press: "tab" },
				{ at: 2500, moment: "reading" },
				{ at: 3700, look: { at: "thread", zoom: 1.85, phone: 1 } },
				{ at: 9000, look: { ...beside, over: 1200 } },
				{ at: 10700, moment: "back", press: "session" },
				{ at: 11100, look: { at: "composer", zoom: beside.zoom, phone: 1 } },
				{ at: 12800, moment: "writing", press: "field" },
				{ at: 13700 + typed, moment: "sent", press: "send" },
				{ at: 16000 + typed, moment: "fixed" },
			],
		},
		{
			name: "承認が届いたら、そのままマージ",
			about: "新しいレビューが付くと、開いていないタブに数が出ます。",
			length: 13200,
			beats: [
				{ at: 0, moment: "requested", look: beside },
				{ at: 1700, moment: "arrived" },
				{ at: 4300, moment: "approved", press: "tab" },
				{ at: 7100, moment: "confirming", press: "merge" },
				{ at: 7500, look: { at: "head", zoom: 1.8, phone: 1 } },
				{ at: 9500, moment: "merging", press: "confirm" },
				{ at: 10500, moment: "merged" },
			],
		},
		{
			name: "worktree まで片付ける",
			about: "要らなくなった worktree を、中のセッションごと消します。",
			length: 11600,
			beats: [
				{ at: 0, moment: "leftover", look: { at: "head", zoom: 1.8, phone: 1 } },
				{ at: 1300, moment: "asking", press: "remove" },
				{ at: 1700, look: { at: ["worktree-login-error", "dialog"], zoom: 1.45, phone: 1 } },
				{ at: 5000, moment: "removing", press: "delete" },
				{ at: 6100, moment: "gone" },
				{ at: 7100, moment: "removed" },
				{ at: 9000, look: { over: 1300 } },
			],
		},
	],
	{ moment: "approved" },
);
