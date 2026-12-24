// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";

export const request = "#31 をやって";
const typed = typing(request, 60);

export const { scenes, still, during } = film(
	[
		{
			name: "Issue を読んで、そのまま頼む",
			about: "会話を開いたまま、右のパネルで本文とコメントまで読めます。",
			length: 12600,
			beats: [
				{ at: 0, moment: "idle" },
				{ at: 500, look: { at: "header", zoom: 1.7, phone: 1.25 } },
				{ at: 2000, moment: "issues", press: "issues" },
				{ at: 2200, look: { at: "both", zoom: 1.2, phone: 1 } },
				{ at: 3700, moment: "issue", press: "issue-31" },
				{ at: 3900, look: { at: "panel-top", zoom: 1.9, phone: 1.1, over: 900 } },
				{ at: 7000, look: { at: "composer", zoom: 1.8, phone: 1.05 } },
				{ at: 8200, moment: "writing", press: "field" },
				{ at: 9200 + typed, moment: "asked", press: "send" },
				{ at: 9500 + typed, look: { at: "both", zoom: 1.2, phone: 1 } },
			],
		},
		{
			name: "できた PR も、同じ場所で読む",
			about: "チェックとレビューの結果が、本文と一緒に並びます。",
			length: 8800,
			beats: [
				{ at: 0, moment: "finished" },
				{ at: 1400, moment: "pulls", press: "pulls" },
				{ at: 3000, moment: "pull", press: "pull-33" },
				{ at: 3300, look: { at: "panel-top", zoom: 1.9, phone: 1.1, over: 900 } },
				{ at: 6600, look: { at: "both", zoom: 1.2, phone: 1 } },
			],
		},
	],
	{ moment: "issue", look: { at: "both", zoom: 1.2, phone: 1 } },
);
