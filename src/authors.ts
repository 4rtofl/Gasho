// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** Who makes Gasho, by their names on GitHub. */
export const authors = ["4rna-y", "totosuki", "yu1sh"] as const;

export type Author = (typeof authors)[number];
