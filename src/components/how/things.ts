// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { eventDays, keptLetters, notificationDays } from "../../facts.ts";
import type { Line, Part } from "./figure.ts";

/** A line that something goes along; with a "<" it goes from the second part to the first. */
export type Way = Line | `<${Line}`;

type Said = [short: string, rest?: string];

export interface Thing {
	id: string;
	name: string;
	/** The lines it takes, one step after the other; `many` is for more than two machines. */
	ways: { few: Way[][]; many: Way[][] };
	/** What stays, and with which part. */
	stays: { few: Partial<Record<Part, string>>; many: Partial<Record<Part, string>> };
	/** The rest is under the figure: where it goes, where it stays, and which services outside get it. In short, and then the rest. */
	goes: Said;
	kept: Said;
	outside: Said;
}

const kept = `先頭 ${keptLetters}\u00a0文字`;

export const things: Thing[] = [
	{
		id: "prompt",
		name: "指示",
		ways: {
			few: [["app-server"], ["server-daemon"], ["daemon-agent"], ["agent-ai"]],
			many: [["app2-server"], ["server-daemon2"], ["daemon2-agent2"], ["agent2-ai"]],
		},
		stays: {
			few: { server: kept, agent: "全文", ai: "会話の記録" },
			many: { server: kept, agent2: "全文" },
		},
		goes: ["アプリ → Gasho サーバー → gasho-daemon → エージェント"],
		kept: [
			"全文はエージェントを実行するマシン",
			`先頭の ${keptLetters} 文字は、Gasho サーバーに ${eventDays} 日間残ります。日時を指定した指示は、送信するまで全文を保存します。`,
		],
		outside: ["エージェントの提供元"],
	},
	{
		id: "answer",
		name: "回答",
		ways: {
			few: [["<agent-ai"], ["<daemon-agent"], ["<server-daemon"], ["<app-server"]],
			many: [["<agent2-ai"], ["<daemon2-agent2"], ["<server-daemon2"], ["<app-server", "<app2-server"]],
		},
		stays: {
			few: { server: kept, agent: "全文", ai: "会話の記録" },
			many: { server: kept, agent2: "全文" },
		},
		goes: ["エージェント → gasho-daemon → Gasho サーバー → アプリ"],
		kept: [
			"全文はエージェントを実行するマシン",
			`先頭の ${keptLetters} 文字は、Gasho サーバーの通知に ${notificationDays} 日間残ります。`,
		],
		outside: ["エージェントの提供元と Anthropic"],
	},
	{
		id: "code",
		name: "コード",
		ways: {
			few: [["agent-ai", "agent-github", "<daemon-agent"], ["<server-daemon"], ["<app-server"]],
			many: [["agent2-ai", "agent2-github", "<daemon2-agent2"], ["<server-daemon2"], ["<app2-server"]],
		},
		stays: { few: { agent: "リポジトリ" }, many: { agent: "リポジトリ", agent2: "リポジトリ" } },
		goes: ["アプリに表示した部分だけ"],
		kept: ["エージェントを実行するマシン"],
		outside: ["エージェントの提供元と、push 先の GitHub"],
	},
	{
		id: "login",
		name: "ログイン",
		ways: { few: [["agent-ai"]], many: [["agent-ai", "agent2-ai"]] },
		stays: { few: { agent: "ログイン情報" }, many: { agent: "ログイン情報", agent2: "ログイン情報" } },
		goes: [
			"ログイン後の認証情報は送信しない",
			"アプリで入力したログインコードと API キーは、Gasho サーバーを経由します。",
		],
		kept: ["エージェントを実行するマシン"],
		outside: ["ログインした AI サービス"],
	},
	{
		id: "versions",
		name: "更新の確認",
		ways: {
			few: [["app-releases", "server-releases", "server-github"]],
			many: [["app-releases", "app2-releases", "server-releases", "server-github"]],
		},
		stays: { few: {}, many: {} },
		goes: ["アプリと Gasho サーバーから外部サービスへ"],
		kept: ["保存なし"],
		outside: ["Gasho の配布サーバーと GitHub"],
	},
];
