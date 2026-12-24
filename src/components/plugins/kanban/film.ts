// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "次の 1 枚を見つける",
			about: "自分が動くカードは、左の「自分の番」に集まります。",
			length: 4600,
			beats: [
				{ at: 0, moment: "board" },
				{ at: 300, look: { at: "columns", zoom: 1.8, phone: 1, over: 1300 } },
			],
		},
		{
			name: "カードから指示する",
			about: "実装を頼むとエージェントの列へ、PR ができると GitHub 待ちへ移ります。",
			length: 10500,
			beats: [
				{ at: 0, moment: "resting", look: { at: "cards", zoom: 1.8, phone: 1 } },
				{ at: 1000, moment: "menu", press: "card" },
				{ at: 3000, moment: "chosen", press: "instruct" },
				{ at: 3300, look: { at: "columns", zoom: 1.8, phone: 1 } },
				{ at: 4400, moment: "handed" },
				{ at: 7200, moment: "along" },
				{ at: 7400, moment: "shipped" },
			],
		},
		{
			name: "止まったら戻ってくる",
			about: "エージェントが答えを待つと、「自分の番」に戻ります。",
			length: 6800,
			beats: [
				{ at: 0, moment: "waiting" },
				{ at: 700, moment: "returned" },
				{ at: 3800, look: { over: 1500 } },
			],
		},
	],
	{ moment: "returned" },
);
