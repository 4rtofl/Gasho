// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../texts.ts";

/** What the reader can ask the board for. Each adds to its rule, and moves its card to the first column. */
export const requests = [
	{
		id: "failed",
		text: text("home-board-failed-ask"),
		answer: text("home-board-failed-answer"),
		lines: ['  if (ci(card, info) === "failure")', '    return { column: "mine" };'],
		why: text("home-board-failed-why"),
	},
	{
		id: "draft",
		text: text("home-board-draft-ask"),
		answer: text("home-board-draft-answer"),
		lines: ["  if (card.pr?.draft)", '    return { column: "mine" };'],
		why: "Draft",
	},
	{
		id: "still",
		text: text("home-board-still-ask"),
		answer: text("home-board-still-answer"),
		lines: ["  if (days(card.updatedAt) >= 1)", '    return { column: "mine" };'],
		why: text("home-board-still-why"),
	},
] as const;
export type RequestId = (typeof requests)[number]["id"];

/** What Claude writes in the introduction, in the form that a plugin of the board has. The requests add to it after `busy`. */
export const rule = {
	before: [
		"export const state = (card, info) => {",
		'  if (card.pr?.state === "merged")',
		'    return { column: "done" };',
		"  if (busy(card))",
		'    return { column: "agent" };',
	],
	after: [
		'  if (ci(card, info) === "pending")',
		'    return { column: "github" };',
		"  if (card.pr)",
		'    return { column: "review" };',
		'  return { column: "mine" };',
		"};",
	],
};
