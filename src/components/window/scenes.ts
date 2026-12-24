// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../film/script.ts";
import type { TopicId } from "../home/topics.ts";

const about = (topic: TopicId) => topic;

/** What is typed in the introduction. */
export const requests = {
	fix: "落ちるのを直して、PR を出して",
	arrange: "CI が落ちた PR は「自分の番」に置いて",
	teach: "PR にレビューが付いたら、直して返事をして",
	add: "送る前に、確認の画面を出して",
} as const;
/** When a request that is typed from a time on can be sent. */
const typed = (at: number, request: string) => at + typing(request) + 450;

const send = {
	fix: typed(1600, requests.fix),
	arrange: typed(7100, requests.arrange),
	teach: typed(2100, requests.teach),
	add: typed(7900, requests.add),
};

/** The introduction. Each scene goes on from where the one before it ends. A `cue` is the topic whose line is bright. */
export const { scenes, still, during } = film([
	{
		name: "指示する",
		about: "頼んだ作業が、どこまで進んだかが見えます。",
		length: send.fix + 9400,
		beats: [
			{ at: 0, moment: "empty" },
			{ at: 400, look: { at: "composer", zoom: 1.75, phone: 1.6 } },
			{ at: 1600, moment: "asking", press: "ask" },
			{ at: send.fix, moment: "asked", press: "send" },
			{ at: send.fix + 100, look: { at: "steps", zoom: 2.2, phone: 1.6 } },
			{ at: send.fix + 2100, moment: "found" },
			{ at: send.fix + 3000, moment: "fixed" },
			{ at: send.fix + 4200, moment: "tested" },
			{ at: send.fix + 5400, moment: "opened", look: { at: "answer", zoom: 1.45, phone: 1.6 } },
			{ at: send.fix + 7600, look: {} },
		],
	},
	{
		name: "画面を変える",
		about: "カンバンを足して、並べ方を会話で変えます。",
		length: send.arrange + 8500,
		beats: [
			{ at: 0, moment: "start" },
			{ at: 700, moment: "plugins", press: "plugins" },
			{ at: 800, look: { at: ["menu", "kanban"], zoom: 2, phone: 1.5 } },
			{ at: 2300, moment: "installing", press: "install", cue: about("plugins") },
			{ at: 2900, moment: "installed" },
			{ at: 4000, moment: "board", press: "board", cue: about("board") },
			{ at: 4100, look: {} },
			{ at: 5500, moment: "making", press: "make" },
			{ at: 5700, look: { at: "composer", zoom: 2.5, phone: 1.6 } },
			{ at: 7100, moment: "arranging", press: "arrange" },
			{ at: send.arrange, moment: "arranged", press: "send" },
			{ at: send.arrange + 100, look: { at: "arrangement", zoom: 2.2, phone: 1.6 } },
			{ at: send.arrange + 1200, moment: "rewriting" },
			{ at: send.arrange + 2100, moment: "arrangement" },
			{ at: send.arrange + 4500, look: { at: "columns", zoom: 1.75, phone: 1.6 } },
			{ at: send.arrange + 5350, moment: "moved" },
			{ at: send.arrange + 7000, look: {} },
		],
	},
	{
		name: "動きを決める",
		about: "レビューが付いたら、直して返事をさせます。",
		length: send.teach + 11900,
		beats: [
			{ at: 0, moment: "calm" },
			{ at: 700, moment: "reaction", press: "reaction", cue: about("triggers") },
			{ at: 800, look: { at: ["teacher", "composer"], zoom: 1.8, phone: 1.6 } },
			{ at: 2100, moment: "teaching", press: "teach" },
			{ at: send.teach, moment: "taught", press: "send" },
			{ at: send.teach + 100, look: { at: "turn", zoom: 1.9, phone: 1.6 } },
			{ at: send.teach + 1700, moment: "registered" },
			{ at: send.teach + 2800, look: { at: "rule", zoom: 1.55, phone: 1.6 } },
			{ at: send.teach + 3600, moment: "enabled" },
			{ at: send.teach + 4900, look: {} },
			{ at: send.teach + 6300, moment: "reviewed" },
			{ at: send.teach + 6600, look: { at: "turn", zoom: 1.9, phone: 1.6 } },
			{ at: send.teach + 7800, moment: "replying" },
			{ at: send.teach + 8800, moment: "replied" },
			{ at: send.teach + 10500, look: {} },
		],
	},
	{
		name: "場所を選ぶ",
		about: "動かすマシンとエージェントを選んで、起動します。",
		length: send.add + 4700,
		beats: [
			{ at: 0, moment: "pause" },
			{ at: 700, moment: "home", press: "home" },
			{ at: 1700, moment: "launcher", press: "new" },
			{ at: 1800, look: { at: "dialog", zoom: 1.8, phone: 1.5 } },
			{ at: 2900, moment: "machines", press: "machine", cue: about("machines") },
			{ at: 3750, moment: "machine", press: "gpu-server" },
			{ at: 4600, moment: "agents", press: "agent", cue: about("agents") },
			{ at: 5450, moment: "agent", press: "codex" },
			{ at: 6300, moment: "launching", press: "launch" },
			{ at: 6900, moment: "launched", look: { over: 800 } },
			{ at: 7900, moment: "adding", press: "ask" },
			{ at: send.add, moment: "added", press: "send" },
			{ at: send.add + 1700, moment: "overview", press: "home" },
			{ at: send.add + 2100, look: { at: "sessions", zoom: 1.2, phone: 1.6 } },
		],
	},
]);
export type Moment = Parameters<typeof during>[number][0];
