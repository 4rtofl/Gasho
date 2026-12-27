// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import type { APIRoute } from "astro";
import { docs } from "../../../components/docs/pages.ts";
import { isFile, kinds, file as sample } from "../../../components/plugins/make/sample.ts";
import { addressOf, everyLanguage, language } from "../../../languages.ts";
import { text } from "../../../texts.ts";

export const getStaticPaths = everyLanguage(async () =>
	(await docs()).flatMap((group) =>
		group.docs
			.filter(({ id }) => id === language().id)
			.map(({ file, entry, id, href }) => ({
				params: { file },
				props: {
					body: (entry.body ?? "")
						.replace(
							/<!-- picture: .+? -->/g,
							text("docs-picture", { href: `https://gasho.app${addressOf(id, href)}` }),
						)
						.replace(/<!-- sample: (.+?) -->/g, (mark, name) =>
							isFile(name) ? `\`\`\`${kinds[name]}\n${sample(name)}\n\`\`\`` : mark,
						)
						.replace(/<!--.*?-->\n*/gs, "")
						// To a page that is in Japanese alone, which is in the folder above on GitHub.
						.replaceAll("](../", "](https://gasho.app/docs/"),
				},
			})),
	),
);

/** A page of the Docs as it is written, for the agents that read it. */
export const GET: APIRoute = ({ props }) => new Response(props.body);
