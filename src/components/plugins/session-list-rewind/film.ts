// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const { scenes, still, during } = film(
	[
		{
			name: "2 回選んでいた会話を、1 回で開く",
			about: "タブの中にあった会話まで、左の一覧に並びます。",
			length: 9800,
			beats: [
				{ at: 0, moment: "api", look: { at: "left", zoom: 1.6, phone: 1 } },
				{ at: 1500, moment: "other", press: "worktree-login-error" },
				{ at: 3000, moment: "login", press: "tab-login" },
				{ at: 4800, moment: "sessions" },
				{ at: 7600, moment: "one", press: "test" },
			],
		},
		{
			name: "畳んでも、返事待ちに気付ける",
			about: "会話を 1 回押すと開き、その場で答えられます。",
			length: 12800,
			beats: [
				{ at: 0, moment: "listed", look: { at: "left", zoom: 1.6, phone: 1 } },
				{ at: 1300, moment: "folded", press: "sample-app" },
				{ at: 3500, moment: "unfolded", press: "sample-app" },
				{ at: 5000, moment: "asked", press: "sign-up" },
				{ at: 5400, look: { at: ["sign-up", "permission"], zoom: 1.5, phone: 1, over: 1200 } },
				{ at: 8800, moment: "allowed", press: "allow" },
				{ at: 10400, moment: "resumed" },
			],
		},
	],
	{ moment: "sessions", look: { at: "left", zoom: 1.3, phone: 1 } },
);
