// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

export const request = "日付がタイムゾーンで 1 日ずれている。直して";
const typed = typing(request, 60);

export const { scenes, still, during } = film(
	[
		{
			name: "落ちた理由を、ログの末尾で読む",
			about: "落ちたジョブは、開いた状態で出ます。",
			length: 7900,
			beats: [
				{ at: 0, moment: "runs", look: beside },
				{ at: 1000, moment: "failed", press: "run-82" },
				{ at: 2000, look: { at: "log", zoom: 2.1, phone: 1, over: 1200 } },
			],
		},
		{
			name: "直させて、通るまで見る",
			about: "会話で頼むと、次の実行がパネルに出て、結果まで替わります。",
			length: 14100 + typed,
			beats: [
				{ at: 0, moment: "read", look: { at: "log", zoom: 2.1, phone: 1 } },
				{ at: 700, moment: "ready", look: { at: ["composer", "log"], zoom: beside.zoom, phone: 1, over: 1200 } },
				{ at: 2700, moment: "writing", press: "field" },
				{ at: 3700 + typed, moment: "asked", press: "send" },
				{ at: 4500 + typed, look: beside },
				{ at: 6200 + typed, moment: "list", press: "back" },
				{ at: 7400 + typed, moment: "running" },
				{ at: 9700 + typed, moment: "passed" },
				{ at: 10900 + typed, moment: "answered" },
			],
		},
	],
	{ moment: "failed", look: beside },
);
