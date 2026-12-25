// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "分からない語を選ぶ",
			about: "「意味を調べる」を押すと、すぐ下に意味が表示されます。",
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
			name: "文脈に合った意味を読む",
			about: "この例の「衝突」は、同じ行が別々に変更されたことだと説明されます。",
			length: 9400,
			beats: [
				{ at: 0, moment: "kept" },
				{ at: 900, moment: "closed", press: "first-close" },
				{ at: 2000, moment: "choosing", press: "second-start", drag: true },
				{ at: 2700, moment: "chosen", press: "second-end" },
				{ at: 3600, moment: "wondering", press: "second-ask" },
				{ at: 4400, moment: "answered" },
			],
		},
	],
	{ moment: "told", look: { at: "standing", zoom: 1.69, phone: 1 } },
);
