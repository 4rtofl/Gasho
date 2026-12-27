// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { defineCollection } from "astro:content";
import { dirname } from "node:path";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { authors } from "./authors.ts";

const by = z.array(z.enum(authors)).min(1);
/** An Issue of 4rtofl/Gasho.Epic (`1176`), or a pull request of another repository (`GPUI#25`). */
const refs = z.array(z.union([z.int(), z.string().regex(/^[A-Z][A-Za-z]+#\d+$/)])).min(1);
/** Where a change is seen, with the text that says it on the page (src/locales/). The names of programs are the same in every language. */
export const places = {
	アプリ: "changelog-word-app",
	"Gasho Canary": undefined,
	"Web 版": "changelog-word-web",
	サーバー: "changelog-word-server",
	daemon: undefined,
	プラグイン: "changelog-word-plugin",
	Senju: undefined,
	インストーラー: "changelog-word-installer",
} as const;
export type Place = keyof typeof places;

const change = z.strictObject({
	text: z.string(),
	/** Where the change is seen. The versions before 1.0 have headings that say it, and no Issues to link to. */
	in: z
		.array(z.enum(Object.keys(places) as Place[]))
		.min(1)
		.optional(),
	by,
	refs: refs.optional(),
});

export const collections = {
	/** The versions by their tags: `v1.122`, and before 1.0 `hub-v0.28` and `daemon-v0.42`. */
	changelog: defineCollection({
		loader: file("src/data/changelog.yaml"),
		schema: z.strictObject({
			date: z.date(),
			summary: z.string().max(34),
			/** What Gasho works with, or where it runs, grew: the page shows the line larger, and can show these alone. */
			major: z.literal(true).optional(),
			added: z.array(change).min(1).optional(),
			fixed: z.array(change).min(1).optional(),
			/** Changes to how Gasho is built and tested. The page shows how many there are, and by whom. */
			internal: z.strictObject({ by, refs }).optional(),
		}),
	}),
	/**
	 * What the versions say in the other languages, by the Japanese text: src/locales/en/changelog.yaml. What is not there
	 * is in Japanese on their pages, so that a new version does not wait for them.
	 */
	changes: defineCollection({
		loader: glob({ pattern: "*/changelog.yaml", base: "src/locales", generateId: ({ entry }) => dirname(entry) }),
		schema: z.strictObject({
			summaries: z.record(z.string(), z.string().max(64)),
			changes: z.record(z.string(), z.string()),
		}),
	}),
	/** GitHub shows these too: a page's title is its heading, and what it is about is its first paragraph. */
	docs: defineCollection({ loader: glob({ pattern: "docs/**/*.md", generateId: ({ entry }) => entry }) }),
};
