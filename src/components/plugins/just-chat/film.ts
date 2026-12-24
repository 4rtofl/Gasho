// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";

export const question = "409 と 422 は、どう使い分ける？";
const typed = typing(question, 60);

export const { scenes, still, during } = film(
	[
		{
			name: "1 回押すと、会話が始まる",
			about: "フォルダーも worktree も選びません。",
			length: 9400 + typed,
			beats: [
				{ at: 0, moment: "choosing" },
				{ at: 600, look: { at: "start", zoom: 1.75, phone: 1.1 } },
				{ at: 2200, moment: "starting", press: "claude" },
				{ at: 3200, moment: "started" },
				{ at: 3400, look: { at: "writing", zoom: 1.6, phone: 1 } },
				{ at: 4400, moment: "typing", press: "field" },
				{ at: 5300 + typed, moment: "sent", press: "send" },
				{ at: 5500 + typed, look: { at: "reply", zoom: 1.6, phone: 1 } },
				{ at: 6700 + typed, moment: "answered" },
			],
		},
		{
			name: "相手を替えても、同じ一覧に並ぶ",
			about: "GPT との会話も、Claude との会話の隣に残ります。",
			length: 7200,
			beats: [
				{ at: 0, moment: "done" },
				{ at: 100, look: { at: "both", zoom: 1.3, phone: 1 } },
				{ at: 1800, moment: "again", press: "new" },
				{ at: 3300, moment: "waiting", press: "gpt" },
				{ at: 4300, moment: "second" },
				{ at: 4700, look: { at: "chats", zoom: 1.9, phone: 1 } },
			],
		},
	],
	{ moment: "answered", look: { at: "both", zoom: 1.2, phone: 1 } },
);
