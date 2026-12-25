// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** The words to ask for a Reaction with, and the command that makes the same one, for every kind of happening. */
interface Choice {
	name: string;
	/** In the words: what happens. */
	when: string;
	flags: string;
}
interface Kind {
	id: string;
	/** The happening. */
	name: string;
	choices: Choice[];
	/** In the words and in the command: what it does, where, and what is sent. */
	title: string;
	does: string;
	where: string;
	folder: string;
	prompt: string;
}

const repository = "my-org/my-app";
const tree = { where: "その PR の worktree で", folder: "--worktree" };
const home = { where: "~/my-app で", folder: "--cwd ~/my-app" };

export const kinds: Kind[] = [
	{
		id: "review",
		name: "PR へのレビュー",
		choices: [
			{
				name: "変更の要求（Request changes）",
				when: `${repository} の PR に Request changes のレビューが付いたら`,
				flags: `--on review --state changes_requested --repo ${repository}`,
			},
			{
				name: "承認",
				when: `${repository} の PR が承認されたら`,
				flags: `--on review --state approved --repo ${repository}`,
			},
			{
				// By anyone, it would start again on its own replies: GitHub counts them as reviews.
				name: "mio のレビュー",
				when: `${repository} の PR に mio のレビューが付いたら`,
				flags: `--on review --author mio --repo ${repository}`,
			},
		],
		title: "レビュー対応",
		does: "指摘を読んで、必要なものを修正して返信して",
		prompt: "PR #{number} に付いたレビューを読んで、必要なものを修正して返信して",
		...tree,
	},
	{
		id: "asked",
		name: "レビューの依頼",
		choices: [
			{
				name: "自分への依頼",
				when: `${repository} で自分がレビューを依頼されたら`,
				flags: `--on review-request --reviewer @me --repo ${repository}`,
			},
			{
				name: "全員への依頼",
				when: `${repository} で誰かがレビューを依頼されたら`,
				flags: `--on review-request --repo ${repository}`,
			},
		],
		title: "レビューの下読み",
		does: "差分を読んで、確認する点をまとめて",
		prompt: "PR #{number} の差分を読んで、確認する点をまとめて",
		...home,
	},
	{
		id: "checks",
		name: "PR の CI の終了",
		choices: [
			{
				name: "失敗",
				when: `${repository} の PR の CI が失敗したら`,
				flags: `--on checks --conclusion failure --repo ${repository}`,
			},
			{
				name: "成功",
				when: `${repository} の PR の CI が成功したら`,
				flags: `--on checks --conclusion success --repo ${repository}`,
			},
		],
		title: "CI の結果",
		does: "結果を確認して、問題があれば修正して",
		prompt: "PR #{number} の CI の結果を確認して、問題があれば修正して",
		...tree,
	},
	{
		id: "comment",
		name: "コメントの投稿",
		choices: [
			{
				name: "Issue",
				when: `${repository} の Issue にコメントが付いたら`,
				flags: `--on comment --comment-on issue --repo ${repository}`,
			},
			{
				name: "PR",
				when: `${repository} の PR にコメントが付いたら`,
				flags: `--on comment --comment-on pr --repo ${repository}`,
			},
		],
		title: "コメントへの返信",
		does: "コメントを読んで、返信の案を書いて",
		prompt: "#{number} に付いた {author} のコメントを読んで、返信の案を書いて：{url}",
		...home,
	},
	{
		id: "time",
		name: "時刻",
		choices: [
			{ name: "平日 9:00", when: "平日の朝 9 時に", flags: "--on schedule --at 09:00 --days mon,tue,wed,thu,fri" },
			{ name: "毎日 18:00", when: "毎日 18 時に", flags: "--on schedule --at 18:00" },
			{ name: "金曜 17:00", when: "金曜の 17 時に", flags: "--on schedule --at 17:00 --days fri" },
		],
		title: "PR のまとめ",
		does: "オープン中の Issue と PR の状況をまとめて",
		prompt: "オープン中の Issue と PR の状況をまとめて",
		...home,
	},
	{
		id: "session",
		name: "セッションからの質問",
		choices: [
			{
				name: "質問で停止",
				when: "~/my-app-worktrees のセッションが質問で停止したら",
				flags: "--on session --state question --in ~/my-app-worktrees",
			},
		],
		title: "質問への回答",
		does: "質問を読んで、回答を決めて送信して",
		prompt:
			"セッション {session} が質問で停止しました。gasho-daemon session answer {session} で質問を読み、回答を決めて送信して",
		...{ where: "同じフォルダーで", folder: "--worktree" },
	},
];

export const asking = (kind: Kind, choice: Choice) => `${choice.when}、\n${kind.where}、${kind.does}`;
export const command = (kind: Kind, choice: Choice) =>
	[
		"gasho-daemon automation add",
		`--name '${kind.title}'`,
		// An option a line: a phone would break a longer one after its "--".
		...choice.flags.split(/ (?=--)/),
		`${kind.folder}`,
		`--prompt '${kind.prompt}'`,
	].join(" \\\n  ");
