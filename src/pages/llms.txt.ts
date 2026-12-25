// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import type { APIRoute } from "astro";
import { docs } from "../components/docs/pages.ts";
import { pages } from "../components/site.ts";

/** What an agent asked about Gasho reads first (https://llmstxt.org). */
export const GET: APIRoute = async ({ site }) => {
	const at = (path: string) => new URL(path, site).href;
	const groups = (await docs()).map((group) => [
		`## ${group.name}`,
		group.docs.map(({ entry, title, about }) => `- [${title}](${at(`/docs/${entry.id}.md`)}): ${about}`).join("\n"),
	]);
	return new Response(
		[
			"# Gasho",
			"> Claude Code・Codex・Antigravity・Qwen Code のセッションを、何台のマシンでも、1 つのアプリに並べて動かします。無料で、コードも公開しています。",
			"アプリは macOS・Windows・Linux で動きます。Gasho サーバー（gasho-hub）と、エージェントを動かす gasho-daemon は、macOS（Apple シリコン）と Linux（x86_64）で動きます。",
			...groups.flat(),
			"## サイトのページ",
			[
				{ label: "ダウンロード", href: "/download/" },
				...Object.values(pages),
				{ label: "プラグイン", href: "/plugins/" },
				{ label: "Change log", href: "/changelog/" },
			]
				.map(({ label, href }) => `- [${label}](${at(href)})`)
				.join("\n"),
			"## コード",
			"- [4rtofl](https://github.com/4rtofl): それぞれのプログラムのリポジトリ\n- [Issue](https://github.com/4rtofl/Gasho.Epic/issues/new/choose): 不具合と、変更の提案\n- [Q&A](https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a): 質問",
		]
			.join("\n\n")
			.concat("\n"),
	);
};
