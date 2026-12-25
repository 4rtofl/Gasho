// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** The agents, each at work on its own of the made-up worktrees (home/sample.ts), waiting for the same kind of answer. */
export const agents = [
	{
		id: "claude",
		name: "Claude Code",
		worktree: "login-error",
		session: "ログインのエラー",
		asked: "ログインでパスワードが違うときに落ちるのを直して",
		command: "npm test",
		always: "今後も許可（Bash(npm test:*)）",
		limits: [
			{ name: "5時間", percent: 24 },
			{ name: "週", percent: 41 },
		],
		differs: [
			"下の表の機能を、すべて使えます。",
			"自動処理と、スマートフォンの Claude アプリで続ける機能は、Claude\u00a0Code だけのものです。",
			"動いている会話を、別のアカウントに移せます。",
		],
	},
	{
		id: "codex",
		name: "Codex",
		worktree: "readme",
		session: "README の手順",
		asked: "README の手順を、いまのコマンドに合わせて",
		command: "npm run build",
		always: "今後も許可（このセッションの間、同じコマンド）",
		limits: [
			{ name: "5時間", percent: 12 },
			{ name: "週", percent: 36 },
		],
		differs: [
			"途中で送った指示は、いまの作業が終わってから届きます。",
			"「今後も許可」は、Codex が選べると伝えてきたときだけ出ます。",
			"計画の承認はありません。",
		],
	},
	{
		id: "antigravity",
		name: "Antigravity",
		worktree: "sign-up",
		session: "登録の画面",
		asked: "登録の画面に、入力のまちがいを出して",
		command: "git push -u origin feat/sign-up",
		limits: [
			{ name: "5時間", percent: 12 },
			{ name: "週", percent: 40 },
		],
		differs: [
			"確認に答えるボタンは、「許可」と「拒否」の 2 つです。",
			"Gasho は、auto モードで起動します。編集やコマンドのたびには、確認が出ません。",
			"ここまでの会話を写して別の会話を始める「フォーク」は、使えません。",
			"使用量は、「Gemini Models」のように、モデルの組ごとに分かれて出ます。",
		],
	},
	{
		id: "qwen",
		name: "Qwen Code",
		worktree: "update-deps",
		session: "依存の更新",
		asked: "依存を新しくして、テストを通して",
		command: "npm install",
		limits: [],
		differs: [
			"はじめの設定では、確認を出さずに、流してよいコマンドかを Qwen Code が自分で判断します。上のような確認を出すには、設定ファイルに書きます。",
			"使うモデルと API キーも、設定ファイルに書きます。",
			"使用量は出ません。",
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
			{ what: "「今後も許可」を選ぶ", can: ["出たときだけ", "出たときだけ", false, false] },
			{
				what: "計画を承認する",
				about: "先に <code>gasho-daemon hooks install</code> を流す",
				can: [true, false, false, false],
			},
		],
	},
	{
		name: "会話を進める",
		rows: [
			{ what: "作業中に送った指示が届くとき", can: ["途中", "終わったあと", "途中", "未確認"] },
			{
				what: "シェルのコマンドを自分で流す",
				about: "<code>!</code> で始めて送る",
				can: [true, true, false, false],
			},
			{
				what: "会話をフォークする",
				about: "ここまでの会話を写して、別の会話を始める",
				can: [true, true, false, false],
			},
			{ what: "裏で動いている作業を見る", can: [true, true, false, false] },
			{ what: "Ultracode と Fast を切り替える", can: [true, false, false, false] },
		],
	},
	{
		name: "アカウントと使用量",
		rows: [
			{ what: "使用量と上限を見る", can: [true, true, true, false] },
			{ what: "アカウントを足して使い分ける", can: [true, true, true, false] },
			{ what: "動いている会話を、別のアカウントに移す", can: [true, false, false, false] },
		],
	},
	{
		name: "離れて進める",
		rows: [
			{ what: '<a href="/screen/">パソコンの画面を操作させる</a>', about: "Beta", can: [true, true, true, false] },
			{
				what: '<a href="/automations/">自動処理で起動する</a>',
				about: "レビューや、決めた時刻をきっかけに始める",
				can: [true, false, false, false],
			},
			{
				what: '<a href="/docs/iphone/">スマートフォンから続ける</a>',
				about: "Claude アプリを使う",
				can: [true, false, false, false],
			},
			{
				what: "gasho-daemon を更新しても、作業が続く",
				about: "gasho-daemon は、セッションを動かすプログラム",
				can: [true, "止まる|ことがある", "作業中なら|止まる", "作業中なら|止まる"],
			},
		],
	},
];
