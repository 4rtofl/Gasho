// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../texts.ts";
import { notYet, type PluginId } from "./catalog.ts";

/** By what they are for: issues and pull requests, beside a conversation, asking an AI, and how the app looks. */
const byUse: readonly PluginId[] = [
	...(["kanban", "github-implement", "github-review", "github", "git"] as const),
	...(["kaimami", "ok", "word-meaning", "remote-control-shell"] as const),
	...(["conversession", "just-chat"] as const),
	...(["session-list-rewind", "ayu-dark", "vscode-dark-2026"] as const),
];

/** The plugins in the order that the page lists them: those that one can use come first. */
export const groups = (): { id: string; name: string; ready: boolean; ids: PluginId[] }[] => {
	const away = notYet().map(({ id }) => id);
	return [
		{ id: "ready", name: text("plugins-group-ready"), ready: true, ids: byUse.filter((id) => !away.includes(id)) },
		{ id: "coming", name: text("plugins-group-coming"), ready: false, ids: byUse.filter((id) => away.includes(id)) },
	].filter(({ ids }) => ids.length > 0);
};

/** The place of a plugin among all of them. */
const order = (id: PluginId) =>
	groups()
		.flatMap(({ ids }) => ids)
		.indexOf(id);
export const byOrder = (a: { id: PluginId }, b: { id: PluginId }) => order(a.id) - order(b.id);
