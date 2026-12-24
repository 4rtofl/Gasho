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
			about: "AI ごとに違う問いが配られ、別々の意見から始まります。",
			length: 8800 + asking,
			beats: [
				{ at: 0, moment: "blank", look: { at: "form", zoom: 1.6, phone: 1.05 } },
				{ at: 1000, moment: "topic", press: "topic" },
				{ at: 1900 + asking, moment: "open", press: "start" },
				{ at: 2000 + asking, look: { at: "log", zoom: 1.42, phone: 1 } },
				{ at: 3300 + asking, moment: "one" },
				{ at: 4200 + asking, moment: "two" },
				{ at: 5100 + asking, moment: "three" },
				{ at: 5800 + asking, moment: "turn" },
				{ at: 6700 + asking, moment: "four" },
			],
		},
		{
			name: "手を挙げて、途中で意見を言う",
			about: "書き始めると手が挙がり、いまの発言が終わると会議が待ちます。",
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
			about: "全員が 1 回ずつまとめてから、4 つの見出しに整います。",
			length: 11000,
			beats: [
				{ at: 0, moment: "enough", look: { at: "head", zoom: 1.6, phone: 1.05 } },
				{ at: 1100, moment: "sure", press: "wrap" },
				{ at: 2200, moment: "last", press: "go" },
				{ at: 2300, look: { at: "talk", zoom: 1.45, phone: 1 } },
				{ at: 3300, moment: "last-one" },
				{ at: 4100, moment: "last-two" },
				{ at: 4900, moment: "last-three" },
				{ at: 5800, moment: "writing" },
				{ at: 6900, moment: "minutes" },
				{ at: 9300, moment: "copied", press: "copy" },
			],
		},
	],
	{ moment: "three", look: { at: "log", zoom: 1.42, phone: 1 } },
);
