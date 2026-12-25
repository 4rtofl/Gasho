// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** What a session may do with a computer's screen, decided as gasho-daemon does (daemon/src/senju.rs, `decide`). */
export type Level = "view" | "operate";
export type Policy = "off" | "ask" | "view" | "operate";

export const policies: { id: Policy; name: string; about: string }[] = [
	{ id: "off", name: "使わせない", about: "確認も表示されません" },
	{ id: "ask", name: "毎回聞く", about: "見るときも操作するときも、確認が表示されます" },
	{ id: "view", name: "見るのは聞かない", about: "操作するときだけ、確認が表示されます" },
	{ id: "operate", name: "聞かずに操作させる", about: "見るときも操作するときも、確認は表示されません" },
];

/** The calls of one check of the app, in the words of Gasho's record of them. Places are in the picture's pixels. */
export const calls: { level: Level; does: string; about: string }[] = [
	{ level: "view", does: "撮る", about: "現在の画面を見る" },
	{ level: "operate", does: "押す (440, 273)", about: "パスワードの欄を選ぶ" },
	{ level: "operate", does: "打つ「wrong」", about: "間違ったパスワードを入力する" },
	{ level: "operate", does: "押す (440, 375)", about: "「ログイン」を押す" },
	{ level: "view", does: "拡大 (240, 300) 400x30", about: "表示されたメッセージを読む" },
];

export interface State {
	policy: Policy;
	granted?: Level | undefined;
	refused: boolean;
	stopped: boolean;
}

/** How long a call takes on the computer's screen, and a question is there before it is answered by itself, in ms. */
export const TAKES = 1150;
export const ANSWERED = 2400;

export const words: Record<Level, string> = { view: "見る", operate: "操作する" };

/** Whether a call goes, has to be asked about, or is refused, with why when it is not the answer. */
export function decide({ policy, granted, refused, stopped }: State, level: Level): "goes" | "asks" | { why: string } {
	if (stopped) return { why: "停止中" };
	if (policy === "off") return { why: "使わせない設定" };
	if (policy === "operate" || (policy === "view" && level === "view")) return "goes";
	if (granted === "operate" || granted === level) return "goes";
	return refused ? { why: "" } : "asks";
}
