// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { authors } from "./authors.ts";

const by = z.array(z.enum(authors)).min(1);
/** An Issue of 4rtofl/Gasho.Epic (`1176`), or a pull request of another repository (`GPUI#25`). */
const refs = z.array(z.union([z.int(), z.string().regex(/^[A-Z][A-Za-z]+#\d+$/)])).min(1);
const places = [
	"アプリ",
	"Gasho Canary",
	"Web 版",
	"サーバー",
	"daemon",
	"プラグイン",
	"Senju",
	"インストーラー",
] as const;

const change = z.strictObject({
	text: z.string(),
	/** Where the change is seen. The versions before 1.0 have headings that say it, and no Issues to link to. */
	in: z.array(z.enum(places)).min(1).optional(),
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
	/** GitHub shows these too: a page's title is its heading, and what it is about is its first paragraph. */
	docs: defineCollection({ loader: glob({ pattern: "*.md", base: "docs" }) }),
};
