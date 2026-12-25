// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import {
	appUpdateHours,
	askedLetters,
	catalogHours,
	eventDays,
	grouped,
	keptLetters,
	notificationDays,
	serverUpdateMinutes,
	shownLetters,
	waitingLetters,
} from "../../facts.ts";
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
			`先頭の ${keptLetters} 文字までは、Gasho サーバーの操作の記録に ${eventDays} 日間残ります。送信待ちの間は、${waitingLetters} 文字まで（日時を指定した指示は全文）を Gasho サーバーにも保存します。`,
		],
		outside: [
			"エージェントの提供元",
			"Claude Code の会話の記録は、セッションを開いている間、Anthropic のサーバーにも保存されます。",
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
			few: { server: kept, agent: "全文", ai: "会話の記録" },
			many: { server: kept, agent2: "全文" },
		},
		goes: ["エージェント → gasho-daemon → Gasho サーバー → アプリ", "その会話を開いているアプリにだけ届きます。"],
		kept: [
			"全文はエージェントを実行するマシン",
			`先頭の ${keptLetters} 文字までは、Gasho サーバーの通知に ${notificationDays} 日間残ります。計画の承認待ちの間は、その計画を Gasho サーバーにも保存します。`,
		],
		outside: [
			"エージェントの提供元と Anthropic",
			"会話の記録は、指示と同じように保存されます。見出しを作るために、どのエージェントの指示と回答も Claude の Haiku モデルに送信します。",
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
			"アプリに表示した部分だけ",
			`開いたファイルと、会話に表示される編集やコマンドの結果（1 件 ${grouped(shownLetters)} 文字まで）が、回答と同じ経路で送られます。`,
		],
		kept: [
			"エージェントを実行するマシン",
			`開いたファイルの内容は、Gasho サーバーに保存しません。編集の許可待ちの間は、編集内容の ${grouped(askedLetters)} 文字までを Gasho サーバーにも保存します。`,
		],
		outside: [
			"エージェントの提供元と GitHub",
			"エージェントが読み込んだ部分は AI サービスに送信されます。GitHub に送信されるのは、push した内容です。",
		],
	},
	{
		id: "login",
		name: "ログイン",
		ways: { few: [["agent-ai"]], many: [["agent-ai", "agent2-ai"]] },
		stays: { few: { agent: "ログイン情報" }, many: { agent: "ログイン情報", agent2: "ログイン情報" } },
		goes: [
			"ログイン後の認証情報は送信しない",
			"アプリで入力したログインコードと API キーは、Gasho サーバーを通って、エージェントを実行するマシンに送られます。",
		],
		kept: [
			"エージェントを実行するマシン",
			"公式の CLI が保存し、gasho-daemon は内容を読み取りません。API キーは、ほかのユーザーが読み取れないファイルに gasho-daemon が保存します。Gasho サーバーは、ログインコードも API キーも保存しません。",
		],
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
		goes: [
			"アプリと Gasho サーバーから外部サービスへ",
			`更新の確認は、アプリが ${appUpdateHours} 時間ごと、Gasho サーバーが ${serverUpdateMinutes} 分ごとに行います。プラグインの一覧は ${catalogHours} 時間ごとに取得します。`,
		],
		kept: ["保存なし"],
		outside: [
			"Gasho の配布サーバーと GitHub",
			"配布サーバーには現在の Gasho サーバーのバージョン番号が、GitHub にはプラグイン一覧の取得リクエストが送信されます。",
		],
	},
];
