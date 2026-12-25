// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import type { Line, Part } from "./figure.ts";

/** A line that something goes along; with a "<" it goes from the second part to the first. */
export type Way = Line | `<${Line}`;

/** How much of it stays with a part. The figure has the words in `data-kept` (Figure.astro). */
export type Kept = "all" | "first" | "record" | "repository" | "login";
type Stays = Partial<Record<Part, Kept>>;

export interface Thing {
	id: "prompt" | "answer" | "code" | "login" | "versions";
	/** The lines it takes, one step after the other; `many` is for more than two machines. */
	ways: { few: Way[][]; many: Way[][] };
	/** What stays, and with which part. */
	stays: { few: Stays; many: Stays };
}

export const things: Thing[] = [
	{
		id: "prompt",
		ways: {
			few: [["app-server"], ["server-daemon"], ["daemon-agent"], ["agent-ai"]],
			many: [["app2-server"], ["server-daemon2"], ["daemon2-agent2"], ["agent2-ai"]],
		},
		stays: { few: { server: "first", agent: "all", ai: "record" }, many: { server: "first", agent2: "all" } },
	},
	{
		id: "answer",
		ways: {
			few: [["<agent-ai"], ["<daemon-agent"], ["<server-daemon"], ["<app-server"]],
			many: [["<agent2-ai"], ["<daemon2-agent2"], ["<server-daemon2"], ["<app-server", "<app2-server"]],
		},
		stays: { few: { server: "first", agent: "all", ai: "record" }, many: { server: "first", agent2: "all" } },
	},
	{
		id: "code",
		ways: {
			few: [["agent-ai", "agent-github", "<daemon-agent"], ["<server-daemon"], ["<app-server"]],
			many: [["agent2-ai", "agent2-github", "<daemon2-agent2"], ["<server-daemon2"], ["<app2-server"]],
		},
		stays: { few: { agent: "repository" }, many: { agent: "repository", agent2: "repository" } },
	},
	{
		id: "login",
		ways: { few: [["agent-ai"]], many: [["agent-ai", "agent2-ai"]] },
		stays: { few: { agent: "login" }, many: { agent: "login", agent2: "login" } },
	},
	{
		id: "versions",
		ways: {
			few: [["app-releases", "server-releases", "server-github"]],
			many: [["app-releases", "app2-releases", "server-releases", "server-github"]],
		},
		stays: { few: {}, many: {} },
	},
];
