// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** The colors of the app's window, by their names in a theme. The last two are the states of a session, which no theme names. */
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
	"working",
	"idle",
] as const;
export type Colors = Record<(typeof colorNames)[number], string>;

/** `AMBER` and `EMERALD` in `src/ui/theme.rs` of Gasho.GPUI: the light theme has deeper ones. */
const onDark = { working: "#fe9a00", idle: "#00bc7d" };
const onLight = { working: "#e17100", idle: "#009966" };

/** The themes that the app has, in its order: 「テーマ」 in 「設定」 › 「表示」. */
export const themes: { id: "gasho" | "light" | "ayu" | "vscode"; colors: Colors }[] = [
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
			...onDark,
		},
	},
	{
		id: "light",
		colors: {
			background: "#ffffff",
			foreground: "#0a0a0a",
			surface: "#fafafa",
			"muted-foreground": "#737373",
			"surface-raised": "#ffffff",
			primary: "#171717",
			"surface-hover": "#f2f2f2",
			"primary-foreground": "#fafafa",
			"neutral-800": "#e5e5e5",
			border: "#e5e5e5",
			...onLight,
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
			...onDark,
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
			...onDark,
		},
	},
];

/** The number of the theme in the picture of all the ways, and until the visitor chooses another. */
export const picked = themes.findIndex(({ id }) => id === "ayu");

/** The plugins that can be put in and taken out. Each has parts in the window. */
export const plugins = [{ id: "word-meaning" }, { id: "just-chat" }, { id: "session-list-rewind" }] as const;

/** The color of a session at work, until the visitor chooses another. */
export const working = "#f6339a";

/**
 * At each depth, the window shows some choices by itself, one after another (names.ts). This is the one that is there
 * before anything moves: the numbers are of the themes and the plugins above.
 */
export const stills = [0, picked, plugins.length - 1, 0, 0];
/** Where the line is in the scenes of the first, and the colors in those of the last. */
export const splits = [45, 8, 92];
export const ambers = [working, "#2b7fff", "#8e51ff"];
