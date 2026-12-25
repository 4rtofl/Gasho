// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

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
	{ id: "macbook", name: "自分の MacBook" },
	{ id: "windows", name: "会社の Windows" },
] as const;

/** What is switched off in each scene of the figure. The first is there when the page opens. */
export const cases = [
	{ name: "自分の MacBook を閉じる", asleep: [], closed: ["macbook"] },
	{ name: "2 台のパソコンで開く", asleep: [], closed: [] },
	{ name: "gpu-server がスリープする", asleep: ["gpu-server"], closed: [] },
	{ name: "mac-mini がスリープする", asleep: [server], closed: [] },
] satisfies { name: string; asleep: string[]; closed: string[] }[];

/** Not broken at their hyphens. */
const names = (all: string[]) => all.join(" と ").replaceAll("-", "-\u2060");

/** What the reader sees when some of the machines sleep and some of the computers are closed. */
export function tell(asleep: string[], closed: string[]) {
	const awake = machines.filter(({ name }) => !asleep.includes(name));
	const work =
		awake.length === machines.length
			? `${machines.reduce((sum, { count }) => sum + count, 0)} 個のセッションが ${machines.length} 台のマシンで動いています。`
			: awake.length === 0
				? "すべてのマシンの作業が止まっています。"
				: `${names(asleep)} の作業は止まり、${names(awake.map(({ name }) => name))} の作業は続いています。`;
	const open = viewers.filter(({ id }) => !closed.includes(id));
	const seen = asleep.includes(server)
		? `Gasho\u00a0サーバーが ${names([server])} で動いているため、アプリからは様子を見られません。`
		: open.length === 0
			? "アプリを閉じている間も作業は続き、次に開いたときに回答と確認が表示されます。"
			: closed.length > 0
				? `${viewers.find(({ id }) => closed.includes(id))?.name} を閉じても、${open[0]?.name} から同じ一覧を開いて指示を送れます。`
				: asleep.length > 0
					? `一覧に「オフライン」と表示され、${names(asleep)} には指示を送れません。`
					: "どちらのパソコンにも同じ一覧が表示されます。片方で確認に答えると、もう片方の画面からも消えます。";
	return work + seen;
}
