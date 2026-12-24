// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";

export const search = "VS Code";
const typed = typing(search, 90);

export const { scenes, still, during } = film(
	[
		{
			name: "入れた瞬間に、色が替わる",
			about: "テーマをまだ選んでいなければ、設定は要りません。",
			length: 11600 + typed,
			beats: [
				{ at: 0, moment: "shelf" },
				{ at: 300, look: { at: "shelf", zoom: 1.35, phone: 1 } },
				{ at: 1600, moment: "search", press: "search" },
				{ at: 1700 + typed, moment: "found" },
				{ at: 3300 + typed, moment: "detail", press: "card" },
				{ at: 3500 + typed, look: { at: "detail", zoom: 1.7, phone: 1.05 } },
				{ at: 5600 + typed, moment: "going", press: "install" },
				{ at: 6400 + typed, moment: "worn" },
				{ at: 8300 + typed, moment: "closed", press: "install-close" },
				{ at: 8500 + typed, look: { over: 1300 } },
			],
		},
		{
			name: "標準の配色と、見比べる",
			about: "左が VS Code Dark 2026、右が Gasho の標準です。",
			length: 11000,
			beats: [
				{ at: 0, moment: "before" },
				{ at: 100, look: { at: "talk", zoom: 1.15, phone: 1 } },
				{ at: 1300, moment: "half" },
				{ at: 2900, look: { at: "middle", zoom: 1.9, phone: 1 } },
				{ at: 5300, look: { at: "composer", zoom: 1.9, phone: 1.05 } },
				{ at: 6700, moment: "after" },
				{ at: 8500, look: { at: "talk", zoom: 1.15, phone: 1, over: 1300 } },
			],
		},
	],
	{ moment: "half", look: { at: "talk", zoom: 1.15, phone: 1 } },
);
