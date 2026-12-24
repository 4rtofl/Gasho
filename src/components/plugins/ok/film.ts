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
			length: 7900,
			beats: [
				{ at: 0, moment: "working", look: beside },
				{ at: 600, look: { at: "page", zoom: 1.6, phone: 1 } },
				{ at: 1800, moment: "answered" },
				{ at: 3000, moment: "suggested" },
				{ at: 4800, moment: "sending", press: "yes" },
				{ at: 5600, moment: "committing" },
			],
		},
		{
			name: "数字のキーを押し続けて送る",
			about: "入力欄にカーソルが無いときに使えます。途中で離せば、送りません。",
			length: 11200,
			beats: [
				{ at: 0, moment: "committed", look: { at: "offers", zoom: 1.7, phone: 1 } },
				{ at: 700, moment: "offered" },
				{ at: 1300, look: { at: "ring", zoom: 3.2, phone: 1.28 } },
				{ at: 1900, moment: "reaching" },
				{ at: 2600, moment: "holding" },
				{ at: 2600 + HOLD, moment: "sent" },
				{ at: 5300, look: { over: 1100 } },
				{ at: 6100, moment: "opening" },
				{ at: 7000, look: { at: "page", zoom: 1.6, phone: 1, over: 1000 } },
				{ at: 7900, moment: "opened" },
				{ at: 9000, moment: "renewed" },
			],
		},
	],
	{ moment: "suggested", look: beside },
);
