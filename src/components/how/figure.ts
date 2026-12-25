// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

// Where everything of the figure is: the parts of Gasho, the machines around them and the lines between them, for one,
// two or many machines. The page draws the first one, and the script moves from one to another.

/** For a wide page the parts are side by side, and for a slim one they are one above the other. */
export type Shape = "wide" | "slim";
export type Setup = "one" | "two" | "many";
type Point = [x: number, y: number];
/** The middle, the size, and how much of it shows. */
export type Box = [x: number, y: number, width: number, height: number, shown: number];

export const parts = {
	app: ["アプリ", "画面を出す"],
	app2: ["アプリ", "画面を出す"],
	server: ["Gasho サーバー", "やり取りを渡す"],
	daemon: ["gasho-daemon", "セッションを動かす"],
	agent: ["エージェント", "Claude Code など"],
	daemon2: ["gasho-daemon", "セッションを動かす"],
	agent2: ["エージェント", "Codex など"],
	ai: ["AI のサービス", "Anthropic・OpenAI など"],
	github: ["GitHub", "コード・PR・カタログ"],
	releases: ["Gasho の配布", "gasho.4rtofl.org"],
} as const;
export type Part = keyof typeof parts;
/** What the narrow boxes of a slim page say. */
export const short: Partial<Record<Part, string>> = { ai: "Anthropic など", github: "コード・PR など" };

/** Whose the machines are. A name that is empty is of a machine that is not there. */
export const machines = {
	first: { one: "1 台の Mac か Linux", two: "手元のパソコン", many: "自宅の Mac" },
	home: { one: "", two: "いつも動くマシン（Mac か Linux）", many: "mac-mini" },
	second: { one: "", two: "", many: "会社の Windows" },
	other: { one: "", two: "", many: "gpu-server" },
} as const;
export type Machine = keyof typeof machines;
/** On a slim page, only a short name fits beside the line. */
export const owner = (shape: Shape, machine: Machine, setup: Setup) =>
	shape === "wide" ? machines[machine][setup] : machines[machine][setup].replace(/マシン（.*/, " 1 台");

export const lines = [
	"app-server",
	"app2-server",
	"server-daemon",
	"server-daemon2",
	"daemon-agent",
	"daemon2-agent2",
	"agent-ai",
	"agent-github",
	"agent2-ai",
	"agent2-github",
	"server-github",
	"server-releases",
	"app-releases",
	"app2-releases",
] as const;
export type Line = (typeof lines)[number];

/** The services that are not on a machine of one's own. */
const services: Part[] = ["ai", "github", "releases"];
export const outside = (part: Part) => services.includes(part);
/** The services that none of these lines goes to. */
export const unreached = (taken: string[]) =>
	services.filter((part) => !taken.some((line) => line.endsWith(`-${part}`)));

export const size = { wide: [1216, 414], slim: [340, 592] } as const;
/** Between the own machines and the services outside. */
export const border = { wide: 946, slim: 434 } as const;

export function arrange(shape: Shape, setup: Setup): Record<Part | Machine, Box> {
	const many = setup === "many" ? 1 : 0;
	if (shape === "wide") {
		const row = many ? 112 : 190;
		const under = many ? 276 : 190;
		const high = 64;
		const around = (from: number, to: number, y: number, shown: number): Box => [
			(from + to) / 2,
			y - 11,
			to - from,
			high + 68,
			shown,
		];
		return {
			app: [122, row, 156, high, 1],
			app2: [122, under, 156, high, many],
			server: [380, row, 176, high, 1],
			daemon: [608, row, 158, high, 1],
			agent: [802, row, 152, high, 1],
			daemon2: [608, under, 158, high, many],
			agent2: [802, under, 152, high, many],
			ai: [1098, 82, 196, high, 1],
			github: [1098, 198, 196, high, 1],
			releases: [1098, 366, 196, high, 1],
			first: setup === "one" ? around(20, 904, row, 1) : around(20, 224, row, 1),
			home: around(268, 904, row, setup === "one" ? 0 : 1),
			second: around(20, 224, under, many),
			other: around(505, 904, under, many),
		};
	}
	const [left, width] = many ? [82, 130] : [148, 196];
	const right = 236;
	const high = 54;
	const around = (x: number, from: number, to: number, shown: number, across: number = width): Box => [
		x,
		(from + to) / 2 - 4,
		across + 18,
		to - from + high + 50,
		shown,
	];
	return {
		app: [left, 60, width, high, 1],
		app2: [many ? right : left, 60, width, high, many],
		server: [left, 184, width, high, 1],
		daemon: [left, 288, width, high, 1],
		agent: [left, 364, width, high, 1],
		daemon2: [many ? right : left, 288, width, high, many],
		agent2: [many ? right : left, 364, width, high, many],
		ai: [55, 544, 104, high, 1],
		github: [170, 544, 104, high, 1],
		releases: [285, 544, 104, high, 1],
		first: setup === "one" ? around(left, 60, 364, 1) : around(left, 60, 60, 1),
		home: around(left, 184, 364, setup === "one" ? 0 : 1),
		second: around(many ? right : left, 60, 60, many),
		other: around(many ? right : left, 288, 364, many),
	};
}

/** The corners that a line goes through, from its first part to its second. */
export function corners(shape: Shape, line: Line, at: Record<Part, Box>): Point[] {
	const [from, to] = line.split("-") as [Part, Part];
	const [a, b] = [at[from], at[to]];
	const second = from === "agent2" || to === "agent2" || from === "app2" || to === "daemon2";
	if (shape === "wide") {
		const left = b[0] - b[2] / 2;
		// Out of its machine, and under them all.
		if (to === "releases" && from !== "server")
			return [
				[a[0] - a[2] / 2, a[1]],
				[10, a[1]],
				[10, b[1] + 13],
				[left, b[1] + 13],
			];
		if (from === "server" && (to === "releases" || to === "github")) {
			const [x, y] = to === "releases" ? [a[0] - 24, b[1]] : [a[0] - 14, at.releases[1] - 12];
			const start: Point = [x, a[1] + a[3] / 2];
			if (to === "releases") return [start, [x, y], [left, y]];
			return [start, [x, y], [978, y], [978, b[1] + 16], [left, b[1] + 16]];
		}
		if (from === "daemon" || from === "daemon2")
			return [
				[a[0] + a[2] / 2, a[1]],
				[left, b[1]],
			];
		const outside = to === "ai" || to === "github";
		const exit = a[1] + (outside ? (to === "ai" ? -8 : 8) : 0);
		const enter = b[1] + (outside ? (second ? 5 : -5) : second && to === "server" ? 14 : 0);
		const knee = outside ? (second ? 922 : 934) : to === "server" ? 246 : 486;
		const start = a[0] + a[2] / 2;
		// To the second machine, a line leaves below the first one's.
		const leave = to === "daemon2" ? exit + 14 : exit;
		return [
			[start, leave],
			[knee, leave],
			[knee, enter],
			[left, enter],
		];
	}
	const top = b[1] - b[3] / 2;
	if (from === "app2" && to === "releases")
		return [
			[a[0] + a[2] / 2, a[1]],
			[331, a[1]],
			[331, top],
		];
	if (from === "app" && to === "releases") {
		const start = a[0] + a[2] / 2 - 16;
		return [
			[start, a[1] + a[3] / 2],
			[start, 118],
			[331, 118],
			[331, top],
		];
	}
	if (from === "server" && to !== "daemon") {
		const start = a[0] + a[2] / 2;
		if (to === "daemon2")
			return [
				[start, a[1] - 12],
				[b[0], a[1] - 12],
				[b[0], top],
			];
		if (to === "releases")
			return [
				[start, a[1] + 6],
				[323, a[1] + 6],
				[323, top],
			];
		return [
			[start, a[1] + 16],
			[315, a[1] + 16],
			[315, 498],
			[b[0] + 18, 498],
			[b[0] + 18, top],
		];
	}
	const bottom = a[1] + a[3] / 2;
	const outside = to === "ai" || to === "github";
	const exit = a[0] + (outside ? (to === "ai" ? -8 : 8) : 0);
	const enter = b[0] + (outside ? (second ? 6 : -6) : second && to === "server" ? 24 : 0);
	const knee = outside ? (second ? 484 : 472) : from === "app2" ? 128 : (bottom + top) / 2;
	return [
		[exit, bottom],
		[exit, knee],
		[enter, knee],
		[enter, top],
	];
}

/** A path through the corners, which are round. */
export function path(points: Point[], radius: number): string {
	const kept = points.filter((point, i) => {
		const before = points[i - 1];
		return !before || Math.hypot(point[0] - before[0], point[1] - before[1]) > 0.5;
	});
	const at = ([x, y]: Point) => `${x.toFixed(1)} ${y.toFixed(1)}`;
	const toward = (from: Point, to: Point, by: number): Point => {
		const long = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
		return [from[0] + ((to[0] - from[0]) * by) / long, from[1] + ((to[1] - from[1]) * by) / long];
	};
	return kept
		.map((point, i) => {
			const [before, after] = [kept[i - 1], kept[i + 1]];
			if (!before) return `M${at(point)}`;
			if (!after) return `L${at(point)}`;
			const half = (other: Point) => Math.hypot(other[0] - point[0], other[1] - point[1]) / 2;
			const r = Math.min(radius, half(before), half(after));
			return `L${at(toward(point, before, r))}Q${at(point)} ${at(toward(point, after, r))}`;
		})
		.join("");
}
