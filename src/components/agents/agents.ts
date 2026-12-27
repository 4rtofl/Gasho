// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { perLanguage } from "../../languages.ts";
import { text } from "../../texts.ts";

/**
 * The agents, each with a session in the same of the made-up worktrees (home/sample.ts). As the app starts them, Antigravity
 * and Qwen Code decide for themselves what may run: they never wait for an answer to a command (`runs`), as the others do
 * (`asks`).
 */
export const agents = perLanguage(() => [
	{
		id: "claude",
		name: "Claude Code",
		session: text("sample-login-error"),
		asked: text("agents-login-request"),
		asks: { command: "npm test", always: text("agents-claude-always") },
		limits: [
			{ name: text("agents-five-hours"), percent: 24 },
			{ name: text("agents-week"), percent: 41 },
		],
	},
	{
		id: "codex",
		name: "Codex",
		session: text("agents-codex-session"),
		asked: text("agents-codex-request"),
		asks: { command: "git fetch origin main", always: text("agents-codex-always") },
		limits: [
			{ name: text("agents-five-hours"), percent: 12 },
			{ name: text("agents-week"), percent: 36 },
		],
	},
	{
		id: "antigravity",
		name: "Antigravity",
		session: text("agents-antigravity-session"),
		asked: text("agents-antigravity-request"),
		runs: {
			doing: text("agents-antigravity-doing"),
			tool: "run_command",
			done: "git push -u origin HEAD",
			under: "gh pr create --fill",
		},
		limits: [
			{ name: text("agents-five-hours"), percent: 12 },
			{ name: text("agents-week"), percent: 40 },
		],
	},
	{
		id: "qwen",
		name: "Qwen Code",
		session: text("agents-qwen-session"),
		asked: text("agents-qwen-request"),
		runs: {
			doing: text("agents-qwen-doing"),
			tool: "run_shell_command",
			done: "Shell: npm i -D vitest",
			under: "Shell: npx vitest run",
		},
		limits: [],
	},
]);
