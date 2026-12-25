// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** What a session may do with a computer's screen, decided as gasho-daemon does (daemon/src/senju.rs, `decide`). */
export type Level = "view" | "operate";
export type Policy = "off" | "ask" | "view" | "operate";

/** Why a call is refused: it has been stopped, the setting does not let it, or that was the answer. */
export type Refusal = "stopped" | "off" | "denied";

export const policies: Policy[] = ["off", "ask", "view", "operate"];

/** The calls of one check of the app. */
export type Call = "look" | "field" | "type" | "press" | "zoom";
export const calls: { id: Call; level: Level }[] = [
	{ id: "look", level: "view" },
	{ id: "field", level: "operate" },
	{ id: "type", level: "operate" },
	{ id: "press", level: "operate" },
	{ id: "zoom", level: "view" },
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

/** What the script says as it goes on. The figure has it in `data-said` (Check.astro). */
export interface Said {
	/** What has become of a call. */
	waits: string;
	done: string;
	refused: Record<Refusal, string>;
	/** The question of the app. */
	wants: Record<Level, string>;
	/** Over the pictures: a call that goes by the setting or by an answer, and one that is asked about. */
	free: string;
	granted: string;
	asks: Record<Level, string>;
	answer: string;
	again: string;
	/** At the end: by how many of the calls were asked about, and where it was refused. */
	through: string[];
	stopped: string;
	off: string;
	denied: Record<Level, string>;
}

/** Whether a call goes, has to be asked about, or is refused. */
export function decide({ policy, granted, refused, stopped }: State, level: Level): "goes" | "asks" | Refusal {
	if (stopped) return "stopped";
	if (policy === "off") return "off";
	if (policy === "operate" || (policy === "view" && level === "view")) return "goes";
	if (granted === "operate" || granted === level) return "goes";
	return refused ? "denied" : "asks";
}
