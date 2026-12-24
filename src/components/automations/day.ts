// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** One day of a made-up repository: what happens, and what the Reactions do of it. */
export const reactions = [
	{ id: "morning", emoji: "🔔", name: "朝のまとめ", when: "平日の 9:00 に", does: "開いている PR の状況をまとめる" },
	{
		id: "review",
		emoji: "👀",
		name: "レビューの返事",
		when: "PR に変更の要求が付いたら",
		does: "指摘を直して、返事をする",
	},
	{ id: "checks", emoji: "🩹", name: "CI を直す", when: "PR の CI が落ちたら", does: "原因を調べて直し、push する" },
	{ id: "asked", emoji: "🔍", name: "レビューの下読み", when: "レビューを頼まれたら", does: "見る所をまとめる" },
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
	{ at: "9:00", what: "平日の朝", starts: "morning", minutes: 3, result: "返事が要る PR は 2 件" },
	{ at: "9:41", what: "#41 の CI が通った" },
	{ at: "10:12", what: "#42 に変更の要求", starts: "review", minutes: 5, result: "指摘の 2 件を直して、返事をした" },
	{ at: "11:48", what: "#44 の CI が落ちた", starts: "checks", minutes: 13, result: "型の食い違いを直して、push した" },
	{ at: "13:20", what: "#47 のレビューの依頼", starts: "asked", minutes: 6, result: "見る所を 3 つにまとめた" },
	{ at: "14:32", what: "#42 が承認された" },
	{ at: "15:40", what: "#36 に変更の要求", starts: "review", result: "worktree が無いので見送った" },
	{ at: "18:52", what: "#41 の CI が落ちた", starts: "checks", minutes: 8, result: "リンク切れを直して、push した" },
];

export const minutes = (at: string) => {
	const [hour = 0, minute = 0] = at.split(":").map(Number);
	return hour * 60 + minute;
};
export const clock = (at: number) => `${Math.floor(at / 60)}:${String(Math.floor(at % 60)).padStart(2, "0")}`;
/** The day on the page. */
export const start = minutes("8:30");
export const end = minutes("20:00");
