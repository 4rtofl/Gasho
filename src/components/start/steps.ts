// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * The screens of the app, in their order. The visitor leaves each by pressing its lit button, or it goes on by itself:
 * all of them do while the figure plays (`stays`, in ms).
 */
export const screens = [
	// Long enough to read the page and press.
	{ id: "write", step: 0, stays: 9000 },
	{ id: "working", step: 0, goesOn: 2600 },
	{ id: "ask", step: 1, stays: 7000 },
	{ id: "testing", step: 1, goesOn: 2200 },
	{ id: "answer", step: 2, stays: 9000 },
	// The answer by itself, where the sidebar would cover it (on a phone); so are "built" and "done".
	{ id: "started", step: 2, goesOn: 2600 },
	{ id: "parallel", step: 2, goesOn: 1600 },
	{ id: "waits", step: 3, stays: 7000 },
	{ id: "question", step: 4, stays: 7000 },
	{ id: "picked", step: 4, stays: 1500 },
	{ id: "building", step: 4, goesOn: 2600 },
	{ id: "built", step: 4, goesOn: 2600 },
	{ id: "done", step: 5, stays: 6500 },
	{ id: "home", step: 6, stays: 8000 },
] as const;
export type Screen = (typeof screens)[number]["id"];
/** How long each of them is there, while the figure plays. */
export const times = screens.map((screen) => ("goesOn" in screen ? screen.goesOn : screen.stays));
