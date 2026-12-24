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
			length: 10900,
			beats: [
				{ at: 0, moment: "list" },
				{ at: 400, look: { at: "rows", zoom: 1.33, phone: 1 } },
				{ at: 2100, moment: "menu", press: "batch" },
				{ at: 3500, moment: "choosing", press: "template" },
				{ at: 3900, look: { at: "dialog", zoom: 1.9, phone: 1 } },
				{ at: 6500, moment: "first", press: "start" },
				{ at: 7200, moment: "second" },
				{ at: 7800, moment: "third" },
				{ at: 8400, moment: "fourth" },
				{ at: 9000, moment: "started" },
			],
		},
		{
			name: "終わると、判定と理由が読める",
			about: "同じ結果が、PR のコメントにも残ります。",
			length: 11000,
			beats: [
				{ at: 0, moment: "waiting" },
				{ at: 100, look: { at: "rows", zoom: 1.33, phone: 1 } },
				{ at: 1700, moment: "good" },
				{ at: 3100, moment: "bad" },
				{ at: 5300, moment: "reading", press: "pull-47" },
				{ at: 5800, look: { at: "result", zoom: 1.9, phone: 1 } },
			],
		},
		{
			name: "そのまま、差し戻しまで頼む",
			about: "判定の理由を添えて修正を依頼し、済んだ worktree は消えます。",
			length: 10800,
			beats: [
				{ at: 0, moment: "read" },
				{ at: 1300, moment: "asking", press: "send-back" },
				{ at: 1700, look: { at: "confirm", zoom: 1.8, phone: 1 } },
				{ at: 5000, moment: "asked", press: "ask" },
				{ at: 5400, look: { over: 1300 } },
				{ at: 7600, moment: "shut", press: "close" },
				{ at: 9100, moment: "cleared" },
			],
		},
	],
	{ moment: "reading", look: beside },
);
