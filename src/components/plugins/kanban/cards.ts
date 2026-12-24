// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import GitBranch from "@lucide/astro/icons/git-branch";
import GitMerge from "@lucide/astro/icons/git-merge";
import GitPullRequest from "@lucide/astro/icons/git-pull-request";
import GitPullRequestDraft from "@lucide/astro/icons/git-pull-request-draft";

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
export const handed: [before: Card, during: Card, after: Card] = [
	{
		pull: none,
		name: "og-image",
		repository: "sample-site",
		title: "feat/29-og-image",
		why: "PR がまだない",
		chips: ["Issue #29"],
		session: "idle",
	},
	{
		pull: none,
		name: "og-image",
		repository: "sample-site",
		title: "feat/29-og-image",
		why: "Claude が作業している",
		chips: ["Issue #29"],
		session: "working",
	},
	{
		pull: open,
		name: "og-image",
		repository: "sample-site",
		ago: "たった今",
		title: "共有したときの画像を作る",
		why: "CI が動いている",
		chips: ["PR #34"],
		session: "idle",
	},
];
/** The card whose agent comes back with a question, before and after. */
export const returned: [before: Card, after: Card] = [
	{
		pull: draft,
		name: "readme",
		repository: "sample-app",
		ago: "4 分前",
		title: "README を書き直す",
		why: "Claude が作業している",
		chips: ["PR #41"],
		session: "working",
	},
	{
		pull: draft,
		name: "readme",
		repository: "sample-app",
		ago: "4 分前",
		title: "README を書き直す",
		why: "Claude が答えを待っている",
		chips: ["PR #41"],
		session: "waiting",
	},
];

export const columns: Column[] = [
	{
		id: "mine",
		name: "自分の番",
		color: "#fe9a00",
		width: 300,
		cards: [
			{
				pull: open,
				name: "update-deps",
				repository: "sample-app",
				ago: "2 分前",
				title: "依存を更新する",
				why: "CI が落ちた",
				chips: ["PR #44"],
				session: "idle",
			},
		],
	},
	{
		id: "agent",
		name: "エージェント作業中",
		color: "#00bc7d",
		width: 220,
		cards: [
			{
				pull: none,
				name: "top-page",
				repository: "sample-site",
				title: "feat/26-top-page",
				why: "Claude が作業している",
				chips: ["Issue #26"],
				session: "working",
			},
		],
	},
	{
		id: "github",
		name: "GitHub 待ち",
		color: "#00a6f4",
		width: 220,
		cards: [
			{
				pull: open,
				name: "login-error",
				repository: "sample-app",
				ago: "9 分前",
				title: "ログインのエラーを直す",
				why: "CI が動いている",
				chips: ["PR #42"],
				session: "idle",
			},
		],
	},
	{
		id: "review",
		name: "レビュー待ち",
		color: "#a684ff",
		width: 220,
		brief: true,
		cards: [
			{
				pull: open,
				name: "api-types",
				repository: "sample-app",
				ago: "3 時間前",
				title: "API の型を足す",
				why: "PR がレビュー待ち",
				chips: ["PR #38"],
				session: "idle",
			},
			{
				pull: open,
				name: "sign-up",
				repository: "sample-app",
				ago: "6 分前",
				title: "登録の画面を足す",
				why: "PR がレビュー待ち",
				chips: ["PR #43"],
				session: "idle",
			},
		],
	},
	{ id: "blocked", name: "Blocked", color: "#ff637e", width: 220, cards: [] },
	{
		id: "done",
		name: "完了",
		color: "#737373",
		width: 200,
		brief: true,
		cards: [
			{
				pull: merged,
				name: "contact-form",
				repository: "sample-site",
				ago: "昨日",
				title: "お問い合わせの欄を足す",
				why: "マージ済み",
				chips: ["PR #19"],
			},
		],
	},
];
