// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../texts.ts";
import { film, typing } from "../film/script.ts";
import type { TopicId } from "../home/topics.ts";

const about = (topic: TopicId) => topic;

/** What is typed in the introduction. */
export const requests = {
	fix: text("window-login-ask"),
	arrange: text("window-board-ask"),
	teach: text("window-reaction-ask"),
	add: text("window-form-ask"),
} as const;
/** When a request that is typed from a time on can be sent. */
const typed = (at: number, request: string) => at + typing(request) + 450;

const send = {
	fix: typed(1900, requests.fix),
	arrange: typed(9000, requests.arrange),
	teach: typed(2600, requests.teach),
	add: typed(7950, requests.add),
};

/** The introduction. Each scene goes on from where the one before it ends. A `cue` is the topic whose line is bright. */
export const { scenes, still, during } = film(
	[
		{
			name: text("window-send"),
			length: send.fix + 9400,
			beats: [
				{ at: 0, moment: "empty" },
				{ at: 400, look: { at: "composer", zoom: 1.72, phone: 1.66 } },
				{ at: 1900, moment: "asking", press: "ask" },
				{ at: send.fix, moment: "asked", press: "send" },
				{ at: send.fix + 100, look: { at: "steps", zoom: 2.2, phone: 1.6 } },
				{ at: send.fix + 1600, moment: "found" },
				{ at: send.fix + 2450, moment: "fixed" },
				{ at: send.fix + 3450, moment: "tested" },
				{ at: send.fix + 4450, moment: "created" },
				// Away from the steps before the answer comes, which is wider.
				{ at: send.fix + 4550, look: { at: ["steps", "composer"], zoom: 1.45, phone: 1.6, over: 850 } },
				{ at: send.fix + 5400, moment: "opened", look: { at: "answer", zoom: 1.45, phone: 1.6 } },
				{ at: send.fix + 7900, look: {} },
			],
		},
		{
			name: text("window-change"),
			length: send.arrange + 10800,
			beats: [
				{ at: 0, moment: "start" },
				{ at: 900, moment: "plugins", press: "plugins" },
				{ at: 1000, look: { at: "kanban", zoom: 1.8, phone: 1.6, over: 1300 } },
				{ at: 3000, moment: "installing", press: "install", cue: about("plugins") },
				{ at: 3500, moment: "installed" },
				// From the plugin to what it has added to the menu.
				{ at: 3600, look: { at: ["menu", "board"], zoom: 1, phone: 1.6, over: 800 } },
				{ at: 5000, moment: "board", press: "board", cue: about("board") },
				{ at: 5100, look: { at: "columns", zoom: 1.215, phone: 1.59, over: 1200 } },
				{ at: 6900, moment: "making", press: "make" },
				// Only the panel, until its rule moves the cards.
				{ at: 7000, look: { at: "request", zoom: 2.6, phone: 1.64, over: 1500 } },
				{ at: 9000, moment: "arranging", press: "arrange" },
				{ at: send.arrange, moment: "arranged", press: "send" },
				{ at: send.arrange + 100, look: { at: "arrangement", zoom: 2.6, phone: 1.59, over: 950 } },
				{ at: send.arrange + 1400, moment: "rewriting" },
				{ at: send.arrange + 2400, moment: "arrangement", look: { at: "code", zoom: 2.415, phone: 1.92, over: 800 } },
				{ at: send.arrange + 4300, look: { at: "sorting", zoom: 1.733, phone: 1.59, over: 1600 } },
				{ at: send.arrange + 5900, moment: "moved" },
				{ at: send.arrange + 8100, look: { over: 900 } },
				{ at: send.arrange + 9600, moment: "closed", press: "close" },
			],
		},
		{
			name: text("window-automate"),
			length: send.teach + 10600,
			beats: [
				{ at: 0, moment: "calm" },
				{ at: 700, moment: "reaction", press: "reaction", cue: about("triggers") },
				{ at: 800, look: { at: "teaching", zoom: 1.57, phone: 1.6 } },
				{ at: 2600, moment: "teaching", press: "teach" },
				{ at: send.teach, moment: "taught", press: "send" },
				{ at: send.teach + 200, look: { at: "rule", zoom: 1.57, phone: 1.6 } },
				{ at: send.teach + 1700, moment: "registered" },
				{ at: send.teach + 3600, moment: "later" },
				{ at: send.teach + 3800, look: { at: "event", zoom: 1.95, phone: 1.6, over: 700 } },
				{ at: send.teach + 4600, moment: "reviewed" },
				{ at: send.teach + 5400, moment: "reading" },
				{ at: send.teach + 6400, moment: "replying" },
				{ at: send.teach + 7400, moment: "replied" },
				{ at: send.teach + 9500, look: {} },
			],
		},
		{
			name: text("window-parallel"),
			length: send.add + 8000,
			beats: [
				{ at: 0, moment: "pause" },
				{ at: 700, moment: "home", press: "home" },
				{ at: 1900, moment: "launcher", press: "new" },
				{ at: 1950, look: { at: "dialog", zoom: 1.8, phone: 1.5, over: 900 } },
				{ at: 3700, moment: "machines", press: "machine", cue: about("machines") },
				{ at: 4500, moment: "machine", press: "gpu-server" },
				{ at: 5050, moment: "agents", press: "agent", cue: about("agents") },
				{ at: 5850, moment: "agent", press: "codex" },
				{ at: 6450, moment: "launching", press: "launch" },
				{ at: 6650, look: { over: 600 } },
				{ at: 7250, moment: "launched", look: { at: "composer", zoom: 1.6, phone: 1.59, over: 700 } },
				{ at: 7950, moment: "adding", press: "ask" },
				{ at: send.add, moment: "added", press: "send" },
				{ at: send.add + 200, look: { at: "opening", zoom: 1.6, phone: 1.59, over: 800 } },
				{ at: send.add + 1200, look: { over: 700 } },
				{ at: send.add + 2400, moment: "overview", press: "home" },
				{ at: send.add + 2700, look: { at: ["counts", "sessions"], zoom: 1.25, phone: 1.66 } },
				{ at: send.add + 4600, moment: "waiting" },
				// As it started, for when it starts again.
				{ at: send.add + 6700, look: { over: 900 } },
			],
		},
	],
	// When it runs and what is asked for, and what has come of it.
	{ moment: "waiting", look: { at: ["counts", "sessions"], zoom: 1, tablet: 1.25, phone: 1.66 } },
);
export type Moment = Parameters<typeof during>[number][0];
