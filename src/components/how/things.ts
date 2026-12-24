// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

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

export const things: Thing[] = [
	{
		id: "prompt",
		name: "指示",
		ways: {
			few: [["app-server"], ["server-daemon"], ["daemon-agent"], ["agent-ai"]],
			many: [["app2-server"], ["server-daemon2"], ["daemon2-agent2"], ["agent2-ai"]],
		},
		stays: {
			few: { server: "はじめの 300 文字", agent: "全文", ai: "会話の記録" },
			many: { server: "はじめの 300 文字", agent2: "全文" },
		},
		goes: ["アプリ → Gasho サーバー → gasho-daemon → エージェント"],
		kept: [
			"全文は、エージェントを動かすマシン",
			"はじめの 300 文字までは、Gasho サーバーの操作の記録に 7 日残る。送信を待つあいだは、500 文字まで（日時を決めた指示は全文）を Gasho サーバーにも置く。",
		],
		outside: [
			"エージェントの会社",
			"Claude Code では、セッションが開いているあいだの会話の記録が、Anthropic のサーバーにも残る。",
		],
	},
	{
		id: "answer",
		name: "回答",
		ways: {
			few: [["<agent-ai"], ["<daemon-agent"], ["<server-daemon"], ["<app-server"]],
			many: [["<agent2-ai"], ["<daemon2-agent2"], ["<server-daemon2"], ["<app-server", "<app2-server"]],
		},
		stays: {
			few: { server: "はじめの 300 文字", agent: "全文", ai: "会話の記録" },
			many: { server: "はじめの 300 文字", agent2: "全文" },
		},
		goes: ["エージェント → gasho-daemon → Gasho サーバー → アプリ", "届くのは、その会話を開いているアプリ。"],
		kept: [
			"全文は、エージェントを動かすマシン",
			"はじめの 300 文字までは、Gasho サーバーの通知に 30 日残る。計画の承認を待つあいだは、その計画を Gasho サーバーにも置く。",
		],
		outside: [
			"エージェントの会社と、Anthropic",
			"会話の記録は、指示と同じように残る。見出しを付けるために、どのエージェントの指示と回答も、Claude の Haiku に送る。",
		],
	},
	{
		id: "code",
		name: "コード",
		ways: {
			few: [["agent-ai", "agent-github", "<daemon-agent"], ["<server-daemon"], ["<app-server"]],
			many: [["agent2-ai", "agent2-github", "<daemon2-agent2"], ["<server-daemon2"], ["<app2-server"]],
		},
		stays: { few: { agent: "リポジトリ" }, many: { agent: "リポジトリ", agent2: "リポジトリ" } },
		goes: [
			"アプリに出した所だけ",
			"開いたファイルと、会話に出る編集やコマンドの結果（1 つ 2,000 文字まで）が、回答と同じ道を通る。",
		],
		kept: [
			"エージェントを動かすマシン",
			"開いたファイルの中身は、Gasho サーバーに保存しない。編集の許可を待つあいだは、その編集の 4,000 文字までを Gasho サーバーにも置く。",
		],
		outside: [
			"エージェントの会社と、GitHub",
			"エージェントが読んだ所は、AI のサービスに届く。GitHub に届くのは、push したもの。",
		],
	},
	{
		id: "login",
		name: "ログイン",
		ways: { few: [["agent-ai"]], many: [["agent-ai", "agent2-ai"]] },
		stays: { few: { agent: "ログインの情報" }, many: { agent: "ログインの情報", agent2: "ログインの情報" } },
		goes: [
			"ログインしたあとの認証情報は、どこも通らない",
			"アプリで入れたログインのコードと API キーは、Gasho サーバーを通って、エージェントを動かすマシンに届く。",
		],
		kept: [
			"エージェントを動かすマシン",
			"公式のコマンドが保存し、gasho-daemon は中身を読まない。API 接続のキーは、gasho-daemon が、そのユーザーだけが読めるファイルに置く。Gasho サーバーは、コードと API キーを保存しない。",
		],
		outside: ["ログインした AI のサービス"],
	},
	{
		id: "versions",
		name: "更新の確認",
		ways: {
			few: [["app-releases", "server-releases", "server-github"]],
			many: [["app-releases", "app2-releases", "server-releases", "server-github"]],
		},
		stays: { few: {}, many: {} },
		goes: [
			"アプリと Gasho サーバーから、外のサービスへ",
			"新しい版を、アプリは 1 時間おき、Gasho サーバーは 30 分おきに調べる。プラグインの一覧は 6 時間おき。",
		],
		kept: ["残らない"],
		outside: [
			"Gasho の配布サーバーと、GitHub",
			"配布サーバーに届くのは、いまの Gasho サーバーの版の番号。GitHub には、プラグインの一覧を読む要求。",
		],
	},
];
