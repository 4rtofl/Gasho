// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";
import { besideIn } from "../kit/look.ts";

/** How long a number has to be held, as in the plugin. */
export const HOLD = 2500;

/** High, so that what was sent fits in between the answer and the field. */
const beside = besideIn(1400);

export const { scenes, still, during } = film(
	[
		{
			name: "次の指示が、先に並ぶ",
			about: "返答が終わると候補が出て、押すとそのまま送ります。",
			length: 13200,
			beats: [
				{ at: 0, moment: "working", look: beside },
				{ at: 600, look: { at: "page", zoom: 1.6, phone: 1 } },
				{ at: 2000, moment: "answered" },
				{ at: 3700, moment: "suggested" },
				{ at: 6600, moment: "sending", press: "yes" },
				{ at: 7500, moment: "committing" },
				{ at: 9700, moment: "committed" },
				{ at: 11000, moment: "offered" },
			],
		},
		{
			name: "数字のキーを押し続けて送る",
			about: "入力欄にカーソルが無いときに使えます。途中で離せば、送りません。",
			length: 10400 + HOLD,
			beats: [
				{ at: 0, moment: "ready", look: { at: "page", zoom: 1.6, phone: 1 } },
				{ at: 1200, look: { at: "ring", zoom: 3.2, phone: 1.28, over: 1500 } },
				{ at: 2800, moment: "reaching" },
				{ at: 3500, moment: "holding" },
				{ at: 3500 + HOLD, moment: "sent" },
				{ at: 3750 + HOLD, moment: "released" },
				{ at: 4100 + HOLD, look: { at: "page", zoom: 1.6, phone: 1, over: 1300 } },
				{ at: 5600 + HOLD, moment: "opening" },
				{ at: 6800 + HOLD, moment: "opened" },
				{ at: 8100 + HOLD, moment: "renewed" },
			],
		},
	],
	{ moment: "suggested", look: beside },
);
