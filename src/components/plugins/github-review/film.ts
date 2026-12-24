// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "溜まったレビューを、まとめて始める",
			about: "1 件ずつ、worktree とセッションができていきます。",
			length: 9800,
			beats: [
				{ at: 0, moment: "list" },
				{ at: 300, look: { at: "rows", zoom: 1.35, phone: 1.05 } },
				{ at: 1800, moment: "menu", press: "batch" },
				{ at: 2900, moment: "choosing", press: "template" },
				{ at: 3000, look: { at: "dialog", zoom: 1.9, phone: 1.05 } },
				{ at: 4900, moment: "first", press: "start" },
				{ at: 5800, moment: "second" },
				{ at: 6700, moment: "third" },
				{ at: 7600, moment: "fourth" },
				{ at: 8500, moment: "started" },
			],
		},
		{
			name: "終わると、判定と理由が読める",
			about: "同じ結果が、Pull request のコメントにも残ります。",
			length: 10200,
			beats: [
				{ at: 0, moment: "waiting" },
				{ at: 100, look: { at: "rows", zoom: 1.35, phone: 1.05 } },
				{ at: 1500, moment: "good" },
				{ at: 2700, moment: "bad" },
				{ at: 4600, moment: "reading", press: "pull-44" },
				{ at: 4900, look: { at: "result", zoom: 1.9, phone: 1.05 } },
			],
		},
		{
			name: "そのまま、差し戻しまで頼む",
			about: "マージできるものには、「マージしてもらう」が出ます。",
			length: 8400,
			beats: [
				{ at: 0, moment: "read" },
				{ at: 1300, moment: "asking", press: "send-back" },
				{ at: 1400, look: { at: "confirm", zoom: 1.8, phone: 1.05 } },
				{ at: 4100, moment: "asked", press: "ask" },
				{ at: 4300, look: { over: 1300 } },
			],
		},
	],
	{ moment: "reading", look: { at: ["result", "row-44"], zoom: 1.2, phone: 1 } },
);
