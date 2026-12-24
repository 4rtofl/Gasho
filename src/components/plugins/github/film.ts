// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";

export const request = "日付がタイムゾーンで 1 日ずれている。直して";
const typed = typing(request, 60);

export const { scenes, still, during } = film(
	[
		{
			name: "落ちた理由を、ログの末尾で読む",
			about: "落ちたジョブが、はじめから開いて出ます。",
			length: 10800,
			beats: [
				{ at: 0, moment: "idle" },
				{ at: 500, look: { at: "header", zoom: 1.7, phone: 1.25 } },
				{ at: 2000, moment: "runs", press: "actions" },
				{ at: 2200, look: { at: "panel-top", zoom: 1.8, phone: 1.05 } },
				{ at: 4100, moment: "branch", press: "this-branch" },
				{ at: 5700, moment: "failed", press: "run-82" },
				{ at: 6900, look: { at: "log", zoom: 2.1, phone: 1.15 } },
			],
		},
		{
			name: "読んだ所から、直させる",
			about: "動いている実行は、ひとりでに読み直されます。",
			length: 11200 + typed,
			beats: [
				{ at: 0, moment: "read" },
				{ at: 100, look: { at: "composer", zoom: 1.8, phone: 1.05 } },
				{ at: 1700, moment: "writing", press: "field" },
				{ at: 2500 + typed, moment: "asked", press: "send" },
				{ at: 2800 + typed, look: { at: "both", zoom: 1.2, phone: 1 } },
				{ at: 4600 + typed, moment: "list", press: "back" },
				{ at: 5400 + typed, moment: "running" },
				{ at: 5600 + typed, look: { at: "panel-top", zoom: 1.8, phone: 1.05 } },
				{ at: 8400 + typed, moment: "passed" },
			],
		},
	],
	{ moment: "failed", look: { at: "log", zoom: 1.7, phone: 1.05 } },
);
