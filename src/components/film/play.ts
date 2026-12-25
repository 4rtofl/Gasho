// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { drawer } from "./draw.ts";
import { loop } from "./loop.ts";
import type { Look, Scene } from "./script.ts";

declare global {
	interface HTMLElementEventMap {
		/** Stands still at a time of a scene, in ms. */
		"film-seek": CustomEvent<{ scene: number; time: number }>;
		/** The `cue` of a beat has come, or, without one, the scene is over. */
		"film-cue": CustomEvent<string | undefined>;
	}
}

/** How long a still with a mark (plugins/kit/Mark.astro) stays before the first scene: to see what there will be in the end, in ms. */
const OPENING = 3000;

/** Plays the film of a `.film` (Film.astro). */
export function play(root: HTMLElement) {
	const frame = root.querySelector<HTMLElement>(".frame");
	const stage = root.querySelector<HTMLElement>(".stage");
	const pointer = root.querySelector<HTMLElement>(".pointer");
	if (!frame || !stage || !pointer) return;
	const scenes: readonly Scene[] = JSON.parse(root.dataset.scenes ?? "[]");
	const still: { number: number; scene: number; look: Look } = JSON.parse(root.dataset.still ?? "{}");
	const { draw, rest, forget } = drawer(stage, pointer, scenes);

	/** What is drawn. */
	let now = { scene: 0, time: 0, moves: false };
	let began = false;
	let jumps = false;
	let seeks = false;
	let cue: string | undefined;

	function show() {
		const { scene, time, moves } = now;
		const passed = (scenes[scene]?.beats ?? []).filter(({ at }) => at <= time);
		// Before the parts are measured: some depend on it.
		root.dataset.scene = String(scene);
		root.dataset.moment = passed.findLast(({ moment }) => moment)?.moment ?? "";
		draw(scene, time, moves, jumps);
		jumps = false;
		const next = passed.findLast(({ cue }) => cue)?.cue;
		if (next === cue) return;
		cue = next;
		root.dispatchEvent(new CustomEvent("film-cue", { detail: cue }));
	}
	/** What is there now stays over the window, and fades away from what comes next. */
	function fade() {
		if (!stage) return;
		const before = stage.cloneNode(true) as HTMLElement;
		before.classList.add("before");
		before.toggleAttribute("data-still", !began);
		before.style.transform = getComputedStyle(stage).transform;
		stage.after(before);
		before
			.animate({ opacity: [1, 0] }, { duration: 420, easing: "ease-in-out" })
			.finished.finally(() => before.remove());
	}

	const player = loop(root, {
		watched: frame,
		still: still.scene,
		first: 0,
		opening: stage.querySelector("[data-mark]") ? OPENING : 0,
		begin(_, cut) {
			if (cut && !seeks) fade();
			jumps = cut;
			began = true;
		},
		draw(scene, time, moves) {
			now = { scene, time, moves };
			show();
		},
	});
	frame.addEventListener("click", () => {
		// The large button goes away, so the keyboard goes on from the one that stops it.
		const leaves = frame.contains(document.activeElement);
		player.press();
		if (leaves) root.querySelector<HTMLElement>("[data-film-toggle]")?.focus({ preventScroll: true });
	});
	root.addEventListener("film-seek", ({ detail }) => {
		seeks = true;
		player.seek(detail.scene, detail.time);
		seeks = false;
	});

	/** The parts are elsewhere: the window has another size, or its letters have come. */
	const measure = () => {
		forget();
		jumps = true;
		began ? show() : rest(still.number, still.look);
	};
	new ResizeObserver(measure).observe(frame);
	document.fonts.addEventListener("loadingdone", measure);
}
