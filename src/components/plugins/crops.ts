// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

const files = import.meta.glob<{ default: (props: object) => unknown }>("./*/Crop.astro", { eager: true });

/** A part of the screen of each plugin, close up, by its id. */
export const crops = new Map(
	Object.entries(files).map(([path, { default: Crop }]) => [path.split("/")[1] ?? "", Crop]),
);
