// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** The screens of the app, in their order. The visitor leaves each by pressing its lit button, or it goes on by itself. */
export const screens = [
	{ id: "write", step: 0 },
	{ id: "working", step: 1, goesOn: 2600 },
	{ id: "ask", step: 1 },
	{ id: "testing", step: 2, goesOn: 2200 },
	{ id: "answer", step: 2 },
	// The answer by itself, where the sidebar would cover it (on a phone).
	{ id: "started", step: 3, goesOn: 2600 },
	{ id: "parallel", step: 3, goesOn: 1800 },
	{ id: "waits", step: 3 },
	{ id: "question", step: 4 },
	{ id: "picked", step: 4 },
	{ id: "building", step: 4, goesOn: 2600 },
	{ id: "done", step: 5 },
] as const;
export type Screen = (typeof screens)[number]["id"];

export const steps = [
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
		text: "結論が先に出ます。main だった worktree の名前は、エージェントが作ったブランチの名前に変わりました。次は、2 つの作業をまとめて頼みます。",
	},
	{
		title: "待っている作業を開く",
		press: "左の一覧で、「確認」の付いた作業を押します。",
		text: "頼んだ 2 つの作業が、別の worktree とセッションに分かれました。橙は作業中、緑は終わったもの、ベルは返事を待っているものです。",
	},
	{
		title: "質問に答える",
		press: "どちらかを選んで、「回答する」を押します。",
		text: "作りながら決めてほしいことを、エージェントが聞いてきました。止まっているのはこの作業だけで、docs/readme は進んでいます。",
	},
	{
		title: "3 つの結果がそろう",
		press: "",
		text: "3 つの worktree に、PR が 1 つずつできました。会話は残っているので、どれでも続きを頼めます。",
	},
];
