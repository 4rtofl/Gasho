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
			length: 19500 + typed,
			beats: [
				{ at: 0, moment: "talking", look: beside },
				{ at: 1000, moment: "reviewed", press: "tab" },
				{ at: 2000, moment: "reading" },
				{ at: 3200, look: { at: "thread", zoom: 1.85, phone: 1 } },
				{ at: 8500, look: { ...beside, over: 1200 } },
				{ at: 10200, moment: "back", press: "session" },
				{ at: 10600, look: { at: "composer", zoom: beside.zoom, phone: 1 } },
				{ at: 12300, moment: "writing", press: "field" },
				{ at: 13200 + typed, moment: "sent", press: "send" },
				{ at: 15500 + typed, moment: "fixed" },
			],
		},
		{
			name: "承認が届いたら、そのままマージ",
			about: "新しいレビューが付くと、開いていないタブに数が出ます。",
			length: 12400,
			beats: [
				{ at: 0, moment: "requested", look: beside },
				{ at: 900, moment: "arrived" },
				{ at: 3500, moment: "approved", press: "tab" },
				{ at: 6300, moment: "confirming", press: "merge" },
				{ at: 6700, look: { at: "head", zoom: 1.8, phone: 1 } },
				{ at: 8700, moment: "merging", press: "confirm" },
				{ at: 9700, moment: "merged" },
			],
		},
		{
			name: "worktree まで片付ける",
			about: "要らなくなった worktree を、中のセッションごと消します。",
			length: 11300,
			beats: [
				{ at: 0, moment: "leftover", look: { at: "head", zoom: 1.8, phone: 1 } },
				{ at: 1000, moment: "asking", press: "remove" },
				{ at: 1400, look: { at: ["worktree-login-error", "dialog"], zoom: 1.45, phone: 1 } },
				{ at: 4700, moment: "removing", press: "delete" },
				{ at: 5800, moment: "gone" },
				{ at: 6800, moment: "removed" },
				{ at: 8700, look: { over: 1300 } },
			],
		},
	],
	{ moment: "approved" },
);
