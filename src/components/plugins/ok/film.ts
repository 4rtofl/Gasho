// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

/** How long a number has to be held, as in the plugin. */
export const HOLD = 2500;

export const { scenes, still, during } = film(
	[
		{
			name: "次の指示が、先に並ぶ",
			about: "返答が終わると候補が出て、押すとそのまま送ります。",
			length: 9800,
			beats: [
				{ at: 0, moment: "working", look: beside },
				{ at: 600, look: { at: "page", zoom: 1.6, phone: 1 } },
				{ at: 2000, moment: "answered" },
				{ at: 3700, moment: "suggested" },
				{ at: 6600, moment: "sending", press: "yes" },
				{ at: 7500, moment: "committing" },
			],
		},
		{
			name: "数字のキーを押し続けて送る",
			about: "入力欄にカーソルが無いときに使えます。途中で離せば、送りません。",
			length: 10700 + HOLD,
			beats: [
				{ at: 0, moment: "committed", look: { at: "offers", zoom: 1.7, phone: 1 } },
				{ at: 700, moment: "offered" },
				{ at: 1500, look: { at: "ring", zoom: 3.2, phone: 1.28, over: 1500 } },
				{ at: 3100, moment: "reaching" },
				{ at: 3800, moment: "holding" },
				{ at: 3800 + HOLD, moment: "sent" },
				{ at: 4300 + HOLD, moment: "released" },
				{ at: 4400 + HOLD, look: { at: "page", zoom: 1.6, phone: 1, over: 1300 } },
				{ at: 5900 + HOLD, moment: "opening" },
				{ at: 7100 + HOLD, moment: "opened" },
				{ at: 8400 + HOLD, moment: "renewed" },
			],
		},
	],
	{ moment: "suggested", look: beside },
);
