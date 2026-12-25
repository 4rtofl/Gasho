// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { setTimeout } from "node:timers/promises";

const url =
	"https://raw.githubusercontent.com/google/fonts/295d98a7a0c17c68f1341eaeea354e7960ea70d3/ofl/notosansjp/NotoSansJP%5Bwght%5D.ttf";
const sha256 = "c2f3b4d463500a2ddcd3849cded1fceeb9fd6d1c32e6cbecd568453ba50fc68f";
const copy = resolve("node_modules/.cache/NotoSansJP.ttf");

export const digest = (data: Uint8Array) => createHash("sha256").update(data).digest("hex");

/** All of Noto Sans JP in one file. npm has it in 120 parts, and a part always comes with letters no page has. */
export const notoSansJp = async () => {
	if (existsSync(copy)) {
		const font = readFileSync(copy);
		if (digest(font) === sha256) return font;
	}
	let response = await fetch(url);
	// GitHub answers with a 503 now and then, and that stopped the build of a page that was right.
	for (let waited = 2; response.status >= 500 && waited <= 16; waited *= 2) {
		await setTimeout(waited * 1000);
		response = await fetch(url);
	}
	if (!response.ok) throw new Error(`Noto Sans JP: ${response.status} ${url}`);
	const font = Buffer.from(await response.arrayBuffer());
	if (digest(font) !== sha256) throw new Error(`Noto Sans JP is not the one expected: ${url}`);
	mkdirSync(dirname(copy), { recursive: true });
	writeFileSync(copy, font);
	return font;
};
