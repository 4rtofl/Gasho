// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import GitBranch from "@lucide/astro/icons/git-branch";
import GitMerge from "@lucide/astro/icons/git-merge";
import GitPullRequest from "@lucide/astro/icons/git-pull-request";
import GitPullRequestDraft from "@lucide/astro/icons/git-pull-request-draft";
import { text } from "../../texts.ts";
import type { RequestId } from "./rules.ts";

/** The state of a card's pull request. */
export const pulls = {
	open: { icon: GitPullRequest, color: "#34d399" },
	draft: { icon: GitPullRequestDraft, color: "#a3a3a3" },
	none: { icon: GitBranch, color: "#737373" },
	merged: { icon: GitMerge, color: "#a684ff" },
};
const { open, draft, none } = pulls;

export interface Card {
	pull: { icon: typeof GitBranch; color: string };
	name: string;
	/** The minutes since its open pull request last changed. */
	since?: number;
	title: string;
	/** An issue has one only when its number is in the name of the branch. */
	chip?: string;
	/** The session at work on it. */
	session?: string;
	/** The request that moves this card. */
	is?: RequestId;
}
/** As the board has them: the pull request that has not changed for the longest first, and cards without one last. */
export const oldest = (a: Card, b: Card) => (b.since ?? 0) - (a.since ?? 0);

/**
 * The Kanban plugin's board, a while after the introduction: with the rule that Claude wrote there. The columns after
 * these are behind the conversation, as in the app.
 */
export const columns: { name: string; color: string; why?: string; cards: Card[] }[] = [
	{
		name: text("app-board-mine"),
		color: "#fe9a00",
		why: text("home-board-no-pull"),
		cards: [{ pull: none, name: "og-image", title: "feat/og-image" }],
	},
	{
		name: text("app-board-agent"),
		color: "#00bc7d",
		why: text("home-board-agent-works"),
		cards: [
			{ pull: draft, name: "readme", since: 18, title: text("sample-readme-pull"), chip: "PR #41", session: "README" },
			{ pull: none, name: "top-page", title: "feat/top-page", session: text("sample-top-page") },
		],
	},
	{
		name: text("app-board-github"),
		color: "#00a6f4",
		why: text("home-board-ci-runs"),
		cards: [{ pull: open, name: "login-error", since: 5, title: text("sample-login-error-pull"), chip: "PR #42" }],
	},
	{
		name: text("app-board-review"),
		color: "#a684ff",
		why: text("home-board-waits"),
		cards: [
			{
				pull: open,
				name: "update-deps",
				since: 34,
				title: text("sample-update-deps-pull"),
				chip: "PR #44",
				is: "failed",
			},
			{ pull: draft, name: "sign-up", since: 21, title: text("sample-sign-up-pull"), chip: "PR #46", is: "draft" },
			{ pull: open, name: "contact-form", since: 24 * 60, title: text("home-board-form"), chip: "PR #37", is: "still" },
			{ pull: open, name: "PR #45", since: 60, title: text("home-board-steps"), chip: text("home-board-no-worktree") },
		],
	},
];
