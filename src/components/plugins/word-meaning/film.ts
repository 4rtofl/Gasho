// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "分からない語を選ぶ",
			about: "選んだ所のすぐ下に、その文での意味が出ます。",
			length: 7800,
			beats: [
				{ at: 0, moment: "reading" },
				{ at: 300, look: { at: "text", zoom: 2.1, phone: 1.08 } },
				{ at: 1700, moment: "selecting", press: "first-start" },
				{ at: 2500, moment: "selected", press: "first-end" },
				{ at: 3500, moment: "asking", press: "first-ask" },
				{ at: 4500, moment: "told" },
			],
		},
		{
			name: "文に合った意味が返る",
			about: "辞書の説明ではなく、読んでいる文の中での意味です。",
			length: 8600,
			beats: [
				{ at: 0, moment: "closed" },
				{ at: 900, moment: "choosing", press: "second-start" },
				{ at: 1700, moment: "chosen", press: "second-end" },
				{ at: 2700, moment: "wondering", press: "second-ask" },
				{ at: 3700, moment: "answered" },
				{ at: 6700, moment: "back" },
				{ at: 6800, look: { over: 1300 } },
			],
		},
	],
	{ moment: "told", look: { at: "text", zoom: 1.66, phone: 1.08 } },
);
