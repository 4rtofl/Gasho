// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

// What the page calls the values of values.ts. For the build only: the script of the page finds in the page what it says.
import { text } from "../../texts.ts";
import * as values from "./values.ts";

const themeNames = () => ({
	gasho: text("customize-color-standard"),
	ayu: "ayu Dark",
	vscode: "VS Code Dark 2026",
});
export const themes = (names = themeNames()) => values.themes.map((theme) => ({ ...theme, name: names[theme.id] }));

const pluginTexts = () => ({
	"word-meaning": { name: "Word Meaning", does: text("home-plugins-meaning-does") },
	"github-implement": { name: "GitHub Implement", does: text("customize-parts-pulls") },
	"remote-control-shell": { name: "Remote Control Shell", does: text("customize-parts-shell") },
	kanban: { name: text("app-board"), does: text("customize-parts-board") },
});
export const plugins = (texts = pluginTexts()) => values.plugins.map((plugin) => ({ ...plugin, ...texts[plugin.id] }));

/** What stands on the visitor's own button: at first, and then in turn, while the window changes by itself. */
export const labels = () => [
	text("customize-own-label"),
	text("customize-own-label-diff"),
	text("customize-own-label-review"),
];

/** What the window shows by itself at each depth, in ms: values.ts has what is there at first. */
const scenes = () => [
	[
		{ name: text("customize-window-halves"), length: 4500 },
		{ name: text("customize-window-changed"), length: 3500 },
		{ name: text("customize-window-before"), length: 3500 },
	],
	themes().map(({ name }) => ({ name, length: 4500 })),
	plugins().map(({ name }) => ({ name, length: 4500 })),
	labels().map((name) => ({ name, length: 4000 })),
	[text("customize-code-pink"), text("customize-code-blue"), text("customize-code-purple")].map((name) => ({
		name,
		length: 4000,
	})),
];
export const shows = () => scenes().map((scenes, depth) => ({ now: values.stills[depth] ?? 0, scenes }));
