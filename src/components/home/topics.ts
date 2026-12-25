// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { perLanguage } from "../../languages.ts";
import { text } from "../../texts.ts";

/**
 * What the reader can decide for themselves. Each has a line of its own: it starts at the dial, runs behind the app's
 * window, and arrives at the section of the same name. In the order of the lines from the left, so the last section on
 * the page comes first.
 */
export const topics = perLanguage(() => [
	{ id: "server", name: text("home-dial-server") },
	{ id: "machines", name: text("home-dial-machines") },
	{ id: "board", name: text("home-dial-board") },
	{ id: "plugins", name: text("home-dial-plugins") },
	{ id: "agents", name: text("home-dial-agents") },
	{ id: "triggers", name: text("home-dial-triggers") },
]);

export type Topic = ReturnType<typeof topics>[number];
export type TopicId = Topic["id"];

export const lineOf = (id: TopicId) => topics().findIndex((topic) => topic.id === id);
