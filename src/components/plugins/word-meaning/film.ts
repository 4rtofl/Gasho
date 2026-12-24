// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "分からない語を選ぶ",
			about: "「意味を調べる」を押すと、すぐ下に答えが出ます。",
			length: 10900,
			beats: [
				{ at: 0, moment: "reading" },
				{ at: 200, look: { at: "text", zoom: 2.1, phone: 1, over: 1200 } },
				{ at: 2500, moment: "selecting", press: "first-start", drag: true },
				{ at: 3300, moment: "selected", press: "first-end" },
				{ at: 4300, moment: "asking", press: "first-ask" },
				{ at: 5300, moment: "told" },
			],
		},
		{
			name: "知っている語も、この文での意味で",
			about: "「衝突」なら、同じ行を別々に変えたことだと出ます。",
			length: 11900,
			beats: [
				{ at: 0, moment: "kept" },
				{ at: 900, moment: "closed", press: "first-close" },
				{ at: 2000, moment: "choosing", press: "second-start", drag: true },
				{ at: 2700, moment: "chosen", press: "second-end" },
				{ at: 3600, moment: "wondering", press: "second-ask" },
				{ at: 4400, moment: "answered" },
				{ at: 9400, look: { over: 1300 } },
			],
		},
	],
	{ moment: "told", look: { at: "standing", zoom: 1.69, phone: 1 } },
);
