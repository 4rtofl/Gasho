// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../../texts.ts";
import { film } from "../../film/script.ts";

export const request = () => text("plugins-ayu-dark-draft");
/** In the menu of the app (kit/Window.astro). */
const inMenu = () => `menu-${text("app-plugins")}`;

export const story = film(
	(shelf: string = inMenu()) => [
		{
			name: text("plugins-ayu-dark-film-change"),
			length: 9400,
			beats: [
				{ at: 0, moment: "plain", look: {} },
				{ at: 900, moment: "shelf", press: shelf },
				{ at: 1500, look: { at: [shelf, "card-vscode-dark-2026"], zoom: 1.4, phone: 1, over: 1200 } },
				{ at: 3700, moment: "going", press: "add" },
				{ at: 4300, moment: "worn" },
				{ at: 5700, look: { over: 1300 } },
				{ at: 7700, moment: "back", press: "worktree-contact-form" },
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
