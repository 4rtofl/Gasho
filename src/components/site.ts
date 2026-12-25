// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../texts.ts";

/** The pages that the menus at the top and at the bottom both have, by one name. */
export const pages = {
	customize: { label: text("pages-customize"), href: "/customize/" },
	agents: { label: text("pages-agents"), href: "/agents/" },
	machines: { label: text("pages-machines"), href: "/machines/" },
	automations: { label: text("pages-automations"), href: "/automations/" },
	screen: { label: text("pages-screen"), href: "/screen/" },
	how: { label: text("pages-how"), href: "/how-it-works/" },
	start: { label: text("pages-start"), href: "/start/" },
	examples: { label: text("pages-examples"), href: "/examples/" },
	terminal: { label: text("pages-terminal"), href: "/terminal/" },
	faq: { label: text("pages-faq"), href: "/faq/" },
};
