// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { at, box, chip, chipWidth, colors, dot, icon, line, text, width } from "./draw";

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
	["login-error", busy, "確認"],
	["readme", busy],
	["sign-up", busy],
	["api-types", idle],
	["update-deps", busy],
	["og-image", idle],
	["top-page", busy],
];
const list = (x: number, wide: number, paper: Record<"raised" | "text" | "soft" | "chip", string>) =>
	text("sample-app", x, 58, { size: 27, weight: 500, fill: paper.soft }) +
	worktrees
		.map(([name, color, mark], i) => {
			const y = 84 + i * 72;
			return (
				(i === 0 ? box(x - 18, y, wide, 62, { fill: paper.raised }) : "") +
				dot(x + 8, y + 31, 8, color) +
				text(name, x + 34, y + 41, { size: 32, weight: i === 0 ? 600 : 500, fill: paper.text }) +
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
				text(name, 52, 37, { size: 25, weight: i === 0 ? 600 : 500, fill: i === 0 ? letters : dim }),
			),
		),
		line("M214 0V700", edge),
		text("ログインのエラー", 242, 60, { size: 32, weight: 650 }),
		line("M214 92H700", edge),
		text("落ちる原因を直しました", 242, 148, { size: 28, weight: 500 }),
		icon("check", 256, 200, 30, good),
		text("npm test", 284, 210, { size: 27, mono: true, weight: 400, fill: dim }),
		box(238, 262, 500, 236, { r: 18, fill: "#1a1508", stroke: "#a86a08" }),
		text("権限の確認", 264, 316, { size: 28, weight: 600, fill: "#ffb900" }),
		text("git push", 264, 370, { size: 33, mono: true, weight: 500 }),
		chip("許可", 264, 408, { fill: "#e5e5e5", color: "#171717", h: 62, size: 30 }),
		chip("拒否", 378, 408, { fill: "none", color: bad, h: 62, size: 30 }),
	);

const customize = () => {
	const kinds = [
		{ paper: app, raised, text: letters, soft: dim, chip: "#17395c" },
		{ paper: "#f6f5f1", raised: "#e6e4dc", text: "#1c1c1c", soft: "#6d6d68", chip: "#1c1c1c" },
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
		["アプリ", "手元のパソコン"],
		["Gasho サーバー", "いつも動くマシン"],
		["gasho-daemon", "エージェントのマシン"],
		["Claude Code・Codex", ""],
	];
	return stops
		.map(([name, where], i) => {
			const y = i * 146;
			return (
				(i > 0 ? line(`M250 ${y - 44}V${y - 6}M241 ${y - 17}L250 ${y - 6}L259 ${y - 17}`, ink, 3) : "") +
				box(0, y, 500, 100, { r: 16, fill: raised, stroke: i === 0 ? ink : edge }) +
				text(name, 250, y + (where ? 47 : 62), { size: 33, weight: 650, from: "middle", fill: ink }) +
				text(where, 250, y + 81, { size: 23, weight: 400, from: "middle", fill: soft })
			);
		})
		.join("");
};

const automations = () => {
	const all: [string, string, string, string][] = [
		["9:00", "bell", "平日の朝", "PR の状況をまとめた"],
		["10:12", "message-square-text", "変更の要求", "指摘を直して、返事をした"],
		["11:48", "circle-x", "CI が落ちた", "原因を直して、push した"],
	];
	return (
		line("M112 -40V700", rule, 3) +
		all
			.map(([time, mark, what, did], i) =>
				row(
					i * 176,
					text(time, 84, 48, { size: 28, weight: 500, fill: soft, from: "end" }),
					dot(112, 38, 11, busy),
					box(150, 0, 560, 146, { r: 18, fill: raised, stroke: edge }),
					icon(mark, 190, 46, 32, ink),
					text(what, 220, 57, { size: 32, weight: 650, fill: ink }),
					text(did, 176, 112, { size: 27, weight: 400, fill: soft }),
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
		text(kind, 34, 62, { size: 28, weight: 600, fill: "#ffb900" }),
		text(what, 34, 120, { size: 36, weight: 600 }),
		buttons.reduce(
			({ all, x }, [name, fill, color]) => ({
				all: all + chip(name, x, 160, { fill, color, h: 62, size: 29 }),
				x: x + width(name, { size: 29, weight: 600 }) + 44 + (fill === "none" ? 0 : 14),
			}),
			{ all: "", x: 34 },
		).all,
	);

const start = () =>
	text("ログインのエラーを直して", 4, 40, { size: 34, weight: 600 }) +
	row(
		84,
		...["原因を調べる", "コードを直す", "テストを流す"].map(
			(name, i) =>
				(i < 2 ? icon("check", 20, i * 58 + 16, 34, good) : dot(20, i * 58 + 16, 9, busy)) +
				text(name, 56, i * 58 + 27, { size: 31, weight: 500, fill: i < 2 ? dim : letters }),
		),
	) +
	ask(
		"権限の確認",
		"npm test を流しますか",
		[
			["許可", "#e5e5e5", "#171717"],
			["拒否", "none", bad],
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
		text("sample-app", 120, 43, { size: 26, weight: 500, fill: "#6b6b70" }),
		text("ログイン", 48, 140, { size: 42, weight: 700, fill: "#18181b" }),
		text("パスワード", 48, 204, { size: 27, weight: 500, fill: "#52525b" }),
		box(48, 224, 470, 78, { r: 14, fill: "#fff", stroke: "#18181b", thick: 3 }),
		...[0, 1, 2, 3, 4].map((i) => dot(82 + i * 28, 263, 8, "#18181b")),
		text("パスワードが違います。", 48, 348, { size: 27, weight: 500, fill: "#c1121f" }),
		box(48, 384, 470, 82, { r: 14, fill: "#18181b" }),
		text("ログイン", 283, 436, { size: 31, weight: 650, fill: "#fff", from: "middle" }),
		`<circle cx="400" cy="432" r="46" fill="none" stroke="${busy}" stroke-width="5"/>`,
		`<path transform="translate(384 416) scale(3)" d="M4 2.5v17l4.6-4.3 2.9 6.6 3-1.3-2.9-6.5h6.3z" fill="#18181b" stroke="#fff" stroke-width="1.6"/>`,
	);

const download = () =>
	["macOS", "Windows", "Linux"]
		.map((name, i) =>
			row(
				i * 164,
				box(0, 0, 640, 140, { r: 20, fill: i === 0 ? ink : raised, stroke: i === 0 ? ink : edge }),
				text(name, 40, 86, { size: 46, weight: 650, fill: i === 0 ? "#121317" : ink }),
				icon("download", 480, 70, 46, i === 0 ? "#121317" : ink),
			),
		)
		.join("");

const agents = () =>
	panel(
		...[
			["Claude Code", "ログインのエラー", busy],
			["Codex", "README の手順", busy],
			["Antigravity", "登録の画面", idle],
			["Qwen Code", "依存の更新", busy],
		].map(([name = "", session = "", color = ""], i) =>
			row(
				i * 134,
				i > 0 ? line("M0 0H700", edge) : "",
				dot(46, 68, 9, color),
				text(name, 80, 60, { size: 36, weight: 650 }),
				text(session, 80, 104, { size: 26, weight: 400, fill: dim }),
			),
		),
	);

/** One request on its way to two pull requests. */
const examples = () =>
	[
		box(0, 0, 500, 104, { r: 18, stroke: edge }),
		text("#40 と #38 を進めて", 30, 63, { size: 33, weight: 600, fill: ink }),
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
				text(`PR ${number}`, 26, 122, { size: 38, weight: 650, fill: ink }),
				text("Open", 26, 160, { size: 25, weight: 500, fill: idle }),
			),
		),
	].join("");

/** A conversation of a terminal, and the same one in a tab of the app. */
const terminal = () =>
	[
		box(0, 0, 500, 196, { r: 18, fill: "#17181b", stroke: edge }),
		...[0, 1, 2].map((i) => dot(34 + i * 26, 32, 8, "#ffffff3d")),
		line("M0 62H500", edge),
		text("login-error %", 28, 111, { size: 27, weight: 450, fill: soft, mono: true }),
		text("claude", 252, 111, { size: 27, weight: 450, fill: ink, mono: true }),
		text("ログインのエラーを直して", 28, 161, { size: 27, weight: 500, fill: ink }),
		line("M250 214V274M241 263L250 274L259 263", ink, 3),
		at(
			0,
			292,
			box(0, 0, 500, 208, { r: 18, fill: raised, stroke: edge }),
			dot(38, 40, 9, idle),
			text("ログインのエラーを直す", 60, 50, { size: 27, weight: 600, fill: ink }),
			line("M24 76H362", ink, 3),
			line("M0 77H500", edge),
			box(24, 108, 452, 72, { r: 20, stroke: edge }),
			text("続けて指示する", 50, 154, { size: 27, weight: 450, fill: soft }),
			icon("arrow-up", 442, 144, 30, ink),
		),
	].join("");

const machines = () =>
	[
		["mac-mini", "2 つのセッション", busy],
		["build-server", "4 つのセッション", busy],
		["gpu-server", "2 つのセッション", busy],
	]
		.map(([name = "", count = "", color = ""], i) =>
			row(
				i * 112,
				box(0, 0, 500, 92, { r: 16, fill: raised, stroke: edge }),
				dot(34, 46, 9, color),
				text(name, 62, 57, { size: 32, weight: 650, fill: ink }),
				text(count, 474, 56, { size: 24, weight: 400, fill: soft, from: "end" }),
			),
		)
		.join("")
		.concat(
			line("M250 312V372M241 361L250 372L259 361", ink, 3),
			box(0, 380, 500, 120, { r: 16, stroke: edge }),
			icon("laptop", 52, 440, 40, soft),
			text("閉じている", 92, 451, { size: 30, weight: 500, fill: soft }),
		);

const pricing = () =>
	["Free", "Pro", "Enterprise"]
		.map((name, i) =>
			row(
				i * 170,
				line("M0 0H640", rule),
				text(name, 0, 92, { size: 38, weight: 650, fill: ink }),
				text("¥0", 520, 112, { size: 104, weight: 700, fill: ink, from: "end", tight: true }),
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
				text(name, 0, 62, { size, weight: i === 0 ? 650 : 500, fill: i === 0 ? ink : soft }),
			),
		)
		.join("");

const make = () =>
	at(
		0,
		0,
		box(0, 0, 700, 300, { r: 22, fill: app, stroke: edge }),
		text("src/web/index.tsx", 34, 54, { size: 24, mono: true, weight: 400, fill: dim }),
		...["definePlugin({", "  conversationEnd: [", "    { component: Requests },", "  ],", "})"].map((code, i) =>
			text(code.trimStart(), 34 + (code.length - code.trimStart().length) * 15, 108 + i * 42, {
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
		chip("テストを流して", 34, 40, { fill: "none", stroke: ink, h: 66 }),
		chip("変えた所を説明して", 34 + chipWidth("テストを流して") + 16, 40, { fill: "none", stroke: ink, h: 66 }),
	);

export const pages = (questions: string[], versions: string[], plugins: string[]): Record<string, Card> => ({
	index: { title: ["自分で", "作り変えられる、", "次世代の ADE。"], picture: window() },
	customize: { title: ["どこまで、", "作り変え", "られるか。"], picture: customize() },
	"how-it-works": { title: ["何が、", "どこを", "通るか。"], picture: how() },
	agents: { title: ["エージェントが", "違っても、", "同じ画面で。"], picture: agents() },
	terminal: { title: ["ターミナルの", "会話を、", "続きから。"], picture: terminal() },
	examples: { title: ["たとえば、", "こう任せる。"], picture: examples() },
	machines: { title: ["手元を", "閉じても、", "作業は続く。"], picture: machines() },
	automations: { title: ["レビューが", "付いたら、", "直し始める。"], picture: automations() },
	start: { title: ["最初の作業を、", "ここで試す。"], picture: start() },
	screen: { title: ["作ったアプリを、", "動かして", "確かめさせる。"], picture: screen() },
	download: { title: ["ダウンロード"], picture: download() },
	faq: { title: ["よくある質問"], picture: rows(questions, 31) },
	pricing: { title: ["料金"], picture: pricing() },
	changelog: { title: ["Change log"], picture: rows(versions, 52) },
	plugins: { title: ["プラグイン"], picture: rows(plugins) },
	"plugins/make": { tag: "プラグイン", title: ["36 行で、", "ボタンを", "1 つ足す。"], picture: make() },
});
