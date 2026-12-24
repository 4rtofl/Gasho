// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * What the reader can decide for themselves. Each has a line of its own: it starts at the dial, runs behind the app's
 * window, and arrives at the section of the same name. In the order of the lines from the left, so the last section on
 * the page comes first.
 */
export const topics = [
	{ id: "server", name: "Gasho サーバーの置き場所", choice: "自宅の Mac か VPS" },
	{ id: "machines", name: "動かすマシン", choice: "Mac・Linux、何台でも" },
	{ id: "agents", name: "使うエージェント", choice: "Claude Code・Codex ほか" },
	{ id: "triggers", name: "動き出すきっかけ", choice: "レビュー・CI・時刻" },
	{ id: "plugins", name: "画面に足すもの", choice: "カタログの 14 個か、自作" },
	{ id: "board", name: "カンバンの列", choice: "Claude と話して決める" },
] as const;

export type Topic = (typeof topics)[number];
export type TopicId = Topic["id"];

export const lineOf = (id: TopicId) => topics.findIndex((topic) => topic.id === id);
