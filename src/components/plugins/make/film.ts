// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../../texts.ts";
import { film, typing } from "../../film/script.ts";
import { another, build, line, link, requests } from "./sample.ts";

/** What gets typed, and how long a letter takes, in ms. */
export const LETTER = 55;
export const COMMAND = 32;
export const written = () => requests().map(line).join("\n").trim();
export const added = () => line(another()).trim();
/** What the editor puts before them by itself. */
export const INDENT = "\n    ";
const built = typing(build, COMMAND);
const linked = typing(link, COMMAND);

export const story = film(
	(typed: number = typing(written(), LETTER), more: number = typing(added(), LETTER)) => [
		{
			name: text("plugins-make-film-write"),
			length: 5600 + typed + built,
			beats: [
				{ at: 0, moment: "empty" },
				{ at: 100, look: { at: "code", zoom: 1.6, phone: 1.05 } },
				{ at: 1400, moment: "writing" },
				{ at: 1700 + typed, moment: "saved" },
				{ at: 1900 + typed, look: { at: "terminal", zoom: 1.6, phone: 1.05 } },
				{ at: 3000 + typed, moment: "building" },
				{ at: 3900 + typed + built, moment: "built" },
			],
		},
		{
			name: text("plugins-make-film-install"),
			length: 10_800 + linked,
			beats: [
				{ at: 0, moment: "copied" },
				{ at: 1400, moment: "linking" },
				{ at: 1700 + linked, moment: "linked" },
				{ at: 2300 + linked, look: { at: "result", zoom: 1.5, phone: 1.05 } },
				{ at: 3300 + linked, moment: "shown" },
				{ at: 5700 + linked, moment: "sent", press: "test" },
				{ at: 8000 + linked, moment: "tested" },
			],
		},
		{
			name: text("plugins-make-film-again"),
			length: 8700 + more,
			beats: [
				{ at: 0, moment: "ready" },
				{ at: 100, look: { at: "code", zoom: 1.6, phone: 1.05 } },
				{ at: 1300, moment: "adding" },
				{ at: 1600 + more, moment: "resaved" },
				{ at: 1800 + more, look: { at: "terminal", zoom: 1.6, phone: 1.05 } },
				{ at: 2900 + more, moment: "rebuilding" },
				{ at: 3900 + more, moment: "rebuilt" },
				{ at: 4700 + more, look: { at: "result", zoom: 1.5, phone: 1.05 } },
				{ at: 5700 + more, moment: "grown" },
			],
		},
	],
	{ moment: "grown" },
);
