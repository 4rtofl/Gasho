// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

const files = import.meta.glob<{ default: (props: object) => unknown }>("./*/More.astro", { eager: true });

/** What only that plugin has to say, below its film, by its id. */
export const mores = new Map(
	Object.entries(files).map(([path, { default: More }]) => [path.split("/")[1] ?? "", More]),
);
