// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { motion } from "../film/motion.ts";
import { colorNames, label, requests, themes, working } from "./values.ts";

/**
 * The window beside the text changes as deep as the text that is read: the colors from depth 1 on, a plugin's parts at
 * 2, the board at 3, the visitor's own part from 4 on, and the app's code at 5. What the visitor chooses at one depth
 * stays at the others.
 */
export function customize(walk: HTMLElement) {
	const app = walk.querySelector<HTMLElement>(".app");
	const stage = walk.querySelector<HTMLElement>(".stage");
	if (!app || !stage) return;
	const all = <T extends HTMLElement = HTMLElement>(selector: string) => [...walk.querySelectorAll<T>(selector)];

	let depth = 0;
	let colors = { ...themes[1]?.colors } as Record<string, string>;
	const taken = new Set<string>();
	const asked = new Set<string>();
	let own = label;
	let amber = working;
	/** Where a phone's window looks, in --u from the left (App.astro): at each depth, and at the part of a plugin. */
	const looks = [0, 0, 440, 184, 440, 0];
	const places: Record<string, number> = { kanban: 0, ok: 184, "github-implement": 184 };
	let look: number | undefined;

	function draw() {
		if (!app || !stage) return;
		const shown = depth > 0 ? colors : (themes[0]?.colors ?? {});
		for (const name of colorNames) app.style.setProperty(`--${name}`, shown[name] ?? "");
		app.style.setProperty("--look", String(look ?? looks[depth]));
		app.style.setProperty("--working", depth === 5 ? amber : "#fe9a00");
		for (const input of all<HTMLInputElement>("[data-color]")) input.value = colors[input.dataset.color ?? ""] ?? "";
		for (const text of all("[data-shows]")) text.textContent = colors[text.dataset.shows ?? ""] ?? "";
		for (const button of all("[data-theme-of]")) {
			const theme = themes.find(({ name }) => name === button.dataset.themeOf)?.colors;
			button.ariaPressed = String(theme !== undefined && colorNames.every((name) => theme[name] === colors[name]));
		}

		const board = depth === 3;
		app.toggleAttribute("data-board", board);
		app.toggleAttribute("data-marks", depth === 2 || depth === 4);
		for (const part of all("[data-part]")) {
			const id = part.dataset.part ?? "";
			const mine = id === "changes";
			part.hidden = mine ? depth < 4 : depth < 2 || taken.has(id) || (depth > 3 && part.classList.contains("panel"));
			part.classList.toggle("old", !mine && depth > 2);
		}
		for (const input of all<HTMLInputElement>("[data-switch]")) input.checked = !taken.has(input.dataset.switch ?? "");
		for (const screen of all(".screen")) screen.hidden = screen.classList.contains("board") !== board;

		drawBoard();
		for (const input of all<HTMLInputElement>("[data-label]")) if (input.value !== own) input.value = own;
		for (const text of all("[data-shows-label]")) text.textContent = own.trim() || label;
		for (const input of all<HTMLInputElement>("[data-working]")) input.value = amber;
		for (const text of all("[data-shows-working]")) text.textContent = amber.replace("#", "0x");
		stage.dataset.depth = String(depth);
		for (const written of all("[data-of]")) written.hidden = Number(written.dataset.of) !== depth;
	}
	function drawBoard() {
		const counts = [0, 0, 0];
		// The cards that a request moves come in on top of their new column.
		const moved = requests.filter(({ id }) => asked.has(id)).map(({ card }) => card as string);
		const cards = all("[data-card]");
		const order = [...cards].sort(
			(a, b) => Number(moved.includes(b.dataset.card ?? "")) - Number(moved.includes(a.dataset.card ?? "")),
		);
		for (const card of order) {
			const request = requests.find(({ id, card: name }) => asked.has(id) && name === card.dataset.card);
			const column = request ? 0 : Number(card.dataset.column);
			card.classList.toggle("moved", request !== undefined);
			card.style.setProperty("--column", String(column));
			card.style.setProperty("--row", String(counts[column]));
			counts[column] = (counts[column] ?? 0) + 1;
			const why = card.querySelector<HTMLElement>("[data-why]");
			if (why) why.textContent = request?.why ?? why.dataset.why ?? "";
		}
		for (const count of all("[data-count]")) count.textContent = String(counts[Number(count.dataset.count)]);
		for (const talk of all("[data-request-in]")) talk.hidden = !asked.has(talk.dataset.requestIn ?? "");
		for (const note of all(".reloaded")) note.hidden = asked.size === 0;
		for (const rule of all("[data-rule]")) rule.classList.toggle("on", asked.has(rule.dataset.rule ?? ""));
		for (const button of all("[data-request]")) button.ariaPressed = String(asked.has(button.dataset.request ?? ""));
	}

	let first: ReturnType<typeof setTimeout> | undefined;
	function enter(next: number) {
		if (next === depth) return;
		depth = next;
		look = undefined;
		clearTimeout(first);
		// The first request is made for the visitor, once the board has been seen without it.
		if (depth === 3 && asked.size === 0) {
			const ask = () => {
				asked.add(requests[0].id);
				draw();
			};
			if (!motion.welcome) ask();
			else first = setTimeout(ask, 1300);
		}
		draw();
	}

	walk.addEventListener("input", ({ target }) => {
		if (!(target instanceof HTMLInputElement)) return;
		const { color, switch: id } = target.dataset;
		if (color) colors = { ...colors, [color]: target.value };
		else if (id) {
			target.checked ? taken.delete(id) : taken.add(id);
			look = places[id];
		} else if ("label" in target.dataset) own = target.value;
		else if ("working" in target.dataset) amber = target.value;
		draw();
	});
	walk.addEventListener("click", ({ target }) => {
		const button = target instanceof Element ? target.closest<HTMLElement>("button") : null;
		const theme = themes.find(({ name }) => name === button?.dataset.themeOf);
		const request = button?.dataset.request;
		if (theme) colors = { ...theme.colors };
		if (request) {
			clearTimeout(first);
			asked.has(request) ? asked.delete(request) : asked.add(request);
		}
		if (theme || request) draw();
	});

	for (const button of all("[data-copy]")) {
		const says = button.querySelector("span");
		button.addEventListener("click", async () => {
			const theme = { id: "my-theme", name: "自分の配色", version: "1.0.0", api: "1.6", theme: colors };
			const copied = navigator.clipboard?.writeText(`${JSON.stringify(theme, null, 2)}\n`);
			const done = await copied?.then(
				() => true,
				() => false,
			);
			if (says) says.textContent = done ? "コピーしました" : "コピーできません";
			setTimeout(() => {
				if (says) says.textContent = "コピー";
			}, 1800);
		});
	}

	// With the keys: from the text of a depth to what is under the window, and from there to the next depth.
	const stops = "a[href], button, input";
	const within = (part: Element | null | undefined) =>
		[...(part?.querySelectorAll<HTMLElement>(stops) ?? [])].filter((stop) => stop.checkVisibility());
	document.addEventListener("keydown", (event) => {
		const { activeElement: at } = document;
		if (event.key !== "Tab" || !at) return;
		const chapters = all(".text [data-depth]").map((chapter) => {
			const number = chapter.dataset.depth;
			return [chapter, stage.querySelector(`[data-of="${number}"]`)] as const;
		});
		const i = chapters.findIndex((parts) => parts.some((part) => part?.contains(at)));
		if (i < 0) return;
		const [chapter, written] = chapters[i] ?? [];
		const [read, change] = [within(chapter), within(written)];
		const here = [...read, ...change];
		const step = here.indexOf(at as HTMLElement) + (event.shiftKey ? -1 : 1);
		const beside = within(chapters[i + (event.shiftKey ? -1 : 1)]?.[0]);
		const after = i === chapters.length - 1 ? within(walk.nextElementSibling) : beside;
		const next = here[step] ?? (event.shiftKey ? beside.at(-1) : after[0]);
		if (change.length === 0 || !next) return;
		event.preventDefault();
		next.focus();
	});

	// The text that crosses this line is the one that is read.
	const seen = new IntersectionObserver(
		(entries) => {
			for (const { isIntersecting, target } of entries)
				if (isIntersecting) enter(Number((target as HTMLElement).dataset.depth));
		},
		{ rootMargin: "-55% 0px -45% 0px" },
	);
	for (const chapter of all("[data-depth]:not(.stage)")) seen.observe(chapter);
	walk.dataset.ready = "";
	draw();
}
