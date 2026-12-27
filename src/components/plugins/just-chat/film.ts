// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../../texts.ts";
import { film, typing } from "../../film/script.ts";
import { WINDOW } from "../kit/look.ts";

export const question = () => text("plugins-just-chat-question");
export const order = () => text("plugins-just-chat-order");
/** The chat, without the list of the chats beside it. */
const zoom = WINDOW[0] / (WINDOW[0] - 248 - 288);

export const story = film(
	(typed: number = typing(question(), 60), ordered: number = typing(order(), 60)) => [
		{
			name: text("plugins-just-chat-film-ask"),
			length: 15100 + typed,
			beats: [
				{ at: 0, moment: "working", look: { at: "composer", zoom: 1.6, phone: 1 } },
				{ at: 1900, look: { over: 1300 } },
				{ at: 3600, moment: "choosing", press: "menu-Chat" },
				{ at: 4000, look: { at: "agents", zoom, phone: 1, over: 1200 } },
				{ at: 5700, moment: "starting", press: "claude" },
				{ at: 6300, moment: "started", look: { at: "writing", zoom, phone: 1 } },
				{ at: 7300, moment: "typing", press: "chat-field" },
				{ at: 8100 + typed, moment: "sent", press: "chat-send" },
				{ at: 8200 + typed, look: { at: "reply", zoom, phone: 1 } },
				{ at: 9500 + typed, moment: "answered" },
			],
		},
		{
			name: text("plugins-just-chat-film-send"),
			length: 9000 + ordered,
			beats: [
				{ at: 0, moment: "reading" },
				{ at: 400, look: { over: 1200 } },
				{ at: 2700, moment: "back", press: "worktree-sign-up" },
				{ at: 3100, look: { at: "composer", zoom: 1.6, phone: 1, over: 1200 } },
				{ at: 4900, moment: "ordering", press: "field" },
				{ at: 5700 + ordered, moment: "ordered", press: "send" },
			],
		},
	],
	{ moment: "answered", look: {} },
);
