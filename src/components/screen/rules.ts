// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** What a session may do with a computer's screen, decided as gasho-daemon does (daemon/src/senju.rs, `decide`). */
export type Level = "view" | "operate";
export type Policy = "off" | "ask" | "view" | "operate";

export const policies: { id: Policy; name: string; about: string }[] = [
	{ id: "off", name: "使わせない", about: "聞きもしません" },
	{ id: "ask", name: "毎回聞く", about: "許すまで、見るのも操作するのも、聞きます" },
	{ id: "view", name: "見るのは聞かない", about: "操作するときは聞きます" },
	{ id: "operate", name: "聞かずに操作させる", about: "見るのも操作するのも、聞きません" },
];

/** The calls of one check of the app, in the words of Gasho's record of them. Places are in the picture's pixels. */
export const calls: { level: Level; does: string; about: string }[] = [
	{ level: "view", does: "撮る", about: "いまの画面を見る" },
	{ level: "operate", does: "押す (440, 273)", about: "パスワードの欄を選ぶ" },
	{ level: "operate", does: "打つ「wrong」", about: "違うパスワードを入れる" },
	{ level: "operate", does: "押す (440, 375)", about: "「ログイン」を押す" },
	{ level: "view", does: "拡大 (240, 300) 400x30", about: "出た文を読む" },
];

export interface State {
	policy: Policy;
	granted?: Level | undefined;
	refused: boolean;
	stopped: boolean;
}

export const words: Record<Level, string> = { view: "見る", operate: "操作する" };

/** Whether a call goes, has to be asked about, or is refused, with why when it is not the answer. */
export function decide({ policy, granted, refused, stopped }: State, level: Level): "goes" | "asks" | { why: string } {
	if (stopped) return { why: "止まっている" };
	if (policy === "off") return { why: "使わせない設定" };
	if (policy === "operate" || (policy === "view" && level === "view")) return "goes";
	if (granted === "operate" || granted === level) return "goes";
	return refused ? { why: "" } : "asks";
}
