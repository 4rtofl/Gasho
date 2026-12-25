// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { type CollectionEntry, getEntry } from "astro:content";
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
	entry: CollectionEntry<"docs">;
	title: string;
	/** The first paragraph, without its marks. */
	about: string;
	/** Its address after /docs/, and none for the first. */
	path: string | undefined;
	href: string;
}

async function read(file: string): Promise<Doc> {
	const entry = await getEntry("docs", file);
	const [, title, about] = /^# (.+)\n\n(.+)$/m.exec(entry?.body ?? "") ?? [];
	if (!entry || !title || !about) throw new Error(`docs/${file}.md has no heading with a paragraph under it`);
	const path = file === groups()[0]?.files[0] ? undefined : file;
	return {
		entry,
		title,
		about: about.replace(/\[(.+?)\]\(.+?\)/g, "$1").replaceAll("`", ""),
		path,
		href: path ? `/docs/${path}/` : "/docs/",
	};
}

export const docs = () =>
	Promise.all(groups().map(async ({ name, files }) => ({ name, docs: await Promise.all(files.map(read)) })));
