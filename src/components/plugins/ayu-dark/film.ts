// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film } from "../../film/script.ts";

export const request = "種類も、必須にして";

export const { scenes, still, during } = film(
	[
		{
			name: "同じ画面が、紺に替わる",
			about: "「プラグイン」で有効にします。無効にすれば、標準に戻ります。",
			length: 9200,
			beats: [
				{ at: 0, moment: "plain" },
				{ at: 1700, moment: "shelf", press: "menu-プラグイン" },
				{ at: 2700, moment: "detail", press: "card" },
				{ at: 2800, look: { at: "detail", zoom: 1.45, phone: 1.05 } },
				{ at: 4200, moment: "changing", press: "install" },
				{ at: 4500, moment: "worn" },
				{ at: 5200, moment: "closed", press: "install-close" },
				{ at: 5300, look: {} },
				{ at: 6300, moment: "back", press: "worktree-contact-form" },
			],
		},
		{
			name: "次に押すものが、黄で分かる",
			about: "白かった送信のボタンが、ayu の黄になります。",
			length: 5800,
			beats: [
				{ at: 0, moment: "ready", look: { at: "composer", zoom: 1.8, phone: 1.05 } },
				{ at: 2400, moment: "asked", press: "send" },
				{ at: 3200, look: { over: 1200 } },
			],
		},
	],
	{ moment: "back" },
);
