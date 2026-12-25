// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { perLanguage } from "../../languages.ts";
import { text } from "../../texts.ts";

/** The agents, each with a session in the same of the made-up worktrees (home/sample.ts), waiting for the same kind of answer. */
export const agents = perLanguage(() => [
	{
		id: "claude",
		name: "Claude Code",
		session: text("sample-login-error"),
		asked: text("agents-login-request"),
		command: "npm test",
		always: text("agents-claude-always"),
		limits: [
			{ name: text("agents-five-hours"), percent: 24 },
			{ name: text("agents-week"), percent: 41 },
		],
		differs: [text("agents-claude-differs")],
	},
	{
		id: "codex",
		name: "Codex",
		session: text("agents-codex-session"),
		asked: text("agents-codex-request"),
		command: "git fetch origin main",
		always: text("agents-codex-always"),
		limits: [
			{ name: text("agents-five-hours"), percent: 12 },
			{ name: text("agents-week"), percent: 36 },
		],
		differs: [text("agents-codex-differs")],
	},
	{
		id: "antigravity",
		name: "Antigravity",
		session: text("agents-antigravity-session"),
		asked: text("agents-antigravity-request"),
		command: "git push -u origin fix/login-error",
		limits: [
			{ name: text("agents-five-hours"), percent: 12 },
			{ name: text("agents-week"), percent: 40 },
		],
		differs: [text("agents-antigravity-differs")],
	},
	{
		id: "qwen",
		name: "Qwen Code",
		session: text("agents-qwen-session"),
		asked: text("agents-qwen-request"),
		command: "npm install -D vitest",
		limits: [],
		differs: [text("agents-qwen-differs")],
	},
]);
