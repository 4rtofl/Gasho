// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { html, text } from "../../texts.ts";

/** One condition of a kind of happening: its name, the words to ask for the Reaction with, and the command that makes the same one. */
export interface Choice {
	name: string;
	asking: string;
	command: string;
}
interface Kind {
	id: string;
	/** The happening. */
	name: string;
	/** `asking` is HTML, and has its two lines apart with a <br>. `prompt` is for a condition that asks for something else than the others. */
	choices: { name: string; asking: string; flags: string; prompt?: string }[];
	/** In the command: its name, where it works, and what is sent. */
	title: string;
	folder: string;
	prompt: string;
}

const repository = "my-org/my-app";
/**
 * Whose reviews and comments start one. By anyone's, a stranger's words would reach the agent, and it would start again on
 * its own replies: GitHub counts them as reviews.
 */
const lead = "team-lead";
const author = `@${lead}`;
const tree = "--worktree";
const home = "--cwd ~/my-app";
/** What the app fills in when it sends the prompt. */
const number = "{number}";

const all = (): Kind[] => [
	{
		id: "review",
		name: text("automations-review"),
		choices: [
			{
				name: text("automations-review-changes"),
				asking: html("automations-review-changes-text", { repository, author }),
				flags: `--on review --author ${lead} --state changes_requested --repo ${repository}`,
			},
			{
				name: text("automations-review-approved"),
				asking: html("automations-review-approved-text", { repository, author }),
				flags: `--on review --author ${lead} --state approved --repo ${repository}`,
				prompt: text("automations-review-approved-prompt", { number }),
			},
			{
				name: text("automations-review-any"),
				asking: html("automations-review-any-text", { repository, author }),
				flags: `--on review --author ${lead} --repo ${repository}`,
			},
		],
		title: text("sample-review"),
		folder: tree,
		prompt: text("automations-review-prompt", { number }),
	},
	{
		id: "asked",
		name: text("automations-asked"),
		choices: [
			{
				name: text("automations-asked-me"),
				asking: html("automations-asked-me-text", { repository }),
				flags: `--on review-request --reviewer @me --repo ${repository}`,
			},
			{
				name: text("automations-asked-anyone"),
				asking: html("automations-asked-anyone-text", { repository }),
				flags: `--on review-request --repo ${repository}`,
			},
		],
		title: text("sample-review-notes"),
		folder: home,
		prompt: text("automations-asked-prompt", { number }),
	},
	{
		id: "checks",
		name: text("automations-checks"),
		choices: [
			{
				name: text("automations-checks-failure"),
				asking: html("automations-checks-failure-text", { repository }),
				flags: `--on checks --conclusion failure --repo ${repository}`,
			},
			{
				name: text("automations-checks-success"),
				asking: html("automations-checks-success-text", { repository }),
				flags: `--on checks --conclusion success --repo ${repository}`,
				prompt: text("automations-checks-success-prompt", { number }),
			},
		],
		title: text("automations-checks-title"),
		folder: tree,
		prompt: text("automations-checks-prompt", { number }),
	},
	{
		id: "comment",
		name: text("automations-comment"),
		choices: [
			{
				name: "Issue",
				asking: html("automations-comment-issue-text", { repository, author }),
				flags: `--on comment --author ${lead} --comment-on issue --repo ${repository}`,
			},
			{
				name: "PR",
				asking: html("automations-comment-pull-text", { repository, author }),
				flags: `--on comment --author ${lead} --comment-on pr --repo ${repository}`,
			},
		],
		title: text("automations-comment-title"),
		folder: home,
		prompt: text("automations-comment-prompt", { number, author: "{author}", url: "{url}" }),
	},
	{
		id: "time",
		name: text("automations-time"),
		choices: [
			{
				name: text("automations-time-weekdays"),
				asking: html("automations-time-weekdays-text"),
				flags: "--on schedule --at 09:00 --days mon,tue,wed,thu,fri",
			},
			{
				name: text("automations-time-daily"),
				asking: html("automations-time-daily-text"),
				flags: "--on schedule --at 18:00",
			},
			{
				name: text("automations-time-friday"),
				asking: html("automations-time-friday-text"),
				flags: "--on schedule --at 17:00 --days fri",
			},
		],
		title: text("automations-time-title"),
		folder: home,
		prompt: text("automations-time-prompt"),
	},
	{
		id: "session",
		name: text("automations-session"),
		choices: [
			{
				name: text("automations-session-question"),
				asking: html("automations-session-question-text"),
				flags: "--on session --state question --in ~/my-app-worktrees",
			},
		],
		title: text("automations-session-title"),
		folder: tree,
		prompt: text("automations-session-prompt", { session: "{session}" }),
	},
];

/** For every kind of happening, what the figure says of each of its conditions. */
export const kinds = () =>
	all().map(({ id, name, choices, title, folder, prompt }) => ({
		id,
		name,
		choices: choices.map(
			({ name, asking, flags, prompt: own }): Choice => ({
				name,
				asking: asking.replace("<br>", "\n"),
				command: [
					"gasho-daemon automation add",
					`--name '${title}'`,
					// An option a line: a phone would break a longer one after its "--".
					...flags.split(/ (?=--)/),
					folder,
					`--prompt '${own ?? prompt}'`,
				].join(" \\\n  "),
			}),
		),
	}));
