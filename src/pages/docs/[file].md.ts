// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import type { APIRoute } from "astro";
import { docs } from "../../components/docs/pages.ts";
import { file, isFile, kinds } from "../../components/plugins/make/sample.ts";
import { inWritten } from "../../languages.ts";
import { text } from "../../texts.ts";

export const getStaticPaths = inWritten(async () =>
	(await docs()).flatMap((group) =>
		group.docs.map(({ entry, href }) => ({
			params: { file: entry.id },
			props: {
				body: (entry.body ?? "")
					.replace(/<!-- picture: .+? -->/g, text("docs-picture", { href: `https://gasho.app${href}` }))
					.replace(/<!-- sample: (.+?) -->/g, (mark, name) =>
						isFile(name) ? `\`\`\`${kinds[name]}\n${file(name)}\n\`\`\`` : mark,
					)
					.replace(/<!--.*?-->\n*/gs, ""),
			},
		})),
	),
);

/** A page of the Docs as it is written, for the agents that read it. */
export const GET: APIRoute = ({ props }) => new Response(props.body);
