// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** What the reader can ask the board for. Each adds to its rule, and moves its card to the first column. */
export const requests = [
	{
		id: "failed",
		text: "CI が失敗した PR は「自分の番」に入れて",
		card: "update-deps",
		now: "update-deps の CI が失敗",
		answer: "CI が失敗した PR を「自分の番」に入れるようにしました",
		lines: ['  if (ci(card, info) === "failure")', '    return { column: "mine" };'],
		why: "CI 失敗",
	},
	{
		id: "draft",
		text: "Draft の PR も「自分の番」に入れて",
		card: "sign-up",
		now: "sign-up はまだ Draft",
		answer: "Draft の PR も「自分の番」に入れるようにしました",
		lines: ["  if (card.pr?.draft)", '    return { column: "mine" };'],
		why: "Draft",
	},
	{
		id: "still",
		text: "1 日以上更新のない PR も「自分の番」に入れて",
		card: "contact-form",
		now: "contact-form は昨日から更新なし",
		answer: "1 日以上更新のない PR も「自分の番」に入れるようにしました",
		lines: ["  if (days(card.updatedAt) >= 1)", '    return { column: "mine" };'],
		why: "昨日から",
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
