// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { loop } from "../film/loop.ts";
import { clock, end, scenes, start } from "./day.ts";

/** How long a session looks at work at least, in minutes of the day. */
const WORK = 38;

export function day(root: HTMLElement) {
	const find = <T extends Element>(selector: string) => root.querySelector(selector) as T;
	const range = find<HTMLInputElement>("[type=range]");
	const time = find<HTMLOutputElement>("[data-clock]");
	const count = find<HTMLElement>("[data-count]");
	const now = find<HTMLElement>(".now-line");
	const happenings = [...root.querySelectorAll<HTMLElement>("[data-at]")];
	const switches = [...root.querySelectorAll<HTMLInputElement>("[data-reaction]")];

	function show(at: number) {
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
		range.setAttribute("aria-valuetext", words);
		now.style.setProperty("--at", `${((at - start) / (end - start)) * 100}%`);
		now.classList.toggle("over", at >= end);
	}

	const last = scenes.length - 1;
	const player = loop(root, {
		still: last,
		first: 0,
		begin: (scene) => show(scenes[scene]?.from ?? end),
		draw(scene, time, moves, length) {
			const part = scenes[scene];
			if (moves && part) show(part.from + (part.to - part.from) * Math.min(time / length, 1));
		},
	});
	range.addEventListener("input", () => {
		player.hold();
		show(Number(range.value));
	});
	// What a switch changes can be seen of the day as a whole.
	for (const input of switches)
		input.addEventListener("change", () => {
			player.hold(last);
			show(end);
		});
}
