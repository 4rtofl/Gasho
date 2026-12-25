// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import type { APIRoute, GetStaticPaths } from "astro";
import { docs } from "../../components/docs/pages.ts";
import { text } from "../../texts.ts";

export const getStaticPaths = (async () =>
	(await docs()).flatMap((group) =>
		group.docs.map(({ entry, href }) => ({
			params: { file: entry.id },
			props: {
				body: (entry.body ?? "")
					.replace(/<!-- picture: .+? -->/g, text("docs-picture", { href: `https://gasho.app${href}` }))
					.replace(/<!--.*?-->\n*/gs, ""),
			},
		})),
	)) satisfies GetStaticPaths;

/** A page of the Docs as it is written, for the agents that read it. */
export const GET: APIRoute = ({ props }) => new Response(props.body);
