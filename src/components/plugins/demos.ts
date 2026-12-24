// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

const files = import.meta.glob<{ default: (props: object) => unknown }>("./*/Demo.astro", { eager: true });

/** The film of each plugin, by its id. A plugin that has one has a page. */
export const demos = new Map(
	Object.entries(files).map(([path, { default: Demo }]) => [path.split("/")[1] ?? "", Demo]),
);
