// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../texts.ts";
import { film, typing } from "../film/script.ts";
import type { TopicId } from "../home/topics.ts";

const about = (topic: TopicId) => topic;

/** What is typed in the introduction. */
export const requests = () => ({
	fix: text("window-login-ask"),
	teach: text("window-reaction-ask"),
	add: text("window-form-ask"),
});
/** When a request that is typed from a time on can be sent. */
const typed = (at: number, request: string) => at + typing(request) + 450;

const sent = ({ fix, teach, add } = requests()) => ({
	fix: typed(1900, fix),
	teach: typed(2600, teach),
	add: typed(7950, add),
});

/** The introduction. Each scene goes on from where the one before it ends. A `cue` is the topic whose line is bright. */
export const story = film(
	(send: ReturnType<typeof sent> = sent()) => [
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
			length: 17800,
			beats: [
				{ at: 0, moment: "start" },
				{ at: 900, moment: "settings", press: "settings" },
				{ at: 1000, look: { at: "settings-back", zoom: 1.4, phone: 1.6, over: 1000 } },
				{ at: 2500, moment: "display", press: "settings-display" },
				// Still with the sidebar, which has the colors of the theme, too. A phone has no room for both.
				{ at: 2600, look: { at: ["settings-menu", "theme-gasho", "theme-ayu"], zoom: 1.4, phone: 1.6, over: 900 } },
				{ at: 4300, moment: "themed", press: "theme-ayu" },
				{ at: 5400, look: { over: 1200 } },
				{ at: 7600, moment: "back", press: "settings-back" },
				{ at: 7800, look: { at: "answer", zoom: 1.45, phone: 1.6, over: 1200 } },
				{ at: 9900, moment: "selecting", press: "word-start", drag: true },
				// The part of a plugin.
				{ at: 10600, moment: "selected", press: "word-end", cue: about("plugins") },
				{ at: 11700, moment: "wondering", press: "word-ask" },
				{ at: 12600, moment: "told" },
				{ at: 16000, look: {} },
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
export type Moment = Parameters<ReturnType<typeof story>["during"]>[number][0];
