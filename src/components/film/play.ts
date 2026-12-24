// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { drawer } from "./draw.ts";
import { motion } from "./motion.ts";
import type { Look, Scene } from "./script.ts";

/** How much of the window has to be in view for the film to start, and to go on. */
const ENOUGH = { start: 0.6, stay: 0.25 };

declare global {
	interface HTMLElementEventMap {
		/** Stands still at a time of a scene, in ms. */
		"film-seek": CustomEvent<{ scene: number; time: number }>;
		/** The `cue` of a beat has come, or, without one, the scene is over. */
		"film-cue": CustomEvent<string | undefined>;
	}
}

/** Plays the film of a `.film` (Film.astro), and listens to the buttons in it (Controls.astro). */
export function play(root: HTMLElement) {
	const frame = root.querySelector<HTMLElement>(".frame");
	const stage = root.querySelector<HTMLElement>(".stage");
	const pointer = root.querySelector<HTMLElement>(".pointer");
	if (!frame || !stage || !pointer) return;
	const scenes: readonly Scene[] = JSON.parse(root.dataset.scenes ?? "[]");
	const still: { number: number; scene: number; look: Look } = JSON.parse(root.dataset.still ?? "{}");
	const buttons = [...root.querySelectorAll<HTMLElement>("[data-film-scene]")];
	const { draw, rest, forget } = drawer(stage, pointer, scenes);

	let scene = 0;
	/** In ms, from the start of the scene. */
	let time = 0;
	const onHover = root.dataset.start === "hover" && matchMedia("(hover: hover)").matches;
	let wanted = motion.welcome && !onHover;
	let seen = false;
	let started = false;
	let frameRequest = 0;
	let last = 0;
	let cue: string | undefined;

	const playing = () => wanted && seen;
	function show(jumps = false) {
		const { beats = [], length = 1 } = scenes[scene] ?? {};
		const passed = beats.filter(({ at }) => at <= time);
		// Before the parts are measured: some depend on it.
		root.dataset.scene = String(scene);
		root.dataset.moment = passed.findLast(({ moment }) => moment)?.moment ?? "";
		draw(scene, time, playing(), jumps);
		for (const [i, button] of buttons.entries()) {
			button.style.setProperty("--progress", String(i === scene ? Math.min(time / length, 1) : 0));
		}
		const now = passed.findLast(({ cue }) => cue)?.cue;
		if (now === cue) return;
		cue = now;
		root.dispatchEvent(new CustomEvent("film-cue", { detail: cue }));
	}
	function mark(scene: number) {
		for (const [i, button] of buttons.entries()) button.setAttribute("aria-current", String(i === scene));
	}
	function begin(next: number) {
		scene = next;
		time = 0;
		mark(scene);
	}
	/** What is there now stays over the window, and fades away from what comes next. */
	function fade() {
		if (!stage) return;
		const before = stage.cloneNode(true) as HTMLElement;
		before.classList.add("before");
		before.toggleAttribute("data-still", !started);
		before.style.transform = getComputedStyle(stage).transform;
		stage.after(before);
		before
			.animate({ opacity: [1, 0] }, { duration: 420, easing: "ease-in-out" })
			.finished.finally(() => before.remove());
	}
	/** From somewhere else in the film. */
	function cut(next: number) {
		fade();
		begin(next);
		started = true;
		root.toggleAttribute("data-playing", true);
		show(true);
	}
	function step(now: number) {
		// Not more than this, when the tab has been in the background.
		time += Math.min(now - last, 100);
		last = now;
		if (time < (scenes[scene]?.length ?? 0)) show();
		else if (scene + 1 < scenes.length) {
			begin(scene + 1);
			show();
		} else cut(0);
		frameRequest = requestAnimationFrame(step);
	}
	function update() {
		root.toggleAttribute("data-on", wanted);
		root.toggleAttribute("data-paused", !playing());
		cancelAnimationFrame(frameRequest);
		if (!playing()) {
			if (started) show();
			return;
		}
		if (!started) cut(scene);
		last = Number(document.timeline.currentTime);
		frameRequest = requestAnimationFrame(step);
	}
	function start() {
		wanted = true;
		update();
	}
	function stop() {
		wanted = false;
		update();
	}
	/** All of it on the screen: first the button that stops it, then as much of the window as there is room for. */
	function bring() {
		if (!frame) return;
		const { top, bottom } = frame.getBoundingClientRect();
		const end = root.querySelector("[data-film-toggle]")?.getBoundingClientRect().bottom ?? bottom;
		scrollBy({ top: Math.max(end + 20 - innerHeight, Math.min(top, 0)) });
		// The large button goes away, so the keyboard goes on from the one that stops it.
		if (!frame.contains(document.activeElement)) return;
		root.querySelector<HTMLElement>("[data-film-toggle]")?.focus({ preventScroll: true });
	}
	/** By the reader, which is also about everything else that moves. */
	function press() {
		wanted ? stop() : start();
		if (wanted) bring();
		motion.ask(wanted);
	}
	/** Back to the picture from before it was played. */
	function leave() {
		stop();
		started = false;
		root.removeAttribute("data-playing");
		mark(still.scene);
		rest(still.number, still.look);
	}

	for (const button of root.querySelectorAll("[data-film-toggle]")) {
		button.addEventListener("click", press);
	}
	frame.addEventListener("click", press);
	for (const [i, button] of buttons.entries()) {
		button.addEventListener("click", () => {
			cut(i);
			start();
			bring();
			motion.ask(true);
		});
	}
	if (onHover) {
		root.addEventListener("pointerenter", () => motion.welcome && start());
		root.addEventListener("pointerleave", () => motion.welcome && leave());
	}
	motion.onChange((welcome) => {
		if (welcome === wanted || (welcome && onHover)) return;
		wanted = welcome;
		update();
	});
	root.addEventListener("film-seek", ({ detail }) => {
		stop();
		started = true;
		root.toggleAttribute("data-playing", true);
		begin(detail.scene);
		time = detail.time;
		show(true);
	});

	root.toggleAttribute("data-ready", true);
	update();
	new IntersectionObserver(
		() => {
			const { top, bottom, height } = frame.getBoundingClientRect();
			const inView = Math.min(bottom, innerHeight) - Math.max(top, 0);
			// A phone on its side has no room for all of it.
			const enough = inView >= Math.min(height, innerHeight) * (seen ? ENOUGH.stay : ENOUGH.start);
			if (enough === seen) return;
			seen = enough;
			update();
		},
		{ threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
	).observe(frame);
	/** The parts are elsewhere: the window has another size, or its letters have come. */
	const measure = () => {
		forget();
		started ? show(true) : rest(still.number, still.look);
	};
	new ResizeObserver(measure).observe(frame);
	document.fonts.addEventListener("loadingdone", measure);
}
