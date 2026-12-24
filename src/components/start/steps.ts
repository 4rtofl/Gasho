// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** The screens of the app, in their order. The visitor leaves each by pressing its lit button, or it goes on by itself. */
export const screens = [
	{ id: "pair", step: 0 },
	{ id: "empty", step: 1 },
	{ id: "list", step: 1 },
	{ id: "added", step: 2 },
	{ id: "write", step: 3 },
	{ id: "working", step: 4, goesOn: 2600 },
	{ id: "ask", step: 4 },
	{ id: "testing", step: 5, goesOn: 2200 },
	{ id: "answer", step: 5 },
	// The answer by itself, where the sidebar would cover it (on a phone).
	{ id: "started", step: 6, goesOn: 2600 },
	{ id: "parallel", step: 6 },
] as const;
export type Screen = (typeof screens)[number]["id"];

export const steps = [
	{
		title: "アプリをつなぐ",
		press: "「登録する」を押します。",
		text: "つなぐ先は、各マシンのセッションをまとめる Gasho サーバーです。登録コードは、Gasho サーバーのマシンで <code>gasho-hub pair</code> を流すと出ます。",
	},
	{
		title: "リポジトリを追加する",
		press: "「リポジトリを追加」を押し、「sample-app」を選びます。",
		text: "ここに並ぶのは、前に Claude Code で開いて、信頼したリポジトリです。手元に無いものは、GitHub から clone できます。",
	},
	{
		title: "セッションを始める",
		press: "「セッションを始める」を押します。",
		text: "左の一覧に、リポジトリと worktree が並びました。押すと、選んである worktree のフォルダーで Claude Code が起動します。",
	},
	{
		title: "指示を送る",
		press: "右下の送るボタンを押します。",
		text: "ふだんの言葉で書きます。ここでは、書いておいた指示を送ります。",
	},
	{
		title: "確認に答える",
		press: "「許可」を押します。",
		text: "コマンドを動かしてよいかを聞かれました。返事を待つあいだ、左の一覧にもベルと「確認」が出ます。",
	},
	{
		title: "結果を読んで、次を頼む",
		press: "もう一度、送るボタンを押します。",
		text: "結論が先に出ます。左の main は、エージェントが作ったブランチの名前に変わりました。次は、2 つの作業をまとめて頼みます。",
	},
	{
		title: "並べて進める",
		press: "",
		text: "頼んだ 2 つの作業が、別の worktree とセッションに分かれて、左の一覧に加わりました。橙は作業中、緑は終わって待っているものです。",
	},
];
