// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import GitBranch from "@lucide/astro/icons/git-branch";
import GitPullRequest from "@lucide/astro/icons/git-pull-request";
import GitPullRequestDraft from "@lucide/astro/icons/git-pull-request-draft";

const open = { icon: GitPullRequest, color: "#34d399" };
const draft = { icon: GitPullRequestDraft, color: "#a3a3a3" };
const none = { icon: GitBranch, color: "#737373" };

export interface Card {
	pull: typeof open;
	name: string;
	ago: string;
	title: string;
	/** Why the card is in this column. */
	why: string;
	movedFrom?: string;
	chip: string;
	busy?: boolean;
}
/** The Kanban plugin's board, after the request on its right has moved the first card. */
export const columns: { name: string; color: string; cards: Card[] }[] = [
	{
		name: "自分の番",
		color: "#fe9a00",
		cards: [
			{
				pull: open,
				name: "update-deps",
				ago: "2 分前",
				title: "依存を更新する",
				why: "CI が落ちた",
				movedFrom: "GitHub 待ちから",
				chip: "PR #44",
			},
			{
				pull: none,
				name: "og-image",
				ago: "1 時間前",
				title: "feat/og-image",
				why: "PR がまだない",
				chip: "Issue #31",
			},
		],
	},
	{
		name: "エージェント作業中",
		color: "#00bc7d",
		cards: [
			{
				pull: draft,
				name: "readme",
				ago: "4 分前",
				title: "README を書き直す",
				why: "Claude が作業している",
				chip: "PR #41",
				busy: true,
			},
			{
				pull: none,
				name: "top-page",
				ago: "12 分前",
				title: "feat/top-page",
				why: "Claude が作業している",
				chip: "Issue #35",
				busy: true,
			},
		],
	},
	{
		name: "GitHub 待ち",
		color: "#00a6f4",
		cards: [
			{
				pull: open,
				name: "login-error",
				ago: "26 分前",
				title: "ログインのエラーを直す",
				why: "CI が動いている",
				chip: "PR #42",
			},
			{
				pull: open,
				name: "api-types",
				ago: "3 時間前",
				title: "API の型を足す",
				why: "CI が動いている",
				chip: "PR #38",
			},
		],
	},
];
