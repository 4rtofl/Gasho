// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import type { APIRoute } from "astro";
import ofl from "../../LICENSES/OFL-1.1.txt?raw";
import geist from "../../node_modules/@fontsource-variable/geist/LICENSE?raw";
import inter from "../../node_modules/@fontsource-variable/inter/LICENSE?raw";
import noto from "../../node_modules/@fontsource-variable/noto-sans-jp/LICENSE?raw";
import lucide from "../../node_modules/@lucide/astro/LICENSE?raw";

/** What others made and the site serves. Their licenses ask to go along with it. */
const parts = {
	"Geist (font)": geist,
	"Inter (font)": inter,
	"Noto Sans JP (font)": noto,
	"Lucide (icons)": lucide,
	"Noto Emoji (the folded hands)": `Copyright 2013 Google LLC\n\n${ofl}`,
};

export const GET: APIRoute = () =>
	new Response(
		[
			"Gasho and this site: Copyright 2026 4rtofl. Mozilla Public License 2.0, https://mozilla.org/MPL/2.0/",
			...Object.entries(parts).map(([name, license]) => `${"=".repeat(72)}\n${name}\n\n${license.trim()}`),
		].join("\n\n"),
	);
