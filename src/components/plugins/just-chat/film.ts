// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";
import { beside, WINDOW } from "../kit/look.ts";

export const question = "登録済みのメールを断るのは、409 と 422 のどちら？";
const typed = typing(question, 60);
/** The chat, without the list of the chats beside it. */
const zoom = WINDOW[0] / (WINDOW[0] - 248 - 288);

export const { scenes, still, during } = film(
	[
		{
			name: "作業の会話に混ぜずに聞く",
			about: "フォルダーも worktree も選びません。AI を選べば始まります。",
			length: 15300 + typed,
			beats: [
				{ at: 0, moment: "working" },
				{ at: 2400, moment: "choosing", press: "menu-Chat" },
				{ at: 2800, look: { at: "writing", zoom, phone: 1, over: 1200 } },
				{ at: 5200, moment: "starting", press: "claude" },
				{ at: 6000, moment: "started" },
				{ at: 7600, moment: "typing", press: "field" },
				{ at: 8600 + typed, moment: "sent", press: "send" },
				{ at: 8700 + typed, look: { at: "reply", zoom, phone: 1 } },
				{ at: 10100 + typed, moment: "answered" },
			],
		},
		{
			name: "答えを読んだら、作業へ戻る",
			about: "聞いているあいだも、頼んだ作業は進みます。",
			length: 10600,
			beats: [
				{ at: 0, moment: "reading" },
				{ at: 1500, look: { at: "worktree-sign-up", zoom: 1.6, phone: 1, over: 1200 } },
				{ at: 3500, moment: "done" },
				{ at: 5200, moment: "back", press: "worktree-sign-up" },
				{ at: 5600, look: beside },
			],
		},
	],
	{ moment: "answered", look: beside },
);
