// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

export const request = "mio の指摘を修正して";
const typed = typing(request);

export const { scenes, still, during } = film(
	[
		{
			name: "指摘を読んで、隣の会話で修正を指示する",
			about: "コードに付いたコメントは、差分と一緒に表示されます。",
			length: 19500 + typed,
			beats: [
				{ at: 0, moment: "talking", look: beside },
				{ at: 1000, moment: "reviewed", press: "tab" },
				{ at: 2000, moment: "reading" },
				{ at: 3200, look: { at: ["mio", "thread"], zoom: 1.85, phone: 1 } },
				{ at: 8500, look: { ...beside, over: 1200 } },
				{ at: 10200, moment: "back", press: "session" },
				{ at: 10600, look: { at: "composer", zoom: beside.zoom, phone: 1 } },
				{ at: 12300, moment: "writing", press: "field" },
				{ at: 13200 + typed, moment: "sent", press: "send" },
				{ at: 15500 + typed, moment: "fixed" },
			],
		},
		{
			name: "承認されたら、そのままマージする",
			about: "新しいレビューが付くと、開いていないタブに件数が表示されます。",
			length: 12700,
			beats: [
				{ at: 0, moment: "requested", look: { at: "tabs", zoom: 2.8, phone: 1 } },
				{ at: 900, moment: "arrived" },
				{ at: 2900, moment: "approved", press: "tab" },
				{ at: 3100, look: { at: "head", zoom: 1.8, phone: 1, over: 1200 } },
				{ at: 6400, moment: "confirming", press: "merge" },
				{ at: 8000, moment: "merging", press: "confirm" },
				{ at: 9000, moment: "merged" },
			],
		},
		{
			name: "不要になった worktree を削除する",
			about: "中のセッションとローカルのブランチも、一緒に削除できます。",
			length: 9900,
			beats: [
				{ at: 0, moment: "leftover", look: { at: "head", zoom: 1.8, phone: 1 } },
				{ at: 1000, moment: "asking", press: "remove" },
				{ at: 1400, look: { at: ["worktree-login-error", "dialog"], zoom: 1.45, phone: 1 } },
				{ at: 4700, moment: "removing", press: "delete" },
				{ at: 5800, moment: "gone" },
				{ at: 6800, moment: "removed" },
				{ at: 7100, look: { over: 1300 } },
			],
		},
	],
	{ moment: "approved" },
);
