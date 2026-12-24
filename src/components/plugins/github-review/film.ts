// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "溜まったレビューを、まとめて始める",
			about: "1 件ずつ、worktree とセッションができていきます。",
			length: 14600,
			beats: [
				{ at: 0, moment: "list" },
				{ at: 400, look: { at: "rows", zoom: 1.33, phone: 1 } },
				{ at: 2100, moment: "menu", press: "batch" },
				{ at: 3500, moment: "choosing", press: "template" },
				{ at: 3900, look: { at: "dialog", zoom: 1.9, phone: 1 } },
				{ at: 6900, moment: "first", press: "start" },
				{ at: 7700, moment: "second" },
				{ at: 8400, moment: "third" },
				{ at: 9100, moment: "fourth" },
				{ at: 9800, moment: "started" },
				{ at: 11000, moment: "begun", press: "shut" },
				{ at: 11300, look: { over: 1300 } },
			],
		},
		{
			name: "終わると、判定と理由が読める",
			about: "同じ結果が、PR のコメントにも残ります。",
			length: 11800,
			beats: [
				{ at: 0, moment: "waiting" },
				{ at: 100, look: { at: "rows", zoom: 1.33, phone: 1 } },
				{ at: 1800, moment: "good" },
				{ at: 3300, moment: "bad" },
				{ at: 5500, moment: "reading", press: "pull-47" },
				{ at: 5900, look: { at: "result", zoom: 1.9, phone: 1 } },
			],
		},
		{
			name: "そのまま、差し戻しまで頼む",
			about: "判定の理由を添えて修正を依頼し、済んだ worktree は消えます。",
			length: 14800,
			beats: [
				{ at: 0, moment: "read" },
				{ at: 1500, moment: "asking", press: "send-back" },
				{ at: 1800, look: { at: ["confirm", "result"], zoom: 1.6, phone: 1 } },
				{ at: 6200, moment: "asked", press: "ask" },
				{ at: 7800, look: { over: 1300 } },
				{ at: 9900, moment: "shut", press: "close" },
				{ at: 11300, moment: "leaving" },
				{ at: 11700, moment: "cleared" },
			],
		},
	],
	{ moment: "reading", look: beside },
);
