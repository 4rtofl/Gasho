// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../../texts.ts";
import { film } from "../../film/script.ts";

export const request = text("plugins-vscode-dark-2026-draft");

export const { scenes, still, during } = film(
	[
		{
			name: text("plugins-vscode-dark-2026-film-white"),
			length: 5300,
			beats: [
				{ at: 0, moment: "white", look: {} },
				{ at: 500, look: { at: "composer", zoom: 2.4, phone: 1, over: 1900 } },
				{ at: 3800, look: { over: 1500 } },
			],
		},
		{
			name: text("plugins-vscode-dark-2026-film-install"),
			length: 7600,
			beats: [
				{ at: 0, moment: "open" },
				{ at: 900, moment: "shelf", press: `menu-${text("app-plugins")}` },
				{ at: 2600, moment: "going", press: "add" },
				{ at: 3200, moment: "worn" },
				{ at: 6600, moment: "back", press: "worktree-api-types" },
			],
		},
		{
			name: text("plugins-vscode-dark-2026-film-same"),
			length: 8200,
			beats: [
				{ at: 0, moment: "blue" },
				{ at: 500, look: { at: "button", zoom: 2.4, phone: 1.5, over: 1900 } },
				{ at: 4900, look: { over: 1500 } },
			],
		},
	],
	{ moment: "worn" },
);
