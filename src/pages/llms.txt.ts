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
			"> Claude Code・Codex・Antigravity・Qwen Code の複数のセッションを、1 つのアプリで並行して動かせます。複数のマシンのセッションもまとめて操作できます。無料のオープンソースソフトウェアです。",
			"アプリは macOS・Windows・Linux に対応しています。Gasho サーバー（gasho-hub）と、セッションを管理する gasho-daemon は、macOS（Apple シリコン）と Linux（x86_64）に対応しています。",
			...groups.flat(),
			"## サイトの主なページ",
			[
				{ label: "ダウンロード", href: "/download/" },
				...Object.values(pages),
				{ label: "プラグイン", href: "/plugins/" },
				{ label: "Change log", href: "/changelog/" },
			]
				.map(({ label, href }) => `- [${label}](${at(href)})`)
				.join("\n"),
			"## リポジトリと問い合わせ先",
			"- [4rtofl](https://github.com/4rtofl): 各プログラムのリポジトリ\n- [Issue](https://github.com/4rtofl/Gasho.Epic/issues/new/choose): 不具合の報告と変更の提案\n- [Q&A](https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a): 使い方の質問",
		]
			.join("\n\n")
			.concat("\n"),
	);
};
