// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import House from "@lucide/astro/icons/house";
import KeyRound from "@lucide/astro/icons/key-round";
import Puzzle from "@lucide/astro/icons/puzzle";
import Settings from "@lucide/astro/icons/settings";
import { text } from "../../texts.ts";
import type { When } from "../film/script.ts";

/** Always, or from when until when. */
export type Open = boolean | When;
export interface MenuItem {
	icon: typeof House;
	label: string;
	/** Its name for the pointer and the camera. */
	spot?: string;
	/** Whether it is the open one. */
	open?: Open | undefined;
	badge?: string;
	/** The attributes that say when it is there. */
	when?: object;
}
/** What the app's sidebar has, in its order. A plugin's own item comes before the settings. */
export const menu = (own?: MenuItem): MenuItem[] => [
	{ icon: House, label: text("app-home"), spot: "home" },
	{ icon: KeyRound, label: text("app-terminals"), spot: "terminals" },
	{ icon: Puzzle, label: text("app-plugins"), spot: "plugins" },
	...(own ? [own] : []),
	{ icon: Settings, label: text("app-settings"), spot: "settings" },
];
