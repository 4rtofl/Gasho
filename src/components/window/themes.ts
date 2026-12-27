// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * The colors of the themes that the app has besides its own (src/styles/app.css), by the app's names for them
 * (Gasho.GPUI/src/ui/theme/builtin/). What lets the ground through is here as it is on the background.
 */
export const themes = {
	light: {
		background: "#ffffff",
		foreground: "#0a0a0a",
		card: "#ffffff",
		surface: "#fafafa",
		"surface-raised": "#ffffff",
		"surface-hover": "#f2f2f2",
		primary: "#171717",
		"primary-foreground": "#fafafa",
		"muted-foreground": "#737373",
		destructive: "#e7000b",
		border: "#e5e5e5",
		"neutral-300": "#404040",
		"neutral-400": "#525252",
		"neutral-500": "#737373",
		"neutral-600": "#a1a1a1",
		"neutral-700": "#d4d4d4",
		"neutral-800": "#e5e5e5",
		"neutral-950": "#fafafa",
	},
	ayu: {
		background: "#10141c",
		foreground: "#bfbdb6",
		card: "#141821",
		surface: "#0d1017",
		"surface-raised": "#141821",
		"surface-hover": "#1e242f",
		primary: "#e6b450",
		"primary-foreground": "#10141c",
		"muted-foreground": "#5c657b",
		destructive: "#d95757",
		border: "#1b1f29",
		"neutral-300": "oklch(0.87 0.025 250)",
		"neutral-400": "oklch(0.708 0.025 250)",
		"neutral-500": "oklch(0.556 0.025 250)",
		"neutral-600": "oklch(0.439 0.025 250)",
		"neutral-700": "oklch(0.371 0.025 250)",
		"neutral-800": "#1b1f29",
		"neutral-950": "#0d1017",
	},
	vscode: {
		background: "#121314",
		foreground: "#bbbebf",
		card: "#202122",
		surface: "#191a1b",
		"surface-raised": "#202122",
		"surface-hover": "#252626",
		primary: "#297aa0",
		"primary-foreground": "#ffffff",
		"muted-foreground": "#8c8c8c",
		destructive: "#f48771",
		border: "#2a2b2c",
		"neutral-300": "#d4d4d4",
		"neutral-400": "oklch(0.743 0 0)",
		"neutral-500": "oklch(0.587 0 0)",
		"neutral-600": "oklch(0.469 0 0)",
		"neutral-700": "oklch(0.402 0 0)",
		"neutral-800": "#2a2b2c",
		"neutral-950": "#191a1b",
	},
};
export type Colors = (typeof themes)["ayu"];
