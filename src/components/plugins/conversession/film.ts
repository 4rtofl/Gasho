// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../../texts.ts";
import { film, typing } from "../../film/script.ts";
import { besideIn } from "../kit/look.ts";

export const topic = () => text("plugins-conversession-login");
export const word = () => text("plugins-conversession-you-say");

/** Wider than the other windows: the list of the meetings is beside what is said. */
export const WIDTH = 1400;
const beside = besideIn(WIDTH);
/** Without that list. */
const zoom = WIDTH / (WIDTH - 248 - 260);

export const story = film(
	(asking: number = typing(topic(), 45), saying: number = typing(word(), 60)) => [
		{
			name: text("plugins-conversession-film-start"),
			length: 11600 + asking,
			beats: [
				{ at: 0, moment: "blank", look: { at: "form-upper", zoom, phone: 1 } },
				{ at: 900, moment: "topic", press: "topic" },
				{ at: 1100 + asking, look: { at: "form-lower", zoom, phone: 1 } },
				{ at: 2900 + asking, moment: "open", press: "start", look: { at: "talk-upper", zoom, phone: 1, over: 0 } },
				{ at: 3700 + asking, moment: "one" },
				{ at: 6100 + asking, moment: "two" },
				{ at: 8500 + asking, moment: "three" },
			],
		},
		{
			name: text("plugins-conversession-film-speak"),
			length: 11600 + saying,
			beats: [
				{ at: 0, moment: "floor", look: { at: "talk-lower", zoom, phone: 1 } },
				{ at: 900, moment: "raised", press: "field" },
				{ at: 1300 + saying, moment: "held" },
				{ at: 1500 + saying, look: { at: "talk-upper", zoom, phone: 1 } },
				{ at: 4300 + saying, look: { at: "talk-lower", zoom, phone: 1 } },
				{ at: 6000 + saying, moment: "spoke", press: "say" },
				{ at: 7200 + saying, moment: "six" },
				{ at: 8900 + saying, moment: "turn-two" },
				{ at: 9700 + saying, moment: "seven" },
			],
		},
		{
			name: text("plugins-conversession-film-read"),
			length: 18200,
			beats: [
				{ at: 0, moment: "enough", look: { at: "talk-upper", zoom, phone: 1 } },
				{ at: 1000, moment: "sure", press: "wrap" },
				{ at: 2300, moment: "last", press: "go" },
				{ at: 2600, look: { at: "talk-lower", zoom, phone: 1 } },
				{ at: 3800, moment: "last-one" },
				{ at: 5400, moment: "last-two" },
				{ at: 7100, moment: "last-three" },
				{ at: 8800, moment: "writing" },
				{ at: 9800, moment: "minutes" },
				{ at: 10500, look: { at: "decided", zoom: 2.25, phone: 1, over: 1300 } },
			],
		},
	],
	{ moment: "three", look: beside },
);
