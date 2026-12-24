// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { film, typing } from "../../film/script.ts";

/** What gets typed, and how long a letter takes, in ms. */
export const button = `
    {
      id: "changes",
      label: "変更",
      icon: FileDiff,
      panel: { id: "changes" },
    },`;
export const count = `{\`未コミットの変更 \${data?.length ?? 0} 件\`}`;
export const LETTER = 34;
const typed = button.replace(/\s+/g, " ").length * LETTER;
const counted = typing(count, LETTER);

export const { scenes, still, during } = film(
	[
		{
			name: "書いて保存すると、画面に出る",
			about: "セッションのヘッダーに、「変更」のボタンを足します。",
			length: 9900 + typed,
			beats: [
				{ at: 0, moment: "empty" },
				{ at: 100, look: { at: "code", zoom: 1.6, phone: 1.05 } },
				{ at: 1300, moment: "typing" },
				{ at: 1700 + typed, moment: "saved" },
				{ at: 1800 + typed, look: {} },
				{ at: 2500 + typed, moment: "built" },
				{ at: 3300 + typed, look: { at: "result", zoom: 1.7, phone: 1.05 } },
				{ at: 4400 + typed, moment: "shown" },
				{ at: 6500 + typed, moment: "opened", press: "changes" },
			],
		},
		{
			name: "直すと、開いたまま入れ替わる",
			about: "画面を読み直さなくても、いま開いているパネルが新しくなります。",
			length: 8200 + counted,
			beats: [
				{ at: 0, moment: "again" },
				{ at: 100, look: { at: "line", zoom: 1.6, phone: 1.05 } },
				{ at: 1500, moment: "counting" },
				{ at: 1900 + counted, moment: "resaved" },
				{ at: 2000 + counted, look: {} },
				{ at: 2700 + counted, moment: "rebuilt" },
				{ at: 3500 + counted, look: { at: "result", zoom: 1.7, phone: 1.05 } },
				{ at: 4600 + counted, moment: "swapped" },
			],
		},
	],
	{ moment: "opened" },
);
