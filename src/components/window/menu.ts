// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import House from "@lucide/astro/icons/house";
import KeyRound from "@lucide/astro/icons/key-round";
import Puzzle from "@lucide/astro/icons/puzzle";
import Settings from "@lucide/astro/icons/settings";
import { text } from "../../texts.ts";
import type { When } from "../film/script.ts";

export interface MenuItem {
	icon: typeof House;
	label: string;
	/** Its name for the pointer and the camera. */
	spot?: string;
	/** Whether it is the open one: always, or from when until when. */
	open?: boolean | When;
	/** When it is there. */
	when?: When;
}
/** What the app's sidebar has by itself. A plugin's own item comes before the settings. */
export const menu = {
	home: { icon: House, label: text("app-home"), spot: "home" },
	terminals: { icon: KeyRound, label: text("app-terminals"), spot: "terminals" },
	plugins: { icon: Puzzle, label: text("app-plugins"), spot: "plugins" },
	settings: { icon: Settings, label: text("app-settings"), spot: "settings" },
} satisfies Record<string, MenuItem>;
