// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { motion } from "./motion.ts";
import { takeTurns } from "./turn.ts";

declare global {
	interface HTMLElementEventMap {
		/** On the element of a figure: it stands still at a time of a scene, in ms. `npm run widths` looks at it so. */
		"film-seek": CustomEvent<{ scene: number; time: number }>;
	}
}

/** What of a scene has come about is brought about at these steps when it is not played, in ms. */
const STEP = 100;

interface Options {
	/** What has to be in view. Without it, the whole figure. */
	watched?: HTMLElement;
	/** The scene that is there when the page opens. It starts with this one, unless `first` says otherwise. */
	still?: number;
	first?: number;
	/** How long what is there when the page opens stays before the first scene, in ms, once the figure has its turn. */
	opening?: number;
	/** Brings about a scene: `cut` when it does not follow the one before it, also when the last one is over. */
	begin(scene: number, cut: boolean, sought: boolean): void;
	/** For what depends on the time in the scene, in ms: in every frame, and when it stops. */
	draw?(scene: number, time: number, moves: boolean, length: number): void;
	/** `draw` shows any time by itself, whatever has been before it. */
	direct?: boolean;
	/** What the reader can press in the picture (a selector). The time waits while the pointer is on it. */
	pressed?: string;
}

/**
 * Plays the scenes of a figure one after another, and again from the first, while it has its turn (turn.ts) and motion is
 * welcome (motion.ts). The names of the scenes and their lengths are in the `<Controls>` in it, or in the choices in that
 * (`data-film-scene`, `data-length`), which show how far it is.
 *
 * On the element: `data-on` while motion is welcome, `data-playing` once a scene has begun, `data-paused` while it stands
 * still, but not while the reader uses it. Animations in CSS depend on the first, and are paused by the other two.
 */
export function loop(
	root: HTMLElement,
	{ watched = root, still = 0, first = still, opening = 0, begin, draw, direct = false, pressed }: Options,
) {
	const controls = root.querySelector<HTMLElement>(".controls");
	const bars = [...root.querySelectorAll<HTMLElement>("[data-film-scene]")];
	const lengths = bars.map(({ dataset }) => Number(dataset.length));
	const told = [...root.querySelectorAll<HTMLElement>("[data-of]")];
	const live = [...root.querySelectorAll<HTMLElement>("[aria-live]")];

	let scene = first;
	let time = 0;
	let started = false;
	/** What is left of the opening. */
	let opens = opening;
	let hasTurn = false;
	/** The reader uses what is in it. After that, the scene is no longer as it was, and begins again. */
	let held = false;
	let changed = false;
	let sought = false;
	let waits = false;
	let request = 0;
	let last = 0;

	const moves = () => motion.welcome && hasTurn && !held && !sought && !document.hidden;
	function mark(scene: number) {
		for (const [i, bar] of bars.entries()) {
			bar.setAttribute("aria-current", String(i === scene));
			bar.style.setProperty("--progress", String(started && i < scene ? 1 : 0));
		}
		for (const part of told) part.toggleAttribute("data-here", Number(part.dataset.of) === scene);
	}
	function show() {
		const length = lengths[scene] ?? 1;
		if (!held) bars[scene]?.style.setProperty("--progress", String(Math.min(time / length, 1)));
		draw?.(scene, time, moves(), length);
	}
	function go(next: number, cut: boolean) {
		scene = next;
		time = 0;
		opens = 0;
		started = true;
		changed = false;
		begin(scene, cut, sought);
		root.toggleAttribute("data-playing", true);
		mark(scene);
	}
	/** Whoever listens to the page hears only what they have brought about. */
	function announce(on: boolean) {
		for (const region of live) region.ariaLive = on ? "polite" : "off";
	}
	function step(now: number) {
		// Not more than this, when the browser has been busy.
		const passed = waits ? 0 : Math.min(now - last, 100);
		last = now;
		if (opens > 0) {
			opens -= passed;
			if (opens <= 0) go(scene, true);
		} else time += passed;
		if (time >= (lengths[scene] ?? 0)) {
			const next = (scene + 1) % lengths.length;
			announce(false);
			go(next, next <= scene);
		}
		if (started) show();
		request = requestAnimationFrame(step);
	}
	function update() {
		const on = moves();
		root.toggleAttribute("data-on", motion.welcome);
		root.toggleAttribute("data-paused", !on && !held);
		if (controls) controls.dataset.moves = String(on);
		if (!held) controls?.removeAttribute("data-own");
		cancelAnimationFrame(request);
		// Whatever scene the still is of: what comes after the opening is the first one.
		if (opens > 0) mark(on ? scene : still);
		if (!on) {
			if (started) show();
			return;
		}
		if ((!started && opens <= 0) || changed) {
			announce(false);
			go(scene, true);
			show();
		}
		last = Number(document.timeline.currentTime);
		request = requestAnimationFrame(step);
	}
	const takeTurn = takeTurns(watched, (has) => {
		hasTurn = has;
		// Next time it goes on by itself.
		if (!has) held = false;
		update();
	});
	/** All of it on the screen: first the button that stops it, then as much of the figure as there is room for. */
	function bring() {
		const [figure, buttons] = [watched, controls ?? watched].map((part) => part.getBoundingClientRect());
		if (!figure || !buttons) return;
		const [top, end] = [Math.min(figure.top, buttons.top), Math.max(figure.bottom, buttons.bottom)];
		const buttonsLast = watched !== root && buttons.top >= figure.top;
		if (end - top > innerHeight && !buttonsLast) return;
		scrollBy({ top: Math.max(end + 20 - innerHeight, Math.min(top, 0)) });
	}
	function play() {
		held = sought = false;
		opens = 0;
		bring();
		takeTurn();
		motion.ask(true);
		update();
	}
	/** By the reader. To stop is about everything that moves, on every page. */
	const press = () => (moves() ? motion.ask(false) : play());
	/** The reader has chosen a scene: it goes on from there. */
	function pick(next: number) {
		held = sought = false;
		announce(true);
		go(next, true);
		show();
		takeTurn();
		update();
	}
	/**
	 * The reader does something else in the figure. It waits until they leave it, or press play. With the scene, when it
	 * is still one of them.
	 */
	function hold(next?: number) {
		announce(true);
		held = true;
		changed = true;
		scene = next ?? scene;
		mark(next ?? -1);
		controls?.toggleAttribute("data-own", next === undefined);
		takeTurn();
		update();
	}

	/** What the reader has done goes on by itself, and has come to this scene. */
	function follow(next: number) {
		if (moves()) return;
		scene = next;
		changed = true;
		mark(next);
	}

	/** As when the page opened. It begins again at its next turn. */
	function rest() {
		started = held = changed = sought = false;
		scene = first;
		time = 0;
		opens = opening;
		root.removeAttribute("data-playing");
		mark(still);
		update();
	}

	root.addEventListener("film-seek", ({ detail }) => {
		sought = true;
		update();
		go(detail.scene, true);
		if (!direct) {
			for (; time < detail.time; time += STEP) draw?.(scene, time, true, lengths[scene] ?? 1);
			for (const animation of root.getAnimations({ subtree: true }))
				animation.currentTime = Number(animation.currentTime) + detail.time;
		}
		time = detail.time;
		show();
	});
	controls?.querySelector("[data-film-toggle]")?.addEventListener("click", press);
	for (const [i, bar] of bars.entries()) {
		if (!(bar instanceof HTMLButtonElement)) continue;
		bar.addEventListener("click", () => {
			pick(i);
			play();
		});
	}
	if (pressed) {
		root.addEventListener("pointerover", ({ target, pointerType }) => {
			waits = pointerType === "mouse" && target instanceof Element && target.closest(pressed) !== null;
		});
		root.addEventListener("pointerleave", () => {
			waits = false;
		});
	}
	motion.onChange(update);
	document.addEventListener("visibilitychange", update);
	mark(still);
	root.toggleAttribute("data-ready", true);
	update();

	return {
		press,
		pick,
		hold,
		follow,
		rest,
		/** The time stands still, without anything else to be seen of it. */
		wait(on: boolean) {
			waits = on;
		},
		get started() {
			return started;
		},
		get moves() {
			return moves();
		},
	};
}

/** A figure of which the scenes are radio buttons, in the same order: it chooses one after another. */
export function loopChoices(root: HTMLElement, options: Partial<Options> = {}) {
	const choices = [...root.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
	const player = loop(root, {
		still: Math.max(
			choices.findIndex(({ checked }) => checked),
			0,
		),
		begin(scene) {
			const choice = choices[scene];
			if (choice) choice.checked = true;
		},
		...options,
	});
	for (const [i, choice] of choices.entries()) choice.addEventListener("change", () => player.pick(i));
	return player;
}
