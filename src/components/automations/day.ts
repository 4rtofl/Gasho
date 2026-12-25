// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** One day of a made-up repository: what happens, and what the Reactions do of it. */
export const reactions = [
	{ id: "morning", emoji: "🔔", name: "朝のまとめ", when: "平日の 9:00", does: "オープン中の PR の状況をまとめる" },
	{
		id: "review",
		emoji: "👀",
		name: "レビュー対応",
		when: "Request changes が付いたとき",
		does: "指摘に対応して返信する",
	},
	{
		id: "checks",
		emoji: "🩹",
		name: "CI の修正",
		when: "PR の CI が失敗したとき",
		does: "原因を調べて修正し、push する",
	},
	{
		id: "asked",
		emoji: "🔍",
		name: "レビューの下読み",
		when: "レビューを依頼されたとき",
		does: "確認する点をまとめる",
	},
] as const;

interface Happening {
	/** Hours and minutes of the day. */
	at: string;
	what: string;
	/** Nothing, when it meets no Reaction's conditions. */
	starts?: (typeof reactions)[number]["id"];
	/** How long the session works. None is started without it. */
	minutes?: number;
	result?: string;
}
export const happenings: Happening[] = [
	{ at: "9:00", what: "平日の朝", starts: "morning", minutes: 3, result: "返信が必要な PR は 2 件" },
	{ at: "10:12", what: "#42 に Request changes", starts: "review", minutes: 5, result: "2 件の指摘に対応して返信" },
	{ at: "11:48", what: "#44 の CI が失敗", starts: "checks", minutes: 13, result: "型の不一致を修正して push" },
	{ at: "13:20", what: "#47 のレビュー依頼", starts: "asked", minutes: 6, result: "確認する点を 3 つに整理" },
	{ at: "14:32", what: "#42 が承認された" },
	{ at: "16:05", what: "#36 に Request changes", starts: "review", result: "worktree がないため起動せず" },
	{ at: "17:20", what: "#41 の CI が失敗", starts: "checks", minutes: 8, result: "リンク切れを修正" },
];

export const minutes = (at: string) => {
	const [hour = 0, minute = 0] = at.split(":").map(Number);
	return hour * 60 + minute;
};
export const clock = (at: number) => `${Math.floor(at / 60)}:${String(Math.floor(at % 60)).padStart(2, "0")}`;
/** The day on the page. */
export const start = minutes("8:30");
export const end = minutes("20:00");

/** The scenes of the figure: the parts of the day, and then the day as a whole. */
export const scenes = [
	{ name: "午前", from: start, to: minutes("12:00"), length: 5000 },
	{ name: "午後", from: minutes("12:00"), to: minutes("16:00"), length: 5600 },
	{ name: "夕方", from: minutes("16:00"), to: end, length: 5000 },
	{ name: "1 日の結果", from: end, to: end, length: 6000 },
];
