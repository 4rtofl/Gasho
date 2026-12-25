// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { type CollectionEntry, getCollection } from "astro:content";
import { type Author, authors } from "../../authors.ts";
import { text } from "../../texts.ts";

export type Release = CollectionEntry<"changelog">["data"];

/** Before 1.0 the server and the daemon had their own numbers. */
const parts = () => [
	{ prefix: "v" },
	{
		prefix: "hub-v",
		id: "hub",
		name: text("changelog-hub"),
		note: text("changelog-hub-note"),
	},
	{ prefix: "daemon-v", id: "daemon", name: text("changelog-daemon") },
];

export type Row =
	| { kind: "part"; id: string; name: string; note?: string | undefined }
	| { kind: "day"; date: Date; versions: number; major: boolean }
	| { kind: "release"; id: string; version: string; release: Release; by: Author[] };

const newestFirst = new Intl.Collator("en", { numeric: true });

/** What the page lists, from the top: the newest version first, under the day it came out. */
export async function changelog(): Promise<Row[]> {
	const entries = (await getCollection("changelog")).sort((a, b) => newestFirst.compare(b.id, a.id));
	const unknown = entries.find(({ id }) => !/^(hub-|daemon-)?v\d+\.\d+$/.test(id));
	if (unknown) throw new Error(`src/data/changelog.yaml: ${unknown.id} is not a version like v1.122`);
	const rows: Row[] = [];
	for (const { prefix, id, name, note } of parts()) {
		if (id && name) rows.push({ kind: "part", id, name, note });
		const days = Map.groupBy(
			entries.filter((entry) => entry.id.startsWith(prefix)),
			(entry) => entry.data.date.getTime(),
		);
		for (const [day, releases] of days) {
			rows.push({
				kind: "day",
				date: new Date(day),
				versions: releases.length,
				major: releases.some(({ data }) => data.major),
			});
			for (const { id, data } of releases) {
				const { added = [], fixed = [], internal } = data;
				const makers = [...added, ...fixed, ...(internal ? [internal] : [])].flatMap(({ by }) => by);
				const by = authors.filter((author) => makers.includes(author));
				rows.push({ kind: "release", id, version: id.slice(prefix.length), release: data, by });
			}
		}
	}
	return rows;
}
