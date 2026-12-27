// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { type CollectionEntry, getCollection, getEntry } from "astro:content";
import { type Author, authors } from "../../authors.ts";
import { places } from "../../content.config.ts";
import { language, written } from "../../languages.ts";
import { text } from "../../texts.ts";

type Written = CollectionEntry<"changelog">["data"];
/** What a version says, and the language that it says it in: Japanese, until it is translated. */
export interface Said {
	text: string;
	id: string;
}
export interface Change extends Omit<NonNullable<Written["added"]>[number], "text" | "in"> {
	says: Said;
	/** Where it is seen, by the names that the language has for them. */
	in: string[];
}
export interface Release extends Omit<Written, "summary" | "added" | "fixed"> {
	summary: Said;
	added: Change[];
	fixed: Change[];
}

/** A version in the language of the page. */
async function reader() {
	const { id } = language();
	const own = id === written ? undefined : (await getEntry("changes", id))?.data;
	const say = (japanese: string, all: Record<string, string> = {}): Said => {
		const there = all[japanese];
		return there ? { text: there, id } : { text: japanese, id: written };
	};
	const change = ({ text: japanese, in: at = [], ...rest }: NonNullable<Written["added"]>[number]): Change => ({
		...rest,
		says: say(japanese, own?.changes),
		in: at.map((place) => {
			const name = places[place];
			return name ? text(name) : place;
		}),
	});
	return ({ summary, added = [], fixed = [], ...rest }: Written): Release => ({
		...rest,
		summary: say(summary, own?.summaries),
		added: added.map(change),
		fixed: fixed.map(change),
	});
}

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
	const read = await reader();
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
				rows.push({ kind: "release", id, version: id.slice(prefix.length), release: read(data), by });
			}
		}
	}
	return rows;
}
