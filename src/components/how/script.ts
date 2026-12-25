// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { loop } from "../film/loop.ts";
import { chip, ends, type Line, lineOf, lines, type Service, type Side } from "./figure.ts";
import { reached, type Thing, things } from "./things.ts";

/** How long something takes for a line, and how long all of the first way is there before it goes along it. */
const LINE = 420;
const OPENING = 2600;

export function how(root: HTMLElement) {
	const drawings = [...root.querySelectorAll<SVGSVGElement>("[data-shape]")];
	const chosen = [...root.querySelectorAll<HTMLInputElement>("[name=thing]")];
	let thing = things[0] as Thing;

	/** Lights the way up to a step: 1.5 is the whole first step and half of the second. */
	function light(step: number) {
		const { id, ways } = thing;
		const taken = reached(thing);
		/** How much of a line is lit, from 0 to 1. */
		const share = (line: Line) => {
			const number = ways.findIndex((way) => way.some((name) => lineOf(name) === line));
			return number < 0 ? 0 : Math.min(1, Math.max(0, step - number));
		};
		const comes = (service: Service) =>
			Math.max(0, ...lines.filter((line) => ends(line)[1] === service).map((line) => share(line)));
		for (const svg of drawings) {
			// A service stands out once something is on its way there. That nothing is sent to one is true from the start.
			for (const part of svg.querySelectorAll<SVGElement>("[data-service]")) {
				const service = part.dataset.service as Service;
				const is = part.matches(".service") ? comes(service) > 0 : taken.includes(service);
				part.classList.toggle("away", !is);
			}
			for (const group of svg.querySelectorAll<SVGGElement>("[data-line-of]")) {
				const line = group.dataset.lineOf as Line;
				const back = ways.flat().includes(`<${line}`);
				const part = share(line);
				group.classList.toggle("lit", part > 0);
				if (part === 0) continue;
				const flow = group.querySelector<SVGPathElement>(".flow");
				const head = group.querySelector<SVGPathElement>(".head");
				if (!flow || !head) continue;
				const long = flow.getTotalLength();
				if (long === 0) continue;
				flow.style.strokeDasharray = "1 1";
				flow.style.strokeDashoffset = String((1 - part) * (back ? -1 : 1));
				const on = (share: number) => flow.getPointAtLength(long * (back ? 1 - share : share));
				const [tip, tail] = [on(part), on(Math.max(0, part - 4 / long))];
				const angle = (Math.atan2(tip.y - tail.y, tip.x - tail.x) * 180) / Math.PI;
				head.setAttribute("transform", `translate(${tip.x} ${tip.y}) rotate(${angle})`);
			}
			const outside = taken.some((service) => comes(service) > 0.5);
			for (const label of svg.querySelectorAll<SVGGElement>("[data-of-thing]"))
				label.classList.toggle(
					"on",
					label.dataset.ofThing === id && (label.matches(".sent") ? outside : step >= ways.length),
				);
			for (const label of svg.querySelectorAll<SVGGElement>("[data-chip]")) fit(label);
		}
	}

	/** The box around a text, which the page has only guessed. There is nothing to measure in the drawing that is not shown. */
	function fit(label: SVGGElement) {
		const [box, text] = [label.querySelector("rect"), label.querySelector("text")];
		const long = text?.getComputedTextLength() ?? 0;
		if (!box || !text || long === 0) return;
		const { x, width, text: at } = chip(label.dataset.chip as Side, long);
		box.setAttribute("x", String(x));
		box.setAttribute("width", String(width));
		text.setAttribute("x", String(at));
	}

	/** What is lit, to do it only once. */
	let lit = "";
	const player = loop(root, {
		opening: OPENING,
		begin(scene) {
			thing = things[scene] ?? thing;
			lit = "";
			const radio = chosen[scene];
			if (radio) radio.checked = true;
			for (const row of root.querySelectorAll<HTMLElement>("[data-row]"))
				row.classList.toggle("chosen", row.dataset.row === thing.id);
		},
		/** Line by line. While nothing moves, all of it is there. */
		draw(_, time, moves) {
			const steps = thing.ways.length;
			const step = moves ? Math.min(steps, Math.max(0.01, time / LINE)) : steps;
			const now = `${thing.id} ${step}`;
			if (now === lit) return;
			lit = now;
			light(step);
		},
	});
	for (const [i, radio] of chosen.entries()) radio.addEventListener("change", () => player.pick(i));

	// When the page opens, all of the first way is lit.
	document.fonts.ready.then(() => {
		if (!player.started) light(thing.ways.length);
	});
}
