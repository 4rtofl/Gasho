// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";

export const topic = "ログインの状態を、Cookie とトークンのどちらで持つか";
export const word = "アプリは来年まで作らない。ブラウザーだけで決めて";
const asking = typing(topic, 60);
const saying = typing(word, 60);

export const { scenes, still, during } = film(
	[
		{
			name: "議題を書くと、議論が始まる",
			about: "はじめは互いの意見を見せずに、全員が 1 回ずつ話します。",
			length: 10800 + asking,
			beats: [
				{ at: 0, moment: "blank", look: { at: "topic", zoom: 1.9, phone: 1.05 } },
				{ at: 1000, moment: "topic", press: "topic" },
				{ at: 1100 + asking, look: { at: "lead", zoom: 1.7, phone: 1.05 } },
				{ at: 2800 + asking, moment: "open", press: "start" },
				{ at: 2900 + asking, look: { at: "log", zoom: 1.42, phone: 1 } },
				{ at: 4000 + asking, moment: "one" },
				{ at: 6000 + asking, moment: "two" },
				{ at: 8000 + asking, moment: "three" },
			],
		},
		{
			name: "手を挙げて、途中で意見を言う",
			about: "書き始めると手が挙がり、会議が待ってくれます。",
			length: 9800 + saying,
			beats: [
				{ at: 0, moment: "floor", look: { at: "talk", zoom: 1.45, phone: 1 } },
				{ at: 1100, moment: "raised", press: "field" },
				{ at: 1200 + saying, look: { at: "head", zoom: 1.6, phone: 1.05, over: 800 } },
				{ at: 2300 + saying, moment: "held" },
				{ at: 4000 + saying, look: { at: "talk", zoom: 1.45, phone: 1, over: 800 } },
				{ at: 5200 + saying, moment: "spoke", press: "say" },
				{ at: 6200 + saying, moment: "six" },
				{ at: 6900 + saying, moment: "turn-two" },
				{ at: 7800 + saying, moment: "seven" },
			],
		},
		{
			name: "決まったことが、議事録で残る",
			about: "全員が 1 回ずつまとめ、4 つの見出しに整います。",
			length: 12000,
			beats: [
				{ at: 0, moment: "enough", look: { at: "head", zoom: 1.6, phone: 1.05 } },
				{ at: 1100, moment: "sure", press: "wrap" },
				{ at: 2200, moment: "last", press: "go" },
				{ at: 2300, look: { at: "talk", zoom: 1.45, phone: 1 } },
				{ at: 3100, moment: "last-one" },
				{ at: 3700, moment: "last-two" },
				{ at: 4300, moment: "last-three" },
				{ at: 5000, moment: "writing" },
				{ at: 5900, moment: "minutes" },
				{ at: 10300, moment: "copied", press: "copy" },
			],
		},
	],
	{ moment: "three", look: { at: "log", zoom: 1.42, phone: 1 } },
);
