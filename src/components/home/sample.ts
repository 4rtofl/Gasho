// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

// A script of the page on machines takes the worktrees from here into the browser, where texts.ts cannot run.
const { text } = import.meta.env.SSR ? await import("../../texts.ts") : { text: () => "" };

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
	{ emoji: "👀", name: text("sample-review") },
	{ emoji: "🩹", name: text("sample-ci-fix") },
	{ emoji: "🔔", name: text("sample-morning") },
] as const;

/** How the app says that something was so many minutes ago, up to yesterday. */
export const ago = (minutes: number) => {
	if (minutes >= 24 * 60) return text("app-yesterday");
	if (minutes >= 60) return text("app-hours-ago", { count: Math.floor(minutes / 60) });
	return minutes > 0 ? text("app-minutes-ago", { count: minutes }) : text("app-now");
};
