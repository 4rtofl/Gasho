// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * `npm run compare`: reads what facts.ts and catalog.ts say where Gasho has it, in the latest release of each
 * repository, and prints what differs. What cannot be read there any more is printed too, never taken for the same.
 * So are the names of buttons and the messages that the code does not have (wording.ts), the texts of src/locales/ that
 * were to hold until an Issue closes, and the plugins that an Issue was to bring to the app, once it has.
 * It asks GitHub, so no build and no check runs it. With a GH_TOKEN it may ask more often.
 */

import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { genres, permissionNames, plugins } from "./components/plugins/catalog.ts";
import * as facts from "./facts.ts";
import { inLanguage, written } from "./languages.ts";
import { read as readTexts } from "./locales.ts";
import { isIn, stringsOf, wordings } from "./wording.ts";

let offline = false;
async function get(url: string, method = "GET") {
	const { GH_TOKEN: token } = process.env;
	const asks = token && url.startsWith("https://api.github.com/");
	const headers: HeadersInit = asks ? { authorization: `Bearer ${token}` } : {};
	const response = await fetch(url, { method, headers }).catch(({ message, cause }) => {
		offline = true;
		throw new Error(`${new URL(url).host} につながりません（${cause?.code ?? message}）`);
	});
	if (!response.ok) throw new Error(`${url} は ${response.status} を返しました`);
	return response;
}

/** Asks for the same only once. */
function once<T>(ask: (key: string) => Promise<T>) {
	const asked = new Map<string, Promise<T>>();
	return (key: string) => {
		const answer = asked.get(key) ?? ask(key);
		asked.set(key, answer);
		return answer;
	};
}
/** The tag of a repository's latest release. */
const latest = once(async (repository) => {
	const response = await get(`https://api.github.com/repos/4rtofl/${repository}/releases/latest`);
	return ((await response.json()) as { tag_name: string }).tag_name;
});
/** The files of a repository by their paths, as they are in the latest release. They are only read, never run. */
const filesOf = once(async (repository) => {
	const url = `https://codeload.github.com/4rtofl/${repository}/tar.gz/refs/tags/${await latest(repository)}`;
	const tar = gunzipSync(await (await get(url)).arrayBuffer());
	const files = new Map<string, Buffer>();
	// Each file has 512 bytes before it that say what it is, and is filled up to a multiple of that.
	for (let at = 0; tar[at]; ) {
		const field = (from: number, length: number) =>
			tar.toString("utf8", at + from, at + from + length).replace(/\0.*/s, "");
		const size = Number.parseInt(field(124, 12), 8);
		const path = [field(345, 155), field(0, 100)].filter(Boolean).join("/");
		// The first folder is that of the whole repository.
		if (field(156, 1) === "0") files.set(path.replace(/^[^/]*\//, ""), tar.subarray(at + 512, at + 512 + size));
		at += 512 + Math.ceil(size / 512) * 512;
	}
	return files;
});
/** A file by its repository and its path: "Gasho.Hub/go/go.mod". */
async function read(path: string) {
	const [repository = "", ...folders] = path.split("/");
	const file = (await filesOf(repository)).get(folders.join("/"));
	if (!file) throw new Error(`${await latest(repository)} に、このファイルがありません`);
	return file.toString();
}

const why = (error: unknown) => (error instanceof Error ? error.message : error);

type Value = string | number;
interface Compared {
	as: "same" | "differs" | "unread";
	text: string;
}
async function compare(name: string, ours: Value, from: string, theirs: () => Promise<Value[]>): Promise<Compared> {
	try {
		const values = [...new Set(await theirs())];
		if (values.length === 0) throw new Error("その行がありません");
		if (values.length === 1 && values[0] === ours) return { as: "same", text: name };
		const text = `${name}\n  サイト：${ours}\n  本体　：${values.join("、")}\n  参照元：${from}`;
		return { as: "differs", text };
	} catch (error) {
		return { as: "unread", text: `${name}\n  理由　：${why(error)}\n  参照元：${from}` };
	}
}

/** The values that the lines like this one have. "10 * 1024 * 1024" is one. */
async function values(path: string, line: string, ours: Value): Promise<Value[]> {
	const [, before = "", unit = "1", after = ""] = /^(.*?)#(?: × ([\d_]+))?(.*)$/.exec(line) ?? [];
	const plain = (text: string) => text.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/ +/g, "\\s+");
	const number = "[\\d_]+(?:\\.\\d+)?";
	const found = (await read(path)).matchAll(
		RegExp(`(?<!\\w)${plain(before)}(${number}(?: ?\\* ?${number})*)${plain(after)}`, "g"),
	);
	return [...found].map(([, value = ""]) => {
		if (typeof ours === "string") return value;
		const product = value.split("*").reduce((all, part) => all * Number(part.replaceAll("_", "")), 1);
		return product / Number(unit.replaceAll("_", ""));
	});
}

const checks: Promise<Compared>[] = [];

const texts = [...readTexts(written).texts.values()];
/** The texts that say a value, to read again when it changes. */
const saying = (name: string) => {
	const ids = texts.filter(({ values }) => values.includes(name)).map(({ id }) => id);
	return ids.length > 0 ? `\n  使う文：${ids.join("・")}` : "";
};

const code = readFileSync(new URL("facts.ts", import.meta.url), "utf8");
for (const [name, ours] of Object.entries(facts)) {
	if ((typeof ours !== "number" && typeof ours !== "string") || name === "editionName") continue;
	const [comment = ""] = RegExp(`/\\*\\*(?:(?!\\*/).)*\\*/\nexport const ${name} =`, "s").exec(code) ?? [];
	const lines = [...comment.matchAll(/@from (\S+) (.+?)(?: \*\/)?$/gm)];
	if (lines.length === 0) checks.push(compare(name, ours, "facts.ts に @from がありません", async () => []));
	for (const [, path = "", line = ""] of lines)
		checks.push(compare(name, ours, `${path}  ${line}${saying(name)}`, () => values(path, line, ours)));
}

for (const [program, { folder, ...systems }] of Object.entries(facts.downloads)) {
	for (const [system, { file, megabytes }] of Object.entries(systems))
		checks.push(
			compare(`downloads.${program}.${system}`, `${megabytes} MB`, folder + file, async () => {
				const size = Number((await get(folder + file, "HEAD")).headers.get("content-length"));
				if (!size) throw new Error("ファイルの大きさが返りません");
				return [`${Math.round(size / 1024 ** 2)} MB`];
			}),
		);
}

interface Catalog {
	genres: { id: string; name: string }[];
	plugins: {
		id: string;
		name: string;
		version: string;
		description: string;
		genre: string;
		permissions: string[];
		wasm?: { permissions?: string[] };
		/** The tag of its release. */
		release: string;
	}[];
}
const catalog = once(async (url) => (await (await get(url)).json()) as Catalog);
const url = "https://github.com/4rtofl/Gasho.Plugins/releases/download/catalog/catalog.json";
const ids = (all: { id: string }[]) =>
	all
		.map(({ id }) => id)
		.sort()
		.join("・");
const [listed, genresOf, may] = inLanguage(written, () => [plugins(), genres(), permissionNames()] as const);
checks.push(compare("catalog.ts のプラグイン", ids([...listed]), url, async () => [ids((await catalog(url)).plugins)]));
const names = "Gasho.GPUI/src/plugin.rs";
for (const { id, name, version, does, genre, permissions = {} } of listed) {
	const theirs = async () => {
		const { genres, plugins } = await catalog(url);
		const plugin = plugins.find((plugin) => plugin.id === id);
		if (!plugin) throw new Error("カタログにありません");
		return { ...plugin, genre: genres.find(({ id }) => id === plugin.genre)?.name ?? plugin.genre };
	};
	const asked = Object.entries(may).flatMap(([id, name]) => (id in permissions ? [name] : []));
	const needs = (labels: string[]) => labels.sort().join("・") || "なし";
	checks.push(
		compare(`${id} の name`, name, url, async () => [(await theirs()).name]),
		compare(`${id} の version`, version, url, async () => [(await theirs()).version]),
		compare(`${id} の does`, does, url, async () => [(await theirs()).description]),
		compare(`${id} の genre`, genresOf[genre], url, async () => [(await theirs()).genre]),
		// The app names the permissions.
		compare(`${id} の permissions`, needs(asked), `${url} と ${names}`, async () => {
			const { permissions, wasm } = await theirs();
			const labels = new Map(
				[...(await read(names)).matchAll(/"([\w.]+)" => "(.+?)"/g)].map(([, id, name]) => [id, name]),
			);
			return [needs([...permissions, ...(wasm?.permissions ?? [])].map((id) => labels.get(id) ?? id))];
		}),
	);
}

/** What the app shows by itself, and where in its screen a plugin can add to: what stands there in its code. */
const drawn = {
	places: ["Gasho.GPUI/src/plugin_views.rs", /(?<=^pub const PLACES: .*?)\("(\w+)", (?=.*?^\];$)/gms],
	lists: ["Gasho.GPUI/src/session_list.rs", /^pub const CONTRIBUTES: &str = "(\w+)";$/gm],
	chat: ["Gasho.GPUI/src/plugin.rs", /\bconst JUST_CHAT: &str = "([a-z\d-]+)";/g],
	themes: ["Gasho.GPUI/src/ui/theme/builtin.rs", /\bSelf::\w+ => "([a-z\d-]+)",/g],
} as const;
async function inCode(what: keyof typeof drawn) {
	const [path, line] = drawn[what];
	const found = [...(await read(path)).matchAll(line)].map(([, name = ""]) => name);
	if (found.length === 0) throw new Error(`${path} に、${what} の行がありません`);
	return found;
}
const placesInApp = async () => (await Promise.all([inCode("places"), inCode("lists")])).flat();
const inApp = listed.filter(({ inApp }) => inApp);
checks.push(
	compare("pluginPlaces", facts.pluginPlaces.join("・"), `${drawn.places[0]}・${drawn.lists[0]}`, async () => [
		(await placesInApp()).sort().join("・"),
	]),
	compare(
		"アプリで使えるプラグイン（catalog.ts の inApp）",
		ids(inApp),
		Object.values(drawn)
			.map(([path]) => path)
			.join("・"),
		async () => {
			const [places, own] = await Promise.all([
				placesInApp(),
				Promise.all([inCode("chat"), inCode("themes")]).then((found) => found.flat()),
			]);
			const { plugins } = await catalog(url);
			const shown = await Promise.all(
				plugins.map(async ({ id, release }) => {
					if (own.includes(id)) return true;
					const file = `https://raw.githubusercontent.com/4rtofl/Gasho.Plugins/${release}/${id}/gasho-plugin.json`;
					const { wasm } = (await (await get(file)).json()) as { wasm?: { contributes?: object } };
					return Object.keys(wasm?.contributes ?? {}).some((place) => places.includes(place));
				}),
			);
			return [ids(plugins.filter((_, i) => shown[i]))];
		},
	),
);

const strings = once(async (repository) => {
	const found = stringsOf(await filesOf(repository));
	if (found.size === 0) throw new Error("コードから文字列を読み取れません");
	return found;
});
/** The names and messages that the code has, and those that it does not have. One repository that cannot be read is said once. */
async function lookFor() {
	const all = wordings(texts.filter(({ id }) => id.startsWith("app-")));
	const versions = new Map<string, string>();
	const unread: Compared[] = [];
	await Promise.all(
		[...new Set(all.flatMap(({ from }) => from))].map(async (repository) => {
			try {
				await strings(repository);
				versions.set(repository, await latest(repository));
			} catch (error) {
				unread.push({ as: "unread", text: `画面の言葉とメッセージ\n  理由　：${why(error)}\n  参照元：${repository}` });
			}
		}),
	);
	const readable = all.filter(({ from }) => from.every((repository) => versions.has(repository)));
	const looked = readable.map(async ({ text, isMessage, at, from }) => ({
		has: isIn(await Promise.all(from.map(strings)), text, isMessage),
		text: `${text}\n  サイト：${at.join("・")}\n  本体　：${from.map((repository) => versions.get(repository)).join("・")} にありません`,
	}));
	const { yes = [], no = [] } = Object.groupBy(await Promise.all(looked), ({ has }) => (has ? "yes" : "no"));
	return { has: yes, lacks: no, unread };
}

const issue = once(async (name) => {
	const [repository, number] = name.split("#");
	const response = await get(`https://api.github.com/repos/${repository}/issues/${number}`);
	return (await response.json()) as { state: "open" | "closed"; title: string };
});
const untils = [
	...texts.flatMap(({ id, at, source, until }) =>
		until.map((name) => ({ name, now: `${id}（${at}）\n  今の文：${source}` })),
	),
	...listed.flatMap(({ id, issue }) =>
		issue ? [{ name: `4rtofl/Gasho.Epic#${issue}`, now: `${id} の issue（catalog.ts）\n  今　　：準備中` }] : [],
	),
];
const waiting = untils.map(async ({ name, now }) => {
	const text = `${now}\n  Issue ：${name}`;
	try {
		const { state, title } = await issue(name);
		return { as: state, text: `${text} ${title}` };
	} catch (error) {
		return { as: "unknown" as const, text: `${text}\n  理由　：${why(error)}` };
	}
});

const print = (heading: string, all: { text: string }[]) => {
	if (all.length > 0) console.log(`${heading}\n\n${all.map(({ text }) => text).join("\n\n")}\n`);
};
const { same = [], differs = [], unread = [] } = Object.groupBy(await Promise.all(checks), ({ as }) => as);
const { has, lacks, unread: unreadCode } = await lookFor();
unread.push(...unreadCode);
const { open = [], closed = [], unknown = [] } = Object.groupBy(await Promise.all(waiting), ({ as }) => as);
print("違う値", differs);
print("読めなかった値", unread);
print("本体にない言葉とメッセージ", lacks);
print("Issue が閉じたので、見直す文", closed);
print("Issue の状態を確認できなかった文", unknown);
console.log(`同じ値 ${same.length}・違う値 ${differs.length}・読めなかった値 ${unread.length}`);
console.log(`本体にある言葉とメッセージ ${has.length}・ない言葉とメッセージ ${lacks.length}`);
console.log(`Issue が開いている文 ${open.length}・閉じた文 ${closed.length}・確認できなかった文 ${unknown.length}`);
if (offline) console.log("つながらなかったものがあります。ネットワークにつないで、もう一度実行してください");
if (differs.length + unread.length + lacks.length + closed.length + unknown.length > 0) process.exitCode = 1;
