// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../texts.ts";
import { repositories } from "../home/sample.ts";

/** The made-up worktrees on the machines the figure of the top page has them on. */
const where: Record<string, string[]> = {
	"mac-mini": ["login-error", "readme"],
	"build-server": ["sign-up", "api-types", "update-deps", "og-image"],
	"gpu-server": ["top-page", "contact-form"],
};
const os: Record<string, string> = { "mac-mini": "macOS", "build-server": "Ubuntu", "gpu-server": "Ubuntu" };

export const machines = Object.entries(where).map(([name, on]) => ({
	name,
	os: os[name],
	/** As the app lists them: a repository has a heading for every machine it is on. */
	repositories: repositories
		.map((repository) => ({
			name: repository.name,
			worktrees: repository.worktrees.filter((worktree) => on.includes(worktree.name)),
		}))
		.filter(({ worktrees }) => worktrees.length > 0),
	count: on.length,
}));

/** The machine the Gasho server is on. */
export const server = "mac-mini";
export const viewers = [
	{ id: "macbook", name: text("sample-own-macbook") },
	{ id: "windows", name: text("sample-work-windows") },
] as const;

/** What is switched off in each scene of the figure. The first is there when the page opens. */
export const cases = [
	{ name: text("machines-case-closed"), asleep: [], closed: ["macbook"] },
	{ name: text("machines-case-open"), asleep: [], closed: [] },
	{ name: text("machines-case-gpu"), asleep: ["gpu-server"], closed: [] },
	{ name: text("machines-case-server"), asleep: [server], closed: [] },
] satisfies { name: string; asleep: string[]; closed: string[] }[];

/** Not broken at their hyphens. */
const names = (all: string[]) =>
	all.reduce((these, last) => text("machines-tell-names", { these, last })).replaceAll("-", "-\u2060");

/** What the reader sees when some of the machines sleep and some of the computers are closed. */
export function tell(asleep: string[], closed: string[]) {
	const awake = machines.filter(({ name }) => !asleep.includes(name));
	const work =
		awake.length === machines.length
			? text("machines-tell-all-work", {
					sessions: machines.reduce((sum, { count }) => sum + count, 0),
					machines: machines.length,
				})
			: awake.length === 0
				? text("machines-tell-none-work")
				: text("machines-tell-some-work", {
						asleep: names(asleep),
						awake: names(awake.map(({ name }) => name)),
					});
	const open = viewers.filter(({ id }) => !closed.includes(id));
	const seen = asleep.includes(server)
		? // Its name is not broken either.
			text("machines-tell-no-server", { server: names([server]) }).replace("Gasho ", "Gasho\u00a0")
		: open.length === 0
			? text("machines-tell-all-closed")
			: closed.length > 0
				? text("machines-tell-one-closed", {
						closed: viewers.find(({ id }) => closed.includes(id))?.name ?? "",
						open: open[0]?.name ?? "",
					})
				: asleep.length > 0
					? text("machines-tell-offline", { asleep: names(asleep) })
					: text("machines-tell-both-open");
	return work + seen;
}

/** Every choice of some of them, in their order. */
const some = (all: string[]) =>
	Array.from({ length: 2 ** all.length }, (_, choice) => all.filter((_, i) => choice & (1 << i)));
/** All that `tell` can say, by the names of what is off: "gpu-server windows". */
export const told = Object.fromEntries(
	some(machines.map(({ name }) => name)).flatMap((asleep) =>
		some(viewers.map(({ id }) => id)).map((closed) => [[...asleep, ...closed].join(" "), tell(asleep, closed)]),
	),
);
