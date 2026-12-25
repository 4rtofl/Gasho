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
			name: "候補から選んで送る",
			about: "この例では、1 番の「はい、コミットして」を押しています。",
			length: 11900,
			beats: [
				{ at: 0, moment: "working", look: beside },
				{ at: 200, look: { at: "page", zoom: 1.6, phone: 1 } },
				{ at: 1400, moment: "answered" },
				{ at: 2800, moment: "suggested" },
				{ at: 5300, moment: "sending", press: "yes" },
				{ at: 6200, moment: "committing" },
				{ at: 8400, moment: "committed" },
				{ at: 9700, moment: "offered" },
			],
		},
		{
			name: "数字キーの長押しで送る",
			about: "入力欄にカーソルがないときに使えます。途中で離すと送信されません。",
			length: 10700 + HOLD,
			beats: [
				{ at: 0, moment: "ready", look: { at: "page", zoom: 1.6, phone: 1 } },
				{ at: 500, look: { at: "ring", zoom: 2.35, phone: 1, over: 1500 } },
				{ at: 2100, moment: "reaching" },
				{ at: 2800, moment: "holding" },
				{ at: 2800 + HOLD, moment: "sent" },
				{ at: 3050 + HOLD, moment: "released" },
				{ at: 3400 + HOLD, look: { at: "page", zoom: 1.6, phone: 1, over: 1300 } },
				{ at: 4900 + HOLD, moment: "opening" },
				{ at: 6100 + HOLD, moment: "opened" },
				{ at: 7400 + HOLD, moment: "renewed" },
			],
		},
	],
	{ moment: "suggested", look: beside },
);
