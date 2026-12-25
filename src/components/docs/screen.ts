// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { loop } from "../film/loop.ts";

/** How far the light reaches around a part, in px. */
const ROOM = 5;

/** Lights one part of the window after another, and the item that is about it, or those that the reader is at. */
export function screen(root: HTMLElement) {
	const view = root.querySelector<HTMLElement>(".view");
	const window = root.querySelector<HTMLElement>(".window");
	const light = root.querySelector<HTMLElement>(".light");
	const items = [...root.querySelectorAll<HTMLElement>("li")];
	const about = items.map((item, i) => item.dataset.about ?? String(i + 1));
	const parts = about.map((part) => root.querySelector<HTMLElement>(`[data-part="${part}"]`));
	if (!view || !window || !light) return;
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

	const player = loop(root, { watched: view, begin: show });
	/** The reader is at an item: it stays lit, and goes on from there once they are not. */
	function be(at: number) {
		player.wait(at >= 0);
		if (at >= 0 && at !== shown) player.pick(at);
		else if (at < 0 && !player.moves) show(-1);
	}

	root.addEventListener("pointerover", ({ target, pointerType }) => {
		if (pointerType !== "mouse" || !(target instanceof Element)) return;
		const item = target.closest("li");
		be(item ? items.indexOf(item) : about.indexOf(target.closest<HTMLElement>("[data-part]")?.dataset.part ?? ""));
	});
	root.addEventListener("pointerleave", () => be(-1));

	/** Where the window stays above the list, it is the item that has come to be under it. */
	function follow() {
		if (!view || getComputedStyle(view).position !== "sticky") return;
		const { bottom, left } = view.getBoundingClientRect();
		const [first, last] = [items[0], items.at(-1)].map((item) => item?.getBoundingClientRect());
		const line = bottom + 48;
		if (!first || !last || first.right <= left) return;
		if (first.top > bottom + 12 || last.bottom < line - 30) return be(-1);
		be(items.findIndex((item) => item.getBoundingClientRect().bottom > line));
	}
	addEventListener("scroll", follow, { passive: true });
}
