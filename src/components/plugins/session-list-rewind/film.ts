// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "どの worktree か、探さなくていい",
			about: "タブの中にあった会話まで、左の一覧に並びます。",
			length: 9000,
			beats: [
				{ at: 0, moment: "api", look: { at: "left", zoom: 1.6, phone: 1 } },
				{ at: 1500, moment: "readme", press: "worktree-readme" },
				{ at: 3000, moment: "login", press: "worktree-login-error" },
				{ at: 5000, moment: "sessions" },
			],
		},
		{
			name: "畳んでも、返事待ちに気付ける",
			about: "会話を 1 回押すと開き、その場で答えられます。",
			length: 11600,
			beats: [
				{ at: 0, moment: "listed", look: { at: "left", zoom: 1.6, phone: 1 } },
				{ at: 1300, moment: "folded", press: "sample-app" },
				{ at: 3500, moment: "unfolded", press: "sample-app" },
				{ at: 5000, moment: "asked", press: "sign-up" },
				{ at: 5400, look: { at: ["sign-up", "permission"], zoom: 1.5, phone: 1, over: 1200 } },
				{ at: 8800, moment: "allowed", press: "allow" },
			],
		},
	],
	{ moment: "sessions", look: { at: "left", zoom: 1.3, phone: 1 } },
);
