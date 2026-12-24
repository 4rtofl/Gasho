// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** How far the light reaches around a part, in px. */
const ROOM = 5;

/** Lights the part of the window that the item under the pointer is about, and the item of the part under it. */
export function screen(root: HTMLElement) {
	const window = root.querySelector<HTMLElement>(".window");
	const light = root.querySelector<HTMLElement>(".light");
	const items = [...root.querySelectorAll<HTMLElement>("li")];
	const about = items.map((item, i) => item.dataset.about ?? String(i + 1));
	const parts = about.map((part) => root.querySelector<HTMLElement>(`[data-part="${part}"]`));
	if (!window || !light) return;
	let shown = -1;

	function show(i: number) {
		if (i === shown || !window || !light) return;
		shown = i;
		items.forEach((item, at) => {
			item.classList.toggle("lit", at === i);
		});
		const part = parts[i];
		for (const other of new Set(parts)) other?.toggleAttribute("data-lit", other === part);
		window.toggleAttribute("data-lit", Boolean(part));
		if (!part) return;
		const outer = window.getBoundingClientRect();
		const { left, top, right, bottom } = part.getBoundingClientRect();
		const x = Math.max(3, left - outer.left - ROOM);
		const y = Math.max(3, top - outer.top - ROOM);
		light.style.translate = `${x}px ${y}px`;
		light.style.width = `${Math.min(outer.width - 3, right - outer.left + ROOM) - x}px`;
		light.style.height = `${Math.min(outer.height - 3, bottom - outer.top + ROOM) - y}px`;
	}

	root.addEventListener("pointerover", ({ target, pointerType }) => {
		if (pointerType !== "mouse" || !(target instanceof Element)) return;
		const item = target.closest("li");
		show(item ? items.indexOf(item) : about.indexOf(target.closest<HTMLElement>("[data-part]")?.dataset.part ?? ""));
	});
	root.addEventListener("pointerleave", () => show(-1));

	/** Where the window stays above the list (a phone), it is the item that has come to be under it. */
	function follow() {
		if (!window || getComputedStyle(window).position !== "sticky") return;
		const { bottom, left } = window.getBoundingClientRect();
		const [first, last] = [items[0], items.at(-1)].map((item) => item?.getBoundingClientRect());
		const line = bottom + 48;
		if (!first || !last || first.right <= left) return;
		if (first.top > bottom + 12 || last.bottom < line - 30) return show(-1);
		show(items.findIndex((item) => item.getBoundingClientRect().bottom > line));
	}
	addEventListener("scroll", follow, { passive: true });
}
