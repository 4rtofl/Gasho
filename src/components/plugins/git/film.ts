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
			length: 9800 + typed,
			beats: [
				{ at: 0, moment: "issue", look: { at: "panel-top", zoom: 1.5, phone: 1.1 } },
				{ at: 1800, look: { at: "comment", zoom: 1.9, phone: 1.1 } },
				{ at: 4400, moment: "ready", look: { at: ["composer", "comment"], zoom: 1.5, phone: 1.05 } },
				{ at: 5900, moment: "writing", press: "field" },
				{ at: 6900 + typed, moment: "asked", press: "send" },
				{ at: 7200 + typed, look: { at: "both", zoom: 1.2, phone: 1 } },
			],
		},
		{
			name: "できた PR も、同じ場所で読む",
			about: "チェックとレビューの結果が、本文と一緒に並びます。",
			length: 9600,
			beats: [
				{ at: 0, moment: "finished", look: { at: "header", zoom: 1.7, phone: 1.25 } },
				{ at: 2200, moment: "pulls", press: "pulls" },
				{ at: 2400, look: { at: "panel-top", zoom: 1.5, phone: 1.1 } },
				{ at: 4200, moment: "pull", press: "pull-33" },
				{ at: 7600, look: { at: "both", zoom: 1.2, phone: 1, over: 1200 } },
			],
		},
	],
	{ moment: "issue", look: { at: "both", zoom: 1.2, phone: 1 } },
);
