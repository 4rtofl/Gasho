// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { motion } from "../film/motion.ts";
import { clock, end, start } from "./day.ts";

/** How long the day takes to play, and how long a session looks at work at least. */
const DAY = 13_000;
const WORK = 38;

export function day(root: HTMLElement) {
	const find = <T extends Element>(selector: string) => root.querySelector(selector) as T;
	const button = find<HTMLButtonElement>("[data-play]");
	const range = find<HTMLInputElement>("[type=range]");
	const time = find<HTMLOutputElement>("[data-clock]");
	const count = find<HTMLElement>("[data-count]");
	const now = find<HTMLElement>(".now");
	const happenings = [...root.querySelectorAll<HTMLElement>("[data-at]")];
	const switches = [...root.querySelectorAll<HTMLInputElement>("[data-reaction]")];
	let at = end;
	let playing = 0;

	function show() {
		const on = new Set(switches.filter((input) => input.checked).map((input) => input.dataset.reaction));
		let sessions = 0;
		for (const element of happenings) {
			const { at: from, long, starts } = element.dataset;
			const past = at - Number(from);
			const runs = starts !== undefined && on.has(starts);
			element.classList.toggle("later", past < 0);
			element.classList.toggle("off", starts !== undefined && !runs);
			element.classList.toggle("working", Boolean(long) && past < Math.max(WORK, Number(long)) && at < end);
			if (runs && long && past >= 0) sessions++;
		}
		const words = clock(at);
		time.textContent = words;
		count.textContent = String(sessions);
		range.value = String(at);
		range?.setAttribute("aria-valuetext", words);
		now?.style.setProperty("--at", `${((at - start) / (end - start)) * 100}%`);
		now?.classList.toggle("over", at >= end);
	}

	function stop() {
		cancelAnimationFrame(playing);
		root.removeAttribute("data-playing");
	}
	function play() {
		if (at >= end) at = start;
		root.setAttribute("data-playing", "");
		let last = performance.now();
		const tick = (moment: number) => {
			at = Math.min(end, at + ((moment - last) / DAY) * (end - start));
			last = moment;
			show();
			if (at < end) playing = requestAnimationFrame(tick);
			else stop();
		};
		playing = requestAnimationFrame(tick);
	}

	button.addEventListener("click", () => {
		const plays = !root.hasAttribute("data-playing");
		motion.ask(plays);
		plays ? play() : stop();
	});
	range.addEventListener("input", () => {
		stop();
		at = Number(range.value);
		show();
	});
	for (const input of switches) input.addEventListener("change", show);
	new IntersectionObserver(([entry]) => {
		if (!entry?.isIntersecting) stop();
	}).observe(root);
}
