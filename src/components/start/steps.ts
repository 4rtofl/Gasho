// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * The screens of the app, in their order. The visitor leaves each by pressing its lit button, or it goes on by itself:
 * all of them do while the figure plays (`stays`, in ms).
 */
export const screens = [
	{ id: "write", step: 0, stays: 6500 },
	{ id: "working", step: 0, goesOn: 2600 },
	{ id: "ask", step: 1, stays: 7000 },
	{ id: "testing", step: 1, goesOn: 2200 },
	{ id: "answer", step: 2, stays: 9000 },
	// The answer by itself, where the sidebar would cover it (on a phone); so are "built" and "done".
	{ id: "started", step: 2, goesOn: 2600 },
	{ id: "parallel", step: 2, goesOn: 1600 },
	{ id: "waits", step: 3, stays: 7000 },
	{ id: "question", step: 4, stays: 7000 },
	{ id: "picked", step: 4, stays: 1500 },
	{ id: "building", step: 4, goesOn: 2600 },
	{ id: "built", step: 4, goesOn: 2600 },
	{ id: "done", step: 5, stays: 6500 },
	{ id: "home", step: 6, stays: 8000 },
] as const;
export type Screen = (typeof screens)[number]["id"];
/** How long each of them is there, while the figure plays. */
export const times = screens.map((screen) => ("goesOn" in screen ? screen.goesOn : screen.stays));

/** `press` is what to do, and `wait` what it says instead while the agent works. */
export const steps: { title: string; press?: string; wait?: string; text: string }[] = [
	{
		title: "指示を送る",
		press: "右下の送信ボタンを押します。",
		wait: "Claude Code が作業を始めました。",
		text: "指示は、ふだんの言葉で書けます。ここでは、入力済みの指示を送ります。",
	},
	{
		title: "確認に答える",
		press: "「許可」を押します。",
		wait: "テストを実行しています。",
		text: "コマンドを実行してよいかを、Claude Code が確認しています。答えるまでは、サイドバーにも「確認」と表示されます。",
	},
	{
		title: "結果を見て、次の指示を送る",
		press: "もう一度、送信ボタンを押します。",
		wait: "2 つの作業が別々に始まりました。",
		text: "回答の先頭には、結論が表示されます。main だった worktree の名前は、エージェントが作成したブランチの名前に変わりました。次は、2 つの作業をまとめて指示します。",
	},
	{
		title: "確認待ちの作業を開く",
		press: "サイドバーの「確認」を押します。",
		text: "指示した 2 つの作業は、別々の worktree とセッションで進んでいます。オレンジは作業中、緑は待機中、ベルは未読の通知があることを表します。",
	},
	{
		title: "質問に答える",
		press: "1 つ選んで「回答する」を押します。",
		wait: "回答を受けて、作業を続けています。",
		text: "人の判断が必要なところで、エージェントが質問しています。止まっているのはこの作業だけで、docs/readme の作業は進んでいます。",
	},
	{
		title: "ホームに戻る",
		press: "左上の「ホーム」を押します。",
		text: "会員登録画面ができました。答えている間に docs/readme の作業も終わり、ベルが付いています。",
	},
	{
		title: "3 つの PR ができました",
		text: "まだ開いていない docs/readme の回答は、通知に表示されています。会話はどれも残っているので、続けて指示を送れます。",
	},
];
