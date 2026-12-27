// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { readFileSync } from "node:fs";
import type { AstroIntegration } from "astro";
import { headingOf, notYet, type Plugin, plugins } from "./components/plugins/catalog.ts";
import { install as addPlugin, prepare } from "./components/plugins/make/sample.ts";
import { translated } from "./docs.ts";
import {
	accounts,
	answerHours,
	appUpdateHours,
	askedLetters,
	attachedFiles,
	attachedMegabytes,
	catalogHours,
	codeMinutes,
	downloads,
	editionName,
	eventDays,
	glibc,
	grouped,
	hooksPort,
	hubPort,
	keptLetters,
	leastSleepMinutes,
	notificationDays,
	pluginPlaces,
	reactionMinutes,
	reactionPulls,
	reactionSessions,
	recordMegabytes,
	rust,
	serverUpdateMinutes,
	shownLetters,
	sleepMinutes,
	titleAnswerLetters,
	titlePromptLetters,
	tokenDays,
	typedLetters,
	ubuntu,
	waitingLetters,
	webPort,
} from "./facts.ts";
import { alone, block, commands, startOnLinux } from "./install.ts";
import { docFile, inLanguage, inWritten, languages, written } from "./languages.ts";
import { files, text } from "./texts.ts";

/** A sentence as it has to be, and what finds it with other values in it. */
interface Sentence {
	text: string;
	other?: RegExp;
}
const say = (parts: TemplateStringsArray, ...values: (string | number)[]): Sentence => {
	const others = parts.map((part, i) => {
		const value = values[i] ?? "";
		const any = value === "" ? "" : /^[\d.]+$/.test(String(value)) ? "[\\d,.]+" : ".+?";
		return part.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&") + any;
	});
	return { text: parts.map((part, i) => part + (values[i] ?? "")).join(""), other: RegExp(others.join(""), "g") };
};
/** A command that has a block of its own. */
const typed = (command: string): Sentence => ({ text: `\`\`\`sh\n${command}\n\`\`\`` });

/** The plugins of a sentence, in the order of catalog.ts. */
const listed = (which: (plugin: Plugin) => boolean | undefined) =>
	plugins()
		.filter(which)
		.map(({ name }) => name)
		.join("・");

/** The steps of /download/ on a single machine, which the quick start has with the same numbers and names. */
const steps = () => [
	text("download-app"),
	text("download-ready"),
	text("download-hub"),
	text("download-daemon"),
	text("download-hooks"),
	text("download-connect"),
	text("download-first"),
];

/** What docs/ says, with the pages that say it. One that no longer holds has to go from them. */
type Said = [sentence: Sentence, pages: string[], holds?: boolean];
const said = (): Said[] => [
	[say`${codeMinutes} 分間有効で、1 回だけ使用でき`, ["cli", "getting-started", "hub-setup", "troubleshooting"]],
	[say`${sleepMinutes} 分間使用しなかったセッション`, ["iphone", "spec", "troubleshooting", "usage"]],
	[say`休止するまでの時間（分）。初期値は ${sleepMinutes} |`, ["daemon-setup"]],
	[say`で ${leastSleepMinutes} 分まで短縮`, ["troubleshooting"]],
	[say`${answerHours} 時間回答しなかった権限の確認`, ["troubleshooting"]],
	[say`GitHub のイベントは ${reactionMinutes} 分ごとに確認`, ["automations"]],
	[say`起動まで、${reactionMinutes} 分ほど`, ["automations"]],
	[say`1 日 ${reactionSessions} 件`, ["automations"]],
	[say`更新された ${reactionPulls} 件まで`, ["automations"]],
	[say`1 回に ${attachedFiles} 個、合計 ${attachedMegabytes} MB まで`, ["usage"]],
	[
		say`先頭 ${keptLetters} 文字まで） | Gasho サーバーの \`~/.local/share/gasho/hub.db\` | ${eventDays} 日 |`,
		["spec"],
	],
	[say`先頭 ${keptLetters} 文字まで） | 同じ \`hub.db\` | ${notificationDays} 日 |`, ["spec"]],
	[say`トークンの使用量 | 同じ \`hub.db\` | ${tokenDays} 日 |`, ["spec"]],
	[say`先頭 ${keptLetters} 文字は、Gasho サーバーの操作の記録に ${eventDays} 日間保存`, ["daemon-setup"]],
	[say`同じように ${eventDays} 日間保存`, ["spec"]],
	[say`送信待ちの指示は ${waitingLetters} 文字まで`, ["spec"]],
	[say`許可待ちの編集は ${grouped(askedLetters)} 文字まで`, ["spec"]],
	[say`コマンドの結果は、1 件 ${grouped(shownLetters)} 文字まで`, ["spec"]],
	[
		say`指示の先頭 ${titlePromptLetters} 文字と、回答の ${grouped(titleAnswerLetters)} 文字までを Claude の Haiku`,
		["spec"],
	],
	[say`**Gasho サーバーの更新の確認**：${serverUpdateMinutes} 分ごと`, ["spec"]],
	[say`**アプリの更新の確認**：起動時と ${appUpdateHours} 時間ごと`, ["spec"]],
	[say`**プラグインの一覧**：${catalogHours} 時間ごと`, ["spec"]],
	[say`操作の記録に、${typedLetters} 文字まで ${eventDays} 日間残る`, ["screen"]],
	[say`${recordMegabytes} MB を超えると`, ["screen"]],
	[say`エージェントごとに ${accounts} 個まで`, ["usage"]],
	[say`| ${hubPort} | Gasho サーバーの \`gasho-hub\` | アプリ`, ["spec"]],
	[say`| ${webPort} | Gasho サーバーの \`gasho-hub\` | 以前の URL（${webPort} 番ポート）`, ["spec"]],
	[say`ポート。初期値は ${webPort}。`, ["hub-setup"]],
	[say`| ${hooksPort} | エージェントを実行するマシンの \`gasho-daemon\` |`, ["spec"]],
	[say`Ubuntu ${ubuntu} 以降`, ["getting-started", "troubleshooting"]],
	[say`glibc ${glibc} 以降`, ["screen"]],
	...(["macos", "windows", "linux"] as const).map(
		(system): Said => [{ text: `](${downloads.app.folder}${downloads.app[system].file})` }, ["getting-started"]],
	),
	[{ text: text("edition-now") }, ["getting-started"]],
	[say`展開した \`${editionName}.app\` を`, ["getting-started"]],
	[say`「アプリケーション」の \`${editionName}.app\` |`, ["uninstall"]],
	[say`配布しているアプリの名前は、${editionName} です。`, ["uninstall"]],
	[say`「${editionName}.app をアプリケーションフォルダに移して`, ["troubleshooting"]],
	[typed(block(commands().hub)), ["hub-setup"]],
	[typed(block(commands().pair)), ["hub-setup"]],
	[typed(block(commands().daemonAway)), ["daemon-setup"]],
	[typed(block(commands().hooks)), ["daemon-setup"]],
	[typed(block(commands().senju)), ["screen"]],
	[typed(startOnLinux), ["getting-started"]],
	[say`](https://rust-lang.org/ja/tools/install/) ${rust} 以上が必要です。`, ["plugins"]],
	[typed(prepare), ["plugins"]],
	[typed(addPlugin), ["plugins"]],
	...(["hub", "pair", "daemon", "hooks"] as const).map(
		(name): Said => [typed(block(commands()[name])), ["getting-started"], (alone as readonly string[]).includes(name)],
	),
	[{ text: "ほかのプラグインは準備中で、まだ使えません。" }, ["plugins"], notYet().length > 0],
	[{ text: "ほかのプラグインは準備中です。" }, ["published-plugins"], notYet().length > 0],
	[{ text: `\n${listed(({ gh }) => gh)} を使うには` }, ["published-plugins"]],
];

/**
 * Stops the build where docs/ says something else than facts.ts, install.ts and catalog.ts, and names the lines. So too
 * where a text of src/locales/ has an old value written out, which `{ $name }` would have kept right.
 */
export const sentences = (): AstroIntegration => ({
	name: "sentences",
	hooks: {
		"astro:build:start": inWritten(() => {
			const read = (path: string) => [path, readFileSync(path, "utf8")] as const;
			const pages = new Map([
				...languages.flatMap(({ id }) => translated(id).map((name) => read(docFile(id, name)))),
				...files(written).map(({ path, source }) => [path, source] as const),
			]);
			const wrong: string[] = [];
			const tell = (page: string, at: number, what: string) => {
				const before = (pages.get(page) ?? "").slice(0, at).split("\n");
				const line = (pages.get(page) ?? "").split("\n")[before.length - 1];
				wrong.push(`${page}:${before.length}  ${line}\n    ${what}`);
			};

			for (const [{ text, other }, names, holds = true] of said()) {
				const old = other
					? [...pages].flatMap(([page, body]) =>
							[...body.matchAll(other)]
								.filter(({ index }) => !body.startsWith(text, index))
								.map(({ index }) => ({ page, index })),
						)
					: [];
				for (const { page, index } of old) tell(page, index, `has to say: ${text}`);
				for (const page of names.map((name) => `docs/${name}.md`)) {
					const at = pages.get(page)?.indexOf(text) ?? -1;
					if (at >= 0 && !holds) tell(page, at, `no longer holds: ${text}`);
					if (at < 0 && holds && !old.some((found) => found.page === page))
						wrong.push(`${page} does not say what src/sentences.ts looks for: ${text}`);
				}
			}

			// The other sentences are looked at in Japanese alone: where one changes, so does its translation (locales.ts).
			for (const { id } of languages) {
				const page = docFile(id, "getting-started");
				const missing = inLanguage(id, steps).map((name, i) => `## ${i + 1}. ${name}`);
				for (const step of missing.filter((step) => pages.has(page) && !pages.get(page)?.includes(`\n${step}`)))
					wrong.push(`${page} does not have the step of /download/: ${step}`);
			}

			const ports = [hubPort, webPort, hooksPort].map(String);
			for (const [page, body] of pages) {
				for (const { 0: port, index } of body.matchAll(/\b77\d\d\b/g))
					if (!ports.includes(port)) tell(page, index, `no port of Gasho is ${port}: they are ${ports.join(", ")}`);
			}

			const plugin = "docs/plugins.md";
			const about = pages.get(plugin) ?? "";
			const published = "docs/published-plugins.md";
			const each = pages.get(published) ?? "";
			for (const [page, says] of [
				[plugin, /現在アプリで動作するのは.*?。/],
				[published, /アプリで使えるのは、.*?。/],
			] as const) {
				const inApp = says.exec(pages.get(page) ?? "");
				if (inApp) {
					// The longer names first: "GitHub Review" has "GitHub" in it, and that has "Git".
					let rest = inApp[0];
					const names = plugins().toSorted((a, b) => b.name.length - a.name.length);
					for (const { name, genre, inApp: shown = false } of names) {
						const there = rest.includes(name);
						rest = rest.replaceAll(name, "");
						if (genre !== "themes" && there !== shown)
							tell(page, inApp.index, `${there ? "has" : "leaves out"} ${name}: see inApp in catalog.ts`);
					}
				} else if (notYet().length > 0) wrong.push(`${page} does not say which plugins the app shows`);
			}
			// Under the heading of one that the app does not show yet, and in the table of them all.
			for (const { id, genre, name, issue } of plugins()) {
				if (genre === "themes") continue;
				const at = each.indexOf(`\n### ${name}\n`);
				const [first = ""] = each.slice(at).split("\n\n").slice(1);
				const has =
					first.startsWith("準備中") && first.includes(`(https://github.com/4rtofl/Gasho.Epic/issues/${issue})`);
				if (has !== !!issue) tell(published, at + 1, `see the issue of ${name} in catalog.ts`);
				const row = `](#${headingOf({ id, genre })})`;
				const listed = each.indexOf(`${row}${issue ? " |" : "（準備中）"}`);
				if (listed >= 0) tell(published, listed, `see inApp of ${name} in catalog.ts`);
			}

			const table = /^## 画面に追加できる場所$.*?^## /ms.exec(about)?.[0] ?? "";
			const places = [...table.matchAll(/^\| (`.+?`) \|/gm)].flatMap(([, names = ""]) => names.split("・"));
			const listed = places.map((name) => name.replaceAll("`", "")).sort();
			if (listed.join() !== pluginPlaces.join())
				wrong.push(`${plugin} lists the places ${listed.join(", ")}, and facts.ts has ${pluginPlaces.join(", ")}`);

			if (wrong.length > 0)
				throw new Error(`docs/ or src/locales/ does not agree with the rest of the site:\n${wrong.join("\n")}`);
		}),
	},
});
