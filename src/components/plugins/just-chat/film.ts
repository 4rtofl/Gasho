// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

export const question = "登録済みのメールを断るのは、409 と 422 のどちら？";
const typed = typing(question, 60);

export const { scenes, still, during } = film(
	[
		{
			name: "作業の会話に混ぜずに聞く",
			about: "フォルダーも worktree も選びません。AI を選べば始まります。",
			length: 11200 + typed,
			beats: [
				{ at: 0, moment: "working", look: { at: "result", zoom: 1.7, phone: 1 } },
				{ at: 2300, look: {} },
				{ at: 3900, moment: "choosing", press: "menu-Chat" },
				{ at: 4000, look: { at: "start", zoom: 1.75, phone: 1 } },
				{ at: 5600, moment: "starting", press: "claude" },
				{ at: 6200, moment: "started" },
				{ at: 6300, look: { at: "writing", zoom: 1.6, phone: 1 } },
				{ at: 7300, moment: "typing", press: "field" },
				{ at: 8300 + typed, moment: "sent", press: "send" },
				{ at: 8500 + typed, look: { at: "reply", zoom: 1.6, phone: 1 } },
				{ at: 9600 + typed, moment: "answered" },
			],
		},
		{
			name: "答えを読んだら、作業へ戻る",
			about: "聞いているあいだも、頼んだ作業は進みます。",
			length: 8800,
			beats: [
				{ at: 0, moment: "reading" },
				{ at: 1900, look: { over: 1200 } },
				{ at: 3600, moment: "done" },
				{ at: 5100, moment: "back", press: "worktree-sign-up" },
				{ at: 5600, look: { at: "result", zoom: 1.35, phone: 1 } },
			],
		},
	],
	{ moment: "answered", look: beside },
);
