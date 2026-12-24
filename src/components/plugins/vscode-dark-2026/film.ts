// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "同じ画面を、並べて見比べる",
			about: "線の左が VS Code Dark 2026、右が Gasho の標準です。",
			length: 11200,
			beats: [
				{ at: 0, moment: "before" },
				{ at: 900, moment: "half" },
				{ at: 2700, look: { at: "composer", zoom: 1.9, phone: 1.05 } },
				{ at: 4300, moment: "after" },
				{ at: 6500, look: { at: "side", zoom: 2.1, phone: 1.05 } },
				{ at: 8700, look: { over: 1300 } },
			],
		},
		{
			name: "入れた瞬間に、色が替わる",
			about: "テーマをまだ選んでいなければ、設定は要りません。",
			length: 9400,
			beats: [
				{ at: 0, moment: "shelf" },
				{ at: 100, look: { at: "shelf", zoom: 1.35, phone: 1 } },
				{ at: 1700, moment: "detail", press: "card" },
				{ at: 1900, look: { at: "detail", zoom: 1.7, phone: 1.05 } },
				{ at: 3900, moment: "going", press: "install" },
				{ at: 4600, moment: "worn" },
				{ at: 6400, moment: "closed", press: "install-close" },
				{ at: 6600, look: { over: 1300 } },
			],
		},
	],
	{ moment: "half", look: { at: "talk", zoom: 1.15, phone: 1 } },
);
