// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { loop } from "../film/loop.ts";
import {
	arrange,
	type Box,
	corners,
	type Line,
	type Machine,
	type Part,
	path,
	type Setup,
	type Shape,
	unreached,
} from "./figure.ts";
import { type Kept, type Thing, things } from "./things.ts";

type Boxes = Record<Part | Machine, Box>;
/** How long the machines take to move, and something takes for a line. */
const MOVE = 420;
const LINE = 300;

const ease = (t: number) => 1 - (1 - t) ** 3;

export function how(root: HTMLElement) {
	const kept: Record<Kept, string> = JSON.parse(root.dataset.kept ?? "{}");
	const drawings = [...root.querySelectorAll<SVGSVGElement>("[data-shape]")].map((svg) => {
		const shape = svg.dataset.shape as Shape;
		return { svg, shape, boxes: arrange(shape, root.dataset.setup as Setup) as Boxes };
	});
	let thing = things[0] as Thing;
	let setup = root.dataset.setup as Setup;
	/** How long the machines have moved in this scene, before the way is lit. */
	let moved = 0;
	const chosen = [...root.querySelectorAll<HTMLInputElement>("[name=thing]")];

	const some = () => (setup === "many" ? "many" : "few");
	const ways = () => thing.ways[some()];

	function place(shape: Shape, svg: SVGSVGElement, boxes: Boxes) {
		for (const element of svg.querySelectorAll<SVGGElement>("[data-box]")) {
			const [x, y, width, height, shown] = boxes[element.dataset.box as Part | Machine];
			element.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
			element.setAttribute("opacity", String(shown));
			const rect = element.querySelector("rect");
			rect?.setAttribute("x", String(-width / 2));
			rect?.setAttribute("y", String(-height / 2));
			rect?.setAttribute("width", String(width));
			rect?.setAttribute("height", String(height));
			const owner = element.querySelector(".owner");
			owner?.setAttribute("x", String(-width / 2 + (shape === "wide" ? 18 : 11)));
			owner?.setAttribute("y", String(-height / 2 + (shape === "wide" ? 25 : 20)));
		}
		for (const group of svg.querySelectorAll<SVGGElement>("[data-line-of]")) {
			const line = group.dataset.lineOf as Line;
			const [from, to] = line.split("-") as [Part, Part];
			const d = path(corners(shape, line, boxes), shape === "wide" ? 16 : 11);
			for (const drawn of group.querySelectorAll(".line, .flow")) drawn.setAttribute("d", d);
			group.setAttribute("opacity", String(Math.min(boxes[from][4], boxes[to][4])));
		}
	}

	/** Lights the way up to a step: 1.5 is the whole first step and half of the second. */
	function light(step: number) {
		const steps = ways();
		const away = unreached(steps.flat());
		for (const { svg } of drawings) {
			for (const part of svg.querySelectorAll<SVGGElement>(".outside"))
				part.classList.toggle("away", away.includes(part.dataset.box as Part));
			for (const group of svg.querySelectorAll<SVGGElement>("[data-line-of]")) {
				const line = group.dataset.lineOf as Line;
				const number = steps.findIndex((way) => way.some((name) => name.replace("<", "") === line));
				const back = steps[number]?.includes(`<${line}`);
				const part = number < 0 ? 0 : Math.min(1, Math.max(0, step - number));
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
			const reached = step >= steps.length;
			for (const stay of svg.querySelectorAll<SVGGElement>("[data-stay]")) {
				const what = thing.stays[some()][stay.dataset.stay as Part];
				stay.classList.toggle("kept", Boolean(what) && reached);
				const label = stay.querySelector("text");
				if (!what || !label) continue;
				label.textContent = kept[what];
				const width = label.getComputedTextLength() + 18;
				const box = stay.querySelector("rect");
				box?.setAttribute("x", String(-width / 2));
				box?.setAttribute("width", String(width));
			}
		}
	}

	/** Where the machines come from, while they move. */
	let from: Boxes[] | undefined;
	/** What is lit, to do it only once. */
	let lit = "";

	/** The machines a part of the way to their places, from 0 to 1. */
	function move(from: Boxes[], t: number) {
		for (const [i, drawing] of drawings.entries()) {
			const [a, b] = [from[i] as Boxes, arrange(drawing.shape, setup) as Boxes];
			drawing.boxes = Object.fromEntries(
				Object.entries(b).map(([id, box]) => [id, box.map((end, n) => (a[id as Part][n] ?? 0) * (1 - t) + end * t)]),
			) as unknown as Boxes;
			place(drawing.shape, drawing.svg, drawing.boxes);
		}
	}

	const player = loop(root, {
		begin(scene) {
			thing = things[scene] ?? thing;
			lit = "";
			moved = 0;
			if (from) from = drawings.map(({ boxes }) => boxes);
			const radio = chosen[scene];
			if (radio) radio.checked = true;
			for (const row of root.querySelectorAll<HTMLElement>("[data-row]"))
				row.classList.toggle("chosen", row.dataset.row === thing.id);
		},
		/** First the machines, then the way, line by line. While nothing moves, all of it is there. */
		draw(_, time, moves) {
			if (from) {
				const t = moves ? ease(Math.min(1, time / MOVE)) : 1;
				move(from, t);
				if (t < 1) return light(0);
				from = undefined;
				moved = MOVE;
			}
			const steps = ways().length;
			const step = moves ? Math.min(steps, Math.max(0.01, (time - moved) / LINE)) : steps;
			const now = `${thing.id} ${setup} ${step}`;
			if (now === lit) return;
			lit = now;
			light(step);
		},
	});

	for (const [i, radio] of chosen.entries()) radio.addEventListener("change", () => player.pick(i));
	for (const radio of root.querySelectorAll<HTMLInputElement>("[name=setup]"))
		radio.addEventListener("change", () => {
			setup = radio.value as Setup;
			for (const install of root.querySelectorAll<HTMLElement>("[data-install]"))
				install.classList.toggle("chosen", install.dataset.install === setup);
			for (const { svg } of drawings) {
				for (const text of svg.querySelectorAll<SVGTextElement>(".owner")) {
					const name = text.dataset[setup];
					// One that goes away keeps its name on the way out.
					if (name) text.textContent = name;
				}
			}
			from = drawings.map(({ boxes }) => boxes);
			player.pick(things.indexOf(thing));
		});

	// When the page opens, all of the first way is lit.
	document.fonts.ready.then(() => {
		if (!player.started) light(ways().length);
	});
}
