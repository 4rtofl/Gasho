// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "次の 1 枚を見つける",
			about: "自分が動くカードは、左の「自分の番」に集まります。",
			length: 5600,
			beats: [
				{ at: 0, moment: "board" },
				{ at: 900, look: { at: "columns", zoom: 1.8, phone: 1, over: 1300 } },
			],
		},
		{
			name: "カードから指示する",
			about: "実装を頼むとエージェントの列へ、PR ができると GitHub 待ちへ移ります。",
			length: 11000,
			beats: [
				{ at: 0, moment: "resting", look: { at: "cards", zoom: 1.8, phone: 1 } },
				{ at: 1500, moment: "menu", press: "card" },
				{ at: 3500, moment: "chosen", press: "instruct" },
				{ at: 3800, look: { at: "columns", zoom: 1.8, phone: 1 } },
				{ at: 4900, moment: "handed" },
				{ at: 7700, moment: "along" },
				{ at: 7900, moment: "shipped" },
			],
		},
		{
			name: "止まったら戻ってくる",
			about: "エージェントが答えを待つと、「自分の番」に戻ります。",
			length: 7300,
			beats: [
				{ at: 0, moment: "waiting" },
				{ at: 1200, moment: "returned" },
				{ at: 4300, look: { over: 1500 } },
			],
		},
	],
	{ moment: "returned" },
);
