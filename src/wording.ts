// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * What the site says is on the screens of Gasho: the names of buttons, screens and settings, and the messages. And the
 * strings in the code of Gasho, to look for them there. `npm run compare` does.
 */

import { globSync, readFileSync } from "node:fs";
import ts from "typescript";
import { partsOf } from "./docs.ts";

/** What docs/ quotes that the code of Gasho does not have, and why it does not. */
const others: Record<string, string[]> = {
	"macOS と Windows の画面": [
		"アプリケーション",
		"システム設定",
		"バッテリー",
		"オプション",
		"エネルギー",
		"自動でスリープさせない",
		"詳細情報",
	],
	"Claude のアプリの画面": ["Code", "Push when actions required", "Push when Claude decides", "モバイルプッシュ通知"],
	エージェントのプログラムの表示: ["はい", "Gemini Models"],
	"GitHub のテンプレートと資料": ["変更の提案", "不具合", "手元で確かめる", "SDK"],
	"ssh とシェルのメッセージ": [
		"Permission denied",
		"Host key verification failed.",
		"timed out",
		"command not found: gasho-daemon",
		"見つからない",
	],
	エージェントへの指示の例: [
		"CI が失敗したら修正するセッションを起動して",
		"結果を result.md に書いて",
		"このリポジトリの概要をまとめて。ファイルは変更しないで",
		"マージ済みの worktree を、セッションごと片付けて",
		"回答の 1 行目は ✅（完了）・⏳（途中）・❓（確認）のいずれかで始め、要点を短く書く",
		"グラフにして",
		"表にして",
	],
	以前のバージョンの表示: ["更新して開き直す", "this is gasho-web"],
	"Docs の表の項目": ["Claude Code のセッションが停止した"],
	コードが部品からつなげる文: [
		"{ $count } 分前",
		"{ $count } 時間前",
		"完了 { $time } · { $minutes } 分",
		"ツール { $count } 件 · { $tool }",
		"{ $first }、{ $second } ほか { $count } 件",
		'{"ok":true,…}',
	],
};

/** Stands in a string for what the code fills in. */
const filled = "\u{fffc}";
/** `{name}` of Rust, `${name}` of TypeScript, `%s` of Go, and `$name` of a shell. */
const fills = /\$?\{[^{}]*\}|%[-+#]?\d*(?:\.\d+)?[a-z]|\$\w+/g;

/** Comments, to go past the quotes in them, and strings: raw, with escapes, and in backticks. A quote can be a character, too. */
const token = /\/\/[^\n]*|\/\*.*?\*\/|\bb?r(#*)"(.*?)"\1|"((?:\\.|[^"\\])*)"|`([^`]*)`|'(?:\\.[^']*|[^\\'])'/gs;
/** What is only there for the tests: up to the brace that closes it, in code that rustfmt has laid out. */
const onlyForTests = /^( *)#\[cfg\((?:all\()?test\b[^\n]*\n(?:[^\n]*[,;]$|.*?^\1\})/gms;
const escaped = (_: string, code?: string, letter?: string) =>
	code ? String.fromCodePoint(Number.parseInt(code, 16)) : letter === "n" ? "\n" : (letter ?? "");

function* stringsIn(path: string, code: string): Generator<string> {
	if (/\.tsx?$/.test(path)) {
		const found: string[] = [];
		const visit = (node: ts.Node) => {
			if (ts.isStringLiteralLike(node) || ts.isJsxText(node)) found.push(node.text);
			else if (ts.isTemplateExpression(node))
				found.push([node.head.text, ...node.templateSpans.map(({ literal }) => literal.text)].join(filled));
			ts.forEachChild(node, visit);
		};
		visit(ts.createSourceFile(path, code, ts.ScriptTarget.Latest));
		return yield* found;
	}
	const own = path.endsWith(".sh") ? code.replace(/^\s*#.*$/gm, "") : code.replace(onlyForTests, "");
	for (const [, , raw, plain, ticked] of own.matchAll(token)) {
		const text = raw ?? ticked ?? plain?.replace(/\\(?:\n\s*|u\{(\w+)\}|(.))/g, escaped);
		if (text) yield text;
	}
}

/** The strings in the code of a repository, without those of its tests and its tools. */
export function stringsOf(files: Map<string, Buffer>) {
	const strings = new Set<string>();
	for (const [path, file] of files) {
		const isShown =
			/\.(?:rs|go|tsx?)$|(?:^|\/)gasho-plugin\.json$/.test(path) &&
			!/(?:^|[/_.-])(?:tests?|testhub|probe|examples|scripts)[/.]/.test(path);
		if (!isShown && path !== "scripts/install.sh") continue;
		for (const text of stringsIn(path, file.toString())) strings.add(text.replace(fills, filled).trim());
	}
	return strings;
}

const plain = (text: string) => text.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
/**
 * Whether one of the strings is this text, "接続先サーバー: {}" for the name "接続先サーバー", or has it in it, for a message.
 * `…`, `<…>` and `{ $count }` are for anything. A number and the name of an agent can be what the code fills in.
 */
export function isIn(strings: Set<string>[], text: string, isMessage: boolean): boolean {
	// "名前を変更…" is the name of a button, with its "…".
	const given = isMessage ? "…" : "…(?!$)";
	const parts = text.split(
		RegExp(`(${given}|<[^<>]+>|\\{ \\$\\w+ \\})|(\\d+(?:[:/.]\\d+)*|Claude(?: Code)?|Gasho Canary)`),
	);
	const pattern = parts
		.map((part = "", i) => {
			if (i % 3 === 0 || !part) return plain(part);
			return i % 3 === 1 ? ".*" : `(?:${plain(part)}|${filled}(?:[:/.]${filled})*)`;
		})
		.join("");
	const like = RegExp(isMessage ? pattern : `^${filled}?${pattern}(?:$|（|: )`, "s");
	if (strings.some((all) => [...all].some((string) => like.test(string)))) return true;
	// One message in another: "入れられませんでした: {why}".
	const [, outer, inner] = (isMessage && /^(.+?: )(.*[^…].*)$/.exec(text)) || [];
	return !!inner && isIn(strings, `${outer}…`, true) && isIn(strings, inner, true);
}

export interface Wording {
	text: string;
	/** A message can be quoted in part, and what it is about is left out. A name is all that the button says. */
	isMessage: boolean;
	/** Where the site says it. */
	at: string[];
	/** The repositories to look in. One of them has it. */
	from: string[];
}

const screens = ["Gasho.GPUI", "Gasho.Installer", "Gasho.Senju"];
const messages = ["Gasho.GPUI", "Gasho.Daemon", "Gasho.Hub", "Gasho.Installer", "Gasho.Senju"];
/** The pictures of the app have two buttons of the installer in them, and the pages of two plugins. */
const inPictures = (id: string) => {
	if (/^app-(?:connect|install)$/.test(id)) return ["Gasho.Installer"];
	return [/^app-(?:board|meeting|brief$|detailed$)/.test(id) ? "Gasho.Plugins" : "Gasho.GPUI"];
};

/** The names and messages in docs/, and the texts of the app, `app-…`, which are given. */
export function wordings(app: { id: string; at: string; source: string }[]) {
	const all = new Map<string, Wording>();
	const add = (text: string, at: string, from: string[], isMessage = false) => {
		// "…" and "＋" are icons.
		if (!/\p{L}/u.test(text)) return;
		const key = `${from} ${isMessage} ${text}`;
		const known = all.get(key);
		if (known) known.at.push(at);
		else all.set(key, { text, isMessage, at: [at], from });
	};
	for (const { id, at, source } of app) add(source, at, inPictures(id));

	const files = globSync("docs/*.md").sort();
	const headings = files.flatMap((path) => partsOf(path).map(({ heading }) => heading.replaceAll("`", "")));
	/** A link in the quotes leads to a heading of docs/, and a step has its number there: "4. ファイルを削除する". */
	const isHeading = (text: string, isLink: boolean) =>
		headings.some((heading) => (isLink ? heading : /^\d+\. (.+)/.exec(heading)?.[1]) === text);
	for (const path of files) {
		const isTrouble = path === "docs/troubleshooting.md";
		const from = isTrouble
			? messages
			: path === "docs/published-plugins.md"
				? ["Gasho.GPUI", "Gasho.Plugins"]
				: screens;
		let isCode = false;
		let isReasons = false;
		for (const [i, line] of readFileSync(path, "utf8").split("\n").entries()) {
			const at = `${path}:${i + 1}`;
			if (/^ *```/.test(line)) isCode = !isCode;
			if (isCode) continue;
			for (const [, quoted = ""] of line.matchAll(/「((?:[^「」]|「[^「」]*」)+)」/g)) {
				const [, link] = /^\[(.+)\]\(.*\)$/.exec(quoted) ?? [];
				const text = link ?? quoted;
				if (isHeading(text, link !== undefined)) continue;
				add(text, at, from, isTrouble && (line.startsWith("#") || /[。…]|: /.test(text)));
			}
			if (!isTrouble) continue;
			// Its tables start with what is shown, in backticks, or with the reasons that a message gives.
			const [, cell = ""] = /^\| (.+?) \|/.exec(line) ?? [];
			if (isReasons && cell !== "---") for (const text of cell.split("・")) add(text, at, from, true);
			isReasons = cell === "理由" || (isReasons && cell !== "");
			for (const [, text = ""] of [...cell.matchAll(/`([^`]+)`/g), ...line.matchAll(/`([^`]+)` と表示/g)])
				add(text.replace(/^[✓✗!] /, ""), at, from, /…|: /.test(text));
		}
	}
	const excluded = new Set(Object.values(others).flat());
	return [...all.values()].filter(({ text }) => !excluded.has(text));
}
