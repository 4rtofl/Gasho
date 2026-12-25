// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../texts.ts";

/** The pages that several lists of them have, by one name. */
export const pages = {
	customize: { label: text("pages-customize"), href: "/customize/" },
	agents: { label: text("pages-agents"), href: "/agents/" },
	machines: { label: text("pages-machines"), href: "/machines/" },
	automations: { label: text("pages-automations"), href: "/automations/" },
	screen: { label: text("pages-screen"), href: "/screen/" },
	how: { label: text("pages-how"), href: "/how-it-works/" },
	start: { label: text("pages-start"), href: "/start/" },
	faq: { label: text("pages-faq"), href: "/faq/" },
};

/** What Gasho does, as the menu of the header and the footer say it: in fewer words than the pages. */
export const features = {
	customize: pages.customize,
	agents: { ...pages.agents, label: text("pages-agents-short") },
	automations: pages.automations,
	screen: pages.screen,
	how: { ...pages.how, label: text("pages-how-short") },
};
