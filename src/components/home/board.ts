// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import GitBranch from "@lucide/astro/icons/git-branch";
import GitMerge from "@lucide/astro/icons/git-merge";
import GitPullRequest from "@lucide/astro/icons/git-pull-request";
import GitPullRequestDraft from "@lucide/astro/icons/git-pull-request-draft";
import type { RequestId } from "./rules.ts";

/** The state of a card's pull request. */
export const pulls = {
	open: { icon: GitPullRequest, color: "#34d399" },
	draft: { icon: GitPullRequestDraft, color: "#a3a3a3" },
	none: { icon: GitBranch, color: "#737373" },
	merged: { icon: GitMerge, color: "#a684ff" },
};
const { open, draft, none, merged } = pulls;

export interface Card {
	pull: { icon: typeof GitBranch; color: string };
	name: string;
	/** When its open pull request last changed. */
	ago?: string;
	title: string;
	/** An issue has one only when its number is in the name of the branch. */
	chip?: string;
	/** The session at work on it. */
	session?: string;
	/** The request that moves this card. */
	is?: RequestId;
}
const MINUTES: Record<string, number> = { 分前: 1, 時間前: 60 };
const age = ({ ago }: Card) =>
	ago === "昨日" ? 1440 : (MINUTES[ago?.split(" ")[1] ?? ""] ?? 0) * Number.parseInt(ago ?? "0", 10);
/** As the board has them: the pull request that has not changed for the longest first, and cards without one last. */
export const oldest = (a: Card, b: Card) => age(b) - age(a);

/** The Kanban plugin's board, a while after the introduction: with the rule that Claude wrote there. */
export const columns: { name: string; color: string; why?: string; cards: Card[] }[] = [
	{
		name: "自分の番",
		color: "#fe9a00",
		why: "PR がまだない",
		cards: [{ pull: none, name: "og-image", title: "feat/og-image" }],
	},
	{
		name: "エージェント作業中",
		color: "#00bc7d",
		why: "Claude が作業している",
		cards: [
			{ pull: draft, name: "readme", ago: "4 分前", title: "README を書き直す", chip: "PR #41", session: "README" },
			{ pull: none, name: "top-page", title: "feat/top-page", session: "トップ" },
		],
	},
	{
		name: "GitHub 待ち",
		color: "#00a6f4",
		why: "CI が動いている",
		cards: [{ pull: open, name: "login-error", ago: "2 分前", title: "ログインのエラーを直す", chip: "PR #42" }],
	},
	{
		name: "レビュー待ち",
		color: "#a684ff",
		why: "PR がレビュー待ち",
		cards: [
			{ pull: open, name: "update-deps", ago: "9 分前", title: "依存を更新する", chip: "PR #44", is: "failed" },
			{ pull: draft, name: "sign-up", ago: "6 分前", title: "登録の画面を作る", chip: "PR #46", is: "draft" },
			{ pull: open, name: "contact-form", ago: "昨日", title: "フォームの文を直す", chip: "PR #37", is: "still" },
			{ pull: open, name: "PR #45", ago: "1 時間前", title: "手順に図を足す", chip: "worktree なし" },
		],
	},
	{ name: "Blocked", color: "#ff2056", cards: [] },
	{
		name: "完了",
		color: "#737373",
		why: "マージ済み",
		cards: [{ pull: merged, name: "api-types", title: "API の型を足す", chip: "PR #38" }],
	},
];
