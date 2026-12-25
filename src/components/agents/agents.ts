// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../texts.ts";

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
		differs: [text("agents-claude-differs")],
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
		differs: [text("agents-codex-differs")],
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
		differs: [text("agents-antigravity-differs")],
	},
	{
		id: "qwen",
		name: "Qwen Code",
		worktree: "update-deps",
		session: "依存関係の更新",
		asked: "依存関係を更新してテストを通して",
		command: "npm install",
		limits: [],
		differs: [text("agents-qwen-differs")],
	},
] as const;
