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
			length: 13400 + asking,
			beats: [
				{ at: 0, moment: "blank" },
				{ at: 200, look: { at: "form", zoom: 1.6, phone: 1.05 } },
				{ at: 1600, moment: "topic", press: "topic" },
				{ at: 2600 + asking, moment: "open", press: "start" },
				{ at: 2700 + asking, look: { at: "log", zoom: 1.42, phone: 1 } },
				{ at: 4600 + asking, moment: "one" },
				{ at: 6000 + asking, moment: "two" },
				{ at: 7400 + asking, moment: "three" },
				{ at: 8600 + asking, moment: "turn" },
				{ at: 9900 + asking, moment: "four" },
			],
		},
		{
			name: "手を挙げて、口をはさむ",
			about: "書き始めると手が挙がり、いまの発言が終わると会議が待ちます。",
			length: 13400 + saying,
			beats: [
				{ at: 0, moment: "floor" },
				{ at: 100, look: { at: "talk", zoom: 1.45, phone: 1 } },
				{ at: 1700, moment: "raised", press: "field" },
				{ at: 1900 + saying, look: { at: "head", zoom: 1.6, phone: 1.05 } },
				{ at: 3200 + saying, moment: "held" },
				{ at: 5500 + saying, look: { at: "talk", zoom: 1.45, phone: 1 } },
				{ at: 7300 + saying, moment: "spoke", press: "say" },
				{ at: 8800 + saying, moment: "six" },
				{ at: 9800 + saying, moment: "turn-two" },
				{ at: 11000 + saying, moment: "seven" },
			],
		},
		{
			name: "決まったことが、議事録で残る",
			about: "全員が 1 回ずつまとめてから、4 つの見出しに整います。",
			length: 14600,
			beats: [
				{ at: 0, moment: "enough" },
				{ at: 100, look: { at: "head", zoom: 1.6, phone: 1.05 } },
				{ at: 1500, moment: "sure", press: "wrap" },
				{ at: 2900, moment: "last", press: "go" },
				{ at: 3000, look: { at: "talk", zoom: 1.45, phone: 1 } },
				{ at: 4300, moment: "last-one" },
				{ at: 5500, moment: "last-two" },
				{ at: 6700, moment: "last-three" },
				{ at: 8100, moment: "writing" },
				{ at: 9900, moment: "minutes" },
				{ at: 12800, moment: "copied", press: "copy" },
			],
		},
	],
	{ moment: "four", look: { at: "log", zoom: 1.42, phone: 1 } },
);
