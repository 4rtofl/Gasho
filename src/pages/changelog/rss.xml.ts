// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import type { APIRoute } from "astro";
import { changelog } from "../../components/changelog/releases.ts";
import { text } from "../../texts.ts";

const inXml = (said: string) => said.replace(/[&<>"]/g, (letter) => `&#${letter.charCodeAt(0)};`);
const list = (title: string, changes: { text: string }[] = []) =>
	changes.length > 0
		? `<h3>${title}</h3><ul>${changes.map((change) => `<li>${inXml(change.text)}</li>`).join("")}</ul>`
		: "";

/** The newest versions with a change to tell. */
export const GET: APIRoute = async ({ site }) => {
	const page = new URL("/changelog/", site);
	const items = (await changelog())
		.flatMap((row) => (row.kind === "release" && row.id.startsWith("v") && row.by.length > 0 ? [row] : []))
		.slice(0, 40)
		.map(({ id, version, release: { date, summary, added, fixed } }) => {
			const about = list(text("changelog-added"), added) + list(text("changelog-fixed"), fixed);
			return `<item><title>${inXml(text("changelog-feed-title", { version, summary }))}</title><link>${page}#${id}</link><guid>${page}#${id}</guid><pubDate>${date.toUTCString()}</pubDate><description>${inXml(about || summary)}</description></item>`;
		});
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Gasho Change log</title><link>${page}</link><description>${text("changelog-feed")}</description><language>ja</language><atom:link href="${page}rss.xml" rel="self" type="application/rss+xml"/>${items.join("")}</channel></rss>`,
		{ headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
	);
};
