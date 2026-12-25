// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../../texts.ts";
import { film, typing } from "../../film/script.ts";
import { beside } from "../kit/look.ts";

export const request = text("plugins-git-request");
const typed = typing(request, 60);

export const { scenes, still, during } = film(
	[
		{
			name: text("plugins-git-film-issue"),
			length: 18000 + typed,
			beats: [
				{ at: 0, moment: "talk", look: beside },
				{ at: 1000, moment: "list", press: "issues" },
				{ at: 2800, moment: "issue", press: "issue-31" },
				{ at: 3800, look: { at: ["issue-title", "comment"], zoom: 2.5, phone: 1, over: 1100 } },
				{ at: 8900, moment: "ready", look: { at: ["composer", "comment"], zoom: beside.zoom, phone: 1, over: 1250 } },
				{ at: 10600, moment: "writing", press: "field" },
				{ at: 11600 + typed, moment: "asked", press: "send" },
				{ at: 14100 + typed, moment: "finished" },
			],
		},
		{
			name: text("plugins-git-film-pull"),
			length: 12200,
			beats: [
				{ at: 0, moment: "done", look: beside },
				{ at: 1000, moment: "pulls", press: "pulls" },
				{ at: 2700, moment: "pull", press: "pull-33" },
				{ at: 3600, look: { at: ["summary", "pull-end"], zoom: 2.5, phone: 1, over: 1100 } },
				{ at: 7200, moment: "checks", press: "checks" },
				{ at: 9400, look: { at: ["composer", "pull-end"], zoom: beside.zoom, phone: 1, over: 1100 } },
			],
		},
	],
	{ moment: "issue", look: beside },
);
