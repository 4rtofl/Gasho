// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

const files = import.meta.glob<{ default: (props: object) => unknown }>("./*/Demo.astro", { eager: true });

/** The film of each plugin, by its id. A plugin that has one has a page. */
export const demos = new Map(
	Object.entries(files).map(([path, { default: Demo }]) => [path.split("/")[1] ?? "", Demo]),
);

/** How far down the button that starts a film is, in % of the window: where its first picture is empty. */
export const buttons: Record<string, [wide: number, phone: number]> = {
	kanban: [88, 76],
	"github-implement": [61.5, 79],
	"github-review": [87, 78],
	kaimami: [67, 62],
	git: [84, 72],
	github: [90.5, 87],
	"session-list-rewind": [63, 64.5],
	"remote-control-shell": [80, 80],
	ok: [82, 84],
	"word-meaning": [81.5, 84],
	"just-chat": [64, 64],
	conversession: [84, 77],
	"ayu-dark": [87, 84],
	"vscode-dark-2026": [83.5, 47.5],
};
