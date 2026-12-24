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
const tree = { where: "その worktree で", folder: "--worktree" };
const home = { where: "~/my-app で", folder: "--cwd ~/my-app" };

export const kinds: Kind[] = [
	{
		id: "review",
		name: "PR にレビューが付いた",
		choices: [
			{
				name: "変更の要求",
				when: `${repository} の PR に変更の要求のレビューが付いたら`,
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
		title: "レビューの返事",
		does: "指摘を読んで、要るものを直して、返事をして",
		prompt: "PR #{number} に付いたレビューを読んで、要るものを直して、返事をして",
		...tree,
	},
	{
		id: "asked",
		name: "レビューを頼まれた",
		choices: [
			{
				name: "自分に",
				when: `${repository} で自分がレビューを頼まれたら`,
				flags: `--on review-request --reviewer @me --repo ${repository}`,
			},
			{
				name: "だれかに",
				when: `${repository} でだれかがレビューを頼まれたら`,
				flags: `--on review-request --repo ${repository}`,
			},
		],
		title: "レビューの下読み",
		does: "差分を読んで、見る所をまとめて",
		prompt: "PR #{number} の差分を読んで、見る所をまとめて",
		...home,
	},
	{
		id: "checks",
		name: "PR の CI が終わった",
		choices: [
			{
				name: "落ちた",
				when: `${repository} の PR の CI が落ちたら`,
				flags: `--on checks --conclusion failure --repo ${repository}`,
			},
			{
				name: "通った",
				when: `${repository} の PR の CI が通ったら`,
				flags: `--on checks --conclusion success --repo ${repository}`,
			},
		],
		title: "CI の結果",
		does: "結果を読んで、直す所があれば直して",
		prompt: "PR #{number} の CI の結果を読んで、直す所があれば直して",
		...tree,
	},
	{
		id: "comment",
		name: "コメントが付いた",
		choices: [
			{
				name: "Issue に",
				when: `${repository} の Issue にコメントが付いたら`,
				flags: `--on comment --comment-on issue --repo ${repository}`,
			},
			{
				name: "PR に",
				when: `${repository} の PR にコメントが付いたら`,
				flags: `--on comment --comment-on pr --repo ${repository}`,
			},
		],
		title: "コメントの返事",
		does: "コメントを読んで、返事の案を書いて",
		prompt: "#{number} に付いた {author} のコメントを読んで、返事の案を書いて：{url}",
		...home,
	},
	{
		id: "time",
		name: "時刻になった",
		choices: [
			{ name: "平日の 9:00", when: "平日の朝 9 時に", flags: "--on schedule --at 09:00 --days mon,tue,wed,thu,fri" },
			{ name: "毎日 18:00", when: "毎日 18 時に", flags: "--on schedule --at 18:00" },
			{ name: "金曜の 17:00", when: "金曜の 17 時に", flags: "--on schedule --at 17:00 --days fri" },
		],
		title: "PR のまとめ",
		does: "開いている Issue と PR の状況をまとめて",
		prompt: "開いている Issue と PR の状況をまとめて",
		...home,
	},
	{
		id: "session",
		name: "セッションが質問で止まった",
		choices: [
			{
				name: "質問で止まった",
				when: "~/my-app-worktrees のセッションが質問で止まったら",
				flags: "--on session --state question --in ~/my-app-worktrees",
			},
		],
		title: "質問に答える",
		does: "質問を読み、答えを決めて送って",
		prompt:
			"セッション {session} が質問で止まった。gasho-daemon session answer {session} で質問を読み、答えを決めて送って",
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
