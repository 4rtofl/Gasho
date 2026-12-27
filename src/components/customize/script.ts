// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { loop } from "../film/loop.ts";
import { motion } from "../film/motion.ts";
import type { Colors } from "../window/themes.ts";
import { ambers, picked, plugins, splits, stills, themes, working } from "./values.ts";

/** What can be changed in the window. */
interface State {
	/** The number of the theme. */
	theme: number;
	/** The plugins that are out. */
	taken: string[];
	own: string;
	amber: string;
}

/** The app as all the ways together leave it, with a number on what each has changed: a picture, which nothing changes. */
function changed(app: HTMLElement) {
	const after = document.createElement("div");
	after.className = "after";
	const copy = app.cloneNode(true) as HTMLElement;
	for (const part of copy.querySelectorAll<HTMLElement>("[data-part]")) part.hidden = false;
	for (const part of copy.querySelectorAll<HTMLElement>("*"))
		for (const name of Object.keys(part.dataset))
			if (name !== "way" && name !== "cut" && !name.startsWith("astroCid")) delete part.dataset[name];
	for (const [name, color] of Object.entries(themes[picked]?.colors ?? {}))
		copy.style.setProperty(`--app-${name}`, color);
	copy.style.setProperty("--busy", working);
	after.append(copy);
	return after;
}

/**
 * The window beside the text changes as deep as the text that is read: the theme from depth 1 on, the parts of plugins
 * from 2 on, the visitor's own part from 3 on, and the app's code at 4. At each of them, it shows some choices one after
 * another. What the visitor chooses at one depth stays at the others.
 */
export function customize(walk: HTMLElement) {
	const app = walk.querySelector<HTMLElement>(".app");
	const stage = walk.querySelector<HTMLElement>(".stage");
	const window = walk.querySelector<HTMLElement>(".window");
	const line = window?.querySelector<HTMLInputElement>(".split input");
	if (!app || !stage || !window || !line) return;
	const after = changed(app);
	app.after(after);
	const all = <T extends HTMLElement = HTMLElement>(selector: string) => [...walk.querySelectorAll<T>(selector)];
	const labels: string[] = JSON.parse(app.querySelector<HTMLElement>("[data-labels]")?.dataset.labels ?? "[]");
	const [label = ""] = labels;

	let depth = 0;
	let chosen: State = {
		theme: picked,
		taken: [],
		own: label,
		amber: working,
	};
	/** What the window shows by itself, instead of what the visitor has chosen. */
	let shown: Partial<State> = {};
	/** Where a phone's window looks, in --u from the left (App.astro): at each depth but the first, and at the part of a plugin. */
	const looks = [0, 0, 0, 440, 0];
	const places: Record<string, number> = { "word-meaning": 184 };
	let look: number | undefined;

	function draw() {
		if (!app || !stage) return;
		const { theme, taken, own, amber } = { ...chosen, ...shown };
		const { colors, states } = themes[depth > 0 ? theme : 0] ?? themes[0];
		for (const name of Object.keys(themes[1].colors) as (keyof Colors)[])
			app.style.setProperty(`--app-${name}`, colors?.[name] ?? "");
		for (const each of [app, after]) each.style.setProperty("--look", String(look ?? looks[depth]));
		app.style.setProperty("--busy", depth === 4 ? amber : (states?.busy ?? ""));
		app.style.setProperty("--idle", states?.idle ?? "");
		for (const button of all("[data-theme-of]"))
			button.ariaPressed = String(themes[theme]?.id === button.dataset.themeOf);

		app.toggleAttribute("data-marks", depth === 2 || depth === 3);
		for (const part of all("[data-part]")) {
			const id = part.dataset.part ?? "";
			const mine = id === "changes";
			part.hidden = mine ? depth < 3 : depth < 2 || taken.includes(id);
			part.classList.toggle("old", !mine && depth > 2);
		}
		for (const input of all<HTMLInputElement>("[data-switch]"))
			input.checked = !taken.includes(input.dataset.switch ?? "");
		for (const input of all<HTMLInputElement>("[data-label]")) if (input.value !== own) input.value = own;
		for (const text of all("[data-shows-label]")) text.textContent = own.trim() || label;
		for (const input of all<HTMLInputElement>("[data-working]")) input.value = amber;
		for (const text of all("[data-shows-working]")) text.textContent = amber.replace("#", "0x");
		stage.dataset.depth = String(depth);
		for (const part of all("[data-at-depth]")) part.hidden = Number(part.dataset.atDepth) !== depth;
	}
	const split = (at = Number(line.value)) => {
		line.value = String(at);
		window.style.setProperty("--split", line.value);
		line.ariaValueText = line.dataset.says?.replace("{percent}", line.value) ?? "";
	};
	split();

	/** By itself, at each depth. */
	const begins: ((scene: number) => Partial<State>)[] = [
		(scene) => {
			delete window.dataset.held;
			split(splits[scene]);
			return {};
		},
		(scene) => ({ theme: scene }),
		(scene) => {
			look = places[plugins[scene]?.id ?? ""] ?? 0;
			return { taken: plugins.slice(scene + 1).map(({ id }) => id) };
		},
		(scene) => ({ own: labels[scene] ?? label }),
		(scene) => ({ amber: ambers[scene] ?? working }),
	];
	const players = all(".plays > *").map((root, at) =>
		loop(root, {
			still: stills[at] ?? 0,
			first: 0,
			begin(scene) {
				shown = begins[at]?.(scene) ?? {};
				draw();
			},
		}),
	);
	/** From here on it is the visitor's, as the window shows it now. */
	function take() {
		chosen = { ...chosen, ...shown };
		shown = {};
		players[depth]?.hold();
	}

	line.addEventListener("input", () => {
		players[0]?.hold();
		window.dataset.held = "";
		split();
	});
	function enter(next: number) {
		if (next === depth) return;
		players[depth]?.rest();
		depth = next;
		look = undefined;
		shown = {};
		draw();
	}

	walk.addEventListener("input", ({ target }) => {
		if (!(target instanceof HTMLInputElement)) return;
		const { switch: id } = target.dataset;
		const { value, checked } = target;
		if (!id && !("label" in target.dataset) && !("working" in target.dataset)) return;
		take();
		if (id) {
			chosen.taken = checked ? chosen.taken.filter((taken) => taken !== id) : [...chosen.taken, id];
			look = places[id] ?? 0;
		} else if ("label" in target.dataset) chosen.own = value;
		else chosen.amber = value;
		draw();
	});
	walk.addEventListener("click", ({ target }) => {
		const button = target instanceof Element ? target.closest<HTMLElement>("button") : null;
		const theme = themes.findIndex(({ id }) => id === button?.dataset.themeOf);
		if (theme < 0) return;
		chosen.theme = theme;
		players[1]?.pick(theme);
	});

	// Asked for a scene of another depth, it goes there first.
	for (const [at, root] of all(".plays > *").entries())
		root.addEventListener("film-seek", () => enter(at), { capture: true });

	const welcome = () => walk.toggleAttribute("data-moves-on", motion.welcome);
	motion.onChange(welcome);
	welcome();

	// With the keys: from the text of a depth to what is under the window, and from there to the next depth.
	const stops = "a[href], button, input";
	const within = (part: Element | null | undefined) =>
		[...(part?.querySelectorAll<HTMLElement>(stops) ?? [])].filter((stop) => stop.checkVisibility());
	document.addEventListener("keydown", (event) => {
		const { activeElement: at } = document;
		if (event.key !== "Tab" || !at) return;
		const chapters = all(".text [data-depth]").map((chapter) => {
			const number = chapter.dataset.depth;
			const beneath = [...stage.querySelectorAll(`[data-at-depth="${number}"]`)];
			return [chapter, ...(number === "0" ? [line.parentElement] : []), ...beneath];
		});
		const i = chapters.findIndex((parts) => parts.some((part) => part?.contains(at)));
		const before = within(document.body).filter(
			(stop) => stop.compareDocumentPosition(walk) === Node.DOCUMENT_POSITION_FOLLOWING,
		);
		const opening = chapters[0]?.flatMap(within) ?? [];
		if (i < 0) {
			if (at !== before.at(-1) || event.shiftKey || depth > 0 || !opening[0]) return;
			event.preventDefault();
			opening[0].focus();
			return;
		}
		const [chapter, ...beneath] = chapters[i] ?? [];
		const [read, change] = [within(chapter), beneath.flatMap(within)];
		const here = [...read, ...change];
		const step = here.indexOf(at as HTMLElement) + (event.shiftKey ? -1 : 1);
		const near = i + (event.shiftKey ? -1 : 1);
		const beside = event.shiftKey && i <= 1 ? (i === 0 ? before : opening) : within(chapters[near]?.[0]);
		// The text of the next depth has nothing to stop at, and what is under the window comes with the depth.
		if (!here[step] && beside.length === 0 && chapters[near]) {
			chapters[near][0]?.scrollIntoView();
			enter(near);
			beside.push(...chapters[near].flatMap(within));
		}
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
