// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { type CollectionEntry, getEntry } from "astro:content";
import { docFile, has, language, written } from "../../languages.ts";
import { text } from "../../texts.ts";

/** The files of docs/, in the order of the list. The first is at /docs/. */
const groups = () => [
	{ name: text("docs-group-begin"), files: ["getting-started", "terminal"] },
	{
		name: text("docs-group-use"),
		files: ["usage", "automations", "plugins", "published-plugins", "screen", "iphone", "agents"],
	},
	{ name: text("docs-group-manage"), files: ["hub-setup", "daemon-setup", "troubleshooting", "cli", "uninstall"] },
	{ name: text("docs-group-develop"), files: ["spec", "development"] },
];

export interface Doc {
	/** Its name in docs/, which is the same in every language. */
	file: string;
	entry: CollectionEntry<"docs">;
	/** The language that it is in: Japanese, where the one of the page does not have it. */
	id: string;
	title: string;
	/** The first paragraph, without its marks. */
	about: string;
	/** What a search result has of the page: `about`, or, where that is too long for it, the comment under it. */
	description: string;
	/** Its address after /docs/, and none for the first. */
	path: string | undefined;
	href: string;
}

async function read(file: string): Promise<Doc> {
	const path = file === groups()[0]?.files[0] ? undefined : file;
	const id = has(language().id, `/docs/${file}/`) ? language().id : written;
	const entry = await getEntry("docs", docFile(id, file));
	const [, title, about] = /^# (.+)\n\n(.+)$/m.exec(entry?.body ?? "") ?? [];
	if (!entry || !title || !about) throw new Error(`${docFile(id, file)} has no heading with a paragraph under it`);
	const plain = about.replace(/\[(.+?)\]\(.+?\)/g, "$1").replaceAll("`", "");
	return {
		file,
		entry,
		id,
		title,
		about: plain,
		description: /^<!-- description: (.+) -->$/m.exec(entry.body ?? "")?.[1] ?? plain,
		path,
		href: path ? `/docs/${path}/` : "/docs/",
	};
}

export const docs = () =>
	Promise.all(groups().map(async ({ name, files }) => ({ name, docs: await Promise.all(files.map(read)) })));
