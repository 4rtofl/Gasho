// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { readFileSync } from "node:fs";
import type { AstroIntegration } from "astro";
import type { Part } from "./components/docs/index.ts";
import { like } from "./components/docs/messages.ts";
import { search } from "./components/docs/search.ts";

const troubles = "/docs/troubleshooting/#";

/** What people type in the search of the Docs, and what is to be the first or the second that it finds. */
const inDocs = {
	インストール: "/docs/#1-gasho-サーバーをインストールする",
	install: "/docs/#1-gasho-サーバーをインストールする",
	"サーバー インストール": "/docs/#1-gasho-サーバーをインストールする",
	"プラグイン インストール": "/docs/plugins/#インストールとアンインストール",
	"画面操作 インストール": "/docs/screen/#インストールする",
	アンインストール: "/docs/uninstall/",
	アンインストールしたい: "/docs/uninstall/",
	uninstall: "/docs/uninstall/",
	始め方: "/docs/",
	使い方: "/docs/usage/",
	登録コード: "/docs/hub-setup/#アプリとマシンを登録する",
	登録: "/docs/hub-setup/#アプリとマシンを登録する",
	登録され: `${troubles}この端末は登録されていません`,
	カンバン: "/docs/published-plugins/#カンバン",
	かんばん: "/docs/published-plugins/#カンバン",
	すまほ: "/docs/iphone/",
	ぷらぐいん: "/docs/plugins/",
	画面操作: "/docs/screen/",
	セッション: "/docs/usage/#セッションを起動する",
	worktree: "/docs/usage/#worktree-で並行して作業する",
	設定: "/docs/usage/#設定を変更する",
	通知: "/docs/usage/#ホームと通知",
	更新: "/docs/usage/#アプリを更新する",
	更新できない: `${troubles}更新できない`,
	権限: `${troubles}権限の確認や計画の承認がアプリに表示されない`,
	つながらない: `${troubles}アプリが接続できない`,
	オフライン: `${troubles}マシンがオフラインのまま`,
	ログイン: "/docs/daemon-setup/#エージェントにログインする",
	Tailscale: "/docs/hub-setup/#tailscale-で接続する",
	"gasho-hub": "/docs/cli/#gasho-hub-の管理",
	port: `${troubles}port-7742-is-in-use`,
	"7742": `${troubles}port-7742-is-in-use`,
	"404": `${troubles}registration-failed-404-this-is-gasho-web`,
};
/** The same for the messages of トラブルシューティング. */
const inMessages = {
	登録: "この端末は登録されていません",
	登録され: "この端末は登録されていません",
	この端末は登録されてません: "この端末は登録されていません",
	通知: "パソコンに通知が届かない",
	権限: "権限の確認や計画の承認がアプリに表示されない",
	おふらいん: "working-server-がオフラインです",
	遅い: "マシンの動作が遅い",
	port: "port-7742-is-in-use",
	"7742": "port-7742-is-in-use",
	"404": "registration-failed-404-this-is-gasho-web",
	"zsh: command not found: gasho-daemon": "command-not-found-gasho-daemon",
	"バージョン 1.24.0 に更新できませんでした。": "バージョン--に更新できませんでした今のバージョンのまま使えます",
};

/** Stops the build when what people look for is no longer at the top of what the search finds. */
export const finds = (): AstroIntegration => ({
	name: "finds",
	hooks: {
		"astro:build:done": ({ dir }) => {
			const parts: Part[] = JSON.parse(readFileSync(new URL("docs/search.json", dir), "utf8"));
			const messages = parts.flatMap(({ href, heading, text }) =>
				href.startsWith(troubles) && heading && text ? [{ href, name: heading, under: text }] : [],
			);
			const lost = (field: string, wanted: Record<string, string>, find: (typed: string) => string[]) =>
				Object.entries(wanted).flatMap(([typed, href]) => {
					const found = find(typed).slice(0, 2);
					return found.includes(href) ? [] : [`${field}: ${typed} → ${found.join(", ") || "nothing"}, not ${href}`];
				});
			const wrong = [
				...lost("Docs", inDocs, (typed) => search(parts, typed).map(({ part }) => part.href)),
				...lost("messages", inMessages, (typed) => like(typed, messages).map(({ href }) => href.replace(troubles, ""))),
			];
			if (wrong.length > 0)
				throw new Error(`The search does not find these first or second (src/finds.ts):\n${wrong.join("\n")}`);
		},
	},
});
