// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "止まったら、自分の番に戻る",
			about: "エージェントが答えを待つと、カードが左端の「自分の番」に移ります。",
			length: 5800,
			beats: [
				{ at: 0, moment: "board" },
				{ at: 300, look: { at: "columns", zoom: 1.8, phone: 1, over: 1300 } },
				{ at: 2200, moment: "returned" },
			],
		},
		{
			name: "カードから指示する",
			about: "実装を頼むとエージェントの列へ、PR ができると GitHub 待ちへ移ります。",
			length: 12400,
			beats: [
				{ at: 0, moment: "resting", look: { at: "cards", zoom: 1.8, phone: 1 } },
				{ at: 1000, moment: "menu", press: "card" },
				{ at: 2900, moment: "chosen", press: "instruct" },
				{ at: 3100, look: { at: "columns", zoom: 1.8, phone: 1, over: 900 } },
				{ at: 4100, moment: "handed" },
				{ at: 6900, moment: "along" },
				{ at: 7100, moment: "shipped" },
				{ at: 9400, moment: "whole", look: { over: 1400 } },
			],
		},
	],
	{ moment: "whole" },
);
