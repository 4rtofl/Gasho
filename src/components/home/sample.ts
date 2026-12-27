// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { perLanguage } from "../../languages.ts";
import { text } from "../../texts.ts";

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

/** The sessions of the first repository, as the plugin Session List Rewind has them in the sidebar, in place of the worktrees. */
export const sessions = perLanguage(() => [
	{ name: text("sample-login-error"), branch: "fix/login-error", busy: false },
	{ name: text("sample-review"), branch: "fix/login-error", busy: false },
	{ name: text("sample-readme"), branch: "docs/readme", busy: true },
	{ name: text("sample-sign-up"), branch: "feat/sign-up", busy: true },
	{ name: text("sample-update-deps"), branch: "chore/update-deps", busy: true },
	{ name: text("sample-api-types"), branch: "refactor/api-types", busy: false },
]);

/** What starts sessions by itself. The introduction sets up the first one. */
export const reactions = perLanguage(() => [
	{ emoji: "👀", name: text("sample-review") },
	{ emoji: "🩹", name: text("sample-ci-fix") },
	{ emoji: "🔔", name: text("sample-morning") },
]);

/** How the app says that something was so many minutes ago, up to yesterday. */
export const ago = (minutes: number) => {
	if (minutes >= 24 * 60) return text("app-yesterday");
	if (minutes >= 60) return text("app-hours-ago", { count: Math.floor(minutes / 60) });
	return minutes > 0 ? text("app-minutes-ago", { count: minutes }) : text("app-just-now");
};
