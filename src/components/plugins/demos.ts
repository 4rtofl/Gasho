// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import type { PluginId } from "./catalog.ts";

const files = import.meta.glob<{ default: (props: object) => unknown }>("./*/Demo.astro", { eager: true });

/** The film of each plugin, by its id. A plugin that has one has a page. */
export const demos = new Map(
	Object.entries(files).map(([path, { default: Demo }]) => [path.split("/")[1] ?? "", Demo]),
);

/**
 * Where the button that starts a film is: where its first picture is empty. How far down its top is, and how far to
 * the right its middle, in % of the window. All of it is above the end of a window that is 860 px high.
 */
export const buttons: Record<PluginId, { wide: [down: number, right?: number]; phone: number }> = {
	kanban: { wide: [58, 54.3], phone: 76 },
	"github-implement": { wide: [61.5], phone: 79 },
	"github-review": { wide: [81.5, 15], phone: 78 },
	kaimami: { wide: [67, 25.2], phone: 62 },
	git: { wide: [80.4, 25.2], phone: 72 },
	github: { wide: [80.4, 25.2], phone: 87 },
	"session-list-rewind": { wide: [66.5, 64], phone: 64.5 },
	"remote-control-shell": { wide: [80], phone: 80 },
	ok: { wide: [81], phone: 84 },
	"word-meaning": { wide: [66.9, 20], phone: 84 },
	"just-chat": { wide: [58.5, 71], phone: 64 },
	conversession: { wide: [80], phone: 77 },
	"ayu-dark": { wide: [48.3], phone: 47 },
	"vscode-dark-2026": { wide: [66, 27], phone: 47.5 },
};
