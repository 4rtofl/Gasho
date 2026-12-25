// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** The colors of the app that the page lets the visitor change, by their names in a theme. In pairs, as they are written. */
export const colorNames = [
	"background",
	"foreground",
	"surface",
	"muted-foreground",
	"surface-raised",
	"primary",
	"surface-hover",
	"primary-foreground",
	"neutral-800",
	"border",
] as const;
export type Colors = Record<(typeof colorNames)[number], string>;

/** The app's own colors and those of the two themes of the catalog, without transparency: a color input has none. */
export const themes: { name: string; colors: Colors }[] = [
	{
		name: "Gasho",
		colors: {
			background: "#0a0a0a",
			foreground: "#fafafa",
			surface: "#121212",
			"muted-foreground": "#a1a1a1",
			"surface-raised": "#1b1b1b",
			primary: "#e5e5e5",
			"surface-hover": "#242424",
			"primary-foreground": "#171717",
			"neutral-800": "#262626",
			border: "#232323",
		},
	},
	{
		name: "カスタム",
		colors: {
			background: "#0f2a22",
			foreground: "#e8efe6",
			surface: "#0a1f19",
			"muted-foreground": "#8aa598",
			"surface-raised": "#173a30",
			primary: "#f2c14e",
			"surface-hover": "#235044",
			"primary-foreground": "#1d1606",
			"neutral-800": "#1f4d40",
			border: "#285246",
		},
	},
	{
		name: "ayu Dark",
		colors: {
			background: "#10141c",
			foreground: "#bfbdb6",
			surface: "#0d1017",
			"muted-foreground": "#5c657b",
			"surface-raised": "#141821",
			primary: "#e6b450",
			"surface-hover": "#1e242f",
			"primary-foreground": "#10141c",
			"neutral-800": "#1b1f29",
			border: "#1b1f29",
		},
	},
	{
		name: "VS Code Dark 2026",
		colors: {
			background: "#121314",
			foreground: "#bbbebf",
			surface: "#191a1b",
			"muted-foreground": "#8c8c8c",
			"surface-raised": "#202122",
			primary: "#297aa0",
			"surface-hover": "#252626",
			"primary-foreground": "#ffffff",
			"neutral-800": "#2a2b2c",
			border: "#2a2b2c",
		},
	},
];

/** The plugins that can be put in and taken out. Each has parts in the window. */
export const plugins = [
	{ id: "github-implement", name: "GitHub Implement", does: "Issue と PR をセッションの隣のタブに表示" },
	{ id: "remote-control-shell", name: "Remote Control Shell", does: "会話の横にターミナルを表示" },
	{ id: "ok", name: "OK", does: "次に送る指示の候補を回答の下に表示" },
	{ id: "kanban", name: "カンバン", does: "worktree と PR を、次に誰が動くかで列に分けて表示" },
];

/** Requests that the Kanban plugin suggests, the rule that Claude writes for each, and the card that it moves. */
export const requests = [
	{
		id: "ci",
		text: "CI が落ちている PR のカードを「自分の番」に置く",
		answer: "CI が失敗した PR を「自分の番」に置くようにしました。",
		card: "update-deps",
		why: "CI が落ちた",
	},
	{
		id: "draft",
		text: "Draft の PR のカードを「自分の番」に置く",
		answer: "Draft の PR を「自分の番」に置くようにしました。",
		card: "contact-form",
		why: "PR が Draft",
	},
] as const;

/** What the visitor may write, until they do. */
export const label = "変更";
export const working = "#f6339a";

/**
 * What the window shows by itself at each depth, one after another, in ms. The numbers are of the themes, the plugins
 * and the requests above; `now` is what is there before anything moves.
 */
export const shows: { now: number; scenes: { name: string; length: number }[] }[] = [
	{
		now: 0,
		scenes: [
			{ name: "半分ずつ比べる", length: 4500 },
			{ name: "カスタマイズ後", length: 3500 },
			{ name: "元の画面", length: 3500 },
		],
	},
	{ now: 1, scenes: themes.map(({ name }) => ({ name, length: 4500 })) },
	{ now: plugins.length - 1, scenes: plugins.map(({ name }) => ({ name, length: 4500 })) },
	{
		now: 1,
		scenes: [
			{ name: "変更前", length: 4000 },
			{ name: "CI が落ちている PR", length: 8000 },
			{ name: "Draft の PR", length: 8000 },
		],
	},
	{ now: 0, scenes: [label, "差分", "レビュー"].map((name) => ({ name, length: 4000 })) },
	{ now: 0, scenes: ["ピンク", "青", "紫"].map((name) => ({ name, length: 4000 })) },
];
/** Where the line is in the scenes of the first, and the colors in those of the last. */
export const splits = [47, 8, 92];
export const ambers = [working, "#2b7fff", "#8e51ff"];
