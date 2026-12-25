// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { html, text } from "../texts";
import { at, box, chip, chipWidth, colors, dot, icon, line, width, text as write } from "./draw";

/** What a page's picture shows, in 560 by 534 at the right bottom of the image. What is wider or higher is cut there. */
export interface Card {
	title: string[];
	/** Above the title. */
	tag?: string;
	/** Under the title, in one sentence. */
	about?: string;
	picture: string;
}

const { ink, soft, rule, app, raised, edge, text: letters, dim, busy, idle, good, bad } = colors;

/** A part of the app's window. */
export const panel = (...parts: string[]) => box(0, 0, 700, 700, { r: 26, fill: app, stroke: edge }) + parts.join("");

const worktrees: [string, string, string?][] = [
	["login-error", busy, text("app-confirm")],
	["readme", busy],
	["sign-up", busy],
	["api-types", idle],
	["update-deps", busy],
	["og-image", idle],
	["top-page", busy],
];
const list = (x: number, wide: number, paper: Record<"raised" | "text" | "soft" | "chip", string>) =>
	write("sample-app", x, 58, { size: 27, weight: 500, fill: paper.soft }) +
	worktrees
		.map(([name, color, mark], i) => {
			const y = 84 + i * 72;
			return (
				(i === 0 ? box(x - 18, y, wide, 62, { fill: paper.raised }) : "") +
				dot(x + 8, y + 31, 8, color) +
				write(name, x + 34, y + 41, { size: 32, weight: i === 0 ? 600 : 500, fill: paper.text }) +
				(mark ? chip(mark, x + wide - 112, y + 11, { size: 22, h: 40, pad: 13, r: 10, fill: paper.chip }) : "")
			);
		})
		.join("");

const row = (y: number, ...parts: string[]) => at(0, y, ...parts);

const window = () =>
	panel(
		...worktrees.map(([name, color], i) =>
			at(
				0,
				24 + i * 66,
				i === 0 ? box(14, 0, 186, 56, { fill: raised, r: 12 }) : "",
				dot(34, 28, 7, color),
				write(name, 52, 37, { size: 25, weight: i === 0 ? 600 : 500, fill: i === 0 ? letters : dim }),
			),
		),
		line("M214 0V700", edge),
		write(text("sample-login-error"), 242, 60, { size: 32, weight: 650 }),
		line("M214 92H700", edge),
		write(text("og-index-answer"), 242, 148, { size: 28, weight: 500 }),
		icon("check", 256, 200, 30, good),
		write("npm test", 284, 210, { size: 27, mono: true, weight: 400, fill: dim }),
		box(238, 262, 500, 236, { r: 18, fill: "#1a1508", stroke: "#a86a08" }),
		write(text("app-permission"), 264, 316, { size: 28, weight: 600, fill: "#ffb900" }),
		write("git push", 264, 370, { size: 33, mono: true, weight: 500 }),
		chip(text("app-allow"), 264, 408, { fill: "#e5e5e5", color: "#171717", h: 62, size: 30 }),
		chip(text("app-deny"), 378, 408, { fill: "none", color: bad, h: 62, size: 30 }),
	);

const customize = () => {
	const kinds = [
		{ paper: app, raised, text: letters, soft: dim, chip: "#7a4d06" },
		{ paper: "#0f2a22", raised: "#235044", text: "#e8efe6", soft: "#8aa598", chip: "#7a4d06" },
		{ paper: "#10141c", raised: "#1f2633", text: "#c5c3bb", soft: "#7a8499", chip: "#8a6a1c" },
	];
	// Two worktrees in each of the colors.
	const from = [0, 224, 368];
	return kinds
		.map(
			({ paper, ...kind }, i) =>
				`<clipPath id="c${i}"><rect y="${from[i]}" width="700" height="${i === 2 ? 400 : 230}"/></clipPath><g clip-path="url(#c${i})">${box(
					0,
					0,
					700,
					700,
					{ r: 26, fill: paper },
				)}${list(46, 470, kind)}</g>`,
		)
		.join("")
		.concat(box(0, 0, 700, 700, { r: 26, stroke: edge }));
};

const how = () => {
	const stops: [string, string][] = [
		[text("machines-app"), text("machines-at-hand")],
		[text("machines-server"), text("og-how-always-on")],
		["gasho-daemon", text("og-how-runs")],
		[text("og-how-agents"), ""],
	];
	return stops
		.map(([name, where], i) => {
			const y = i * 146;
			return (
				(i > 0 ? line(`M250 ${y - 44}V${y - 6}M241 ${y - 17}L250 ${y - 6}L259 ${y - 17}`, ink, 3) : "") +
				box(0, y, 500, 100, { r: 16, fill: raised, stroke: i === 0 ? ink : edge }) +
				write(name, 250, y + (where ? 47 : 62), { size: 33, weight: 650, from: "middle", fill: ink }) +
				write(where, 250, y + 81, { size: 23, weight: 400, from: "middle", fill: soft })
			);
		})
		.join("");
};

const automations = () => {
	const all: [string, string, string, string][] = [
		["9:00", "bell", text("og-automations-morning"), text("og-automations-morning-does")],
		["10:12", "message-square-text", text("og-automations-review"), text("og-automations-review-does")],
		["11:48", "circle-x", text("og-automations-failed"), text("og-automations-failed-does")],
	];
	return (
		line("M112 -40V700", rule, 3) +
		all
			.map(([time, mark, what, did], i) =>
				row(
					i * 176,
					write(time, 84, 48, { size: 28, weight: 500, fill: soft, from: "end" }),
					dot(112, 38, 11, busy),
					box(150, 0, 560, 146, { r: 18, fill: raised, stroke: edge }),
					icon(mark, 190, 46, 32, ink),
					write(what, 220, 57, { size: 32, weight: 650, fill: ink }),
					write(did, 176, 112, { size: 27, weight: 400, fill: soft }),
				),
			)
			.join("")
	);
};

const ask = (kind: string, what: string, buttons: [string, string, string][], y = 0) =>
	at(
		0,
		y,
		box(0, 0, 700, 250, { r: 22, fill: "#1a1508", stroke: "#a86a08" }),
		write(kind, 34, 62, { size: 28, weight: 600, fill: "#ffb900" }),
		write(what, 34, 120, { size: 36, weight: 600 }),
		buttons.reduce(
			({ all, x }, [name, fill, color]) => ({
				all: all + chip(name, x, 160, { fill, color, h: 62, size: 29 }),
				x: x + width(name, { size: 29, weight: 600 }) + 44 + (fill === "none" ? 0 : 14),
			}),
			{ all: "", x: 34 },
		).all,
	);

const start = () =>
	write(text("og-login-request"), 4, 40, { size: 34, weight: 600 }) +
	row(
		84,
		...[text("og-start-looks"), text("og-start-changes"), text("og-start-tests")].map(
			(name, i) =>
				(i < 2 ? icon("check", 20, i * 58 + 16, 34, good) : dot(20, i * 58 + 16, 9, busy)) +
				write(name, 56, i * 58 + 27, { size: 31, weight: 500, fill: i < 2 ? dim : letters }),
		),
	) +
	ask(
		text("app-permission"),
		text("og-start-asks"),
		[
			[text("app-allow"), "#e5e5e5", "#171717"],
			[text("app-deny"), "none", bad],
		],
		284,
	);

const screen = () =>
	at(
		0,
		0,
		box(0, 0, 640, 700, { r: 22, fill: "#f7f7f7" }),
		box(0, 0, 640, 66, { r: 22, fill: "#e9e9ea" }),
		...[36, 62, 88].map((x) => dot(x, 33, 8, "#c4c4c8")),
		write("sample-app", 120, 43, { size: 26, weight: 500, fill: "#6b6b70" }),
		write(text("screen-login"), 48, 140, { size: 42, weight: 700, fill: "#18181b" }),
		write(text("screen-login-password"), 48, 204, { size: 27, weight: 500, fill: "#52525b" }),
		box(48, 224, 470, 78, { r: 14, fill: "#fff", stroke: "#18181b", thick: 3 }),
		...[0, 1, 2, 3, 4].map((i) => dot(82 + i * 28, 263, 8, "#18181b")),
		write(text("screen-login-wrong-short"), 48, 348, { size: 27, weight: 500, fill: "#c1121f" }),
		box(48, 384, 470, 82, { r: 14, fill: "#18181b" }),
		write(text("screen-login"), 283, 436, { size: 31, weight: 650, fill: "#fff", from: "middle" }),
		`<circle cx="400" cy="432" r="46" fill="none" stroke="${busy}" stroke-width="5"/>`,
		`<path transform="translate(384 416) scale(3)" d="M4 2.5v17l4.6-4.3 2.9 6.6 3-1.3-2.9-6.5h6.3z" fill="#18181b" stroke="#fff" stroke-width="1.6"/>`,
	);

const download = () =>
	["macOS", "Windows", "Linux"]
		.map((name, i) =>
			row(
				i * 164,
				box(0, 0, 640, 140, { r: 20, fill: i === 0 ? ink : raised, stroke: i === 0 ? ink : edge }),
				write(name, 40, 86, { size: 46, weight: 650, fill: i === 0 ? "#121317" : ink }),
				icon("download", 480, 70, 46, i === 0 ? "#121317" : ink),
			),
		)
		.join("");

const agents = () =>
	panel(
		...[
			["Claude Code", text("sample-login-error"), busy],
			["Codex", text("og-agents-readme"), busy],
			["Antigravity", text("sample-sign-up"), idle],
			["Qwen Code", text("sample-update-deps"), busy],
		].map(([name = "", session = "", color = ""], i) =>
			row(
				i * 134,
				i > 0 ? line("M0 0H700", edge) : "",
				dot(46, 68, 9, color),
				write(name, 80, 60, { size: 36, weight: 650 }),
				write(session, 80, 104, { size: 26, weight: 400, fill: dim }),
			),
		),
	);

/** One request on its way to two pull requests. */
const examples = () =>
	[
		box(0, 0, 500, 104, { r: 18, stroke: edge }),
		write(text("og-examples-request"), 30, 63, { size: 33, weight: 600, fill: ink }),
		line("M120 104V300M120 104V180Q120 210 150 210H350Q380 210 380 240V300", ink, 3),
		...[
			[0, "#42"],
			[260, "#46"],
		].map(([x, number]) =>
			at(
				Number(x),
				300,
				box(0, 0, 240, 190, { r: 18, fill: raised, stroke: edge }),
				icon("git-pull-request", 46, 58, 38, idle),
				write(`PR ${number}`, 26, 122, { size: 38, weight: 650, fill: ink }),
				write("Open", 26, 160, { size: 25, weight: 500, fill: idle }),
			),
		),
	].join("");

/** A conversation of a terminal, and the same one in a tab of the app. */
const terminal = () =>
	[
		box(0, 0, 500, 196, { r: 18, fill: "#17181b", stroke: edge }),
		...[0, 1, 2].map((i) => dot(34 + i * 26, 32, 8, "#ffffff3d")),
		line("M0 62H500", edge),
		write("login-error %", 28, 111, { size: 27, weight: 450, fill: soft, mono: true }),
		write("claude", 252, 111, { size: 27, weight: 450, fill: ink, mono: true }),
		write(text("og-login-request"), 28, 161, { size: 27, weight: 500, fill: ink }),
		line("M250 214V274M241 263L250 274L259 263", ink, 3),
		at(
			0,
			292,
			box(0, 0, 500, 208, { r: 18, fill: raised, stroke: edge }),
			dot(38, 40, 9, idle),
			write(text("terminal-talk"), 60, 50, { size: 27, weight: 600, fill: ink }),
			line("M24 76H362", ink, 3),
			line("M0 77H500", edge),
			box(24, 108, 452, 72, { r: 20, stroke: edge }),
			write(text("app-continue"), 50, 154, { size: 27, weight: 450, fill: soft }),
			icon("arrow-up", 442, 144, 30, ink),
		),
	].join("");

const machines = () =>
	[
		["mac-mini", text("og-machines-sessions", { count: 2 }), busy],
		["build-server", text("og-machines-sessions", { count: 4 }), busy],
		["gpu-server", text("og-machines-sessions", { count: 2 }), busy],
	]
		.map(([name = "", count = "", color = ""], i) =>
			row(
				i * 112,
				box(0, 0, 500, 92, { r: 16, fill: raised, stroke: edge }),
				dot(34, 46, 9, color),
				write(name, 62, 57, { size: 32, weight: 650, fill: ink }),
				write(count, 474, 56, { size: 24, weight: 400, fill: soft, from: "end" }),
			),
		)
		.join("")
		.concat(
			line("M250 312V372M241 361L250 372L259 361", ink, 3),
			box(0, 380, 500, 120, { r: 16, stroke: edge }),
			icon("laptop", 52, 440, 40, soft),
			write(text("og-machines-closed"), 92, 451, { size: 30, weight: 500, fill: soft }),
		);

const pricing = () =>
	["Free", "Pro", "Enterprise"]
		.map((name, i) =>
			row(
				i * 170,
				line("M0 0H640", rule),
				write(name, 0, 92, { size: 38, weight: 650, fill: ink }),
				write("¥0", 520, 112, { size: 104, weight: 700, fill: ink, from: "end", tight: true }),
			),
		)
		.join("");

/** Lines of text, one under another. The first is the brightest. */
export const rows = (all: string[], size = 36) =>
	all
		.slice(0, 6)
		.map((name, i) =>
			row(
				i * 98,
				line("M0 0H640", rule),
				write(name, 0, 62, { size, weight: i === 0 ? 650 : 500, fill: i === 0 ? ink : soft }),
			),
		)
		.join("");

const make = () =>
	at(
		0,
		0,
		box(0, 0, 700, 300, { r: 22, fill: app, stroke: edge }),
		write("src/web/index.tsx", 34, 54, { size: 24, mono: true, weight: 400, fill: dim }),
		...["definePlugin({", "  conversationEnd: [", "    { component: Requests },", "  ],", "})"].map((code, i) =>
			write(code.trimStart(), 34 + (code.length - code.trimStart().length) * 15, 108 + i * 42, {
				size: 28,
				mono: true,
				weight: 500,
			}),
		),
	) +
	line("M250 316V356M238 344L250 356L262 344", ink, 3) +
	at(
		0,
		372,
		box(0, 0, 700, 300, { r: 22, fill: app, stroke: edge }),
		chip(text("og-make-test"), 34, 40, { fill: "none", stroke: ink, h: 66 }),
		chip(text("og-make-explain"), 34 + chipWidth(text("og-make-test")) + 16, 40, { fill: "none", stroke: ink, h: 66 }),
	);

/** A title with a `<br>` between its lines. */
const lines = (title: string) => title.split("<br>");

export const pages = (questions: string[], versions: string[], plugins: string[]): Record<string, Card> => ({
	index: { title: lines(html("og-index")), picture: window() },
	customize: { title: lines(html("og-customize")), picture: customize() },
	"how-it-works": { title: lines(html("og-how")), picture: how() },
	agents: { title: lines(html("og-agents")), picture: agents() },
	terminal: { title: lines(html("og-terminal")), picture: terminal() },
	examples: { title: lines(html("og-examples")), picture: examples() },
	machines: { title: lines(html("og-machines")), picture: machines() },
	automations: { title: lines(html("og-automations")), picture: automations() },
	start: { title: lines(html("og-start")), picture: start() },
	screen: { title: lines(html("og-screen")), picture: screen() },
	download: { title: [text("pages-download")], picture: download() },
	faq: { title: [text("pages-faq")], picture: rows(questions, 31) },
	pricing: { title: [text("pages-pricing")], picture: pricing() },
	changelog: { title: ["Change log"], picture: rows(versions, 52) },
	plugins: { title: [text("pages-plugins")], picture: rows(plugins) },
	"plugins/make": { tag: text("pages-plugins"), title: lines(html("og-make")), picture: make() },
});
