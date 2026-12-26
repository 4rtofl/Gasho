// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { html, text } from "../../texts.ts";
import { browserOnly } from "../plugins/catalog.ts";

/**
 * In the order that one asks them who does not have Gasho yet: what it costs, what it needs, whether it is safe, and then how
 * it is used. The answers are HTML; the first sentence of each is the answer.
 */
export const questions = () => [
	{
		id: "free",
		q: text("faq-free-question"),
		a: [html("faq-free-answer"), html("faq-free-tokens"), html("faq-free-more")],
	},
	{
		id: "os",
		q: text("faq-os-question"),
		a: [html("faq-os-answer"), html("faq-os-not"), html("faq-os-more")],
	},
	{
		id: "agents",
		q: text("faq-agents-question"),
		a: [html("faq-agents-answer"), html("faq-agents-without-claude"), html("faq-agents-more")],
	},
	{
		id: "privacy",
		q: text("faq-privacy-question"),
		a: [html("faq-privacy-answer"), html("faq-privacy-agents"), html("faq-privacy-more")],
	},
	{
		id: "push",
		q: text("faq-push-question"),
		a: [html("faq-push-answer"), html("faq-push-more")],
	},
	{
		id: "install",
		q: text("faq-install-question"),
		a: [html("faq-install-answer"), html("faq-install-more")],
	},
	{
		id: "existing",
		q: text("faq-existing-question"),
		a: [html("faq-existing-answer"), html("faq-existing-more")],
	},
	{
		id: "browser",
		q: text("faq-browser-question"),
		a: [html("faq-browser-answer"), html("faq-browser-app-first", { browserOnly: browserOnly().length })],
	},
	{
		id: "phone",
		q: text("faq-phone-question"),
		a: [html("faq-phone-answer"), html("faq-phone-more")],
	},
	{
		id: "language",
		q: text("faq-language-question"),
		a: [html("faq-language-answer")],
	},
	{
		id: "team",
		q: text("faq-team-question"),
		a: [html("faq-team-answer"), html("faq-team-more")],
	},
	{
		id: "canary",
		q: text("faq-canary-question"),
		a: [html("faq-canary-answer")],
	},
];

export const plain = (html: string) => html.replace(/<[^>]+>/g, "");
