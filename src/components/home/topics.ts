// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * What the reader can decide for themselves. Each has a line of its own: it starts at the dial, runs behind the app's
 * window, and arrives at the section of the same name. In the order of the lines from the left, so the last section on
 * the page comes first.
 */
export const topics = [
	{ id: "server", name: "サーバーの置き場所" },
	{ id: "machines", name: "実行するマシン" },
	{ id: "board", name: "カンバンの列" },
	{ id: "plugins", name: "プラグイン" },
	{ id: "agents", name: "エージェント" },
	{ id: "triggers", name: "自動処理のトリガー" },
] as const;

export type Topic = (typeof topics)[number];
export type TopicId = Topic["id"];

export const lineOf = (id: TopicId) => topics.findIndex((topic) => topic.id === id);
