// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** The agents, each at work on its own of the made-up worktrees (home/sample.ts), waiting for the same kind of answer. */
export const agents = [
	{
		id: "claude",
		name: "Claude Code",
		worktree: "login-error",
		session: "ログインエラー",
		asked: "パスワードを間違えるとクラッシュするのを修正して",
		command: "npm test",
		always: "今後も許可（Bash(npm test:*)）",
		limits: [
			{ name: "5時間", percent: 24 },
			{ name: "週", percent: 41 },
		],
		differs: [
			"下の表の機能をすべて使えます。",
			"自動処理と、スマートフォンの Claude アプリで会話を続ける機能は、Claude\u00a0Code だけで使えます。",
			"進行中の会話を別のアカウントに切り替えられます。",
		],
	},
	{
		id: "codex",
		name: "Codex",
		worktree: "readme",
		session: "README の手順",
		asked: "README の手順を最新のコマンドに合わせて",
		command: "npm run build",
		always: "今後も許可（このセッションの間、同じコマンド）",
		limits: [
			{ name: "5時間", percent: 12 },
			{ name: "週", percent: 36 },
		],
		differs: [
			"作業中に送った指示は、実行中の作業が終わってから届きます。",
			"「今後も許可」は、Codex が選択肢として示したときだけ表示されます。",
			"計画を承認する機能はありません。",
		],
	},
	{
		id: "antigravity",
		name: "Antigravity",
		worktree: "sign-up",
		session: "登録画面",
		asked: "登録画面に入力エラーを表示して",
		command: "git push -u origin feat/sign-up",
		limits: [
			{ name: "5時間", percent: 12 },
			{ name: "週", percent: 40 },
		],
		differs: [
			"確認に答えるボタンは「許可」と「拒否」の 2 つです。",
			"auto モードで起動するため、編集やコマンドのたびに確認が表示されることはありません。",
			"会話を複製して別の会話を始める「フォーク」は使えません。",
			"使用量は「Gemini Models」のように、モデルのグループごとに表示されます。",
		],
	},
	{
		id: "qwen",
		name: "Qwen Code",
		worktree: "update-deps",
		session: "依存関係の更新",
		asked: "依存関係を更新してテストを通して",
		command: "npm install",
		limits: [],
		differs: [
			"初期設定では確認は表示されず、コマンドを実行してよいかを Qwen Code が自動で判断します。上のような確認を表示するには、設定ファイルで指定します。",
			"使うモデルと API キーも、設定ファイルで指定します。",
			"使用量は表示されません。",
		],
	},
] as const;

type Can = boolean | string;

interface Difference {
	what: string;
	about?: string;
	can: [Can, Can, Can, Can];
}

/** What the agents differ in, in their order. What is not in it, all of them do. */
export const differences: { name: string; rows: Difference[] }[] = [
	{
		name: "確認に答える",
		rows: [
			{ what: "「今後も許可」を選ぶ", can: ["表示された|ときだけ", "表示された|ときだけ", false, false] },
			{
				what: "計画を承認する",
				about: "先に <code>gasho-daemon hooks install</code> を実行しておく",
				can: [true, false, false, false],
			},
		],
	},
	{
		name: "会話を進める",
		rows: [
			{ what: "作業中に送った指示が届くタイミング", can: ["作業中", "作業の|終了後", "作業中", "未確認"] },
			{
				what: "シェルのコマンドを自分で実行する",
				about: "先頭に <code>!</code> を付けて送る",
				can: [true, true, false, false],
			},
			{
				what: "会話をフォークする",
				about: "会話を複製して、別の会話を始める",
				can: [true, true, false, false],
			},
			{ what: "バックグラウンドの作業を見る", can: [true, true, false, false] },
			{ what: "Ultracode と Fast を切り替える", can: [true, false, false, false] },
		],
	},
	{
		name: "アカウントと使用量",
		rows: [
			{ what: "使用量と上限を見る", can: [true, true, true, false] },
			{ what: "複数のアカウントを使い分ける", can: [true, true, true, false] },
			{ what: "進行中の会話を別のアカウントに切り替える", can: [true, false, false, false] },
		],
	},
	{
		name: "任せて進める",
		rows: [
			{ what: '<a href="/screen/">パソコンの画面を操作する</a>', about: "Beta", can: [true, true, true, false] },
			{
				what: '<a href="/automations/">自動処理で起動する</a>',
				about: "レビューや時刻をトリガーにする",
				can: [true, false, false, false],
			},
			{
				what: '<a href="/docs/iphone/">スマートフォンで会話を続ける</a>',
				about: "Claude アプリを使う",
				can: [true, false, false, false],
			},
			{
				what: "gasho-daemon を更新しても作業が続く",
				about: "gasho-daemon は、セッションを管理するプログラム",
				can: [true, "止まる|ことがある", "作業中は|止まる", "作業中は|止まる"],
			},
		],
	},
];
