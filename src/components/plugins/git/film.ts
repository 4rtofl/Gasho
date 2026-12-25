// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

export const request = "sora の案も含めて #31 に対応して";
const typed = typing(request, 60);

export const { scenes, still, during } = film(
	[
		{
			name: "Issue を読みながら指示を書く",
			about: "この例では、コメントで出た案も含めて対応するように指示しています。",
			length: 18000 + typed,
			beats: [
				{ at: 0, moment: "talk", look: beside },
				{ at: 1000, moment: "list", press: "issues" },
				{ at: 2800, moment: "issue", press: "issue-31" },
				{ at: 3800, look: { at: ["issue-title", "comment"], zoom: 2.5, phone: 1, over: 1100 } },
				{ at: 8900, moment: "ready", look: { at: ["composer", "comment"], zoom: beside.zoom, phone: 1, over: 1250 } },
				{ at: 10600, moment: "writing", press: "field" },
				{ at: 11600 + typed, moment: "asked", press: "send" },
				{ at: 14100 + typed, moment: "finished" },
			],
		},
		{
			name: "作成された PR も同じパネルで読む",
			about: "チェックとレビューの結果が、本文と一緒に表示されます。",
			length: 12200,
			beats: [
				{ at: 0, moment: "done", look: beside },
				{ at: 1000, moment: "pulls", press: "pulls" },
				{ at: 2700, moment: "pull", press: "pull-33" },
				{ at: 3600, look: { at: ["summary", "pull-end"], zoom: 2.5, phone: 1, over: 1100 } },
				{ at: 7200, moment: "checks", press: "checks" },
				{ at: 9400, look: { at: ["composer", "pull-end"], zoom: beside.zoom, phone: 1, over: 1100 } },
			],
		},
	],
	{ moment: "issue", look: beside },
);
