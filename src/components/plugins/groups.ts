// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../texts.ts";
import type { PluginId } from "./catalog.ts";

/** The plugins by what they are for, in the order that the page lists them. */
export const groups = (): { id: string; name: string; ids: PluginId[] }[] => [
	{
		id: "pulls",
		name: text("plugins-group-pulls"),
		ids: ["kanban", "github-implement", "github-review", "github", "git"],
	},
	{ id: "beside", name: text("plugins-group-beside"), ids: ["kaimami", "ok", "word-meaning", "remote-control-shell"] },
	{ id: "ask", name: text("plugins-group-ask"), ids: ["conversession", "just-chat"] },
	{ id: "looks", name: text("plugins-group-looks"), ids: ["session-list-rewind", "ayu-dark", "vscode-dark-2026"] },
];

/** The place of a plugin among all of them. */
const order = (id: PluginId) =>
	groups()
		.flatMap(({ ids }) => ids)
		.indexOf(id);
export const byOrder = (a: { id: PluginId }, b: { id: PluginId }) => order(a.id) - order(b.id);
