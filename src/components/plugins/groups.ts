// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** The plugins by what they are for, each with how many of twelve columns its card takes. */
export const groups: { name: string; note?: string; rows: Record<string, number> }[] = [
	{
		name: "Issue と PR を進める",
		note: "worktree は、ブランチごとに分けた作業用のフォルダーです。Gasho では、worktree ごとにセッション（エージェントとの会話）を開いて、作業を並べて進められます。",
		rows: { kanban: 12, "github-implement": 5, "github-review": 7, github: 6, git: 6 },
	},
	{
		name: "会話の途中で使う",
		rows: { kaimami: 7, ok: 5, "word-meaning": 6, "remote-control-shell": 6 },
	},
	{ name: "AI に相談する", rows: { conversession: 7, "just-chat": 5 } },
	{ name: "一覧と配色を替える", rows: { "session-list-rewind": 4, "ayu-dark": 4, "vscode-dark-2026": 4 } },
];

/** The place of a plugin among all of them. */
const order = groups.flatMap(({ rows }) => Object.keys(rows));
export const byOrder = (a: { id: string }, b: { id: string }) => order.indexOf(a.id) - order.indexOf(b.id);
