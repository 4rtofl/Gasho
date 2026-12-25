// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { ends, type Line, lineOf, type Part, type Service, services } from "./figure.ts";

/** A line that something goes along; with a "<" it goes from the second part to the first. */
export type Way = Line | `<${Line}`;

/** How much of it stays with a part. Figure.astro has the words. */
export type Kept = "all" | "first" | "repository" | "login";

export interface Thing {
	id: "prompt" | "answer" | "code" | "login" | "versions";
	/** The lines it takes, one step after the other. */
	ways: Way[][];
	/** What stays, and with which part. */
	stays: Partial<Record<Part, Kept>>;
}

export const things: Thing[] = [
	{
		id: "prompt",
		ways: [["app-server"], ["server-daemon"], ["daemon-agent"], ["agent-ai"]],
		stays: { server: "first", agent: "all" },
	},
	{
		id: "answer",
		ways: [["<agent-ai"], ["<daemon-agent"], ["<server-daemon"], ["<app-server"]],
		stays: { server: "first", agent: "all" },
	},
	{
		id: "code",
		ways: [["agent-ai", "agent-github", "<daemon-agent"], ["<server-daemon"], ["<app-server"]],
		stays: { agent: "repository" },
	},
	{ id: "login", ways: [["agent-ai"]], stays: { agent: "login" } },
	{ id: "versions", ways: [["app-maker", "server-maker", "server-github"]], stays: {} },
];

/** The services outside that it goes to, or comes from. */
export const reached = ({ ways }: Thing): Service[] =>
	services.filter((service) => ways.flat().some((way) => ends(lineOf(way))[1] === service));
