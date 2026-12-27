// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import type { APIRoute } from "astro";
import { changelog } from "../../../components/changelog/releases";
import { docs } from "../../../components/docs/pages";
import { questions } from "../../../components/faq/questions";
import { plugins } from "../../../components/plugins/catalog";
import { everyLanguage, has, language, written } from "../../../languages";
import { image } from "../../../og/image";
import { type Card, pages, rows } from "../../../og/pages";
import { pictures } from "../../../og/plugins";
import { phrases } from "../../../phrases";
import { text } from "../../../texts";

/** A title on lines of up to eight letters, broken between phrases, or between words where these have spaces. */
const lines = (title: string) => {
	const all = [""];
	const spaced = language().id !== written;
	const long = (text: string) => [...text].reduce((sum, letter) => sum + (letter < "\u0100" ? 0.55 : 1), 0);
	for (const part of phrases(title)
		.replaceAll("&nbsp;", " ")
		.split(spaced ? " " : /<wbr>|(?<=[a-z]) (?=[A-Z0-9])/)) {
		const last = all.length - 1;
		const joined = [all[last], part].filter(Boolean).join(spaced || /[a-z]$/.test(all[last] ?? "") ? " " : "");
		if (all[last] && long(joined) > 8) all.push(part);
		else all[last] = joined;
	}
	return all;
};

/** An image for every page that has a header. It is at the page's own address, under /og/. */
export const getStaticPaths = everyLanguage(async () => {
	// Its pages have the English ones (Page.astro).
	if (language().fonts) return [];
	const versions = (await changelog()).flatMap((row) => (row.kind === "release" ? [row.version] : []));
	const cards: Record<string, Card> = pages(
		questions().map(({ q }) => q),
		versions,
		plugins().map(({ name }) => name),
	);
	for (const { id, name, use } of plugins()) {
		const picture = pictures[id];
		if (!picture) throw new Error(`プラグイン ${id} の OGP 画像がありません（src/og/plugins.ts）`);
		cards[`plugins/${id}`] = { tag: text("pages-plugins"), title: lines(name), about: use, picture: picture() };
	}
	for (const { entry, title, path } of (await docs()).flatMap(({ docs }) => docs)) {
		const heads = [...(entry.body ?? "").matchAll(/^## (.+)$/gm)].map(([, head = ""]) => head.replaceAll("`", ""));
		cards[path ? `docs/${path}` : "docs"] = { tag: "Docs", title: lines(title), picture: rows(heads) };
	}
	const own = Object.entries(cards).filter(([page]) => has(language().id, `/${page}/`));
	return own.map(([page, card]) => ({ params: { page }, props: { card } }));
});

export const GET: APIRoute<{ card: Card }> = async ({ props }) =>
	new Response(new Uint8Array(await image(props.card)), { headers: { "Content-Type": "image/jpeg" } });
