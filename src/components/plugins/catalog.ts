// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../texts.ts";

export interface Plugin {
	id: string;
	name: string;
	/** Of its latest release. The app shows it with the name. */
	version: string;
	genre: string;
	/** What the app says it does. Only the pictures of the app show it. */
	does: string;
	/** What it gets used for, in a few words. */
	use: string;
	/** What it does, in a sentence. */
	lead: string;
	/** Reads GitHub with the gh of the machines that run the agents. */
	gh?: true;
	/** The agents whose sessions it works with, of a plugin that does not take every one. */
	agents?: string;
	/** What else has to be there before it goes in. */
	needs?: string;
	/** What one has to know before it goes in, in a sentence: what it costs, whose name it uses, what has to be set first. */
	notice?: string;
	/** What one does once it is in, up to the first use. None, if it leaves nothing to do. */
	begin?: readonly string[];
	/** What the app asks before it goes in, each with what the plugin does with it. Those with the same share its line. */
	permissions?: Record<string, string>;
	/** Its part on the machines is one for Node.js, until 4rtofl/Gasho.Epic#1674. The others are wasm, which needs none. */
	node?: true;
	/** Its screen shows in the app, too. All that the pages say about the browser comes from this: see `browserOnly`. */
	inApp?: true;
	/** A theme that the app has without it, to be picked in its settings. Only Gasho in the browser needs the plugin. */
	builtIn?: true;
}

/** The letters that the app makes from a name (`monogram` of Gasho.GPUI): "GitHub Review" → "GR", "Git", "GitHub" → "GH", "カンバン" → "カ". */
export function monogram(name: string) {
	const [first = "", second] = name.split(" ");
	if (!/^[a-z]/i.test(first)) return first.slice(0, 1);
	if (second) return (first.slice(0, 1) + second.slice(0, 1)).toUpperCase();
	if (first.length <= 3) return first;
	const capitals = first.match(/[A-Z]/g) ?? [];
	return capitals.length >= 2 ? capitals.slice(0, 2).join("") : first.slice(0, 1).toUpperCase();
}

/** Its heading in docs/published-plugins.md. The themes share one. */
export const headingOf = ({ name, genre }: Plugin) =>
	genre === "テーマ" ? genre : name.toLowerCase().replaceAll(" ", "-");

/** The genres, as the app lists them. */
export const genres = ["連携", "作業の管理", "監視", "見た目", "開発ツール", "テーマ", "その他"];

/**
 * The catalog of 4rtofl/Gasho.Plugins, by genre. The names, the versions, the genres and the permissions are the
 * app's, and `npm run compare` finds them there. What this site says about the plugins is in src/locales/.
 */
const catalog = [
	{
		id: "github-implement",
		name: "GitHub Implement",
		version: "1.13.1",
		genre: "連携",
		does: "worktree の Issue と Pull request を読み、操作する",
		use: text("plugins-github-implement-use"),
		lead: text("plugins-github-implement-lead"),
		begin: [text("plugins-github-implement-step-tab")],
		gh: true,
		permissions: {
			"worktree を削除する": text("plugins-github-implement-may-remove"),
			"GitHub を読む": text("plugins-github-implement-may-read"),
			"GitHub に書き込む": text("plugins-github-implement-may-write"),
			コマンドを動かす: text("plugins-github-implement-may-run"),
		},
	},
	{
		id: "git",
		name: "Git",
		version: "1.2.0",
		genre: "連携",
		does: "リポジトリの開いている Issue と Pull request を読む",
		use: text("plugins-git-use"),
		lead: text("plugins-git-lead"),
		begin: [text("plugins-git-step-open")],
		gh: true,
	},
	{
		id: "github",
		name: "GitHub",
		version: "2.2.0",
		genre: "連携",
		does: "リポジトリの Actions・Projects・Packages を読む",
		use: text("plugins-github-use"),
		lead: text("plugins-github-lead"),
		begin: [text("plugins-github-step-open")],
		gh: true,
	},
	{
		id: "kanban",
		name: "カンバン",
		version: "1.4.0",
		genre: "作業の管理",
		does: "worktree と自分の Pull request を、列のボードに並べる",
		use: text("plugins-kanban-use"),
		lead: text("plugins-kanban-lead"),
		notice: text("plugins-kanban-notice"),
		begin: [text("plugins-kanban-step-repositories"), text("plugins-kanban-step-rules")],
		gh: true,
		permissions: {
			セッションに発言を送る: text("plugins-kanban-may-send"),
			セッションを起動する: text("plugins-kanban-may-launch"),
			コマンドを動かす: text("plugins-kanban-may-run"),
		},
	},
	{
		id: "github-review",
		name: "GitHub Review",
		version: "1.43.0",
		genre: "作業の管理",
		does: "レビューする Pull request の worktree とセッションを作る",
		use: text("plugins-github-review-use"),
		lead: text("plugins-github-review-lead"),
		notice: text("plugins-github-review-notice"),
		begin: [text("plugins-github-review-step-start")],
		gh: true,
		permissions: {
			セッションに発言を送る: text("plugins-github-review-may-sessions"),
			セッションを起動する: text("plugins-github-review-may-sessions"),
			セッションを削除する: text("plugins-github-review-may-sessions"),
			セッションの通知を受け取る: text("plugins-github-review-may-sessions"),
			"worktree を削除する": text("plugins-github-review-may-worktrees"),
			コマンドを動かす: text("plugins-github-review-may-worktrees"),
			リポジトリのファイルを読む: text("plugins-github-review-may-worktrees"),
			"GitHub を読む": text("plugins-github-review-may-read"),
		},
	},
	{
		id: "kaimami",
		name: "KAIMAMI",
		version: "1.2.0",
		genre: "監視",
		does: "作業中のセッションをフォークして、いまの様子を、会話に何も残さずに右のパネルに出す",
		use: text("plugins-kaimami-use"),
		lead: text("plugins-kaimami-lead"),
		begin: [text("plugins-kaimami-step-open"), text("plugins-kaimami-step-ask")],
		agents: text("plugins-kaimami-agents"),
		notice: text("plugins-kaimami-notice"),
		node: true,
	},
	{
		id: "session-list-rewind",
		name: "Session List Rewind",
		version: "1.1.0",
		genre: "見た目",
		does: "サイドバーにセッションを、リポジトリごとに分けて並べる",
		use: text("plugins-session-list-rewind-use"),
		lead: text("plugins-session-list-rewind-lead"),
	},
	{
		id: "remote-control-shell",
		name: "Remote Control Shell",
		version: "1.1.3",
		genre: "開発ツール",
		does: "セッションのフォルダーのターミナルを、パネルで開く",
		use: text("plugins-remote-control-shell-use"),
		lead: text("plugins-remote-control-shell-lead"),
		begin: [text("plugins-remote-control-shell-step-open")],
		permissions: {
			ターミナルを開く: text("plugins-remote-control-shell-may-open"),
		},
	},
	{
		id: "ok",
		name: "OK",
		version: "1.4.0",
		genre: "その他",
		does: "次に送りそうな指示をボタンで出し、押すだけで送る",
		use: text("plugins-ok-use"),
		lead: text("plugins-ok-lead"),
		begin: [text("plugins-ok-step-send")],
		agents: text("plugins-ok-agents"),
		notice: text("plugins-ok-notice"),
		permissions: {
			セッションに発言を送る: text("plugins-ok-may-send"),
			セッションの会話を読む: text("plugins-ok-may-read"),
			コマンドを動かす: text("plugins-ok-may-run"),
		},
	},
	{
		id: "word-meaning",
		name: "Word Meaning",
		version: "1.2.1",
		genre: "その他",
		does: "回答で選んだ語の意味を、前後の文に合わせて一言で出す",
		use: text("plugins-word-meaning-use"),
		lead: text("plugins-word-meaning-lead"),
		begin: [text("plugins-word-meaning-step-select")],
		needs: text("plugins-word-meaning-need-claude"),
		notice: text("plugins-word-meaning-notice"),
		permissions: {
			コマンドを動かす: text("plugins-word-meaning-may-run"),
		},
		inApp: true,
	},
	{
		id: "just-chat",
		name: "Just Chat",
		version: "1.3.0",
		genre: "その他",
		does: "フォルダーを選ばずに、Claude・GPT・Gemini とチャットする",
		use: text("plugins-just-chat-use"),
		lead: text("plugins-just-chat-lead"),
		begin: [text("plugins-just-chat-step-start")],
		needs: text("plugins-just-chat-need-login"),
		permissions: {
			セッションを起動する: text("plugins-just-chat-may-launch"),
			セッションに発言を送る: text("plugins-just-chat-may-send"),
			セッションを削除する: text("plugins-just-chat-may-end"),
		},
		inApp: true,
	},
	{
		id: "conversession",
		name: "Conversession",
		version: "1.1.1",
		genre: "その他",
		does: "複数の AI と人間が、制限時間つきで会議のように議論し、議事録まで作る",
		use: text("plugins-conversession-use"),
		lead: text("plugins-conversession-lead"),
		begin: [text("plugins-conversession-step-start")],
		needs: text("plugins-conversession-need-login"),
		notice: text("plugins-conversession-notice"),
		permissions: {
			コマンドを動かす: text("plugins-conversession-may-run"),
		},
	},
	{
		id: "ayu-dark",
		name: "ayu Dark",
		version: "1.0.4",
		genre: "テーマ",
		does: "画面を ayu の暗い配色にする",
		use: text("plugins-ayu-dark-use"),
		lead: text("plugins-ayu-dark-lead"),
		inApp: true,
		builtIn: true,
	},
	{
		id: "vscode-dark-2026",
		name: "VS Code Dark 2026",
		version: "1.0.4",
		genre: "テーマ",
		does: "画面を VS Code の Dark 2026 の配色にする",
		use: text("plugins-vscode-dark-2026-use"),
		lead: text("plugins-vscode-dark-2026-lead"),
		inApp: true,
		builtIn: true,
	},
] as const satisfies readonly Plugin[];
export type PluginId = (typeof catalog)[number]["id"];
export const plugins: (Plugin & { id: PluginId })[] = [...catalog];

/** The ones that show in the browser only, until 4rtofl/Gasho.Epic#1678. Without any, no page says where a plugin works. */
export const browserOnly = plugins.filter(({ inApp }) => !inApp);
/** The same for one written in TypeScript, as on /plugins/make/. That issue leaves it out: the app shows the ones in Rust. */
export const typescriptInApp: boolean = false;
