// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { loop } from "../film/loop.ts";
import { reserve } from "../film/reserve.ts";

/** When an option of the question is chosen, and when the answer is given, as shares of the time of a scene. */
const CHOSEN = 0.35;
const ANSWERED = 0.5;

/** Says what comes of an answer when its button is pressed. A question can be answered once an option is chosen. */
export function answers(root: HTMLElement) {
	const said = root.querySelector("output");
	const send = root.querySelector<HTMLButtonElement>("[data-send]");
	const count = root.querySelector("[data-count]");
	const kinds = [...root.querySelectorAll<HTMLInputElement>("[name=kind]")];
	const options = [...root.querySelectorAll<HTMLInputElement>("[name=option]")];
	const mains = [...root.querySelectorAll<HTMLElement>("[data-main]")];
	if (!said || !send || !count) return;
	const first = said.textContent;
	const say = (text: string, button?: Element) => {
		said.textContent = text;
		said.classList.toggle("said", Boolean(button));
		root.querySelector(".chosen")?.classList.remove("chosen");
		button?.classList.add("chosen");
	};
	const press = (button: HTMLElement) => {
		if (!button.classList.contains("chosen")) say(button.dataset.says ?? "", button);
	};
	const choose = (option?: HTMLInputElement) => {
		for (const each of options) each.checked = each === option;
		send.disabled = !option;
		count.textContent = option ? "1" : "0";
	};
	said.hidden = false;
	choose(options.find(({ checked }) => checked));

	const player = loop(root, {
		still: Math.max(
			kinds.findIndex(({ checked }) => checked),
			0,
		),
		pressed: "[data-says], .option",
		begin(scene) {
			const kind = kinds[scene];
			if (kind) kind.checked = true;
			choose();
			say(first);
		},
		draw(scene, time, moves, length) {
			const main = mains[scene];
			if (!moves || !main) return;
			if (main === send && time > length * CHOSEN && send.disabled) choose(options[0]);
			if (time > length * ANSWERED) press(main);
		},
	});
	for (const [i, kind] of kinds.entries()) kind.addEventListener("change", () => player.pick(i));
	const scene = () => kinds.findIndex(({ checked }) => checked);
	root.addEventListener("click", ({ target }) => {
		const button = target instanceof Element ? target.closest<HTMLElement>("[data-says]") : null;
		if (!button) return;
		player.hold(scene());
		press(button);
	});
	for (const option of options)
		option.addEventListener("change", () => {
			player.hold(scene());
			choose(option);
			say(first);
		});
	reserve(said, [
		first,
		...[...root.querySelectorAll<HTMLElement>("[data-says]")].map(({ dataset }) => dataset.says ?? ""),
	]);
}
