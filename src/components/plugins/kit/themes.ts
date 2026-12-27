// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * The colors of the app's window (Window.astro): its own, those of its light theme (`theme/builtin/light.rs` of Gasho.GPUI),
 * and those of the two plugins (`theme` in their gasho-plugin.json).
 */
export const themes = {
	gasho: {
		paper: "#0a0a0a",
		side: "#0a0a0a",
		surface: "#121212",
		raised: "#1b1b1b",
		hover: "#262626",
		edge: "#ffffff1a",
		text: "#fafafa",
		soft: "#a1a1a1",
		primary: "#e5e5e5",
		"on-primary": "#171717",
	},
	light: {
		paper: "#ffffff",
		side: "#fafafa",
		surface: "#fafafa",
		raised: "#ffffff",
		hover: "#e5e5e5",
		edge: "#e5e5e5",
		text: "#0a0a0a",
		soft: "#737373",
		primary: "#171717",
		"on-primary": "#fafafa",
	},
	ayu: {
		paper: "#10141c",
		side: "#0d1017",
		surface: "#0d1017",
		raised: "#141821",
		hover: "#1b1f29",
		edge: "#ffffff14",
		text: "#c5c3bb",
		soft: "#5b6579",
		primary: "#e6b450",
		"on-primary": "#10141c",
	},
	vscode: {
		paper: "#121314",
		side: "#191a1b",
		surface: "#191a1b",
		raised: "#202122",
		hover: "#2a2b2c",
		edge: "#2a2b2c",
		text: "#bbbebf",
		soft: "#8c8c8c",
		primary: "#297aa0",
		"on-primary": "#ffffff",
	},
};
export type Colors = (typeof themes)["gasho"];

export const asStyle = (colors: Colors, prefix = "") =>
	Object.entries(colors)
		.map(([name, color]) => `--${prefix}${name}: ${color}`)
		.join("; ");
