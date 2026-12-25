// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** What a session may do with a computer's screen, decided as gasho-daemon does (daemon/src/senju.rs, `decide`). */
export type Level = "view" | "operate";
export type Policy = "off" | "ask" | "view" | "operate";

/** Why a call is refused: the setting does not let it, or that was the answer. */
export type Refusal = "off" | "denied";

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
}

/** How long a call takes on the computer's screen, and a question is there before it is answered by itself, in ms. */
export const TAKES = 1150;
export const ANSWERED = 2400;

/** When the stop key is pressed to stop it and to go on, how long it is down, and how long one system is there, in ms. */
export const STOPS = 1900;
export const GOES_ON = 5200;
export const DOWN = 900;
export const STAYS = 7000;

/** What the script says as it goes on. The figure has it in `data-said` (Check.astro). */
export interface Said {
	/** The question of the app. */
	wants: Record<Level, string>;
	/** Over the pictures: a call that goes by the setting or by an answer, and one that is asked about. */
	free: string;
	granted: string;
	asks: Record<Level, string>;
	again: string;
	/** At the end: by how many of the calls were asked about, and where it was refused. */
	through: string[];
	off: string;
	denied: Record<Level, string>;
	/** Over the computer's screen, while nothing is done there. */
	locked: { asks: string; refused: string };
}

/** Whether a call goes, has to be asked about, or is refused. */
export function decide({ policy, granted, refused }: State, level: Level): "goes" | "asks" | Refusal {
	if (policy === "off") return "off";
	if (policy === "operate" || (policy === "view" && level === "view")) return "goes";
	if (granted === "operate" || granted === level) return "goes";
	return refused ? "denied" : "asks";
}
