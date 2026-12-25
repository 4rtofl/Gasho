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
export const themes: { id: "gasho" | "own" | "ayu" | "vscode"; colors: Colors }[] = [
	{
		id: "gasho",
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
		id: "own",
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
		id: "ayu",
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
		id: "vscode",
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
	{ id: "github-implement" },
	{ id: "remote-control-shell" },
	{ id: "ok" },
	{ id: "kanban" },
] as const;

/** Requests that the Kanban plugin suggests, and the card that each moves. */
export const requests = [
	{ id: "ci", card: "update-deps" },
	{ id: "draft", card: "contact-form" },
] as const;

/** The color of a session at work, until the visitor chooses another. */
export const working = "#f6339a";

/**
 * At each depth, the window shows some choices by itself, one after another (names.ts). This is the one that is there
 * before anything moves: the numbers are of the themes, the plugins and the requests above.
 */
export const stills = [0, 1, plugins.length - 1, 1, 0, 0];
/** Where the line is in the scenes of the first, and the colors in those of the last. */
export const splits = [47, 8, 92];
export const ambers = [working, "#2b7fff", "#8e51ff"];
