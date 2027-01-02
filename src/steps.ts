// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * `npm run steps`: types the commands with which docs/getting-started.md puts in Gasho one after another, each in a new terminal, and looks for
 * what the page says that they print. All of that is read from the page. Here is only how the page says it, so a
 * sentence that says it in another way stops the check until it is added to `sayings`.
 * It installs Gasho for whoever runs it, so the commands are typed on a runner of GitHub Actions alone
 * (.github/workflows/steps.yml). Elsewhere it prints what would be typed and looked for.
 */

import { spawnSync } from "node:child_process";
import { written } from "./languages.ts";
import { byCommand } from "./quickstart.ts";

const types = process.env.GITHUB_ACTIONS === "true";

function stop(why: string): never {
	console.log(`\n${why}`);
	process.exit(1);
}

/** What a command gave to fill in later, by its name on the page: `<登録コード>`. */
const given = new Map<string, string>();
/** How a line of the list begins that the next command takes away: "! hooks ". */
let leaving: string | undefined;

/** The list at the end: the last lines that have no empty one between them. */
const list = (lines: string[]) =>
	lines
		.join("\n")
		.trimEnd()
		.split(/\n\s*\n/)
		.map((part) => part.split("\n"))
		.findLast((part) => part.length > 1) ?? [];

/** What the page says of what a command prints, and whether that is so. */
const sayings: [says: RegExp, holds: (lines: string[], ...quoted: string[]) => boolean][] = [
	[/^`(.+)` と表示されれば完了です$/, (lines, text = "") => lines.some((line) => line.includes(text))],
	[/^`(.+)` で始まる行が表示されれば完了です$/, (lines, text = "") => lines.some((line) => line.startsWith(text))],
	[
		/^最後に表示される一覧に `(.+)` がなければ完了です$/,
		(lines, mark = "") => list(lines).length > 0 && !list(lines).some((line) => line.startsWith(mark)),
	],
	[
		/^`.+` がある場合は、その下の `(.+)` の案内のとおりに直します$/,
		// What only a feature needs has one, too, and before the hooks are added that is in the list.
		(lines, arrow = "") => list(lines).some((line) => line.trimStart().startsWith(arrow)),
	],
	[
		/^`(.+)` の `(.+)` は、次の手順でなくなります$/,
		(lines, name = "", mark = "") => {
			const begins = `${mark} ${name} `;
			leaving = begins;
			return list(lines).some((line) => line.startsWith(begins));
		},
	],
	[
		/^`(.+)` の右が(.+)です$/,
		(lines, label = "", name = "") => {
			const value =
				lines
					.find((line) => line.startsWith(label))
					?.slice(label.length)
					.trim() ?? "";
			// It goes into a command.
			if (!/^[\w-]+$/.test(value)) return false;
			console.log(`::add-mask::${value}`);
			given.set(name, value);
			return true;
		},
	],
];
/** Of a command after which the reader goes on in the app. */
const inApp = /^「[^」]+」(?:画面が表示されたら|が開けば完了です)/;

/** Without the registration codes, also one that is not where the page says. */
const hidden = (text: string) =>
	[...given]
		.reduce((text, [name, value]) => text.replaceAll(value, `<${name}>`), text)
		.replace(/\b[A-Z\d]{4}-[A-Z\d]{4}\b/g, "<…>");
const show = (text: string) => console.log(hidden(text).trimEnd().replace(/^/gm, "  | "));

/** A new terminal: what it starts with, and the shell in it, which is interactive, so that it reads the files that installers write to. */
const terminals = {
	// Of a Mac, it is a login shell, and gets most of its PATH from /etc/zprofile.
	darwin: { SHELL: "/bin/zsh", options: ["-l", "-i"], LANG: "en_US.UTF-8", PATH: "/usr/bin:/bin:/usr/sbin:/sbin" },
	// Of Ubuntu. Bash says that it has no screen, which is not of the command.
	linux: {
		SHELL: "/bin/bash",
		options: ["-i"],
		LANG: "C.UTF-8",
		PATH: "/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",
		XDG_RUNTIME_DIR: `/run/user/${process.getuid?.()}`,
	},
};
const { options, ...terminal } = terminals[process.platform === "darwin" ? "darwin" : "linux"];

/** Types a command in a new terminal: what the runner adds to PATH and to the rest is not there. */
function type(command: string) {
	const { HOME, USER } = process.env;
	const env = { HOME, USER, LOGNAME: USER, TERM: "xterm-256color", ...terminal };
	const { status, stdout, stderr } = spawnSync(terminal.SHELL, [...options, "-c", `{\n${command}\n} 2>&1`], {
		env,
		encoding: "utf8",
		timeout: 5 * 60_000,
		killSignal: "SIGKILL",
	});
	return { done: status === 0, status, lines: stdout.split("\n"), stderr };
}

let typed = 0;
let looked = 0;
for (const { heading, typed: commands } of byCommand(written))
	for (const { at, command, after } of commands) {
		console.log(`\n${heading}（${at}）\n  $ ${command.replaceAll("\n", "\n    ")}`);
		const sentences = after.split(/。|\n/).map((sentence) => sentence.replace(/^- /, "").trim());
		if (sentences.some((sentence) => inApp.test(sentence))) {
			console.log("  アプリの画面で結果を見るコマンドなので、実行しません");
			continue;
		}
		const said = sentences.flatMap((sentence) =>
			sayings.flatMap(([says, holds]) => {
				const quoted = says.exec(sentence)?.slice(1);
				return quoted ? [{ sentence, holds: (lines: string[]) => holds(lines, ...quoted) }] : [];
			}),
		);
		const unread = sentences.find(
			(sentence) => sentence.endsWith("完了です") && !said.some((one) => one.sentence === sentence),
		);
		if (unread) stop(`「${unread}」を読み取れません。src/steps.ts の sayings に、この書き方を足します`);
		if (said.length === 0) stop("このコマンドの後に、何が表示されるかの文がありません");
		if (!types) {
			for (const { sentence } of said) console.log(`  ・${sentence}`);
			continue;
		}

		const before = leaving;
		leaving = undefined;
		const filled = command.replace(
			/<([^<>\n]+)>/g,
			(blank, name) => given.get(name) ?? stop(`${blank} に入れる値を、ここまでの手順から読み取れません`),
		);
		const { done, status, lines, stderr } = type(filled);
		const results = said.map(({ sentence, holds }) => ({ sentence, right: holds(lines) }));
		show(lines.join("\n"));
		if (!done) {
			show(stderr);
			stop(`${at} のコマンドが、終了コード ${status ?? "なし（5 分で打ち切り）"} で終わりました`);
		}
		for (const { sentence, right } of results) console.log(`  ${right ? "✓" : "✗"} ${sentence}`);
		if (results.some(({ right }) => !right))
			stop(
				`${at} のコマンドの表示が、✗ の文と違います。直し方は README の「インストールの手順を確かめるとき」にあります`,
			);
		typed += 1;
		looked += results.length;

		if (before) {
			// Not a step: it prints the list again.
			const { lines } = type("gasho-daemon doctor");
			const now = list(lines);
			if (now.length === 0 || now.some((line) => line.startsWith(before))) {
				show(lines.join("\n"));
				stop(`一覧の「${before.trim()}」が、${at} のコマンドの後も残っています`);
			}
			console.log(`  ✓ 一覧の「${before.trim()}」がなくなりました`);
		}
	}
console.log(
	types
		? `\n${typed} 件のコマンドを順に実行し、手順の文にある表示を ${looked} 件確かめました`
		: "\n実行すると Gasho がインストールされるため、表示しただけです。GitHub Actions では、上から順に実行します",
);
