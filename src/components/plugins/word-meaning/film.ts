// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "分からない語を選ぶ",
			about: "「意味を調べる」を押すと、すぐ下に答えが出ます。",
			length: 7800,
			beats: [
				{ at: 0, moment: "reading" },
				{ at: 300, look: { at: "text", zoom: 2.1, phone: 1 } },
				{ at: 1700, moment: "selecting", press: "first-start" },
				{ at: 2500, moment: "selected", press: "first-end" },
				{ at: 3500, moment: "asking", press: "first-ask" },
				{ at: 4500, moment: "told" },
			],
		},
		{
			name: "知っている語も、この文での意味で",
			about: "「衝突」なら、同じ行を別々に変えたことだと出ます。",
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
	{ moment: "told", look: { at: "standing", zoom: 1.69, phone: 1 } },
);
