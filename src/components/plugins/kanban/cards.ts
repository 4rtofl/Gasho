// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import GitBranch from "@lucide/astro/icons/git-branch";
import GitMerge from "@lucide/astro/icons/git-merge";
import GitPullRequest from "@lucide/astro/icons/git-pull-request";
import GitPullRequestDraft from "@lucide/astro/icons/git-pull-request-draft";
import Hand from "@lucide/astro/icons/hand";
import Moon from "@lucide/astro/icons/moon";
import Zap from "@lucide/astro/icons/zap";
import { text } from "../../../texts.ts";

const open = { icon: GitPullRequest, color: "#00d492" };
const draft = { icon: GitPullRequestDraft, color: "#a1a1a1" };
const merged = { icon: GitMerge, color: "#a684ff" };
const none = { icon: GitBranch, color: "#a1a1a1" };

/** What the plugin marks a session with, by its state. */
export const sessions = { working: { icon: Zap }, waiting: { icon: Hand }, idle: { icon: Moon } };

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
	/** The one of its worktree, by its name. */
	session?: { is: keyof typeof sessions; says: string };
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
		why: text("app-board-why-no-pull"),
		chips: ["Issue #29"],
		session: { is: "idle", says: text("sample-og-image") },
	},
	{
		pull: none,
		name: "og-image",
		repository: "sample-site",
		title: "feat/29-og-image",
		why: text("app-board-why-working"),
		chips: ["Issue #29"],
		session: { is: "working", says: text("sample-og-image") },
	},
	{
		pull: open,
		name: "og-image",
		repository: "sample-site",
		ago: text("app-just-now"),
		title: text("sample-og-image-pull"),
		why: text("app-board-why-ci"),
		chips: ["PR #34"],
		session: { is: "idle", says: text("sample-og-image") },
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
		why: text("app-board-why-working"),
		chips: ["PR #41"],
		session: { is: "working", says: text("sample-readme") },
	},
	{
		pull: draft,
		name: "readme",
		repository: "sample-app",
		ago: text("app-minutes-ago", { count: 4 }),
		title: text("sample-readme-pull"),
		why: text("app-board-why-asks"),
		chips: ["PR #41"],
		session: { is: "waiting", says: text("sample-readme") },
	},
];

export const columns = (): Column[] => [
	{
		id: "mine",
		name: text("app-board-mine"),
		color: "#ffb900",
		width: 300,
		cards: [
			{
				pull: open,
				name: "update-deps",
				repository: "sample-app",
				ago: text("app-minutes-ago", { count: 2 }),
				title: text("sample-update-deps-pull"),
				why: text("app-board-why-ci-failed"),
				chips: ["PR #44"],
				session: { is: "idle", says: text("sample-update-deps") },
			},
		],
	},
	{
		id: "agent",
		name: text("app-board-agent"),
		color: "#00d492",
		width: 240,
		cards: [
			{
				pull: none,
				name: "top-page",
				repository: "sample-site",
				title: "feat/26-top-page",
				why: text("app-board-why-working"),
				chips: ["Issue #26"],
				session: { is: "working", says: text("sample-top-page") },
			},
		],
	},
	{
		id: "github",
		name: text("app-board-github"),
		color: "#00bcff",
		width: 240,
		cards: [
			{
				pull: open,
				name: "login-error",
				repository: "sample-app",
				ago: text("app-minutes-ago", { count: 9 }),
				title: text("sample-login-error-pull"),
				why: text("app-board-why-ci"),
				chips: ["PR #42"],
				session: { is: "idle", says: text("sample-login-error") },
			},
		],
	},
	{
		id: "review",
		name: text("app-board-review"),
		color: "#a684ff",
		width: 240,
		brief: true,
		cards: [
			{
				pull: open,
				name: "api-types",
				repository: "sample-app",
				ago: text("app-hours-ago", { count: 3 }),
				title: text("sample-api-types-pull"),
				why: text("app-board-why-review"),
				chips: ["PR #38"],
				session: { is: "idle", says: text("sample-api-types") },
			},
			{
				pull: open,
				name: "sign-up",
				repository: "sample-app",
				ago: text("app-minutes-ago", { count: 6 }),
				title: text("sample-sign-up-pull"),
				why: text("app-board-why-review"),
				chips: ["PR #46"],
				session: { is: "idle", says: text("sample-sign-up") },
			},
		],
	},
	{ id: "blocked", name: "Blocked", color: "#ff6467", width: 240, cards: [] },
	{
		id: "done",
		name: text("app-done"),
		color: "#a1a1a1",
		width: 200,
		brief: true,
		cards: [
			{
				pull: merged,
				name: "contact-form",
				repository: "sample-site",
				ago: text("app-yesterday"),
				title: text("sample-contact-form-pull"),
				why: text("app-board-why-merged"),
				chips: ["PR #19"],
			},
		],
	},
];
