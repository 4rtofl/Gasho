// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import css from "../../styles/app.css?raw";
import type { Colors } from "./themes.ts";

/** The app's own colors, as app.css has them. */
export const own = Object.fromEntries(
	[...css.matchAll(/--app-([\w-]+): (.+?);/g)].map(([, name, color]) => [name, color]),
) as Colors;

/** What puts a picture of the app in the colors of a theme. */
export const asStyle = (colors: Colors) =>
	Object.entries(colors)
		.map(([name, color]) => `--app-${name}: ${color}`)
		.join("; ");

/** From the app's own colors on the way to those of a theme, as far as --themed says. */
export const towards = (colors: Colors) =>
	asStyle(
		Object.fromEntries(
			Object.entries(colors).map(([name, color]) => [
				name,
				`color-mix(in srgb, ${own[name as keyof Colors]}, ${color} var(--themed))`,
			]),
		) as Colors,
	);
