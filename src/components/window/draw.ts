// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { trace } from "../home/lines.ts";
import { lineOf } from "../home/topics.ts";
import { type Beat, type Scene, scenes } from "./scenes.ts";

// In ms.
/** The pointer sets off this long before it presses, and holds for `PRESS`. */
const REACH = 800;
const PRESS = 130;
/** To type a letter. */
const LETTER = 50;

/** Returns what shows the window as it is at a time of a scene, and tells how much of the scene that is, from 0 to 1. */
export function drawer(screen: HTMLElement) {
	const pointer = screen.querySelector<HTMLElement>(".pointer");
	const parts = [...screen.querySelectorAll<HTMLElement>("[data-during]")].map((element) => ({
		element,
		spans: (element.dataset.during ?? "").split(" ").map((span) => span.split("-").map(Number)),
	}));
	const fields = [...screen.querySelectorAll<HTMLElement>("[data-typed]")].map((element) => ({
		element,
		text: element.textContent,
	}));
	let shown: number | undefined;
	let aimedFor: Beat | undefined;

	function show(moment: number) {
		for (const { element, spans } of parts) {
			element.hidden = !spans.some(([from = 0, until = 0]) => from <= moment && moment < until);
		}
	}

	function aim(name: string) {
		// The part may be on a screen that is not there, or in a panel that a narrow window leaves out.
		const spot = [...screen.querySelectorAll(`[data-spot="${name}"]`)].find((part) => part.getClientRects().length > 0);
		if (pointer) pointer.hidden = !spot;
		if (!spot) return;
		const outer = screen.getBoundingClientRect();
		const { left, top, width, height } = spot.getBoundingClientRect();
		pointer?.style.setProperty("--x", String((left + width * 0.6 - outer.left) / outer.width));
		pointer?.style.setProperty("--y", String((top + height * 0.6 - outer.top) / outer.width));
	}

	/** The time is in ms, from the start of the scene. */
	return (number: number, time: number) => {
		const { beats, length }: Scene = scenes[number] ?? scenes[0];
		const passed = beats.filter(({ at }) => at <= time);
		const moment = scenes.slice(0, number).reduce((count, { beats }) => count + beats.length, 0) + passed.length - 1;
		if (moment !== shown) {
			shown = moment;
			show(moment);
			const topic = passed.findLast(({ topic }) => topic)?.topic;
			trace(topic && lineOf(topic));
		}
		for (const { element, text } of fields) {
			if (!element.hidden) element.textContent = text.slice(0, (time - (passed.at(-1)?.at ?? 0)) / LETTER);
		}
		const next = beats.find(({ press, at }) => press && at > time);
		if (next?.press && next !== aimedFor && time > next.at - REACH) {
			aimedFor = next;
			aim(next.press);
		}
		pointer?.toggleAttribute("data-pressing", next !== undefined && time > next.at - PRESS);
		return time / length;
	};
}
