// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import type { TopicId } from "../home/topics.ts";

export interface Beat {
	/** What is so from here on. The parts of the window refer to it (`during`). */
	moment: string;
	/** In ms, from the start of the scene. */
	at: number;
	/** The part the pointer presses to bring it about (`data-spot`). */
	press?: string;
	/** What it is about: that line stays bright until another topic, or until the end of the scene. */
	topic?: TopicId;
}
export interface Scene {
	name: string;
	about: string;
	/** In ms. */
	length: number;
	beats: readonly Beat[];
}

/**
 * The introduction: what happens in the app's window, and when. How the window looks follows from the moment alone, so
 * every scene can be played by itself. Each goes on from where the one before it ends.
 */
export const scenes = [
	{
		name: "指示する",
		about: "頼んだ作業が、どこまで進んだかが見えます。",
		length: 10200,
		beats: [
			{ moment: "empty", at: 0 },
			{ moment: "asking", at: 900, press: "ask" },
			{ moment: "asked", at: 3400, press: "send" },
			{ moment: "found", at: 4500 },
			{ moment: "fixed", at: 5400 },
			{ moment: "tested", at: 6300 },
			{ moment: "opened", at: 7200 },
		],
	},
	{
		name: "画面を変える",
		about: "カンバンを足して、並べ方を会話で変えます。",
		length: 13200,
		beats: [
			{ moment: "plugins", at: 900, press: "plugins" },
			{ moment: "installing", at: 2300, press: "install", topic: "plugins" },
			{ moment: "installed", at: 3200 },
			{ moment: "board", at: 4600, press: "board", topic: "board" },
			{ moment: "arranging", at: 5700, press: "arrange" },
			{ moment: "arranged", at: 7800, press: "send" },
			{ moment: "moved", at: 9200 },
		],
	},
	{
		name: "動きを決める",
		about: "レビューが付いたら、直して返事をさせます。",
		length: 12600,
		beats: [
			{ moment: "reaction", at: 900, press: "reaction", topic: "triggers" },
			{ moment: "teaching", at: 1900, press: "teach" },
			{ moment: "taught", at: 3900, press: "send" },
			{ moment: "registered", at: 5000 },
			{ moment: "reviewed", at: 7000 },
			{ moment: "replying", at: 8000 },
			{ moment: "replied", at: 9200 },
		],
	},
	{
		name: "場所を選ぶ",
		about: "動かすマシンとエージェントを選んで、起動します。",
		length: 14200,
		beats: [
			{ moment: "home", at: 900, press: "home" },
			{ moment: "launcher", at: 2300, press: "new" },
			{ moment: "machines", at: 3300, press: "machine", topic: "machines" },
			{ moment: "machine", at: 4300, press: "gpu-server" },
			{ moment: "agents", at: 5200, press: "agent", topic: "agents" },
			{ moment: "agent", at: 6200, press: "codex" },
			{ moment: "launching", at: 7200, press: "launch" },
			{ moment: "launched", at: 8300 },
			{ moment: "continuing", at: 9300, press: "ask" },
			{ moment: "continued", at: 11300, press: "send" },
		],
	},
] as const satisfies readonly Scene[];

export type Moment = (typeof scenes)[number]["beats"][number]["moment"];

/** From one moment until another, or to the end. */
export type Span = readonly [from: Moment, until?: Moment | undefined];

const moments: string[] = scenes.flatMap(({ beats }) => beats.map(({ moment }) => moment));

/** Where the window stands still until the introduction is played: the end of the first scene. */
const still = scenes[0].beats.length - 1;

/** The attributes of a part that is there during these moments only. */
export function during(...spans: Span[]) {
	const bounds = spans.map(([from, until]) => ({
		from: moments.indexOf(from),
		until: until ? moments.indexOf(until) : moments.length,
	}));
	return {
		"data-during": bounds.map(({ from, until }) => `${from}-${until}`).join(" "),
		hidden: !bounds.some(({ from, until }) => from <= still && still < until),
	};
}
