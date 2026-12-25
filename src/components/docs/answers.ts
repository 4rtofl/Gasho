// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** Says what comes of an answer when its button is pressed. A question can be answered once an option is chosen. */
export function answers(root: HTMLElement) {
	const said = root.querySelector("output");
	const send = root.querySelector<HTMLButtonElement>("[data-send]");
	const count = root.querySelector("[data-count]");
	if (!said || !send || !count) return;
	const first = said.textContent;
	const say = (text: string, button?: Element) => {
		said.textContent = text;
		said.classList.toggle("said", Boolean(button));
		root.querySelector(".chosen")?.classList.remove("chosen");
		button?.classList.add("chosen");
	};
	said.hidden = false;
	send.disabled = !root.querySelector("[name=option]:checked");
	count.textContent = send.disabled ? "0" : "1";

	root.addEventListener("click", ({ target }) => {
		const button = target instanceof Element ? target.closest<HTMLElement>("[data-says]") : null;
		if (button) say(button.dataset.says ?? "", button);
	});
	root.addEventListener("change", ({ target }) => {
		if (!(target instanceof HTMLInputElement)) return;
		if (target.name === "option") {
			send.disabled = false;
			count.textContent = "1";
		}
		say(first);
	});
}
