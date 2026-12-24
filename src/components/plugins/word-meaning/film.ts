// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "分からない語を選ぶ",
			about: "「意味を調べる」を押すと、すぐ下に答えが出ます。",
			length: 10200,
			beats: [
				{ at: 0, moment: "reading" },
				{ at: 400, look: { at: "text", zoom: 2.1, phone: 1, over: 1200 } },
				{ at: 3400, moment: "selecting", press: "first-start", drag: true },
				{ at: 4200, moment: "selected", press: "first-end" },
				{ at: 5200, moment: "asking", press: "first-ask" },
				{ at: 6200, moment: "told" },
			],
		},
		{
			name: "知っている語も、この文での意味で",
			about: "「衝突」なら、同じ行を別々に変えたことだと出ます。",
			length: 12200,
			beats: [
				{ at: 0, moment: "kept" },
				{ at: 900, moment: "closed", press: "first-close" },
				{ at: 2100, moment: "choosing", press: "second-start", drag: true },
				{ at: 2900, moment: "chosen", press: "second-end" },
				{ at: 3900, moment: "wondering", press: "second-ask" },
				{ at: 4900, moment: "answered" },
				{ at: 9700, look: { over: 1300 } },
			],
		},
	],
	{ moment: "told", look: { at: "standing", zoom: 1.69, phone: 1 } },
);
