// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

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
	{ id: "morning", from: start, to: minutes("12:00"), length: 5000 },
	{ id: "afternoon", from: minutes("12:00"), to: minutes("16:00"), length: 5600 },
	{ id: "evening", from: minutes("16:00"), to: end, length: 5000 },
	{ id: "whole", from: end, to: end, length: 6000 },
] as const;
