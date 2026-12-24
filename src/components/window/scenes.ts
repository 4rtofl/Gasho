// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../film/script.ts";
import type { TopicId } from "../home/topics.ts";

const about = (topic: TopicId) => topic;

/** What is typed in the introduction. */
export const requests = {
	fix: "落ちるのを直して、PR を出して",
	arrange: "カードを、進み具合に合う列に分けて",
	teach: "レビューが付いたら、直して返事をして",
	add: "送る前に、確認の画面を出して",
} as const;
/** When a request that is typed from a time on can be sent. */
const typed = (at: number, request: string) => at + typing(request) + 450;

const send = {
	fix: typed(1900, requests.fix),
	arrange: typed(8300, requests.arrange),
	teach: typed(2600, requests.teach),
	add: typed(8300, requests.add),
};

/** The introduction. Each scene goes on from where the one before it ends. A `cue` is the topic whose line is bright. */
export const { scenes, still, during } = film(
	[
		{
			name: "指示する",
			length: send.fix + 11600,
			beats: [
				{ at: 0, moment: "empty" },
				{ at: 400, look: { at: "composer", zoom: 1.75, phone: 1.6 } },
				{ at: 1900, moment: "asking", press: "ask" },
				{ at: send.fix, moment: "asked", press: "send" },
				{ at: send.fix + 100, look: { at: "steps", zoom: 2.2, phone: 1.6 } },
				{ at: send.fix + 2100, moment: "found" },
				{ at: send.fix + 3200, moment: "fixed" },
				{ at: send.fix + 4500, moment: "tested" },
				{ at: send.fix + 5800, moment: "created" },
				{ at: send.fix + 6900, moment: "opened", look: { at: "answer", zoom: 1.45, phone: 1.6 } },
				{ at: send.fix + 10000, look: {} },
			],
		},
		{
			name: "画面を変える",
			length: send.arrange + 11100,
			beats: [
				{ at: 0, moment: "start" },
				{ at: 900, moment: "plugins", press: "plugins" },
				{ at: 1000, look: { at: ["menu", "kanban"], zoom: 2, phone: 1.6, over: 1300 } },
				{ at: 3000, moment: "installing", press: "install", cue: about("plugins") },
				{ at: 3500, moment: "installed" },
				// On a phone, from the plugin to what it has added to the menu.
				{ at: 3600, look: { at: ["menu", "board"], zoom: 2, phone: 1.6, over: 700 } },
				{ at: 4900, moment: "board", press: "board", cue: about("board") },
				{ at: 5000, look: { at: "columns", zoom: 1.215, phone: 1.59, over: 1100 } },
				{ at: 6800, moment: "making", press: "make" },
				{ at: 6900, look: { at: "request", zoom: 1.215, phone: 1.59, over: 700 } },
				{ at: 8300, moment: "arranging", press: "arrange" },
				{ at: send.arrange, moment: "arranged", press: "send" },
				{ at: send.arrange + 100, look: { at: "columns", zoom: 1.215, phone: 1.59 } },
				{ at: send.arrange + 1300, moment: "rewriting" },
				{ at: send.arrange + 2300, moment: "arrangement" },
				{ at: send.arrange + 2400, look: { at: "code", zoom: 2.7, phone: 1.9 } },
				{ at: send.arrange + 4700, look: { at: "columns", zoom: 1.215, phone: 1.59 } },
				{ at: send.arrange + 5700, moment: "moved" },
				{ at: send.arrange + 8500, moment: "closed", press: "close" },
				{ at: send.arrange + 9700, look: {} },
			],
		},
		{
			name: "動きを決める",
			length: send.teach + 12100,
			beats: [
				{ at: 0, moment: "calm" },
				{ at: 700, moment: "reaction", press: "reaction", cue: about("triggers") },
				{ at: 800, look: { at: "teaching", zoom: 1.57, phone: 1.6 } },
				{ at: 2600, moment: "teaching", press: "teach" },
				{ at: send.teach, moment: "taught", press: "send" },
				{ at: send.teach + 200, look: { at: "rule", zoom: 1.57, phone: 1.6 } },
				{ at: send.teach + 1700, moment: "registered" },
				{ at: send.teach + 4100, moment: "later" },
				{ at: send.teach + 4300, look: { at: "event", zoom: 1.95, phone: 1.6, over: 700 } },
				{ at: send.teach + 5100, moment: "reviewed" },
				{ at: send.teach + 6300, moment: "reading" },
				{ at: send.teach + 7400, moment: "replying" },
				{ at: send.teach + 8500, moment: "replied" },
				{ at: send.teach + 11000, look: {} },
			],
		},
		{
			name: "並べて動かす",
			length: send.add + 8900,
			beats: [
				{ at: 0, moment: "pause" },
				{ at: 700, moment: "home", press: "home" },
				{ at: 1900, moment: "launcher", press: "new" },
				{ at: 2000, look: { at: "dialog", zoom: 1.8, phone: 1.5 } },
				{ at: 3600, moment: "machines", press: "machine", cue: about("machines") },
				{ at: 4600, moment: "machine", press: "gpu-server" },
				{ at: 5200, moment: "agents", press: "agent", cue: about("agents") },
				{ at: 6200, moment: "agent", press: "codex" },
				{ at: 6900, moment: "launching", press: "launch" },
				{ at: 7100, look: { over: 600 } },
				{ at: 7700, moment: "launched", look: { at: "composer", zoom: 1, phone: 1.59, over: 600 } },
				{ at: 8300, moment: "adding", press: "ask" },
				{ at: send.add, moment: "added", press: "send" },
				{ at: send.add + 200, look: { at: "opening", zoom: 1, phone: 1.59, over: 800 } },
				{ at: send.add + 1500, look: { over: 800 } },
				{ at: send.add + 2400, moment: "overview", press: "home" },
				{ at: send.add + 2700, look: { at: ["counts", "sessions"], zoom: 1.217, phone: 1.6 } },
				{ at: send.add + 4700, moment: "waiting" },
			],
		},
	],
	// When it runs and what is asked for, and what has come of it.
	{ moment: "replied", look: { at: "rule", zoom: 1, tablet: 1.217, phone: 1.6 } },
);
export type Moment = Parameters<typeof during>[number][0];
