// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "分からない語を選ぶ",
			about: "選んだ所のすぐ下に、その文での意味が出ます。",
			length: 9400,
			beats: [
				{ at: 0, moment: "reading" },
				{ at: 700, look: { at: "text", zoom: 2.1, phone: 1.08 } },
				{ at: 2200, moment: "selecting", press: "first-start" },
				{ at: 3100, moment: "selected", press: "first-end" },
				{ at: 4400, moment: "asking", press: "first-ask" },
				{ at: 5600, moment: "told" },
			],
		},
		{
			name: "文に合った意味が返る",
			about: "辞書の説明ではなく、読んでいる文の中での意味です。",
			length: 9800,
			beats: [
				{ at: 0, moment: "closed" },
				{ at: 1300, moment: "choosing", press: "second-start" },
				{ at: 2200, moment: "chosen", press: "second-end" },
				{ at: 3500, moment: "wondering", press: "second-ask" },
				{ at: 4700, moment: "answered" },
				{ at: 7800, moment: "back" },
				{ at: 7900, look: { over: 1300 } },
			],
		},
	],
	{ moment: "told", look: { at: "text", zoom: 1.9, phone: 1.08 } },
);
