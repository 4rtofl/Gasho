// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** What the reader can ask the board for. Each adds one line to its rule, and moves its card to the first column. */
export const requests = [
	{
		id: "failed",
		text: "CI が落ちた PR は、自分の番に置いて",
		card: "update-deps",
		now: "update-deps の CI が落ちている",
		answer: "CI が落ちた PR を、自分の番に置くようにした",
		line: '  ci === "failure" ? "mine" :',
		why: "CI が落ちた",
	},
	{
		id: "draft",
		text: "Draft の PR も、自分の番に置いて",
		card: "sign-up",
		now: "sign-up は、まだ Draft",
		answer: "Draft の PR も、自分の番に置くようにした",
		line: '  pr?.draft ? "mine" :',
		why: "PR が Draft",
	},
	{
		id: "still",
		text: "1 日止まった PR も、自分の番に置いて",
		card: "contact-form",
		now: "contact-form が、昨日から止まっている",
		answer: "1 日止まった PR も、自分の番に置くようにした",
		line: '  days >= 1 ? "mine" :',
		why: "1 日止まっている",
	},
] as const;
export type RequestId = (typeof requests)[number]["id"];

/** The rule that the introduction ends with. The lines of the requests go in after the first three. */
export const rule = [
	"const column =",
	'  merged ? "done" :',
	'  busy ? "agent" :',
	'  ci === "pending" ? "github" :',
	'  open ? "review" :',
	'  "mine";',
];
