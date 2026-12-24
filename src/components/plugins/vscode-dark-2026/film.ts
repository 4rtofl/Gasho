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
				{ at: 1700, moment: "detail", press: "card" },
				{ at: 1800, look: { at: "seam", zoom: 1.5, phone: 1 } },
				{ at: 3600, moment: "going", press: "install" },
				{ at: 4300, moment: "worn" },
				{ at: 6100, moment: "closed", press: "install-close" },
				{ at: 6200, look: { over: 1200 } },
			],
		},
		{
			name: "コミットも指示も、同じ青のボタン",
			about: "背景の灰色も、VS Code と同じ値です。",
			length: 11000,
			beats: [
				{ at: 0, moment: "talk" },
				{ at: 700, look: { at: "commit", zoom: 2.3, phone: 1.6 } },
				{ at: 2800, moment: "committed", press: "commit" },
				{ at: 3500, look: { at: "send", zoom: 2.3, phone: 1.6, over: 1500 } },
				{ at: 6600, moment: "sent", press: "send" },
				{ at: 7100, look: { over: 1300 } },
				{ at: 8200, moment: "begun" },
			],
		},
	],
	{ moment: "talk" },
);
