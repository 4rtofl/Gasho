// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

export const request = "日付がタイムゾーンで 1 日ずれているので修正して";
const typed = typing(request, 60);

export const { scenes, still, during } = film(
	[
		{
			name: "失敗した原因をログの末尾で見つける",
			about: "失敗したジョブは、最初から開いた状態で表示されます。",
			length: 7200,
			beats: [
				{ at: 0, moment: "runs", look: beside },
				{ at: 1000, moment: "failed", press: "run-82" },
				{ at: 2000, look: { at: "log", zoom: 2.5, phone: 1, over: 1350 } },
			],
		},
		{
			name: "修正を指示して、成功するまで見届ける",
			about: "新しい実行もパネルに表示され、終わると結果に変わります。",
			length: 15600 + typed,
			beats: [
				{ at: 0, moment: "read", look: { at: "log", zoom: 2.5, phone: 1 } },
				{ at: 700, moment: "ready", look: { at: ["composer", "log"], zoom: beside.zoom, phone: 1, over: 1200 } },
				{ at: 2700, moment: "writing", press: "field" },
				{ at: 3700 + typed, moment: "asked", press: "send" },
				{ at: 4500 + typed, look: beside },
				{ at: 6200 + typed, moment: "list", press: "back" },
				{ at: 7300 + typed, moment: "running" },
				{ at: 7800 + typed, look: { at: "newest", zoom: 2.5, phone: 1, over: 1450 } },
				{ at: 9900 + typed, moment: "passed" },
				{ at: 11600 + typed, look: { ...beside, over: 1200 } },
				{ at: 13000 + typed, moment: "answered" },
			],
		},
	],
	{ moment: "failed", look: beside },
);
