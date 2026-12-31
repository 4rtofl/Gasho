// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * `npm run unlisted`: prints the changes that are in the releases of Gasho and not in src/data/changelog.yaml, by the
 * version they came out in. One is there when the refs of that version, or of a later one, have its Issue or its pull
 * request. `npm run unlisted 1.120` starts from that version. It only reads GitHub, as GH_TOKEN or `gh` may.
 */

import {
	collectUnlisted,
	DEFAULT_FROM,
	githubToken,
	StopError,
	VERSION_PATTERN,
	versionCollator,
} from "./changelog-lib.ts";

const [from = DEFAULT_FROM] = process.argv.slice(2);

function stop(why: string): never {
	console.log(why);
	process.exit(1);
}
if (!VERSION_PATTERN.test(from)) stop("調べ始めるバージョンは、npm run unlisted 1.120 のように書きます");

try {
	const token = githubToken();
	const { versions, dates, written, unlisted, unread } = await collectUnlisted(token, from);

	for (const [at] of [...versions].sort(([a], [b]) => versionCollator.compare(b, a))) {
		const here = unlisted.filter((change) => change.in === at);
		if (here.length === 0 && written.has(at)) continue;
		const day = dates.get(at) ?? "";
		console.log(`${at}（${day} に公開${written.has(at) ? "" : "。Change log にまだない"}）`);
		console.log(`${here.map(({ ref, author, title }) => `  ${ref}（${author}）${title}\n`).join("")}`);
	}
	if (unread.length > 0) console.log(`PR の一覧を読めなかったリリース：${unread.join("・")}\n`);
	console.log(`${from} からのリリースで、Change log にない変更 ${unlisted.length}`);
	if (unlisted.length + unread.length > 0 || [...versions.keys()].some((at) => !written.has(at))) {
		process.exitCode = 1;
	}
} catch (error) {
	if (error instanceof StopError) stop(error.message);
	throw error;
}
