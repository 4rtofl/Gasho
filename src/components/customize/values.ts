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
		name: "自分で決めた色",
		colors: {
			background: "#10201b",
			foreground: "#e8efe6",
			surface: "#0b1814",
			"muted-foreground": "#8aa598",
			"surface-raised": "#17302a",
			primary: "#f2c14e",
			"surface-hover": "#214239",
			"primary-foreground": "#1d1606",
			"neutral-800": "#1f4238",
			border: "#21403a",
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
	{ id: "github-implement", name: "GitHub Implement", does: "Issue と PR を、セッションの隣のタブで読む" },
	{ id: "remote-control-shell", name: "Remote Control Shell", does: "ターミナルを、会話の横で開く" },
	{ id: "ok", name: "OK", does: "次に送りそうな指示を、回答の下に出す" },
	{ id: "kanban", name: "カンバン", does: "worktree と PR を、次に動く人ごとの列に並べる" },
];

/** Requests that the Kanban plugin suggests, the rule that Claude writes for each, and the card that it moves. */
export const requests = [
	{
		id: "ci",
		text: "CI が落ちている PR のカードを「自分の番」に置く",
		answer: "CI が落ちた PR を「自分の番」に置くようにしました。",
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
