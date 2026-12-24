// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "次の 1 枚を見つける",
			about: "自分が動くカードは、左の「自分の番」に集まります。",
			length: 3600,
			beats: [
				{ at: 0, moment: "board" },
				{ at: 1200, look: { at: "hand", zoom: 2.3, phone: 1.75, over: 1300 } },
			],
		},
		{
			name: "カードから指示する",
			about: "Issue の実装を頼むと、カードがエージェントの列へ移ります。",
			length: 6600,
			beats: [
				{ at: 0, moment: "resting" },
				{ at: 900, moment: "menu", press: "card" },
				{ at: 2500, moment: "chosen", press: "instruct" },
				{ at: 2800, look: { at: "pass", zoom: 2.1, phone: 1.2, over: 900 } },
				{ at: 3700, moment: "handed" },
			],
		},
		{
			name: "止まったら戻ってくる",
			about: "エージェントが答えを待つと、「自分の番」に戻ります。",
			length: 6400,
			beats: [
				{ at: 0, moment: "waiting" },
				{ at: 600, moment: "returned" },
				{ at: 3200, look: { over: 1500 } },
			],
		},
	],
	{ moment: "returned", look: { at: "pass", zoom: 1.6, phone: 1.2 } },
);
