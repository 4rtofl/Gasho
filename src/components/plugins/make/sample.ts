// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { readFileSync } from "node:fs";
import { inLanguage, written } from "../../../languages.ts";
import { text } from "../../../texts.ts";

/**
 * The plugin that the pages make: buttons, below a conversation, for the requests one sends over and over. Its files are
 * in samples/requests/, and the CI builds them (ci.yml). The pages show them as they are there, but for what is Japanese
 * in them, which the other languages have in their own words.
 */
export const kinds = { "Cargo.toml": "toml", "gasho-plugin.json": "json", "src/lib.rs": "rust" } as const;
export type File = keyof typeof kinds;
export const isFile = (name: string): name is File => Object.hasOwn(kinds, name);

const said = {
	"Cargo.toml": [],
	"gasho-plugin.json": ["plugins-make-plugin", "plugins-make-plugin-does"],
	"src/lib.rs": ["plugins-make-request-test", "plugins-make-request-changes"],
} as const;

export function file(name: File) {
	let code = readFileSync(`samples/requests/${name}`, "utf8").trimEnd();
	for (const id of said[name]) {
		const there = JSON.stringify(inLanguage(written, () => text(id)));
		if (!code.includes(there)) throw new Error(`samples/requests/${name} に ${there} がありません（${id}）`);
		code = code.replace(there, () => JSON.stringify(text(id)));
	}
	return code;
}

export const requests = () => [text("plugins-make-request-test"), text("plugins-make-request-changes")];
export const another = () => text("plugins-make-request-commit");
export const name = () => text("plugins-make-plugin");

/** One of the requests, as a line of the code. */
export const line = (request: string) => `    ${JSON.stringify(request)},`;
/** The list of the requests, line by line: the code from there on, and what comes before the requests and after them. */
export function list() {
	const lines = file("src/lib.rs").split("\n");
	const from = lines.findIndex((line) => line.startsWith("const REQUESTS"));
	const to = lines.indexOf("];", from);
	const [start, end] = [lines[from], lines[to]];
	if (!start || !end || lines.slice(from + 1, to).join() !== requests().map(line).join())
		throw new Error("samples/requests/src/lib.rs の REQUESTS に、指示が 1 行ずつ並んでいません");
	return { start, end, rest: lines.slice(to + 1) };
}
export function changed() {
	const { start, end } = list();
	return [start, ...[...requests(), another()].map(line), end].join("\n");
}

export const prepare = `rustup target add wasm32-wasip3
cargo new --lib requests && cd requests`;
export const build = "cargo build --release --target wasm32-wasip3";
/** Puts together what Gasho takes: the folder dist/. The file of cargo changes with each build, the other one stays. */
export const collect = "mkdir -p dist && cp gasho-plugin.json dist/";
export const copy = "cp target/wasm32-wasip3/release/requests.wasm dist/daemon.wasm";
export const link = "gasho-hub plugin add --link dist";
export const install = [build, collect, copy, link].join("\n");
export const again = [build, copy].join("\n");

const wished = () => {
	const [first = "", second = ""] = requests();
	return { first, second, third: another() };
};
/** The same, asked of an agent. */
export const wish = () => `${text("plugins-make-wish")}

${text("plugins-make-wish-does")}
${text("plugins-make-wish-buttons", wished())}

${text("plugins-make-wish-read")}
- ${text("plugins-make-wish-read-docs")}
- ${text("plugins-make-wish-read-guide")}
- ${text("plugins-make-wish-read-parts")}
- ${text("plugins-make-wish-read-code")}

${text("plugins-make-wish-manifest")}
${text("plugins-make-wish-install")}`;
