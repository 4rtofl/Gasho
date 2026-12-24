// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** The plugins by what they are for, each with how many of twelve columns its card takes. */
export const groups: { name: string; rows: Record<string, number> }[] = [
	{
		name: "worktree と PR を、終わるところまで進める",
		rows: { kanban: 7, "github-implement": 5, github: 5, "github-review": 7 },
	},
	{
		name: "会話のそばに、要るものを出す",
		rows: { kaimami: 7, ok: 5, git: 4, "word-meaning": 4, "remote-control-shell": 4 },
	},
	{ name: "AI に相談する、議論させる", rows: { conversession: 7, "just-chat": 5 } },
	{ name: "一覧と配色を、替える", rows: { "session-list-rewind": 4, "ayu-dark": 4, "vscode-dark-2026": 4 } },
];

/** The place of a plugin among all of them. */
const order = groups.flatMap(({ rows }) => Object.keys(rows));
export const byOrder = (a: { id: string }, b: { id: string }) => order.indexOf(a.id) - order.indexOf(b.id);
