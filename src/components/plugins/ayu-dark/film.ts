// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";

export const request = "種類も、必須にして";
const typed = typing(request, 70);

export const { scenes, still, during } = film(
	[
		{
			name: "同じ画面が、紺に替わる",
			about: "「プラグイン」で有効にします。無効にすれば、標準に戻ります。",
			length: 9000,
			beats: [
				{ at: 0, moment: "plain" },
				{ at: 1200, moment: "shelf", press: "menu-プラグイン" },
				{ at: 2400, moment: "detail", press: "card" },
				{ at: 2500, look: { at: "detail", zoom: 1.45, phone: 1.05 } },
				{ at: 4100, moment: "changing", press: "install" },
				{ at: 4500, moment: "worn" },
				{ at: 5700, moment: "closed", press: "install-close" },
				{ at: 5800, look: {} },
				{ at: 7000, moment: "back", press: "worktree-contact-form" },
			],
		},
		{
			name: "次に押すものが、黄で分かる",
			about: "書き始めると、送信のボタンが黄に変わります。",
			length: 5400 + typed,
			beats: [
				{ at: 0, moment: "ready", look: { at: "composer", zoom: 1.8, phone: 1.05 } },
				{ at: 1100, moment: "writing", press: "field" },
				{ at: 2900 + typed, moment: "asked", press: "send" },
			],
		},
	],
	{ moment: "back" },
);
