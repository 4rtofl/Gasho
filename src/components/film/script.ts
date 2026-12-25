// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** Where the camera looks. */
export interface Look {
	/** The part in the middle of the picture (`data-spot`), or several that belong together. Without one: the whole window. */
	at?: string | readonly string[];
	/** How many times larger than in the whole window. Less, if the part does not fit into the picture. */
	zoom?: number;
	/** The same on a phone, and on a tablet, where it has to be another. */
	phone?: number;
	tablet?: number;
	/** How long the camera takes to get there, in ms. */
	over?: number;
}
export interface Beat {
	/** In ms, from the start of the scene. */
	at: number;
	/** What is so from here on. The parts of the window refer to it (`during`). Without it, only the camera moves. */
	moment?: string;
	/** The part that the pointer presses at this time to bring it about (`data-spot`): with `data-field`, right after its text, so that what is typed can be read. It sets off by itself, early enough: up to 1.2 s before, for a long way. */
	press?: string;
	/** It stays pressed until the next press, as when a text is selected. */
	drag?: boolean;
	/** The camera sets off at this time. */
	look?: Look;
	/** For the page around the film: it hears of it in the event `film-cue`. */
	cue?: string;
}
export interface Scene {
	name: string;
	about?: string;
	/** In ms. */
	length: number;
	beats: readonly Beat[];
}

/** What shows while nothing plays, and without scripts. */
export interface Still<Moment extends string = string> {
	moment?: Moment;
	/** Without scripts, it is the whole window. */
	look?: Look;
}

/** From `during`: the attributes of a part that is there only for a time. */
export type When = Readonly<{ "data-during"?: string; hidden?: boolean }>;

/** How long the camera takes, unless the look says otherwise. */
export const TRAVEL = 1000;

/** When each letter of a text has been typed, in ms: not evenly, and with a rest after a comma. */
export function keystrokes(text: string, letter = 48): number[] {
	let time = 0;
	return [...text].map((character, i) => {
		time += letter * (0.55 + ((i * 0.618) % 1) * 0.9);
		const typed = time;
		if (/[、。,.]/.test(character)) time += letter * 4;
		return Math.round(typed);
	});
}
/** How long a text takes to be typed, for the time of the beat after it. */
export const typing = (text: string, letter?: number) => keystrokes(text, letter).at(-1) ?? 0;

/** How long a scene is there for its words to be read, in ms. They may have tags. */
export const reading = (...words: string[]) =>
	Math.min(12_000, Math.max(4000, 1500 + words.join("").replace(/<[^>]*>/g, "").length * 70));

type MomentOf<Scenes extends readonly Scene[]> = Extract<Scenes[number]["beats"][number], { moment: string }>["moment"];

/**
 * What happens in a window, and when: the only place where that is written. How the window looks follows from the scene
 * and the time alone, so every scene can be played by itself, and any time of it can be looked at.
 *
 * ```ts
 * // greeting.ts
 * export const story = film(() => [
 * 	{
 * 		name: "挨拶する",
 * 		length: 6000,
 * 		beats: [
 * 			{ at: 0, moment: "before" },
 * 			{ at: 600, look: { at: "card", zoom: 2 } },
 * 			{ at: 2200, moment: "greeted", press: "greet" },
 * 			{ at: 4200, look: {} },
 * 		],
 * 	},
 * ]);
 * ```
 *
 * ```astro
 * const { scenes, still, during } = story();
 * ---
 * <Film scenes={scenes} still={still} label="カードのボタンを押すと、挨拶が出る">
 * 	<div class="card" data-spot="card">
 * 		<span data-spot="greet">挨拶する</span>
 * 		<p class="hello" {...during(["greeted"])}>こんにちは</p>
 * 	</div>
 * </Film>
 * <style>
 * 	.card { padding: calc(20 * var(--u)); }
 * 	[data-playing] .hello { animation: appear 0.3s; }
 * </style>
 * ```
 *
 * - Sizes are in `--u`: the window is 1400 of them wide, and 668 on a phone (`Film.astro`).
 * - A part with `during` is `hidden` outside of these moments. What moves is a CSS animation of the part, which starts
 *   when the part comes, or when a selector starts to match. It must depend on `[data-playing]`, not on
 *   `prefers-reduced-motion`: the film plays there, too (motion.ts).
 * - A part with `data-typed` as well is typed, letter by letter. `typing(text)` tells how long that takes.
 * - The spot that the pointer is on has `data-hover`.
 * - The `.film` tells where it is: `data-scene` (from 0) and `data-moment`.
 * - To see one time of a scene: `element.dispatchEvent(new CustomEvent("film-seek", { detail: { scene: 0, time: 2300 } }))`
 *   on the `.film`.
 *
 * While nothing plays, the last moment of the first scene shows, unless `still` says otherwise.
 *
 * Every page asks for it anew: how long a text takes to be typed is not the same in another language.
 */
export const film =
	<const Scenes extends readonly Scene[]>(scenes: () => Scenes, still?: Still<MomentOf<NoInfer<Scenes>>>) =>
	() =>
		play(scenes(), still);

function play<Scenes extends readonly Scene[]>(scenes: Scenes, still: Still<MomentOf<Scenes>> = {}) {
	const moments: string[] = [];
	/** The number of the last moment of each scene. */
	const ends: number[] = [];
	for (const { name, beats, length } of scenes) {
		if (beats[0]?.at !== 0) throw new Error(`${name}: the first beat has to be at 0.`);
		let [last, arrival] = [0, 0];
		for (const { at, moment, look } of beats) {
			if (at < last || at > length) throw new Error(`${name}: the beat at ${at} is out of order.`);
			last = at;
			if (moment && moments.includes(moment)) throw new Error(`${name}: "${moment}" is there twice.`);
			if (moment) moments.push(moment);
			if (!look) continue;
			if (at < arrival) throw new Error(`${name}: at ${at}, the camera is still on its way (until ${arrival}).`);
			arrival = at > 0 ? at + (look.over ?? TRAVEL) : 0;
		}
		ends.push(moments.length - 1);
	}
	const standing = still.moment ? moments.indexOf(still.moment) : (ends[0] ?? 0);

	/** The attributes of a part that is there only from one moment until another, or to the end. */
	function during(...spans: (readonly [from: MomentOf<Scenes>, until?: MomentOf<Scenes> | undefined])[]): When {
		const bounds = spans.map(([from, until]) => ({
			from: moments.indexOf(from),
			until: until ? moments.indexOf(until) : moments.length,
		}));
		return {
			"data-during": bounds.map(({ from, until }) => `${from}-${until}`).join(" "),
			hidden: !bounds.some(({ from, until }) => from <= standing && standing < until),
		};
	}
	const scene = ends.findIndex((end) => standing <= end);
	return { scenes, still: { number: standing, scene, look: still.look ?? {} }, during };
}
