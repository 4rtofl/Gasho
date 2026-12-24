// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";
import { besideIn } from "../kit/look.ts";

export const topic = "ログインの状態を、Cookie とトークンのどちらで持つか";
export const word = "アプリは来年以降。今はブラウザーだけ";
const asking = typing(topic, 60);
const saying = typing(word, 60);

/** Wider than the other windows: the list of the meetings is beside what is said. */
export const WIDTH = 1400;
const beside = besideIn(WIDTH);
/** Without that list. */
const zoom = WIDTH / (WIDTH - 248 - 260);

export const { scenes, still, during } = film(
	[
		{
			name: "議題を書くと、議論が始まる",
			about: "はじめは互いの意見を見せずに、全員が 1 回ずつ話します。",
			length: 13800 + asking,
			beats: [
				{ at: 0, moment: "blank", look: beside },
				{ at: 500, look: { at: "form-upper", zoom, phone: 1 } },
				{ at: 2300, moment: "topic", press: "topic" },
				{ at: 2600 + asking, look: { at: "form-lower", zoom, phone: 1 } },
				{ at: 4400 + asking, moment: "open", press: "start", look: { at: "talk-upper", zoom, phone: 1, over: 0 } },
				{ at: 5900 + asking, moment: "one" },
				{ at: 8300 + asking, moment: "two" },
				{ at: 10700 + asking, moment: "three" },
			],
		},
		{
			name: "手を挙げて、途中で意見を言う",
			about: "書き始めると手が挙がり、会議が待ってくれます。",
			length: 13400 + saying,
			beats: [
				{ at: 0, moment: "floor", look: { at: "talk-lower", zoom, phone: 1 } },
				{ at: 1300, moment: "raised", press: "field" },
				{ at: 1700 + saying, moment: "held" },
				{ at: 1900 + saying, look: { at: "talk-upper", zoom, phone: 1 } },
				{ at: 6300 + saying, look: { at: "talk-lower", zoom, phone: 1 } },
				{ at: 8000 + saying, moment: "spoke", press: "say" },
				{ at: 9200 + saying, moment: "six" },
				{ at: 10900 + saying, moment: "turn-two" },
				{ at: 11700 + saying, moment: "seven" },
			],
		},
		{
			name: "決まったことが、議事録で残る",
			about: "全員が 1 回ずつまとめ、4 つの見出しに整います。",
			length: 18000,
			beats: [
				{ at: 0, moment: "enough", look: { at: "talk-upper", zoom, phone: 1 } },
				{ at: 1300, moment: "sure", press: "wrap" },
				{ at: 2700, moment: "last", press: "go" },
				{ at: 3000, look: { at: "talk-lower", zoom, phone: 1 } },
				{ at: 4400, moment: "last-one" },
				{ at: 6200, moment: "last-two" },
				{ at: 8100, moment: "last-three" },
				{ at: 10000, moment: "writing" },
				{ at: 11200, moment: "minutes" },
				{ at: 16200, moment: "copied", press: "copy" },
			],
		},
	],
	{ moment: "three", look: beside },
);
