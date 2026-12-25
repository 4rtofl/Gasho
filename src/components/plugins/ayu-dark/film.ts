// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../../texts.ts";
import { film } from "../../film/script.ts";

export const request = text("plugins-ayu-dark-draft");

export const { scenes, still, during } = film(
	[
		{
			name: text("plugins-ayu-dark-film-change"),
			length: 9400,
			beats: [
				{ at: 0, moment: "plain", look: {} },
				{ at: 900, moment: "settings", press: `menu-${text("app-settings")}` },
				{ at: 1500, look: { at: ["settings-back", "theme-vscode"], zoom: 1.4, phone: 1, over: 1200 } },
				{ at: 4000, moment: "worn", press: "theme-ayu" },
				{ at: 5700, look: { over: 1300 } },
				{ at: 7700, moment: "back", press: "settings-back" },
			],
		},
		{
			name: text("plugins-ayu-dark-film-compare"),
			length: 8200,
			beats: [
				{ at: 0, moment: "side" },
				{ at: 1600, look: { at: ["allow", "send"], zoom: 1.6, phone: 1, over: 1300 } },
				{ at: 4400, moment: "all" },
				{ at: 6300, look: { over: 1300 } },
			],
		},
	],
	{ moment: "side" },
);
