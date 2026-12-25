// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import GitBranch from "@lucide/astro/icons/git-branch";
import GitMerge from "@lucide/astro/icons/git-merge";
import GitPullRequest from "@lucide/astro/icons/git-pull-request";
import GitPullRequestDraft from "@lucide/astro/icons/git-pull-request-draft";
import { text } from "../../../texts.ts";

const open = { icon: GitPullRequest, color: "#34d399" };
const draft = { icon: GitPullRequestDraft, color: "#a3a3a3" };
const merged = { icon: GitMerge, color: "#a78bfa" };
const none = { icon: GitBranch, color: "#737373" };

/** A session's state in the Kanban plugin's colors, which are not the sidebar's. */
export const session = { working: "#00bc7d", waiting: "#fe9a00", idle: "#737373" };

export interface Card {
	pull: typeof open;
	name: string;
	repository: "sample-app" | "sample-site";
	/** Since the pull request changed. */
	ago?: string;
	title: string;
	/** Why the card is in this column. */
	why: string;
	chips: string[];
	session?: keyof typeof session;
}
export interface Column {
	id: string;
	name: string;
	color: string;
	width: number;
	/** Shows a line for each card only. */
	brief?: true;
	cards: Card[];
}

/** The card that is handed to its agent: before, while the agent works, and with its pull request. */
export const handed = (): [before: Card, during: Card, after: Card] => [
	{
		pull: none,
		name: "og-image",
		repository: "sample-site",
		title: "feat/29-og-image",
		why: text("plugins-kanban-why-no-pull"),
		chips: ["Issue #29"],
		session: "idle",
	},
	{
		pull: none,
		name: "og-image",
		repository: "sample-site",
		title: "feat/29-og-image",
		why: text("plugins-kanban-why-working"),
		chips: ["Issue #29"],
		session: "working",
	},
	{
		pull: open,
		name: "og-image",
		repository: "sample-site",
		ago: text("app-just-now"),
		title: text("plugins-kanban-og-image-pull"),
		why: text("plugins-kanban-why-ci"),
		chips: ["PR #34"],
		session: "idle",
	},
];
/** The card whose agent comes back with a question, before and after. */
export const returned = (): [before: Card, after: Card] => [
	{
		pull: draft,
		name: "readme",
		repository: "sample-app",
		ago: text("app-minutes-ago", { count: 4 }),
		title: text("sample-readme-pull"),
		why: text("plugins-kanban-why-working"),
		chips: ["PR #41"],
		session: "working",
	},
	{
		pull: draft,
		name: "readme",
		repository: "sample-app",
		ago: text("app-minutes-ago", { count: 4 }),
		title: text("sample-readme-pull"),
		why: text("plugins-kanban-why-asks"),
		chips: ["PR #41"],
		session: "waiting",
	},
];

export const columns = (): Column[] => [
	{
		id: "mine",
		name: text("app-board-mine"),
		color: "#fe9a00",
		width: 300,
		cards: [
			{
				pull: open,
				name: "update-deps",
				repository: "sample-app",
				ago: text("app-minutes-ago", { count: 2 }),
				title: text("sample-update-deps-pull"),
				why: text("plugins-kanban-why-ci-failed"),
				chips: ["PR #44"],
				session: "idle",
			},
		],
	},
	{
		id: "agent",
		name: text("app-board-agent"),
		color: "#00bc7d",
		width: 220,
		cards: [
			{
				pull: none,
				name: "top-page",
				repository: "sample-site",
				title: "feat/26-top-page",
				why: text("plugins-kanban-why-working"),
				chips: ["Issue #26"],
				session: "working",
			},
		],
	},
	{
		id: "github",
		name: text("app-board-github"),
		color: "#00a6f4",
		width: 220,
		cards: [
			{
				pull: open,
				name: "login-error",
				repository: "sample-app",
				ago: text("app-minutes-ago", { count: 9 }),
				title: text("sample-login-error-pull"),
				why: text("plugins-kanban-why-ci"),
				chips: ["PR #42"],
				session: "idle",
			},
		],
	},
	{
		id: "review",
		name: text("app-board-review"),
		color: "#a684ff",
		width: 220,
		brief: true,
		cards: [
			{
				pull: open,
				name: "api-types",
				repository: "sample-app",
				ago: text("app-hours-ago", { count: 3 }),
				title: text("sample-api-types-pull"),
				why: text("plugins-kanban-why-review"),
				chips: ["PR #38"],
				session: "idle",
			},
			{
				pull: open,
				name: "sign-up",
				repository: "sample-app",
				ago: text("app-minutes-ago", { count: 6 }),
				title: text("sample-sign-up-pull"),
				why: text("plugins-kanban-why-review"),
				chips: ["PR #46"],
				session: "idle",
			},
		],
	},
	{ id: "blocked", name: "Blocked", color: "#ff637e", width: 220, cards: [] },
	{
		id: "done",
		name: text("plugins-kanban-done"),
		color: "#737373",
		width: 200,
		brief: true,
		cards: [
			{
				pull: merged,
				name: "contact-form",
				repository: "sample-site",
				ago: text("app-yesterday"),
				title: text("plugins-kanban-contact-form-pull"),
				why: text("plugins-kanban-why-merged"),
				chips: ["PR #19"],
			},
		],
	},
];
