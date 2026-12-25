// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { loop } from "../film/loop.ts";
import { motion } from "../film/motion.ts";
import { ambers, colorNames, plugins, requests, splits, stills, themes, working } from "./values.ts";

/** What can be changed in the window. */
interface State {
	colors: Record<string, string>;
	/** The plugins that are out, and the requests that Claude has got. */
	taken: string[];
	asked: string[];
	own: string;
	amber: string;
}

/** The app with other colors, plugins and a button of one's own: a picture, which nothing changes. */
function changed(app: HTMLElement) {
	const after = document.createElement("div");
	after.className = "after";
	const copy = app.cloneNode(true) as HTMLElement;
	copy.querySelector(".board")?.remove();
	for (const part of copy.querySelectorAll<HTMLElement>("[data-part]"))
		part.hidden = part.dataset.part === "changes" && part.classList.contains("panel");
	for (const part of copy.querySelectorAll<HTMLElement>("*"))
		for (const name of Object.keys(part.dataset)) if (!name.startsWith("astroCid")) delete part.dataset[name];
	for (const [name, color] of Object.entries(themes[1]?.colors ?? {})) copy.style.setProperty(`--${name}`, color);
	copy.style.setProperty("--working", working);
	after.append(copy);
	return after;
}

/**
 * The window beside the text changes as deep as the text that is read: the colors from depth 1 on, a plugin's parts at
 * 2, the board at 3, the visitor's own part from 4 on, and the app's code at 5. At each of them, it shows some choices
 * one after another. What the visitor chooses at one depth stays at the others.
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
		colors: { ...themes[1]?.colors },
		taken: [],
		asked: [requests[0].id],
		own: label,
		amber: working,
	};
	/** What the window shows by itself, instead of what the visitor has chosen. */
	let shown: Partial<State> = {};
	/** Where a phone's window looks, in --u from the left (App.astro): at each depth, and at the part of a plugin. */
	const looks = [184, 0, 440, 184, 440, 0];
	const places: Record<string, number> = { kanban: 0, ok: 184, "github-implement": 184 };
	let look: number | undefined;

	function draw() {
		if (!app || !stage) return;
		const { colors, taken, asked, own, amber } = { ...chosen, ...shown };
		const seen = depth > 0 ? colors : (themes[0]?.colors ?? {});
		for (const name of colorNames) app.style.setProperty(`--${name}`, seen[name] ?? "");
		for (const each of [app, after]) each.style.setProperty("--look", String(look ?? looks[depth]));
		app.style.setProperty("--working", depth === 5 ? amber : "#fe9a00");
		for (const input of all<HTMLInputElement>("[data-color]")) input.value = colors[input.dataset.color ?? ""] ?? "";
		for (const text of all("[data-shows]")) text.textContent = colors[text.dataset.shows ?? ""] ?? "";
		for (const button of all("[data-theme-of]")) {
			const theme = themes.find(({ id }) => id === button.dataset.themeOf)?.colors;
			button.ariaPressed = String(theme !== undefined && colorNames.every((name) => theme[name] === colors[name]));
		}

		const board = depth === 3;
		app.toggleAttribute("data-board", board);
		app.toggleAttribute("data-marks", depth === 2 || depth === 4);
		for (const part of all("[data-part]")) {
			const id = part.dataset.part ?? "";
			const mine = id === "changes";
			part.hidden = mine
				? depth < 4
				: depth < 2 || taken.includes(id) || (depth > 3 && part.classList.contains("panel"));
			part.classList.toggle("old", !mine && depth > 2);
		}
		for (const input of all<HTMLInputElement>("[data-switch]"))
			input.checked = !taken.includes(input.dataset.switch ?? "");
		for (const screen of all(".screen")) screen.hidden = screen.classList.contains("board") !== board;

		drawBoard(asked);
		for (const input of all<HTMLInputElement>("[data-label]")) if (input.value !== own) input.value = own;
		for (const text of all("[data-shows-label]")) text.textContent = own.trim() || label;
		for (const input of all<HTMLInputElement>("[data-working]")) input.value = amber;
		for (const text of all("[data-shows-working]")) text.textContent = amber.replace("#", "0x");
		stage.dataset.depth = String(depth);
		for (const part of all("[data-at-depth]")) part.hidden = Number(part.dataset.atDepth) !== depth;
	}
	function drawBoard(asked: string[]) {
		const counts = [0, 0, 0];
		// The cards that a request moves come in on top of their new column.
		const moved = requests.filter(({ id }) => asked.includes(id)).map(({ card }) => card as string);
		const cards = all("[data-card]");
		const order = [...cards].sort(
			(a, b) => Number(moved.includes(b.dataset.card ?? "")) - Number(moved.includes(a.dataset.card ?? "")),
		);
		for (const card of order) {
			const request = requests.find(({ id, card: name }) => asked.includes(id) && name === card.dataset.card);
			const column = request ? 0 : Number(card.dataset.column);
			card.classList.toggle("moved", request !== undefined);
			card.style.setProperty("--column", String(column));
			card.style.setProperty("--row", String(counts[column]));
			counts[column] = (counts[column] ?? 0) + 1;
			const why = card.querySelector<HTMLElement>("[data-why]");
			if (why) why.textContent = (request ? why.dataset.whyMoved : why.dataset.why) ?? "";
		}
		for (const count of all("[data-count]")) count.textContent = String(counts[Number(count.dataset.count)]);
		for (const talk of all("[data-request-in]")) talk.hidden = !asked.includes(talk.dataset.requestIn ?? "");
		for (const note of all(".reloaded")) note.hidden = asked.length === 0;
		for (const rule of all("[data-rule]")) rule.classList.toggle("on", asked.includes(rule.dataset.rule ?? ""));
		for (const button of all("[data-request]"))
			button.ariaPressed = String(asked.includes(button.dataset.request ?? ""));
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
		(scene) => ({ colors: { ...themes[scene]?.colors } }),
		(scene) => {
			look = places[plugins[scene]?.id ?? ""];
			return { taken: plugins.slice(scene + 1).map(({ id }) => id) };
		},
		(scene) => ({ asked: requests.slice(0, scene).map(({ id }) => id) }),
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
		const { color, switch: id } = target.dataset;
		const { value, checked } = target;
		if (!color && !id && !("label" in target.dataset) && !("working" in target.dataset)) return;
		take();
		if (color) chosen.colors = { ...chosen.colors, [color]: value };
		else if (id) {
			chosen.taken = checked ? chosen.taken.filter((taken) => taken !== id) : [...chosen.taken, id];
			look = places[id];
		} else if ("label" in target.dataset) chosen.own = value;
		else chosen.amber = value;
		draw();
	});
	walk.addEventListener("click", ({ target }) => {
		const button = target instanceof Element ? target.closest<HTMLElement>("button") : null;
		const theme = themes.findIndex(({ id }) => id === button?.dataset.themeOf);
		const request = button?.dataset.request;
		if (theme >= 0) {
			chosen.colors = { ...themes[theme]?.colors };
			players[1]?.pick(theme);
		}
		if (request) {
			take();
			const { asked } = chosen;
			chosen.asked = asked.includes(request) ? asked.filter((id) => id !== request) : [...asked, request];
			draw();
		}
	});

	const welcome = () => walk.toggleAttribute("data-moves-on", motion.welcome);
	motion.onChange(welcome);
	welcome();

	for (const button of all("[data-copy]")) {
		const says = button.querySelector("span");
		const before = says?.textContent ?? "";
		const { name = "", copied: yes = "", failed = "" } = button.dataset;
		button.addEventListener("click", async () => {
			const theme = {
				id: "my-theme",
				name,
				version: "1.0.0",
				api: "1.6",
				theme: { ...chosen, ...shown }.colors,
			};
			const copied = navigator.clipboard?.writeText(`${JSON.stringify(theme, null, 2)}\n`);
			const done = await copied?.then(
				() => true,
				() => false,
			);
			if (says) says.textContent = done ? yes : failed;
			setTimeout(() => {
				if (says) says.textContent = before;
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
			const beneath = [...stage.querySelectorAll(`[data-at-depth="${number}"]`)];
			return [chapter, ...(number === "0" ? [line.parentElement] : []), ...beneath];
		});
		const i = chapters.findIndex((parts) => parts.some((part) => part?.contains(at)));
		// The opening has nothing to stop at but what is in and under the window.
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
		const beside =
			event.shiftKey && i <= 1 ? (i === 0 ? before : opening) : within(chapters[i + (event.shiftKey ? -1 : 1)]?.[0]);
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
