// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

export const request = "sora の案も入れて、#31 をやって";
const typed = typing(request, 60);

export const { scenes, still, during } = film(
	[
		{
			name: "Issue を読みながら、頼める",
			about: "コメントまで読んで、左の入力欄にそのまま頼みを書けます。",
			length: 20000 + typed,
			beats: [
				{ at: 0, moment: "talk", look: beside },
				{ at: 1500, moment: "list", press: "issues" },
				{ at: 3300, moment: "issue", press: "issue-31" },
				{ at: 4300, look: { at: ["issue-title", "comment"], zoom: 1.5, phone: 1 } },
				{ at: 9400, moment: "ready", look: { at: ["composer", "comment"], zoom: beside.zoom, phone: 1 } },
				{ at: 11100, moment: "writing", press: "field" },
				{ at: 12100 + typed, moment: "asked", press: "send" },
				{ at: 14600 + typed, moment: "finished" },
			],
		},
		{
			name: "できた PR も、同じ場所で読む",
			about: "チェックとレビューの結果が、本文と一緒に並びます。",
			length: 10200,
			beats: [
				{ at: 0, moment: "done", look: beside },
				{ at: 1300, moment: "pulls", press: "pulls" },
				{ at: 3000, moment: "pull", press: "pull-33" },
				{ at: 4100, look: { at: ["pull-title", "pull-end"], zoom: 1.42, phone: 1 } },
				{ at: 7400, moment: "checks", press: "checks" },
			],
		},
	],
	{ moment: "issue", look: beside },
);
