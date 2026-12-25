// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * `npm run unlisted`: prints the changes that are in the releases of Gasho and not in src/data/changelog.yaml, by the
 * version they came out in. One is there when the refs of that version, or of a later one, have its Issue or its pull
 * request. `npm run unlisted 1.120` starts from that version. It only reads GitHub, as GH_TOKEN or `gh` may.
 */

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

/** Before this version, most changes to the plugins are not in the change log. */
const [from = "1.129"] = process.argv.slice(2);

function stop(why: string): never {
	console.log(why);
	process.exit(1);
}
if (!/^\d+\.\d+$/.test(from)) stop("調べ始めるバージョンは、npm run unlisted 1.120 のように書きます");

function login() {
	try {
		return execFileSync("gh", ["auth", "token"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
	} catch {
		return "";
	}
}
const token =
	process.env.GH_TOKEN ||
	login() ||
	stop("GitHub CLI（gh）をインストールして gh auth login を実行するか、GH_TOKEN にトークンを設定してください");

async function ask<T>(query: string): Promise<T> {
	const response = await fetch("https://api.github.com/graphql", {
		method: "POST",
		headers: { authorization: `Bearer ${token}` },
		body: JSON.stringify({ query }),
	}).catch(() => stop("GitHub につながりません。ネットワークにつないで、もう一度実行してください"));
	if (response.status === 401)
		stop("GitHub のトークンが無効です。gh auth login を実行するか、GH_TOKEN を設定し直してください");
	if (!response.ok) stop(`GitHub が ${response.status} を返しました。しばらく待って、もう一度実行してください`);
	const { data, errors } = (await response.json()) as { data: T; errors?: { message: string }[] };
	if (errors) stop(`GitHub から読めませんでした（${errors[0]?.message}）`);
	return data;
}

const { compare } = new Intl.Collator("en", { numeric: true });

interface Release {
	tagName: string;
	publishedAt: string;
	isDraft: boolean;
	description: string;
	tagCommit: { committedDate: string };
}
const version = ({ tagName }: Release) => /-v(\d+\.\d+)\.\d+$/.exec(tagName)?.[1] ?? "";

/** The published releases of a repository, back to the first one that is not wanted. */
async function releases(repository: string, wanted: (release: Release) => boolean) {
	const all: Release[] = [];
	let after: string | null = null;
	do {
		type Page = { nodes: Release[]; pageInfo: { hasNextPage: boolean; endCursor: string } };
		const page: { repository: { releases: Page } } = await ask(
			`{ repository(owner: "4rtofl", name: "Gasho.${repository}") {
				releases(first: 100, after: ${JSON.stringify(after)}, orderBy: { field: CREATED_AT, direction: DESC }) {
					pageInfo { hasNextPage endCursor }
					nodes { tagName publishedAt isDraft description tagCommit { committedDate } }
				}
			} }`,
		);
		const { nodes, pageInfo } = page.repository.releases;
		const published = nodes.filter(({ isDraft }) => !isDraft);
		all.push(...published.filter(wanted));
		after = pageInfo.hasNextPage && published.every(wanted) ? pageInfo.endCursor : null;
	} while (after);
	return all;
}

/** A pull request as the refs write it, `GPUI#25`, with the version it came out in. */
interface Change {
	in: string;
	ref: string;
	title: string;
}
const changes: Change[] = [];
/** The versions, with when the first release of each came out. */
const versions = new Map<string, string>();
const unread: string[] = [];

const [daemon = [], ...others] = await Promise.all(
	["Daemon", "Hub", "Web", "GPUI", "Senju", "Installer"].map(async (repository) => {
		const all = await releases(repository, (release) => compare(version(release), from) >= 0);
		for (const release of all) {
			const merged = release.description.split(/^## /m).find((part) => part.startsWith("マージした PR"));
			if (!merged) unread.push(release.tagName);
			for (const [, number, title = ""] of merged?.matchAll(/^- #(\d+) (.+)$/gm) ?? [])
				changes.push({ in: version(release), ref: `${repository}#${number}`, title });
		}
		return all;
	}),
);
for (const release of [daemon, ...others].flat()) {
	const first = versions.get(version(release));
	if (!first || release.publishedAt < first) versions.set(version(release), release.publishedAt);
}

// A plugin has a number of its own, so its changes are of the version that gasho-daemon, which runs it, had by then.
// Its releases do not say what is in them: that is what changed in its folder since the release before.
const versionAt = (date: string) =>
	daemon
		.filter(({ publishedAt }) => publishedAt <= date)
		.map(version)
		.sort(compare)
		.at(-1);
const plugins = Object.entries(
	Object.groupBy(await releases("Plugins", () => true), ({ tagName }) => tagName.replace(/-v[\d.]+$/, "")),
).filter(([, all = []]) => all.some(({ publishedAt }) => versionAt(publishedAt)));
if (plugins.length > 0) {
	type History = {
		nodes: { committedDate: string; associatedPullRequests: { nodes: { number: number; title: string }[] } }[];
	};
	const { repository } = await ask<{ repository: { object: Record<string, History> } }>(
		`{ repository(owner: "4rtofl", name: "Gasho.Plugins") { object(expression: "HEAD") { ... on Commit {
			${plugins.map(
				([folder], index) => `p${index}: history(first: 100, path: ${JSON.stringify(folder)}) {
				nodes { committedDate associatedPullRequests(first: 1) { nodes { number title } } }
			}`,
			)}
		} } } }`,
	);
	for (const [index, [, all = []]] of plugins.entries()) {
		const oldestFirst = all.toSorted((a, b) => compare(a.tagName, b.tagName));
		for (const { committedDate, associatedPullRequests } of repository.object[`p${index}`]?.nodes ?? []) {
			const release = oldestFirst.find(({ tagCommit }) => tagCommit.committedDate >= committedDate);
			const at = release && versionAt(release.publishedAt);
			if (!at) continue;
			for (const { number, title } of associatedPullRequests.nodes)
				changes.push({ in: at, ref: `Plugins#${number}`, title });
		}
	}
}

/** The versions in the change log, and the newest one that has each of the refs. */
const written = new Set<string>();
const listed = new Map<string, string>();
let current = "";
for (const line of readFileSync(new URL("data/changelog.yaml", import.meta.url), "utf8").split("\n")) {
	current = /^v([\d.]+):/.exec(line)?.[1] ?? current;
	written.add(current);
	for (const ref of /^ +refs: \[(.+)\]/.exec(line)?.[1]?.split(/, */) ?? [])
		if (compare(listed.get(ref) ?? "", current) < 0) listed.set(ref, current);
}

const unlisted = [...new Map(changes.map((change) => [change.ref, change])).values()].filter((change) => {
	const issues = [...change.title.matchAll(/4rtofl\/Gasho\.Epic#(\d+)/g)].map(([, number = ""]) => number);
	return ![change.ref, ...issues].some((ref) => compare(listed.get(ref) ?? "", change.in) >= 0);
});
const authors =
	unlisted.length > 0
		? await ask<Record<string, { pullRequest: { author: { login: string } | null } }>>(
				`{ ${unlisted.map(({ ref }, index) => {
					const [repository, number] = ref.split("#");
					return `c${index}: repository(owner: "4rtofl", name: "Gasho.${repository}") {
						pullRequest(number: ${number}) { author { login } }
					}`;
				})} }`,
			)
		: {};
const lines = unlisted.map(({ in: at, ref, title }, index) => {
	const by = authors[`c${index}`]?.pullRequest.author?.login ?? "作成者は不明";
	return { at, text: `  ${ref}（${by}）${title}` };
});

for (const [at, date] of [...versions].sort(([a], [b]) => compare(b, a))) {
	const here = lines.filter((line) => line.at === at);
	if (here.length === 0 && written.has(at)) continue;
	const day = new Date(date).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
	console.log(`${at}（${day} に公開${written.has(at) ? "" : "。Change log にまだない"}）`);
	console.log(`${here.map(({ text }) => `${text}\n`).join("")}`);
}
if (unread.length > 0) console.log(`PR の一覧を読めなかったリリース：${unread.join("・")}\n`);
console.log(`${from} からのリリースで、Change log にない変更 ${unlisted.length}`);
if (unlisted.length + unread.length > 0 || [...versions.keys()].some((at) => !written.has(at))) process.exitCode = 1;
