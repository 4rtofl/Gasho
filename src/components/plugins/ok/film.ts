// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

/** How long a number has to be held, as in the plugin. */
export const HOLD = 2500;

export const { scenes, still, during } = film(
	[
		{
			name: "次の指示が、先に並ぶ",
			about: "返答が終わると候補が出て、押すとそのまま送ります。",
			length: 8800,
			beats: [
				{ at: 0, moment: "working" },
				{ at: 900, look: { at: "page", zoom: 1.6, phone: 1 } },
				{ at: 2100, moment: "answered" },
				{ at: 3400, moment: "suggested" },
				{ at: 5400, moment: "sending", press: "yes" },
				{ at: 6300, moment: "committing" },
			],
		},
		{
			name: "数字のキーを押し続けて送る",
			about: "輪が 1 周すると送ります。途中で離せば、何も送りません。",
			length: 9400,
			beats: [
				{ at: 0, moment: "committed" },
				{ at: 1100, moment: "offered" },
				{ at: 1300, look: { at: "offers", zoom: 2.3, phone: 1.4, over: 900 } },
				{ at: 2500, moment: "holding" },
				{ at: 2500 + HOLD, moment: "sent" },
				{ at: 5700, moment: "opening" },
				{ at: 5900, look: { over: 1200 } },
			],
		},
	],
	{ moment: "suggested", look: { at: "page", zoom: 1.4, phone: 1 } },
);
