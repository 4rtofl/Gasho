// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { loop } from "../film/loop.ts";
import { motion } from "../film/motion.ts";
import { screens, times } from "./steps.ts";

/** How long before the figure goes on by itself its button is seen to be pressed, in ms. */
const PRESS = 420;

const firstOf = (step: number) => screens.findIndex((screen) => screen.step === step);

export function run(root: HTMLElement) {
	const parts = [...root.querySelectorAll<HTMLElement>("[data-on]")];
	const items = [...root.querySelectorAll<HTMLElement>(".steps li")];
	const says = root.querySelector(".says");
	let at = 0;
	let waiting = 0;

	function show(next: number) {
		clearTimeout(waiting);
		at = next;
		const screen = screens[at];
		if (!screen) return;
		root.dataset.screen = screen.id;
		root.dataset.moved = "";
		root.removeAttribute("data-presses");
		if (at > 0) root.removeAttribute("data-fresh");
		root.toggleAttribute("data-waits", "goesOn" in screen);
		for (const part of parts) part.toggleAttribute("hidden", !part.dataset.on?.split(" ").includes(screen.id));
		items.forEach((item, i) => {
			item.classList.toggle("past", i < screen.step);
			if (i === screen.step) item.setAttribute("aria-current", "step");
			else item.removeAttribute("aria-current");
		});
		const { now = "", wait = "" } = items[screen.step]?.dataset ?? {};
		if (says) says.textContent = "goesOn" in screen ? wait : now;
	}

	const player = loop(root, {
		pressed: "[data-next]",
		begin: (scene) => show(firstOf(scene)),
		draw(scene, time, moves) {
			if (!moves) return;
			let screen = firstOf(scene);
			let end = times[screen] ?? 0;
			while (time >= end && screens[screen + 1]?.step === scene) end += times[++screen] ?? 0;
			if (screen !== at) show(screen);
			root.toggleAttribute("data-presses", end - time < PRESS);
		},
	});

	/** The reader goes on to a screen, and through those that go on by themselves, whatever becomes of the figure. */
	function goTo(next: number, focus: boolean) {
		// On a phone, the window becomes higher with it.
		const grows = root.hasAttribute("data-fresh") && root.querySelector(".window");
		show(next);
		const screen = screens[next];
		if (!screen) return;
		player.follow(screen.step);
		if ("goesOn" in screen) waiting = window.setTimeout(() => goTo(next + 1, focus), screen.goesOn);
		const item = items[screen.step];
		const button = [...root.querySelectorAll<HTMLElement>("[data-next]")].find((button) => button.offsetParent);
		const onward = [...(item?.querySelectorAll<HTMLElement>(".next a") ?? [])];
		// Who goes on with the keys finds the next one to press, and at the end where to go from here.
		if (focus) (button ?? onward.find((link) => link.offsetParent))?.focus({ preventScroll: true });
		if ([button, item, grows].some((part) => part && part.getBoundingClientRect().bottom > innerHeight))
			root.scrollIntoView({ behavior: motion.welcome ? "auto" : "instant" });
	}

	// The links of the last step stay while the keyboard is on them: they would be gone with the next one.
	const links = root.querySelector(".next");
	links?.addEventListener("focusin", () => player.wait(links.querySelector(":focus-visible") !== null));
	links?.addEventListener("focusout", () => player.wait(false));

	root.addEventListener("click", ({ target, detail }) => {
		const button = target instanceof Element && target.closest<HTMLElement>("[data-next], [data-step], [data-again]");
		if (!button) return;
		if (button.dataset.pick) root.dataset.pick = button.dataset.pick;
		if (button.dataset.step) return player.pick(Number(button.dataset.step));
		const next = "again" in button.dataset ? 0 : at + 1;
		player.hold(screens[next]?.step);
		goTo(next, detail === 0);
	});
}
