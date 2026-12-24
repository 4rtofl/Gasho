// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** The screens of the app, in their order. The visitor leaves each by pressing its lit button, or it goes on by itself. */
export const screens = [
	{ id: "write", step: 0 },
	{ id: "working", step: 0, goesOn: 2600 },
	{ id: "ask", step: 1 },
	{ id: "testing", step: 1, goesOn: 2200 },
	{ id: "answer", step: 2 },
	// The answer by itself, where the sidebar would cover it (on a phone); so are "built" and "done".
	{ id: "started", step: 2, goesOn: 2600 },
	{ id: "parallel", step: 2, goesOn: 1600 },
	{ id: "waits", step: 3 },
	{ id: "question", step: 4 },
	{ id: "picked", step: 4 },
	{ id: "building", step: 4, goesOn: 2600 },
	{ id: "built", step: 4, goesOn: 2600 },
	{ id: "done", step: 5 },
	{ id: "home", step: 6 },
] as const;
export type Screen = (typeof screens)[number]["id"];

/** `press` is what to do, and `wait` what it says instead while the agent works. */
export const steps: { title: string; press?: string; wait?: string; text: string }[] = [
	{
		title: "指示を送る",
		press: "右下の送るボタンを押します。",
		wait: "Claude Code が、作業を始めました。",
		text: "ふだんの言葉で書きます。ここでは、書いておいた指示を送ります。",
	},
	{
		title: "確認に答える",
		press: "「許可」を押します。",
		wait: "テストを流しています。",
		text: "コマンドを動かしてよいかを聞かれました。返事を待つあいだ、左の一覧にも「確認」が出ます。",
	},
	{
		title: "結果を読んで、次を頼む",
		press: "もう一度、送るボタンを押します。",
		wait: "2 つの作業が、別々に始まりました。",
		text: "結論が先に出ます。main だった worktree の名前は、エージェントが作ったブランチの名前に変わりました。次は、2 つの作業をまとめて頼みます。",
	},
	{
		title: "待っている作業を開く",
		press: "左の一覧で、「確認」の付いた作業を押します。",
		text: "頼んだ 2 つの作業は、別の worktree とセッションで進んでいます。橙は作業中、緑は終わったもの、ベルは、まだ見ていない知らせがあるものです。",
	},
	{
		title: "質問に答える",
		press: "どちらかを選んで、「回答する」を押します。",
		wait: "答えを受け取って、続きを進めています。",
		text: "作りながら決めてほしいことを、エージェントが聞いてきました。止まっているのはこの作業だけで、docs/readme は進んでいます。",
	},
	{
		title: "ホームに戻る",
		press: "左上の「ホーム」を押します。",
		text: "会員登録の画面ができました。答えているあいだに docs/readme も終わり、ベルが付いています。",
	},
	{
		title: "3 つの PR がそろう",
		text: "見ていなかった docs/readme の回答は、通知に出ています。会話はどれも残っているので、続きを頼めます。",
	},
];
