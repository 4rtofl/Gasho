// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** What the reader can ask the board for. Each adds to its rule, and moves its card to the first column. */
export const requests = [
	{
		id: "failed",
		text: "CI が落ちた PR は、自分の番に置いて",
		card: "update-deps",
		now: "update-deps の CI が落ちている",
		answer: "CI が落ちた PR を、自分の番に置くようにした",
		lines: ['  if (ci(card, info) === "failure")', '    return { column: "mine" };'],
		why: "CI が落ちた",
	},
	{
		id: "draft",
		text: "Draft の PR も、自分の番に置いて",
		card: "sign-up",
		now: "sign-up は、まだ Draft",
		answer: "Draft の PR も、自分の番に置くようにした",
		lines: ["  if (card.pr?.draft)", '    return { column: "mine" };'],
		why: "PR が Draft",
	},
	{
		id: "still",
		text: "1 日止まった PR も、自分の番に置いて",
		card: "contact-form",
		now: "contact-form が、昨日から止まっている",
		answer: "1 日止まった PR も、自分の番に置くようにした",
		lines: ["  if (days(card.updatedAt) >= 1)", '    return { column: "mine" };'],
		why: "1 日止まっている",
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
