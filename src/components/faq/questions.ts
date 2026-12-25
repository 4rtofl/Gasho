// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { html, text } from "../../texts.ts";
import { browserOnly } from "../plugins/catalog.ts";

/** The answers are HTML; the first sentence of each is the answer. */
export const groups = [
	{
		id: "before",
		name: text("faq-group-before"),
		questions: [
			{
				id: "one-machine",
				q: text("faq-one-machine-question"),
				a: [html("faq-one-machine-answer"), html("faq-one-machine-more")],
			},
			{
				id: "windows",
				q: text("faq-windows-question"),
				a: [html("faq-windows-answer")],
			},
			{
				id: "intel-mac",
				q: text("faq-intel-mac-question"),
				a: [html("faq-intel-mac-answer")],
			},
			{
				id: "agents",
				q: text("faq-agents-question"),
				a: [html("faq-agents-answer"), html("faq-agents-more")],
			},
			{
				id: "changes",
				q: text("faq-changes-question"),
				a: [html("faq-changes-answer"), html("faq-changes-more")],
			},
			{
				id: "without-claude",
				q: text("faq-without-claude-question"),
				a: [html("faq-without-claude-answer")],
			},
			{
				id: "browser",
				q: text("faq-browser-question"),
				a: [html("faq-browser-answer"), html("faq-browser-app-first", { browserOnly: browserOnly.length })],
			},
			{
				id: "language",
				q: text("faq-language-question"),
				a: [html("faq-language-answer")],
			},
			{
				id: "canary",
				q: text("faq-canary-question"),
				a: [html("faq-canary-answer")],
			},
		],
	},
	{
		id: "money",
		name: text("faq-group-money"),
		questions: [
			{
				id: "free",
				q: text("faq-free-question"),
				a: [html("faq-free-answer"), html("faq-free-more")],
			},
			{
				id: "tokens",
				q: text("faq-tokens-question"),
				a: [html("faq-tokens-answer"), html("faq-tokens-more")],
			},
			{
				id: "work",
				q: text("faq-work-question"),
				a: [
					html("faq-work-answer"),
					html("faq-work-support"),
					html("faq-work-managed-settings"),
					html("faq-work-more"),
				],
			},
			{
				id: "team",
				q: text("faq-team-question"),
				a: [html("faq-team-answer")],
			},
		],
	},
	{
		id: "data",
		name: text("faq-group-data"),
		questions: [
			{
				id: "privacy",
				q: text("faq-privacy-question"),
				a: [html("faq-privacy-answer"), html("faq-privacy-more")],
			},
			{
				id: "login",
				q: text("faq-login-question"),
				a: [html("faq-login-answer")],
			},
			{
				id: "existing",
				q: text("faq-existing-question"),
				a: [html("faq-existing-answer")],
			},
		],
	},
	{
		id: "using",
		name: text("faq-group-using"),
		questions: [
			{
				id: "push",
				q: text("faq-push-question"),
				a: [html("faq-push-answer"), html("faq-push-more")],
			},
			{
				id: "closing",
				q: text("faq-closing-question"),
				a: [html("faq-closing-answer")],
			},
			{
				id: "terminal",
				q: text("faq-terminal-question"),
				a: [html("faq-terminal-answer"), html("faq-terminal-more")],
			},
			{
				id: "phone",
				q: text("faq-phone-question"),
				a: [html("faq-phone-answer"), html("faq-phone-more")],
			},
			{
				id: "updates",
				q: text("faq-updates-question"),
				a: [html("faq-updates-answer"), html("faq-updates-older"), html("faq-updates-more")],
			},
		],
	},
	{
		id: "leaving",
		name: text("faq-group-leaving"),
		questions: [
			{
				id: "their-server",
				q: text("faq-their-server-question"),
				a: [html("faq-their-server-answer"), html("faq-their-server-more")],
			},
			{
				id: "after",
				q: text("faq-after-question"),
				a: [html("faq-after-answer")],
			},
			{
				id: "uninstall",
				q: text("faq-uninstall-question"),
				a: [html("faq-uninstall-answer"), html("faq-uninstall-more")],
			},
		],
	},
];

export const plain = (html: string) => html.replace(/<[^>]+>/g, "");
