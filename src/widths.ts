// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * `npm run widths`: opens every page of dist/ in Chrome, in every language and at the widths from a phone to a desktop,
 * and prints the texts that do not fit where they are (overflows.ts), and what fails to load or to run. `npm run widths
 * en /customize/ 390` looks only at those.
 */

import { globSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { availableParallelism } from "node:os";
import { extname, join } from "node:path";
import { start, type Tab } from "./chrome.ts";
import { apart, languages } from "./languages.ts";
import { lookAround, type Overflow, overflows, stand } from "./overflows.ts";

/** Phones, tablets and desktops, and where the layout has just changed to that of a wider window (global.css). */
const widths = [320, 360, 390, 430, 600, 768, 861, 1024, 1280, 1920];
/** At these, every scene of the figures is looked at, too. */
const scenic = [320, 390, 861, 1280];

function stop(why: string): never {
	console.log(why);
	process.exit(1);
}

const built = globSync("dist/**/*.html")
	.map(
		(file) =>
			`/${file
				.replaceAll("\\", "/")
				.slice("dist/".length)
				.replace(/index\.html$/, "")}`,
	)
	.sort();
if (built.length === 0) stop("dist/ にページがありません。先に npm run build を実行してください");

const asked = { languages: [] as string[], pages: [] as string[], widths: [] as number[] };
for (const word of process.argv.slice(2)) {
	if (/^\d+$/.test(word)) asked.widths.push(Number(word));
	else if (word.startsWith("/")) asked.pages.push(word);
	else asked.languages.push(word);
}
/** Those on the site, also when dist/ has others (languages.ts), unless they are asked for. */
const wanted =
	asked.languages.length > 0 ? asked.languages : languages.filter((one) => one.published).map(({ id }) => id);
const pages = built
	.map((address) => ({ address, ...apart(address) }))
	.filter(({ id }) => wanted.includes(id))
	.filter(
		({ path, address }) => asked.pages.length === 0 || asked.pages.some((page) => page === path || page === address),
	);
for (const page of asked.pages)
	if (!pages.some(({ path, address }) => page === path || page === address)) stop(`dist/ に ${page} がありません`);
for (const id of asked.languages)
	if (!pages.some((page) => page.id === id)) stop(`dist/ に ${id} のページがありません`);
const at = asked.widths.length > 0 ? asked.widths : widths;
/** Who reads the pages of each language: someone who reads the next one, so that each offer (LanguageOffer.astro) is seen. */
const ids = [...new Set(built.map((address) => apart(address).id))];
const reader = (id: string) => ids[(ids.indexOf(id) + 1) % ids.length] ?? id;

const types: Record<string, string> = {
	".html": "text/html; charset=utf-8",
	".css": "text/css",
	".js": "text/javascript",
	".json": "application/json",
	".svg": "image/svg+xml",
};
const server = createServer(async ({ url = "/" }, response) => {
	const path = decodeURIComponent(new URL(url, "http://localhost").pathname);
	const file = path.endsWith("/") ? `${path}index.html` : path;
	try {
		const body = await readFile(join("dist", file));
		response.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" }).end(body);
	} catch {
		response.writeHead(404).end();
	}
});
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

interface Found {
	page: string;
	what: string;
	widths: Set<number>;
	scenes: Set<string>;
	by: number;
}
const found = new Map<string, Found>();
function add(page: string, what: string, width: number, by = 0, scene = "") {
	const key = `${page} ${what}`;
	const known = found.get(key) ?? { page, what, widths: new Set(), scenes: new Set(), by: 0 };
	known.widths.add(width);
	if (scene) known.scenes.add(scene);
	known.by = Math.max(known.by, by);
	found.set(key, known);
}
const said: Record<Overflow["as"], (overflow: Overflow) => string> = {
	wide: ({ text, of }) => `「${text}」が、枠より広い（枠：${of}）`,
	high: ({ text, of }) => `「${text}」が、枠より高い（枠：${of}）`,
	cut: ({ text, of }) => `「${text}」が、途中で切れて読めない（切っている所：${of || "画面の端"}）`,
	over: ({ text, of }) => `「${text}」が、「${of}」と重なっている`,
	page: () => "ページが、画面より広い",
	mark: ({ of }) => `data-cut の書き方が違う（${of}）`,
};

const chrome = await start();
const began = performance.now();
async function look(tab: Tab, { address, id }: (typeof pages)[number]) {
	// The same on every computer. The pages ask for the system (Page.astro), and for the languages.
	await tab.send("Emulation.setUserAgentOverride", { userAgent: "Linux", acceptLanguage: reader(id) });
	const loaded = tab.next("Page.loadEventFired");
	await tab.send("Page.navigate", { url: origin + address });
	await loaded;
	for (const scenes of [false, true])
		for (const width of at) {
			if (scenes && asked.widths.length === 0 && !scenic.includes(width)) continue;
			await tab.send("Emulation.setDeviceMetricsOverride", {
				width,
				height: width < 700 ? 800 : 900,
				deviceScaleFactor: 2,
				mobile: false,
			});
			for (const overflow of await tab.run(lookAround, scenes)) {
				const { as, at, by, scene } = overflow;
				add(address, `${said[as](overflow)}\n    ${at}`, width, by, scene);
			}
		}
}
const queue = [...pages];
async function work() {
	const tab = await chrome.tab();
	await Promise.all(["Page.enable", "Runtime.enable", "Network.enable"].map((method) => tab.send(method)));
	await tab.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
	await tab.send("Page.addScriptToEvaluateOnNewDocument", { source: `(${stand})(); window.overflows = ${overflows}` });
	let page: (typeof pages)[number] | undefined;
	tab.on("Runtime.exceptionThrown", ({ exceptionDetails: { text, exception } }: Thrown) => {
		if (page) add(page.address, `JavaScript のエラー：${exception?.description?.split("\n")[0] ?? text}`, 0);
	});
	tab.on("Network.responseReceived", ({ response: { status, url } }: Received) => {
		if (page && status >= 400) add(page.address, `${status} を返した：${url.replace(origin, "")}`, 0);
	});
	for (page = queue.shift(); page; page = queue.shift()) await look(tab, page);
}
interface Thrown {
	exceptionDetails: { text: string; exception?: { description?: string } };
}
interface Received {
	response: { status: number; url: string };
}
try {
	// A page waits for its next frame half of the time, so there is room for two of them on each core.
	await Promise.all(Array.from({ length: Math.min(8, 2 * availableParallelism(), pages.length) }, work));
} finally {
	await chrome.stop();
	server.close();
}

for (const { address, id } of pages) {
	const here = [...found.values()].filter(({ page }) => page === address);
	if (here.length === 0) continue;
	console.log(`\n${id}　${address}`);
	for (const { what, widths, scenes, by } of here) {
		const width = [...widths]
			.filter(Boolean)
			.sort((a, b) => a - b)
			.join("・");
		console.log(
			`  ${what}${width && `\n    幅 ${width}・${by} px`}${scenes.size > 0 ? `・場面 ${[...scenes].join("・")}` : ""}`,
		);
	}
}
const seconds = Math.round((performance.now() - began) / 1000);
console.log(
	`\n${new Set(pages.map(({ id }) => id)).size} の言語の ${pages.length} ページを、${at.length} の幅で調べました（${seconds} 秒）。見つかったもの ${found.size}`,
);
if (found.size > 0) process.exitCode = 1;
