// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "入れると、隣の VS Code とそろう",
			about: "テーマをまだ選んでいなければ、設定は要りません。",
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
			name: "地の灰色も、ボタンの青も同じ",
			about: "コミットのボタンと、Gasho の送信のボタンです。",
			length: 9200,
			beats: [
				{ at: 0, moment: "talk" },
				{ at: 900, look: { at: "commit", zoom: 2.5, phone: 1.6 } },
				{ at: 3000, look: { at: "send", zoom: 2.5, phone: 1.6, over: 1500 } },
				{ at: 6200, look: { over: 1300 } },
			],
		},
	],
	{ moment: "talk" },
);
