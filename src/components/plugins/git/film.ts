// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";

export const request = "sora の案も入れて、#31 をやって";
const typed = typing(request, 60);

export const { scenes, still, during } = film(
	[
		{
			name: "Issue を読みながら、頼める",
			about: "会話を開いたまま、右のパネルで本文とコメントまで読めます。",
			length: 10300 + typed,
			beats: [
				{ at: 0, moment: "talk", look: { at: "header", zoom: 1.7, phone: 1.25 } },
				{ at: 1300, moment: "list", press: "issues" },
				{ at: 1400, look: { at: "panel-top", zoom: 1.5, phone: 1.1 } },
				{ at: 2900, moment: "issue", press: "issue-31" },
				{ at: 4200, look: { at: "comment", zoom: 1.9, phone: 1.1 } },
				{ at: 6300, moment: "ready", look: { at: ["composer", "comment"], zoom: 1.5, phone: 1.05 } },
				{ at: 7400, moment: "writing", press: "field" },
				{ at: 8300 + typed, moment: "asked", press: "send" },
				{ at: 8500 + typed, look: { at: "both", zoom: 1.2, phone: 1 } },
			],
		},
		{
			name: "できた PR も、同じ場所で読む",
			about: "チェックとレビューの結果が、本文と一緒に並びます。",
			length: 7800,
			beats: [
				{ at: 0, moment: "finished", look: { at: "header", zoom: 1.7, phone: 1.25 } },
				{ at: 1700, moment: "pulls", press: "pulls" },
				{ at: 1800, look: { at: "panel-top", zoom: 1.5, phone: 1.1 } },
				{ at: 3200, moment: "pull", press: "pull-33" },
				{ at: 4600, look: { at: "approval", zoom: 1.9, phone: 1.1, over: 1200 } },
			],
		},
	],
	{ moment: "issue", look: { at: "both", zoom: 1.2, phone: 1 } },
);
