// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "会話の隣で PR を開く",
			about: "チェックが通ると、「マージできます」に変わります。",
			length: 7600,
			beats: [
				{ at: 0, moment: "talking" },
				{ at: 700, look: { at: "tabs", zoom: 1.7, phone: 1.4 } },
				{ at: 2400, moment: "checking", press: "tab" },
				{ at: 2900, look: { at: "checks", zoom: 1.7, phone: 1.15, over: 900 } },
				{ at: 5300, moment: "passed" },
			],
		},
		{
			name: "その場でマージする",
			about: "マージの方法を確かめて、1 回押すだけです。",
			length: 6200,
			beats: [
				{ at: 0, moment: "ready" },
				{ at: 900, moment: "confirming", press: "merge" },
				{ at: 2300, moment: "merging", press: "confirm" },
				{ at: 2600, look: { at: "head", zoom: 1.7, phone: 1.15, over: 900 } },
				{ at: 3700, moment: "merged" },
			],
		},
		{
			name: "worktree まで片付ける",
			about: "要らなくなった worktree を、中のセッションごと消します。",
			length: 7800,
			beats: [
				{ at: 0, moment: "leftover" },
				{ at: 900, moment: "asking", press: "remove" },
				{ at: 1100, look: { at: "dialog", zoom: 1.7, phone: 1.15, over: 800 } },
				{ at: 3000, moment: "removing", press: "delete" },
				{ at: 3500, look: { over: 1300 } },
				{ at: 5000, moment: "removed" },
			],
		},
	],
	{ moment: "passed", look: { at: "checks", zoom: 1.4, phone: 1.1 } },
);
