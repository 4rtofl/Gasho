// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "入れると、隣の VS Code とそろう",
			about: "入れた時点で画面の全体が替わります。設定は要りません。",
			length: 9000,
			beats: [
				{ at: 0, moment: "shelf" },
				{ at: 1500, moment: "detail", press: "card" },
				{ at: 3300, moment: "going", press: "install" },
				{ at: 4000, moment: "worn" },
				{ at: 6600, moment: "closed", press: "install-close" },
			],
		},
		{
			name: "コミットも指示も、同じ青のボタン",
			about: "背景の灰色も、VS Code と同じ値です。",
			length: 12000,
			beats: [
				{ at: 0, moment: "talk" },
				{ at: 1000, look: { at: "commit", zoom: 1.8, phone: 1, over: 1500 } },
				{ at: 3900, look: { at: "send", zoom: 1.8, phone: 1, over: 2000 } },
				{ at: 7000, moment: "sent", press: "send" },
				{ at: 7600, look: { over: 1400 } },
				{ at: 9200, moment: "begun" },
			],
		},
	],
	{ moment: "talk" },
);
