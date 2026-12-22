// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** The made-up work that every picture on the page shows, so that they tell one story. */
export const repositories = [
	{
		name: "sample-app",
		worktrees: [
			{ name: "login-error", busy: true },
			{ name: "readme", busy: true },
			{ name: "sign-up", busy: true },
			{ name: "api-types", busy: false },
			{ name: "update-deps", busy: true },
		],
	},
	{
		name: "sample-site",
		worktrees: [
			{ name: "og-image", busy: false },
			{ name: "top-page", busy: true },
			{ name: "contact-form", busy: false },
		],
	},
];

export const worktrees = repositories.flatMap((repository) => repository.worktrees);

/** What starts sessions by itself. The introduction sets up the first one. */
export const reactions = [
	{ emoji: "👀", name: "レビューの返事" },
	{ emoji: "🩹", name: "CI を直す" },
	{ emoji: "🔔", name: "朝のまとめ" },
] as const;
