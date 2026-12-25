// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * What the reader can decide for themselves. Each has a line of its own: it starts at the dial, runs behind the app's
 * window, and arrives at the section of the same name. In the order of the lines from the left, so the last section on
 * the page comes first.
 */
export const topics = [
	{ id: "server", name: "サーバーの置き場所", choice: "自宅の Mac か VPS" },
	{ id: "machines", name: "実行するマシン", choice: "Mac・Linux、複数台も可" },
	{ id: "board", name: "カンバンの列", choice: "Claude に指示して変更" },
	{ id: "plugins", name: "プラグイン", choice: "カタログの 14 個と自作" },
	{ id: "agents", name: "エージェント", choice: "Claude Code・Codex ほか" },
	{ id: "triggers", name: "自動処理のトリガー", choice: "レビュー・CI・時刻" },
] as const;

export type Topic = (typeof topics)[number];
export type TopicId = Topic["id"];

export const lineOf = (id: TopicId) => topics.findIndex((topic) => topic.id === id);
