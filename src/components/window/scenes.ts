// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../film/script.ts";
import type { TopicId } from "../home/topics.ts";

const about = (topic: TopicId) => topic;

/** The introduction. Each scene goes on from where the one before it ends. A `cue` is the topic whose line is bright. */
export const { scenes, still, during } = film([
	{
		name: "指示する",
		about: "頼んだ作業が、どこまで進んだかが見えます。",
		length: 12400,
		beats: [
			{ at: 0, moment: "empty" },
			{ at: 500, look: { at: "composer", zoom: 2 } },
			{ at: 1500, moment: "asking", press: "ask" },
			{ at: 4000, moment: "asked", press: "send" },
			{ at: 4300, look: { at: ["working", "steps"], zoom: 2 } },
			{ at: 5600, moment: "found" },
			{ at: 6600, moment: "fixed" },
			{ at: 7600, moment: "tested" },
			{ at: 8800, moment: "opened" },
			{ at: 11000, look: {} },
		],
	},
	{
		name: "画面を変える",
		about: "カンバンを足して、並べ方を会話で変えます。",
		length: 14200,
		beats: [
			{ at: 0, moment: "start" },
			{ at: 900, moment: "plugins", press: "plugins" },
			{ at: 2600, moment: "installing", press: "install", cue: about("plugins") },
			{ at: 3500, moment: "installed" },
			{ at: 4900, moment: "board", press: "board", cue: about("board") },
			{ at: 5200, look: { at: "chat", zoom: 2 } },
			{ at: 6300, moment: "arranging", press: "arrange" },
			{ at: 8600, moment: "arranged", press: "send" },
			{ at: 9200, look: {} },
			{ at: 10300, moment: "moved" },
		],
	},
	{
		name: "動きを決める",
		about: "レビューが付いたら、直して返事をさせます。",
		length: 12600,
		beats: [
			{ at: 0, moment: "calm" },
			{ at: 900, moment: "reaction", press: "reaction", cue: about("triggers") },
			{ at: 1900, moment: "teaching", press: "teach" },
			{ at: 3900, moment: "taught", press: "send" },
			{ at: 5000, moment: "registered" },
			{ at: 7000, moment: "reviewed" },
			{ at: 8000, moment: "replying" },
			{ at: 9200, moment: "replied" },
		],
	},
	{
		name: "場所を選ぶ",
		about: "動かすマシンとエージェントを選んで、起動します。",
		length: 14200,
		beats: [
			{ at: 0, moment: "pause" },
			{ at: 900, moment: "home", press: "home" },
			{ at: 2300, moment: "launcher", press: "new" },
			{ at: 3300, moment: "machines", press: "machine", cue: about("machines") },
			{ at: 4300, moment: "machine", press: "gpu-server" },
			{ at: 5200, moment: "agents", press: "agent", cue: about("agents") },
			{ at: 6200, moment: "agent", press: "codex" },
			{ at: 7200, moment: "launching", press: "launch" },
			{ at: 8300, moment: "launched" },
			{ at: 9300, moment: "continuing", press: "ask" },
			{ at: 11300, moment: "continued", press: "send" },
		],
	},
]);
export type Moment = Parameters<typeof during>[number][0];
