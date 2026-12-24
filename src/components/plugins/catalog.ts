// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** What a plugin's picture shows bright. Everything else of the window is dim. */
export interface Shows {
	/** Items in the sidebar's menu. */
	menu?: string;
	/** The sidebar's list, by session instead of by worktree. */
	sessions?: true;
	/** Tabs beside the worktree's sessions. */
	tabs?: string[];
	/** Buttons in the session's header, with their widths. */
	header?: [label: string, width: number][];
	panel?: "list" | "terminal" | "peek";
	/** In the answer: a word's meaning, or the next requests. */
	answer?: "meaning" | "requests";
	/** A page in place of the session. */
	page?: "board" | "review" | "meeting" | "chat";
	/** The colors of the whole window. */
	theme?: { paper: string; panel: string; border: string; text: string; soft: string; accent: string };
}

export interface Plugin {
	id: string;
	name: string;
	genre: string;
	does: string;
	/** What the app asks before it goes in. */
	permissions?: string[];
	/** Works in the app already. The others' screens show in the browser until 4rtofl/Gasho.Epic#1678. */
	inApp?: true;
	shows: Shows;
}

/** The catalog of 4rtofl/Gasho.Plugins, by genre. */
export const plugins: Plugin[] = [
	{
		id: "github-implement",
		name: "GitHub Implement",
		genre: "連携",
		does: "worktree の Issue と PR を、セッションの隣のタブで読み、返信やマージまで行う",
		permissions: ["worktree を削除する"],
		shows: { tabs: ["#12", "#42"] },
	},
	{
		id: "git",
		name: "Git",
		genre: "連携",
		does: "リポジトリの開いている Issue と PR を、セッションの横に出す",
		shows: {
			header: [
				["Issues", 38],
				["Pull requests", 68],
			],
			panel: "list",
		},
	},
	{
		id: "github",
		name: "GitHub",
		genre: "連携",
		does: "リポジトリの Actions・Projects・Packages を読む",
		shows: {
			header: [
				["Actions", 42],
				["Projects", 46],
			],
			panel: "list",
		},
	},
	{
		id: "kanban",
		name: "カンバン",
		genre: "作業の管理",
		does: "worktree と自分の PR を、次に動く人ごとの列に並べる",
		permissions: ["セッションに発言を送る", "セッションを起動する"],
		shows: { menu: "カンバン", page: "board" },
	},
	{
		id: "github-review",
		name: "GitHub Review",
		genre: "作業の管理",
		does: "レビューする PR を選ぶと、worktree とセッションを作って、レビューを任せる",
		permissions: ["セッションに発言を送る・起動する・削除する", "worktree を削除する", "通知を受け取る"],
		shows: { menu: "レビュー", page: "review" },
	},
	{
		id: "kaimami",
		name: "KAIMAMI",
		genre: "監視",
		does: "作業中のセッションに、会話に何も残さず、いまの様子を聞く",
		shows: { header: [["覗く", 32]], panel: "peek" },
	},
	{
		id: "session-list-rewind",
		name: "Session List Rewind",
		genre: "見た目",
		does: "サイドバーに、worktree の代わりにセッションを、リポジトリごとに並べる",
		shows: { sessions: true },
	},
	{
		id: "remote-control-shell",
		name: "Remote Control Shell",
		genre: "開発ツール",
		does: "セッションのフォルダーのターミナルを、会話の横で開く",
		permissions: ["ターミナルを開く"],
		shows: { header: [["シェル", 40]], panel: "terminal" },
	},
	{
		id: "ok",
		name: "OK",
		genre: "その他",
		does: "次に送りそうな指示を、回答の下にボタンで出す",
		permissions: ["セッションに発言を送る"],
		shows: { answer: "requests" },
	},
	{
		id: "word-meaning",
		name: "Word Meaning",
		genre: "その他",
		does: "回答で選んだ語の意味を、前後の文に合わせて一言で出す",
		permissions: ["コマンドを動かす（claude）"],
		inApp: true,
		shows: { answer: "meaning" },
	},
	{
		id: "just-chat",
		name: "Just Chat",
		genre: "その他",
		does: "フォルダーを選ばずに、Claude・GPT・Gemini とチャットする",
		permissions: ["セッションに発言を送る・起動する・削除する"],
		inApp: true,
		shows: { menu: "Chat", page: "chat" },
	},
	{
		id: "conversession",
		name: "Conversession",
		genre: "その他",
		does: "複数の AI と人が、制限時間つきで議論し、議事録まで作る",
		shows: { menu: "Conversession", page: "meeting" },
	},
	{
		id: "ayu-dark",
		name: "ayu Dark",
		genre: "テーマ",
		does: "画面を、ayu の暗い配色にする",
		inApp: true,
		shows: {
			theme: {
				paper: "#10141c",
				panel: "#0d1017",
				border: "#2a303c",
				text: "#c8c4ba",
				soft: "#5f6878",
				accent: "#e6b450",
			},
		},
	},
	{
		id: "vscode-dark-2026",
		name: "VS Code Dark 2026",
		genre: "テーマ",
		does: "画面を、VS Code の Dark 2026 の配色にする",
		inApp: true,
		shows: {
			theme: {
				paper: "#121314",
				panel: "#191a1b",
				border: "#333536",
				text: "#bbbebf",
				soft: "#6a6a6a",
				accent: "#297aa0",
			},
		},
	},
];
