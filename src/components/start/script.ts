// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { motion } from "../film/motion.ts";
import { screens, steps } from "./steps.ts";

export function run(root: HTMLElement) {
	const parts = [...root.querySelectorAll<HTMLElement>("[data-on]")];
	const items = [...root.querySelectorAll<HTMLElement>(".steps li")];
	const says = root.querySelector(".says");
	let at = 0;
	let waiting = 0;

	function show(next: number, focus: boolean) {
		clearTimeout(waiting);
		at = next;
		const screen = screens[at];
		if (!screen) return;
		root.dataset.screen = screen.id;
		root.dataset.moved = "";
		root.toggleAttribute("data-waits", "goesOn" in screen);
		for (const part of parts) part.toggleAttribute("hidden", !part.dataset.on?.split(" ").includes(screen.id));
		items.forEach((item, i) => {
			item.classList.toggle("past", i < screen.step);
			if (i === screen.step) item.setAttribute("aria-current", "step");
			else item.removeAttribute("aria-current");
		});
		const { title = "", press = "", wait = "" } = steps[screen.step] ?? {};
		if (says) says.textContent = "goesOn" in screen ? wait : `${title}。${press}`;
		if ("goesOn" in screen) waiting = window.setTimeout(() => show(at + 1, focus), screen.goesOn);
		const button = [...root.querySelectorAll<HTMLElement>("[data-next]")].find((button) => button.offsetParent);
		// Who goes on with the keys finds the next one to press, and at the end where to go from here.
		if (focus) (button ?? items[screen.step]?.querySelector<HTMLElement>(".next a"))?.focus({ preventScroll: true });
		if ([button, items[screen.step]].some((part) => part && part.getBoundingClientRect().bottom > innerHeight))
			root.scrollIntoView({
				behavior: motion.welcome ? "smooth" : "auto",
			});
	}

	root.addEventListener("click", ({ target, detail }) => {
		const button = target instanceof Element && target.closest<HTMLElement>("[data-next], [data-step], [data-again]");
		if (!button) return;
		if (button.dataset.pick) root.dataset.pick = button.dataset.pick;
		if (button.dataset.step)
			show(
				screens.findIndex(({ step }) => step === Number(button.dataset.step)),
				false,
			);
		else show("again" in button.dataset ? 0 : at + 1, detail === 0);
	});
}
