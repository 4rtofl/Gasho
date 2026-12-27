// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

// Where everything of the figure is: the frame around what is the reader's own, the machines and the parts of Gasho in
// it, the services outside, and the lines between them.
import type { Way } from "./things.ts";

/** On a wide page the services are next to the frame, and on a slim one they are a list under it. */
export type Shape = "wide" | "slim";
export type Point = [x: number, y: number];
/** The middle and the size. */
export type Box = [x: number, y: number, width: number, height: number];

export const parts = ["app", "server", "daemon", "agent"] as const;
/** Those that are not on a machine of one's own. */
export const services = ["ai", "github", "maker"] as const;
export type Service = (typeof services)[number];
export type Part = (typeof parts)[number] | Service;

export const lines = [
	"app-server",
	"server-daemon",
	"daemon-agent",
	"agent-ai",
	"agent-github",
	"server-github",
	"server-maker",
	"app-maker",
] as const;
export type Line = (typeof lines)[number];
export const ends = (line: Line) => line.split("-") as [Part, Part];
/** The line that something goes along, whichever way it goes. */
export const lineOf = (way: Way) => way.replace("<", "") as Line;

interface Layout {
	size: [width: number, height: number];
	own: Box;
	machines: { hand: Box; home: Box };
	parts: Record<Part, Box>;
	/** Where the names of the two sides begin. */
	inside: Point;
	outside: Point;
	corner: number;
}
export const layouts: Record<Shape, Layout> = {
	wide: {
		size: [1216, 276],
		own: [430, 138, 859, 275],
		machines: { hand: [114, 140, 180, 134], home: [542, 140, 580, 134] },
		parts: {
			app: [114, 150, 148, 64],
			server: [353, 150, 150, 64],
			daemon: [542, 150, 150, 64],
			agent: [731, 150, 150, 64],
			ai: [1113, 87, 205, 60],
			github: [1113, 166, 205, 60],
			maker: [1113, 245, 205, 60],
		},
		inside: [24, 35],
		outside: [1011, 35],
		corner: 14,
	},
	slim: {
		size: [340, 632],
		own: [170, 216.5, 339, 432],
		machines: { hand: [190, 88, 272, 90], home: [190, 281.5, 272, 277] },
		parts: {
			app: [190, 97, 244, 50],
			server: [190, 212, 244, 50],
			daemon: [190, 299, 244, 50],
			agent: [190, 376, 244, 50],
			ai: [202, 490, 275, 48],
			github: [202, 548, 275, 48],
			maker: [202, 606, 275, 48],
		},
		inside: [14, 27],
		outside: [64, 457],
		corner: 10,
	},
};

/** The corners that a line goes through, from its first part to its second. */
export function corners(shape: Shape, line: Line): Point[] {
	const { parts } = layouts[shape];
	const [from, to] = ends(line);
	const [a, b] = [parts[from], parts[to]];
	const [left, right] = [b[0] - b[2] / 2, a[0] + a[2] / 2];
	const down = a[1] + a[3] / 2;
	const out = (services as readonly Part[]).includes(to);
	if (shape === "wide") {
		if (!out)
			return [
				[right, a[1]],
				[left, b[1]],
			];
		const knee = 846;
		// Straight on out of the agent, or up, and under the machines from the others. None of them crosses another one.
		if (from === "agent") {
			const exit = to === "ai" ? a[1] - 8 : b[1];
			return [
				[right, exit],
				[knee, exit],
				[knee, b[1]],
				[left, b[1]],
			];
		}
		if (to === "github")
			return [
				[a[0], down],
				[a[0], 226],
				[knee, 226],
				[knee, b[1]],
				[left, b[1]],
			];
		return [
			[a[0] - (from === "server" ? 14 : 0), down],
			[a[0] - (from === "server" ? 14 : 0), b[1]],
			[left, b[1]],
		];
	}
	// Next to the names, and next to what is kept.
	if (!out)
		return [
			[right - 28, down],
			[right - 28, b[1] - b[3] / 2],
		];
	const lane = { ai: 40, github: 28, maker: 16 }[to as Service];
	return [
		[a[0] - a[2] / 2, a[1]],
		[lane, a[1]],
		[lane, b[1]],
		[left, b[1]],
	];
}

/** From the frame to who makes Gasho, where nothing goes. */
export function broken(shape: Shape): Point[] {
	const { own, parts } = layouts[shape];
	const [x, y, width] = parts.maker;
	if (shape === "wide")
		return [
			[own[0] + own[2] / 2, y],
			[x - width / 2, y],
		];
	return [
		[16, own[1] + own[3] / 2],
		[16, y],
		[x - width / 2, y],
	];
}

/** A path through the corners, which are round. */
export function path(points: Point[], radius: number): string {
	const at = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;
	const toward = (from: Point, to: Point, by: number): Point => {
		const long = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
		return [from[0] + ((to[0] - from[0]) * by) / long, from[1] + ((to[1] - from[1]) * by) / long];
	};
	return points
		.map((point, i) => {
			const [before, after] = [points[i - 1], points[i + 1]];
			if (!before) return `M${at(point)}`;
			if (!after) return `L${at(point)}`;
			const half = (other: Point) => Math.hypot(other[0] - point[0], other[1] - point[1]) / 2;
			const r = Math.min(radius, half(before), half(after));
			return `L${at(toward(point, before, r))}Q${at(point)} ${at(toward(point, after, r))}`;
		})
		.join("");
}

/** An arrowhead at a point, as if it came from another one. */
export const head = ([x, y]: Point, [fromX, fromY]: Point) =>
	`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((Math.atan2(y - fromY, x - fromX) * 180) / Math.PI).toFixed(1)})`;

/** Something short in a box of its own. Its text is in the middle of it, or ends at its right end. */
export type Side = "middle" | "end";
const PAD = 9;
export const chip = (side: Side, text: number) => {
	const width = text + PAD * 2;
	return { x: side === "end" ? -width : -width / 2, width, text: side === "end" ? -PAD : 0 };
};
/** About how long a text is, for the page without scripts: the script measures it. */
export const about = (text: string, size: number) =>
	[...text].reduce((long, letter) => long + size * (letter < "\u0250" ? 0.58 : 1), 0);
