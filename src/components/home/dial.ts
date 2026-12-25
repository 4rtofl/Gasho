// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { plugins } from "../plugins/catalog.ts";
import { type Topic, type TopicId, topics } from "./topics.ts";

/** What there is to choose from. Apart from `topics`, which the browser gets too. */
export const choices: Record<TopicId, string> = {
	server: "自宅の Mac か VPS",
	machines: "Mac・Linux、複数台も可",
	board: "Claude に指示して変更",
	plugins: `カタログの ${plugins.length} 個と自作`,
	agents: "Claude Code・Codex ほか",
	triggers: "レビュー・CI・時刻",
};

/** In px from the center of the circles, x to the right and y down. */
type Point = [x: number, y: number];

/** One drawing of the dial, in px. Angles are in degrees, clockwise from straight up. */
export interface DialShape {
	width: number;
	height: number;
	/** The leftmost line at the bottom edge, and the distance to the next one. The lines below the window use the same. */
	firstLine: number;
	lineGap: number;
	/** How far below the bottom edge the center of the circles is. */
	centerBelow: number;
	/** The outer circle, with the names around it, and the circle the dots are on. */
	ring: number;
	dots: number;
	/** The corner where a line leaves its group, and the innermost corner where all the lines turn upwards. */
	fork: number;
	turn: number;
	nameSize: number;
	namePad: number;
	/** 0 leaves the choices out. */
	choiceSize: number;
	/** The angles of the dots, in the order of the lines. A group runs side by side until its lines fork. */
	groups: { label?: string; angles: number[] }[];
}

interface DialLine {
	topic: Topic;
	path: string;
	dot: Point;
	/** From the dot to the ring. */
	lead: string;
	name: Point;
	choice: Point;
}

const radians = (degrees: number) => (degrees * Math.PI) / 180;
const degrees = (radians: number) => (radians * 180) / Math.PI;
const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
const on = (radius: number, angle: number): Point => [
	radius * Math.sin(radians(angle)),
	-radius * Math.cos(radians(angle)),
];
const p = ([x, y]: Point) => `${x.toFixed(2)} ${y.toFixed(2)}`;
const arc = (radius: number, sweep: 0 | 1, to: Point) => `A${radius} ${radius} 0 0 ${sweep} ${p(to)}`;

export function drawDial(shape: DialShape) {
	const { dots, fork, ring } = shape;
	const lastLine = shape.firstLine + (topics.length - 1) * shape.lineGap;
	const center: Point = [(shape.firstLine + lastLine) / 2, shape.height + shape.centerBelow];
	/** The lines all turn around this one point, so they stay parallel. */
	const corner: Point = [lastLine + shape.turn - center[0], -shape.centerBelow];
	const lineX = (line: number) => shape.firstLine + line * shape.lineGap - center[0];

	/** How far to the right of the center a line passes, once it has turned towards an angle. */
	const aside = (line: number, angle: number) =>
		corner[0] * Math.cos(radians(angle)) + corner[1] * Math.sin(radians(angle)) - (corner[0] - lineX(line));

	/** The angle that opens a group's forks evenly. The lines pass beside the center, by more or less with the angle. */
	const aim = (lines: number[], angles: number[]) => {
		const middle = mean(angles);
		let angle = middle;
		for (let i = 0; i < 40; i++) {
			angle = middle - mean(lines.map((line) => degrees(Math.asin(aside(line, angle) / dots))));
		}
		return angle;
	};

	const lines: DialLine[] = [];
	const labels: { text: string; at: Point; turn: number }[] = [];
	for (const group of shape.groups) {
		const numbers = group.angles.map((_, i) => lines.length + i);
		const angle = aim(numbers, group.angles);
		const [ux, uy] = on(1, angle);
		const place = (along: number, right: number): Point => [along * ux - right * uy, along * uy + right * ux];

		group.angles.forEach((dotAngle, i) => {
			const line = numbers[i] as number;
			const topic = topics[line] as Topic;
			const right = aside(line, angle);
			const radius = corner[0] - lineX(line);
			const side = dotAngle > angle ? 1 : -1;
			const sweep = side > 0 ? 0 : 1;
			// The fork's corner touches the line on one side and the circle of the dots on the other.
			const along = Math.sqrt((dots - fork) ** 2 - (right + side * fork) ** 2);
			const forkCenter = place(along, right + side * fork);
			const reach = dots / Math.hypot(...forkCenter);
			const dot = on(dots, dotAngle);

			const [nameX, nameY] = on(ring + shape.namePad, dotAngle);
			// Near the top the name stands on the ring, at the side it is beside it.
			const up = Math.cos(radians(dotAngle)) ** 3;
			const baseline = nameY + (shape.choiceSize ? -3 - 20 * up : shape.nameSize * 0.34 * (1 - up));

			lines.push({
				topic,
				path: [
					`M${p(dot)}`,
					arc(dots, sweep, [forkCenter[0] * reach, forkCenter[1] * reach]),
					arc(fork, sweep, place(along, right)),
					`L${p([corner[0] + radius * uy, corner[1] - radius * ux])}`,
					arc(radius, 0, [lineX(line), corner[1]]),
					"v80", // to behind the window
				].join(""),
				dot,
				lead: `M${p(dot)}L${p(on(ring - 9, dotAngle))}`,
				name: [nameX, baseline],
				choice: [nameX, baseline + shape.choiceSize * 1.52],
			});
		});
		if (group.label) {
			const right = Math.max(...numbers.map((line) => aside(line, angle)));
			labels.push({ text: group.label, at: place(dots * 0.6, right + 15), turn: angle - 90 });
		}
	}

	const angles = shape.groups.flatMap((group) => group.angles);
	return {
		center,
		ring: `M${p(on(ring, -90))}${arc(ring, 1, on(ring, 89))}`,
		ticks: angles.map((angle) => `M${p(on(ring - 7, angle))}L${p(on(ring + 7, angle))}`).join(""),
		lines,
		labels,
	};
}
