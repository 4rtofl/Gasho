// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { readFileSync } from "node:fs";
import type { AstroIntegration } from "astro";
import type { Part } from "./components/docs/index.ts";
import { like } from "./components/docs/messages.ts";
import { search } from "./components/docs/search.ts";
import { addressOf, rootOf } from "./languages.ts";

const troubles = "/docs/troubleshooting/#";

/**
 * What people type in the search of the Docs of each language, and what is to be the first or the second that it finds.
 * The same for the messages of トラブルシューティング.
 */
const wanted: Record<string, { docs: Record<string, string>; messages: Record<string, string> }> = {
	ja: {
		docs: {
			インストール: "/docs/#3-gasho-サーバーをインストールする",
			install: "/docs/#3-gasho-サーバーをインストールする",
			"サーバー インストール": "/docs/#3-gasho-サーバーをインストールする",
			"プラグイン インストール": "/docs/plugins/#インストールとアンインストール",
			"画面操作 インストール": "/docs/screen/#インストールする",
			アンインストール: "/docs/uninstall/",
			アンインストールしたい: "/docs/uninstall/",
			uninstall: "/docs/uninstall/",
			始め方: "/docs/",
			使い方: "/docs/usage/",
			登録コード: "/docs/#4-gasho-daemon-をインストールして登録する",
			登録: "/docs/#6-アプリを開いて登録する",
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
			違い: "/docs/agents/",
			更新できない: `${troubles}更新できない`,
			権限: `${troubles}権限の確認や計画の承認がアプリに表示されない`,
			つながらない: `${troubles}アプリが接続できない`,
			サーバーにつながらない: `${troubles}gasho-サーバーにつながりません`,
			オフライン: `${troubles}マシンがオフラインのまま`,
			ログイン: "/docs/daemon-setup/#エージェントにログインする",
			Tailscale: "/docs/hub-setup/#tailscale-で接続する",
			"gasho-hub": "/docs/cli/#gasho-hub-の管理",
			port: `${troubles}port-7742-is-in-use`,
			"7742": `${troubles}port-7742-is-in-use`,
			"404": `${troubles}registration-failed-404-`,
		},
		messages: {
			登録: "この端末は登録されていません",
			登録され: "この端末は登録されていません",
			この端末は登録されてません: "この端末は登録されていません",
			通知: "パソコンに通知が届かない",
			権限: "権限の確認や計画の承認がアプリに表示されない",
			おふらいん: "working-server-がオフラインです",
			遅い: "マシンの動作が遅い",
			port: "port-7742-is-in-use",
			"7742": "port-7742-is-in-use",
			"404": "registration-failed-404-",
			"zsh: command not found: gasho-daemon": "command-not-found-gasho-daemon",
			"1.131.0 に更新できませんでした。": "-に更新できませんでした",
		},
	},
	en: {
		docs: {
			install: "/docs/#3-install-the-gasho-server",
			"install server": "/docs/#3-install-the-gasho-server",
			"install plugin": "/docs/plugins/#install-and-uninstall",
			uninstall: "/docs/uninstall/",
			"get started": "/docs/",
			"how to use": "/docs/usage/",
			"registration code": "/docs/#4-install-gasho-daemon-and-register-it-with-the-server",
			register: "/docs/#6-register-the-app-with-the-server",
			kanban: "/docs/published-plugins/#kanban",
			iphone: "/docs/iphone/",
			"screen control": "/docs/screen/",
			session: "/docs/#7-start-your-first-session",
			worktree: "/docs/usage/#work-in-parallel-with-worktrees",
			settings: "/docs/usage/#change-the-settings",
			notifications: "/docs/usage/#home-and-notifications",
			update: "/docs/usage/#update-the-app",
			updating: "/docs/usage/#update-the-app",
			"can't update": `${troubles}it-cant-be-updated`,
			differences: "/docs/agents/",
			permission: "/docs/#5-get-permission-requests-in-the-app",
			"can't connect": `${troubles}the-app-cant-connect`,
			"can't reach the server": `${troubles}gasho-サーバーにつながりません-cant-connect-to-the-gasho-server`,
			offline: `${troubles}a-machine-stays-offline`,
			login: "/docs/daemon-setup/#log-in-to-the-agents",
			Tailscale: "/docs/hub-setup/#connect-with-tailscale",
			"gasho-hub": "/docs/cli/#managing-gasho-hub",
			mac: "/faq/#os",
			port: `${troubles}port-7742-is-in-use`,
			"7742": `${troubles}port-7742-is-in-use`,
			"404": `${troubles}registration-failed-404-`,
		},
		messages: {
			"this device isn't registered": "この端末は登録されていません-this-device-isnt-registered",
			"not registered": "この端末は登録されていません-this-device-isnt-registered",
			この端末は登録されていません: "この端末は登録されていません-this-device-isnt-registered",
			notifications: "notifications-dont-arrive-on-your-computer",
			permission: "permission-requests-and-plan-approvals-dont-appear-in-the-app",
			offline: "working-server-がオフラインです-the-working-server-is-offline",
			slow: "a-machine-is-slow",
			port: "port-7742-is-in-use",
			"7742": "port-7742-is-in-use",
			"404": "registration-failed-404-",
			"zsh: command not found: gasho-daemon": "command-not-found-gasho-daemon",
			"1.131.0 に更新できませんでした。": "-に更新できませんでした-couldnt-update-the-app-to-",
		},
	},
};

/** Stops the build when what people look for is no longer at the top of what the search finds. */
export const finds = (): AstroIntegration => ({
	name: "finds",
	hooks: {
		"astro:build:done": ({ dir }) => {
			const wrong = Object.entries(wanted).flatMap(([id, { docs, messages }]) => {
				const parts: Part[] = JSON.parse(readFileSync(new URL(`.${rootOf(id)}docs/search.json`, dir), "utf8"));
				const under = addressOf(id, troubles);
				const entries = parts.flatMap(({ href, heading, text }) =>
					href.startsWith(under) && heading && text ? [{ href, name: heading, under: text }] : [],
				);
				const lost = (field: string, wanted: [string, string][], find: (typed: string) => string[]) =>
					wanted.flatMap(([typed, href]) => {
						const found = find(typed).slice(0, 2);
						return found.includes(href)
							? []
							: [`${id} ${field}: ${typed} → ${found.join(", ") || "nothing"}, not ${href}`];
					});
				const at = (table: Record<string, string>, root: string) =>
					Object.entries(table).map(([typed, href]): [string, string] => [typed, addressOf(id, root + href)]);
				return [
					...lost("Docs", at(docs, ""), (typed) => search(parts, typed).map(({ part }) => part.href)),
					...lost("messages", at(messages, troubles), (typed) => like(typed, entries).map(({ href }) => href)),
				];
			});
			if (wrong.length > 0)
				throw new Error(`The search does not find these first or second (src/finds.ts):\n${wrong.join("\n")}`);
		},
	},
});
