// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";
import { besideIn } from "../kit/look.ts";

const beside = besideIn(1400);

export const { scenes, still, during } = film(
	[
		{
			name: "複数の PR のレビューをまとめて始める",
			about: "PR ごとに、worktree とセッションが 1 件ずつ作成されます。",
			length: 14300,
			beats: [
				{ at: 0, moment: "list" },
				{ at: 200, look: { at: "rows", zoom: 1.33, phone: 1 } },
				{ at: 1800, moment: "menu", press: "batch" },
				{ at: 3200, moment: "choosing", press: "template" },
				{ at: 3600, look: { at: "dialog", zoom: 1.9, phone: 1 } },
				{ at: 6600, moment: "first", press: "start" },
				{ at: 7400, moment: "second" },
				{ at: 8100, moment: "third" },
				{ at: 8800, moment: "fourth" },
				{ at: 9500, moment: "started" },
				{ at: 10700, moment: "begun", press: "shut" },
				{ at: 11000, look: { at: "started", zoom: 1.6, phone: 1, over: 1300 } },
			],
		},
		{
			name: "判定と、その理由を読む",
			about: "同じ内容が PR のコメントにも投稿されます。",
			length: 12600,
			beats: [
				{ at: 0, moment: "waiting" },
				{ at: 100, look: { at: "rows", zoom: 1.33, phone: 1 } },
				{ at: 1300, moment: "good" },
				{ at: 2800, moment: "bad" },
				{ at: 5000, moment: "reading", press: "pull-49" },
				{ at: 5400, look: { at: "result", zoom: 2.7, phone: 1, over: 1400 } },
			],
		},
		{
			name: "差し戻しもその場で頼む",
			about: "レビューの結果をもとに PR に修正の依頼が付き、終わると worktree も削除されます。",
			length: 11200,
			beats: [
				{ at: 0, moment: "read", look: { at: "rows", zoom: 1.33, phone: 1 } },
				{ at: 1000, moment: "asking", press: "send-back" },
				{ at: 1300, look: { at: "confirm", zoom: 1.9, phone: 1 } },
				{ at: 5300, moment: "asked", press: "ask" },
				{ at: 5700, look: { at: "started", zoom: 1.6, phone: 1, over: 1300 } },
				{ at: 6300, moment: "sent" },
				{ at: 8000, moment: "leaving" },
				{ at: 8400, moment: "cleared" },
			],
		},
	],
	{ moment: "reading", look: beside },
);
