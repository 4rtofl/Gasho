// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "選ぶと、レビューが始まる",
			about: "worktree とセッションができて、一覧は開いたままです。",
			length: 9600,
			beats: [
				{ at: 0, moment: "list" },
				{ at: 600, look: { at: "rows", zoom: 1.35, phone: 1.05 } },
				{ at: 2200, moment: "menu", press: "make-45" },
				{ at: 3500, moment: "making", press: "template" },
				{ at: 4500, moment: "launching" },
				{ at: 5400, moment: "sending" },
				{ at: 6300, moment: "reviewing" },
				{ at: 6700, look: { over: 1100 } },
			],
		},
		{
			name: "溜まった分は、まとめて",
			about: "1 件ずつ順に、worktree を作って始めます。",
			length: 9600,
			beats: [
				{ at: 0, moment: "rest" },
				{ at: 1300, moment: "batch-menu", press: "batch" },
				{ at: 2400, moment: "choosing", press: "batch-template" },
				{ at: 2500, look: { at: "dialog", zoom: 1.9, phone: 1.05 } },
				{ at: 4300, moment: "first", press: "start" },
				{ at: 5400, moment: "second" },
				{ at: 6500, moment: "third" },
				{ at: 7600, moment: "started" },
			],
		},
		{
			name: "終わると、次に押すものが出る",
			about: "判定に合わせて、マージか差し戻しまで頼めます。",
			length: 11600,
			beats: [
				{ at: 0, moment: "waiting" },
				{ at: 100, look: { at: "rows", zoom: 1.35, phone: 1.05 } },
				{ at: 1700, moment: "good" },
				{ at: 2900, moment: "bad" },
				{ at: 4500, moment: "asking", press: "merge" },
				{ at: 4700, look: { at: "confirm", zoom: 1.8, phone: 1.05 } },
				{ at: 6800, moment: "merging", press: "ask" },
				{ at: 7100, look: { over: 1200 } },
				{ at: 8800, moment: "merged" },
			],
		},
	],
	{ moment: "bad", look: { at: "rows", zoom: 1.2, phone: 1 } },
);
