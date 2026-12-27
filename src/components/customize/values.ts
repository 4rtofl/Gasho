// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { themes as looks } from "../window/themes.ts";

/** The themes that the app has, in its order: 「テーマ」 in 「設定」 › 「表示」. The first is the app's own colors (app.css). */
export const themes = [
	{ id: "gasho", colors: undefined },
	{ id: "ayu", colors: looks.ayu },
	{ id: "vscode", colors: looks.vscode },
] as const;

/** The plugins that can be put in and taken out. Each has parts in the window. */
export const plugins = [{ id: "word-meaning" }, { id: "just-chat" }, { id: "session-list-rewind" }] as const;

/** The color of a session at work, until the visitor chooses another. */
export const working = "#f6339a";

/**
 * At each depth, the window shows some choices by itself, one after another (names.ts). This is the one that is there
 * before anything moves: the numbers are of the themes and the plugins above.
 */
export const stills = [0, 1, plugins.length - 1, 0, 0];
/** Where the line is in the scenes of the first, and the colors in those of the last. */
export const splits = [45, 8, 92];
export const ambers = [working, "#2b7fff", "#8e51ff"];
