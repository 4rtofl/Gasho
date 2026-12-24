// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";
import { besideIn } from "../kit/look.ts";

export const topic = "ログインの状態を、Cookie とトークンのどちらで持つか";
export const word = "アプリは来年以降。今はブラウザーだけ";
const asking = typing(topic, 45);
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
			length: 11600 + asking,
			beats: [
				{ at: 0, moment: "blank", look: { at: "form-upper", zoom, phone: 1 } },
				{ at: 900, moment: "topic", press: "topic" },
				{ at: 1100 + asking, look: { at: "form-lower", zoom, phone: 1 } },
				{ at: 2900 + asking, moment: "open", press: "start", look: { at: "talk-upper", zoom, phone: 1, over: 0 } },
				{ at: 3700 + asking, moment: "one" },
				{ at: 6100 + asking, moment: "two" },
				{ at: 8500 + asking, moment: "three" },
			],
		},
		{
			name: "手を挙げて、途中で意見を言う",
			about: "書き始めると手が挙がり、会議が待ってくれます。",
			length: 13000 + saying,
			beats: [
				{ at: 0, moment: "floor", look: { at: "talk-lower", zoom, phone: 1 } },
				{ at: 900, moment: "raised", press: "field" },
				{ at: 1300 + saying, moment: "held" },
				{ at: 1500 + saying, look: { at: "talk-upper", zoom, phone: 1 } },
				{ at: 5900 + saying, look: { at: "talk-lower", zoom, phone: 1 } },
				{ at: 7600 + saying, moment: "spoke", press: "say" },
				{ at: 8800 + saying, moment: "six" },
				{ at: 10500 + saying, moment: "turn-two" },
				{ at: 11300 + saying, moment: "seven" },
			],
		},
		{
			name: "決まったことが、議事録で残る",
			about: "全員が 1 回ずつまとめ、4 つの見出しに整います。",
			length: 17700,
			beats: [
				{ at: 0, moment: "enough", look: { at: "talk-upper", zoom, phone: 1 } },
				{ at: 1000, moment: "sure", press: "wrap" },
				{ at: 2400, moment: "last", press: "go" },
				{ at: 2700, look: { at: "talk-lower", zoom, phone: 1 } },
				{ at: 4100, moment: "last-one" },
				{ at: 5900, moment: "last-two" },
				{ at: 7800, moment: "last-three" },
				{ at: 9700, moment: "writing" },
				{ at: 10900, moment: "minutes" },
				{ at: 15900, moment: "copied", press: "copy" },
			],
		},
	],
	{ moment: "three", look: beside },
);
