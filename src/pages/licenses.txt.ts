// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import type { APIRoute } from "astro";
import ccBy from "../../LICENSES/CC-BY-4.0.txt?raw";
import instrument from "../../node_modules/@fontsource/instrument-serif/LICENSE?raw";
import jetbrains from "../../node_modules/@fontsource/jetbrains-mono/LICENSE?raw";
import zen from "../../node_modules/@fontsource/zen-old-mincho/LICENSE?raw";
import geist from "../../node_modules/@fontsource-variable/geist/LICENSE?raw";
import geistMono from "../../node_modules/@fontsource-variable/geist-mono/LICENSE?raw";
import inter from "../../node_modules/@fontsource-variable/inter/LICENSE?raw";
import noto from "../../node_modules/@fontsource-variable/noto-sans-jp/LICENSE?raw";
import lucide from "../../node_modules/@lucide/astro/LICENSE?raw";
import lenis from "../../node_modules/lenis/LICENSE?raw";
import three from "../../node_modules/three/LICENSE?raw";

/** What others made and the site serves. Their licenses ask to go along with it. */
const parts = {
	"Geist (font)": geist,
	"Geist Mono (font)": geistMono,
	"Inter (font)": inter,
	"Noto Sans JP (font)": noto,
	"Instrument Serif (font)": instrument,
	"JetBrains Mono (font)": jetbrains,
	"Zen Old Mincho (font)": zen,
	"Lucide (icons)": lucide,
	"three.js": three,
	Lenis: lenis,
	"Twemoji (the folded hands)": [
		"Copyright 2019 Twitter, Inc and other contributors. https://github.com/twitter/twemoji",
		"Creative Commons Attribution 4.0 International (CC BY 4.0), https://creativecommons.org/licenses/by/4.0/",
		"Changed from the original: the left and the right hand are in groups of their own, with a margin around them. The images of the site have the hands too.",
		ccBy,
	].join("\n\n"),
};

export const GET: APIRoute = () =>
	new Response(
		[
			"Gasho and this site: Copyright 2026 4rtofl. Mozilla Public License 2.0, https://mozilla.org/MPL/2.0/",
			...Object.entries(parts).map(([name, license]) => `${"=".repeat(72)}\n${name}\n\n${license.trim()}`),
		].join("\n\n"),
	);
