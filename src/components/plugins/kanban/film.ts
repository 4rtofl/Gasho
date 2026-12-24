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
				{ at: 1200, look: { at: "hand", zoom: 2.1, phone: 1.35, over: 1300 } },
			],
		},
		{
			name: "カードから指示する",
			about: "実装を頼むとエージェントの列へ、PR ができると GitHub 待ちへ移ります。",
			length: 10600,
			beats: [
				{ at: 0, moment: "resting" },
				{ at: 900, moment: "menu", press: "card" },
				{ at: 1100, look: { at: "pick", zoom: 2.1, phone: 1.35, over: 700 } },
				{ at: 2900, moment: "chosen", press: "instruct" },
				{ at: 3200, look: { at: "pass", zoom: 1.85, phone: 1, over: 900 } },
				{ at: 4100, moment: "handed" },
				{ at: 6100, moment: "along", look: { at: "ship", zoom: 1.85, phone: 1, over: 900 } },
				{ at: 7100, moment: "shipped" },
			],
		},
		{
			name: "止まったら戻ってくる",
			about: "エージェントが答えを待つと、「自分の番」に戻ります。",
			length: 6800,
			beats: [
				{ at: 0, moment: "waiting", look: { at: "pass", zoom: 1.85, phone: 1 } },
				{ at: 1000, moment: "returned" },
				{ at: 3600, look: { over: 1500 } },
			],
		},
	],
	{ moment: "returned" },
);
