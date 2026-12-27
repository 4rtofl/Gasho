// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { Readable, Writable } from "node:stream";

/** Where the systems have it. On the runners of GitHub Actions, it is the second one. */
const places = [
	"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
	"/usr/bin/google-chrome",
	"/usr/bin/chromium",
];

const flags = [
	"--headless=new",
	"--remote-debugging-pipe",
	"--no-first-run",
	"--no-default-browser-check",
	"--disable-extensions",
	"--disable-background-networking",
	"--disable-component-update",
	"--hide-scrollbars",
	"--mute-audio",
	// Every tab goes on as if it were the one that is seen.
	"--disable-renderer-backgrounding",
	"--disable-backgrounding-occluded-windows",
	"--disable-background-timer-throttling",
	// The letters are as wide on Linux as on a Mac: not rounded to whole pixels.
	"--font-render-hinting=none",
	// A runner has no graphics card, and /gasho/ draws with WebGL.
	"--enable-unsafe-swiftshader",
];

type Params = Record<string, unknown>;
interface Message {
	id?: number;
	sessionId?: string;
	method?: string;
	params?: Params;
	result?: unknown;
	error?: { message: string };
}

export interface Tab {
	send<Result = unknown>(method: string, params?: Params): Promise<Result>;
	/** Listens to what the DevTools Protocol tells about the tab, "Network.responseReceived". */
	on(method: string, hears: (params: never) => void): void;
	/** The next time that something is told. */
	next(method: string): Promise<void>;
	/** Does a function in the page. It is sent as it is written, so it knows only what it is given. */
	run<Given extends unknown[], Result>(does: (...given: Given) => Result, ...given: Given): Promise<Awaited<Result>>;
}

/** Starts the Chrome of the system, without a window. It is spoken to over a pipe, so it needs no port. */
export async function start() {
	const { CHROME } = process.env;
	const chrome = CHROME || places.find((place) => existsSync(place));
	if (!chrome) throw new Error("Chrome が見つかりません。インストールするか、CHROME に実行ファイルのパスを設定します");
	const profile = mkdtempSync(join(tmpdir(), "widths-"));
	const child = spawn(chrome, [...flags, `--user-data-dir=${profile}`, "about:blank"], {
		stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"],
	});
	const [to, from] = [child.stdio[3] as Writable, child.stdio[4] as Readable];

	let count = 0;
	let ended = false;
	const asked = new Map<number, { resolve(result: unknown): void; reject(error: Error): void }>();
	const listeners = new Map<string, Set<(params: never) => void>>();
	const gone = () => {
		ended = true;
		for (const { reject } of asked.values()) reject(new Error("Chrome が途中で終わりました"));
		asked.clear();
	};
	child.on("exit", gone);
	child.on("error", gone);
	to.on("error", gone);

	let rest: Buffer[] = [];
	from.on("data", (data: Buffer) => {
		let begin = 0;
		for (let end = data.indexOf(0); end >= 0; end = data.indexOf(0, begin)) {
			const message: Message = JSON.parse(Buffer.concat([...rest, data.subarray(begin, end)]).toString());
			rest = [];
			begin = end + 1;
			if (message.id === undefined) {
				for (const hears of listeners.get(`${message.sessionId} ${message.method}`) ?? [])
					hears((message.params ?? {}) as never);
				continue;
			}
			const answer = asked.get(message.id);
			asked.delete(message.id);
			if (message.error) answer?.reject(new Error(message.error.message));
			else answer?.resolve(message.result);
		}
		rest.push(data.subarray(begin));
	});
	const ask = <Result>(method: string, params: Params = {}, sessionId?: string) =>
		new Promise<Result>((resolve, reject) => {
			if (ended) return reject(new Error("Chrome が動いていません"));
			const id = ++count;
			asked.set(id, { resolve: (result) => resolve(result as Result), reject });
			to.write(`${JSON.stringify({ id, method, params, sessionId })}\0`);
		});

	return {
		/** A tab in a window of its own: one behind another would not be drawn. */
		async tab(): Promise<Tab> {
			const { targetId } = await ask<{ targetId: string }>("Target.createTarget", {
				url: "about:blank",
				newWindow: true,
			});
			const { sessionId } = await ask<{ sessionId: string }>("Target.attachToTarget", { targetId, flatten: true });
			const send: Tab["send"] = (method, params) => ask(method, params, sessionId);
			const on: Tab["on"] = (method, hears) => {
				const name = `${sessionId} ${method}`;
				listeners.set(name, (listeners.get(name) ?? new Set()).add(hears));
			};
			return {
				send,
				on,
				next: (method) =>
					new Promise((resolve) => {
						const name = `${sessionId} ${method}`;
						const hears = () => {
							listeners.get(name)?.delete(hears);
							resolve();
						};
						on(method, hears);
					}),
				async run(does, ...given) {
					const { result, exceptionDetails: failed } = await send<{
						result: { value: never };
						exceptionDetails?: { text: string; exception?: { description?: string } };
					}>("Runtime.evaluate", {
						expression: `(${does})(...${JSON.stringify(given)})`,
						awaitPromise: true,
						returnByValue: true,
					});
					if (failed) throw new Error(failed.exception?.description ?? failed.text);
					return result.value;
				},
			};
		},
		async stop() {
			const over = new Promise((resolve) => child.once("exit", resolve));
			if (!ended) {
				child.kill("SIGKILL");
				await over;
			}
			rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
		},
	};
}
