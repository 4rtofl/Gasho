// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";

export const question = "409 と 422 は、どう使い分ける？";
const typed = typing(question, 60);

export const { scenes, still, during } = film(
	[
		{
			name: "作業の途中で、別のことを聞く",
			about: "フォルダーも worktree も選びません。押せば始まります。",
			length: 9600 + typed,
			beats: [
				{ at: 0, moment: "working" },
				{ at: 2300, moment: "choosing", press: "menu-Chat" },
				{ at: 2400, look: { at: "start", zoom: 1.75, phone: 1.1 } },
				{ at: 4000, moment: "starting", press: "claude" },
				{ at: 4600, moment: "started" },
				{ at: 4700, look: { at: "writing", zoom: 1.6, phone: 1 } },
				{ at: 5700, moment: "typing", press: "field" },
				{ at: 6700 + typed, moment: "sent", press: "send" },
				{ at: 6900 + typed, look: { at: "reply", zoom: 1.6, phone: 1 } },
				{ at: 8000 + typed, moment: "answered" },
			],
		},
		{
			name: "答えを読んだら、作業へ戻る",
			about: "聞いているあいだも、作業は進んでいます。",
			length: 9400,
			beats: [
				{ at: 0, moment: "reading" },
				{ at: 2800, look: { over: 1200 } },
				{ at: 4800, moment: "back", press: "worktree-sign-up" },
				{ at: 5600, look: { at: "result", zoom: 1.5, phone: 1.05 } },
			],
		},
	],
	{ moment: "answered", look: { at: "both", zoom: 1.2, phone: 1 } },
);
