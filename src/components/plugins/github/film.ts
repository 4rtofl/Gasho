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
			about: "落ちたジョブが、はじめから開いて出ます。",
			length: 9000,
			beats: [
				{ at: 0, moment: "runs", look: beside },
				{ at: 500, look: { at: "panel-top", zoom: 1.8, phone: 1 } },
				{ at: 2400, moment: "failed", press: "run-82" },
				{ at: 4000, look: { at: "log", zoom: 2.1, phone: 1 } },
			],
		},
		{
			name: "直させて、通るまで見る",
			about: "会話で頼むと、次の実行がパネルに出て、結果まで替わります。",
			length: 11600 + typed,
			beats: [
				{ at: 0, moment: "read", look: { at: "log", zoom: 2.1, phone: 1 } },
				{ at: 700, moment: "ready", look: { at: "composer", zoom: 1.8, phone: 1 } },
				{ at: 2200, moment: "writing", press: "field" },
				{ at: 3000 + typed, moment: "asked", press: "send" },
				{ at: 3300 + typed, look: beside },
				{ at: 5100 + typed, moment: "list", press: "back" },
				{ at: 5900 + typed, moment: "running" },
				{ at: 6100 + typed, look: { at: "panel-top", zoom: 1.8, phone: 1 } },
				{ at: 7900 + typed, moment: "passed" },
				{ at: 9100 + typed, look: { ...beside, over: 1200 } },
			],
		},
	],
	{ moment: "failed", look: beside },
);
