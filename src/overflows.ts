// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

// What `npm run widths` does in the page. The functions are sent to the browser as they are written here (chrome.ts), so
// everything that one needs is inside of it.

/** A text that cannot be read as it should be. */
export interface Overflow {
	/** `wide` and `high`: larger than its box. `cut`: a part of it is not shown. `over`: on another text. `page`: the page scrolls sideways. */
	as: "wide" | "high" | "cut" | "over" | "page" | "mark";
	text: string;
	/** Where it is, as the tags and the classes around it. */
	at: string;
	/** The box that it does not fit into, or the text that it is on. */
	of: string;
	/** By how many px. */
	by: number;
}

/** Before the scripts of a page: nothing in it moves by itself, and what would come later comes at once. */
export function stand() {
	// As for a tab that is not seen, the figures wait (film/loop.ts).
	Object.defineProperty(document, "hidden", { get: () => true });
	const { setTimeout } = window;
	Object.assign(window, {
		setTimeout: (does: () => void, _: number, ...given: []) => setTimeout(does, 0, ...given),
	});
	// Everything can be asked for where it is (`overflows`). And it is laid out, but not painted, which takes longer than all
	// the rest.
	const sheet = new CSSStyleSheet();
	sheet.replaceSync("html { opacity: 0 !important } * { pointer-events: auto !important }");
	document.adoptedStyleSheets.push(sheet);
}

/**
 * The page as it is now: every text in it that does not fit. Where a part is meant to cut what is in it, it has the sides
 * and the reason, `data-cut="below: the window goes on"`: `start`, `end`, `above`, `below`, or `all` of them. With `within`,
 * only the texts of these parts.
 */
export function overflows(within: Element[] = [document.body]): Overflow[] {
	/** Less than this is not seen, in px. Past the edge of a box that is not drawn, it is this much. */
	const SLACK = { drawn: 1.5, open: 4 };
	/** A line is higher than its letters: this part of it is above them, and as much below. */
	const LEADING = 0.15;
	const root = document.documentElement;
	interface Box {
		left: number;
		top: number;
		right: number;
		bottom: number;
	}
	const axes = [
		{ start: "left", end: "right", sides: ["start", "end"], before: "paddingLeft", after: "paddingRight" },
		{ start: "top", end: "bottom", sides: ["above", "below"], before: "paddingTop", after: "paddingBottom" },
	] as const;
	const isClear = (color: string) => color === "transparent" || /[,/] ?0\)$/.test(color);
	/** Asks an element only once, and only for what is needed: the pages have thousands of them. */
	const once = <Value>(ask: (element: Element) => Value) => {
		const known = new Map<Element, Value>();
		return (element: Element) => {
			let value = known.get(element);
			if (value === undefined) {
				value = ask(element);
				known.set(element, value);
			}
			return value;
		};
	};
	const styleOf = once((element) => getComputedStyle(element));
	const boxOf = once((element): Box => element.getBoundingClientRect());
	const isInline = once(
		(element) =>
			/^(?:inline|contents)$/.test(styleOf(element).display) ||
			(element instanceof SVGElement && element.localName !== "svg"),
	);
	const bordersOf = once((element) => {
		const style = styleOf(element);
		return [style.borderLeftWidth, style.borderTopWidth, style.borderRightWidth, style.borderBottomWidth].map(
			Number.parseFloat,
		) as [number, number, number, number];
	});
	/** It has an edge, or a color of its own. A line at one side or two parts it from what is there: that is no box. */
	const isDrawn = once((element) => {
		const style = styleOf(element);
		const { backgroundColor, backgroundImage, backgroundClip, boxShadow } = style;
		if (backgroundClip !== "text" && (!isClear(backgroundColor) || backgroundImage !== "none")) return true;
		if (boxShadow !== "none") return true;
		const colors = [style.borderLeftColor, style.borderTopColor, style.borderRightColor, style.borderBottomColor];
		return bordersOf(element).filter((width, side) => width > 0 && !isClear(colors[side] ?? "")).length > 2;
	});
	/** Whether what is in it ends at its edges, by the axis. */
	const endsOf = once((element) => {
		const { overflowX, overflowY } = styleOf(element);
		return [overflowX, overflowY].map((axis) =>
			axis === "visible" ? undefined : /auto|scroll/.test(axis) ? "scrolls" : "hides",
		);
	});
	/** How much larger it is drawn than it is laid out. */
	const scaleOf = once((element) => {
		const { left, right } = boxOf(element);
		return element instanceof HTMLElement && element.offsetWidth > 0 ? (right - left) / element.offsetWidth : 1;
	});
	const insideOf = once((element): Box => {
		const { left, top, right, bottom } = boxOf(element);
		const [before, above, after, below] = bordersOf(element).map((width) => width * scaleOf(element)) as [
			number,
			number,
			number,
			number,
		];
		return { left: left + before, top: top + above, right: right - after, bottom: bottom - below };
	});
	const holds = (element: Element, fixed: boolean) => {
		const style = styleOf(element);
		return (
			(!fixed && style.position !== "static") ||
			[style.transform, style.translate, style.scale, style.rotate, style.filter, style.perspective].some(
				(value) => value !== "none",
			) ||
			/paint|layout|strict|content/.test(style.contain) ||
			style.containerType !== "normal"
		);
	};
	/** An element and what is around it, from the inside, without what its position takes it out of. */
	const chainOf = once((element): Element[] => {
		const { position } = styleOf(element);
		let next = element.parentElement;
		if (position === "absolute" || position === "fixed")
			while (next && !holds(next, position === "fixed")) next = next.parentElement;
		return next && next !== root ? [element, ...chainOf(next)] : [element];
	});
	/** Whether it is seen: not hidden, and not there for screen readers alone. The page itself is not painted (`stand`). */
	const isPainted = once((element): boolean => {
		const { opacity, clipPath } = styleOf(element);
		const { parentElement: around } = element;
		return opacity !== "0" && clipPath !== "inset(50%)" && (!around || around === root || isPainted(around));
	});
	/** Between where something in it is seen, from the left to the right. */
	const edgesOf = once((element): [number, number] => {
		const cutting = chainOf(element).filter((at) => endsOf(at)[0]);
		return [Math.max(...cutting.map((at) => insideOf(at).left)), Math.min(...cutting.map((at) => insideOf(at).right))];
	});
	/** Not where its size alone would bring it: out of the others, or over the edge by a margin. */
	const isPlaced = once((element) => {
		const { position, marginLeft, marginRight, translate, transform } = styleOf(element);
		return (
			/absolute|fixed/.test(position) ||
			Math.min(...[marginLeft, marginRight].map(Number.parseFloat)) < 0 ||
			translate !== "none" ||
			transform !== "none"
		);
	});
	const isSeen = (element: Element) => element.checkVisibility({ visibilityProperty: true }) && isPainted(element);

	const name = (element: Element) =>
		[
			element.localName,
			element.id && `#${element.id}`,
			...[...element.classList]
				.filter((name) => !name.startsWith("astro-"))
				.slice(0, 2)
				.map((name) => `.${name}`),
		].join("");
	const place = (element: Element) => {
		const names = [];
		for (let at: Element | null = element; at && at !== document.body; at = at.parentElement) names.unshift(name(at));
		return names.slice(-4).join(" > ");
	};
	const words = (element: Element) => {
		const said = (element.textContent ?? "").replace(/\s+/g, " ").trim();
		return said.length > 40 ? `${said.slice(0, 39)}…` : said;
	};
	const found: Overflow[] = [];
	/** Told of the text as a whole, not of the words in it that have a tag of their own. */
	const whole = once((element) => chainOf(element).find((at) => !isInline(at)) ?? element);
	const add = (as: Overflow["as"], element: Element, of: string, by = 0, text = words(whole(element))) =>
		found.push({ as, text, at: place(whole(element)), of, by: Math.round(by) });

	const wider = root.scrollWidth - root.clientWidth;
	if (wider > 0) {
		const beyond = [...document.body.querySelectorAll("*")].filter(
			(element) =>
				boxOf(element).right > root.clientWidth + 0.5 &&
				!chainOf(element)
					.slice(1)
					.some((at) => at !== document.body && endsOf(at)[0]),
		);
		add("page", beyond.at(-1) ?? document.body, "", wider, "");
	}
	// /gasho/ has nothing of the layout of the others (Page.astro), and shows letters as pictures.
	if (!document.querySelector("#content")) return found;

	const texts = new Map<Element, Text[]>();
	for (const part of within) {
		const walker = document.createTreeWalker(part, NodeFilter.SHOW_TEXT);
		while (walker.nextNode()) {
			const text = walker.currentNode as Text;
			const { parentElement: parent } = text;
			if (!parent || !text.data.trim() || parent.matches("script, style, noscript, title, desc")) continue;
			const own = texts.get(parent);
			if (!own) texts.set(parent, [text]);
			else if (!own.includes(text)) own.push(text);
		}
	}
	/** What there is to see of each text. */
	const seen: (Box & { element: Element })[] = [];
	const range = document.createRange();
	for (const [element, nodes] of texts) {
		if (!isSeen(element)) continue;
		// Where the spaces are kept, the one at the end of a line hangs over the edge.
		const kept = styleOf(element).whiteSpace === "pre-wrap";
		const lines = nodes.flatMap((node) =>
			[...node.data.matchAll(kept ? /\S+/g : /^[\s\S]+$/g)].flatMap(({ 0: { length }, index }) => {
				range.setStart(node, index);
				range.setEnd(node, index + length);
				return [...range.getClientRects()].filter(({ width, height }) => width > 0 && height > 0);
			}),
		);
		const chain = chainOf(element).filter((at) => !isInline(at));
		const boxes = element.closest("svg") ? [] : [chain[0], chain.find(isDrawn)];
		const cuts = new Map<Element, number>();
		const larger = { wide: 0, high: 0 };
		let [wideOf, highOf] = [element, element];
		const spaced = Number.parseFloat(styleOf(element).lineHeight) * (chain[0] ? scaleOf(chain[0]) : 1);
		for (const { left, top, right, bottom, height } of lines) {
			/** The part around it, along each axis, in which the rest of a longer text can be scrolled to. */
			const free: [number, number] = [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY];
			// Where the lines are closer than that, the letters are known to be lower.
			const leading = Math.max(height * LEADING, (height - spaced) / 2 || 0);
			const line = { left, right, top: top + leading, bottom: bottom - leading };
			for (const [depth, at] of chain.entries()) {
				for (const [axis, { start, end, sides, before, after }] of axes.entries()) {
					const ends = endsOf(at)[axis];
					if (!ends || line[end] <= line[start]) continue;
					const inside = insideOf(at);
					const over = [inside[start] - line[start], line[end] - inside[end]] as [number, number];
					if (ends === "scrolls") {
						const [room, rest] = [before, after].map((side) => Number.parseFloat(styleOf(at)[side])) as [
							number,
							number,
						];
						if (over[0] + room > 0 || over[1] + rest > 0) free[axis] = Math.min(free[axis] ?? depth, depth);
					}
					if (ends === "hides") {
						const [meant = ""] = at.getAttribute("data-cut")?.split(":") ?? [];
						const turned = axis === 0 && styleOf(at).direction === "rtl";
						for (const [i, side] of (turned ? sides.toReversed() : sides).entries()) {
							const by = over[i] ?? 0;
							if (by > SLACK.drawn && !meant.includes(side) && meant !== "all")
								cuts.set(at, Math.max(cuts.get(at) ?? 0, by));
						}
					}
					line[start] = Math.max(line[start], inside[start]);
					line[end] = Math.min(line[end], inside[end]);
				}
			}
			if (line.right <= line.left || line.bottom <= line.top) continue;
			seen.push({ element, ...line });
			const beyond = Math.max(-line.left, line.right - root.clientWidth);
			if (beyond > SLACK.drawn) cuts.set(root, Math.max(cuts.get(root) ?? 0, beyond));
			for (const at of boxes) {
				if (!at) continue;
				const box = boxOf(at);
				const drawn = isDrawn(at);
				// What is not drawn, and is scrolled, is as large as what is in it.
				const [goes, falls] = free.map((depth) => (drawn ? chain.indexOf(at) >= depth : depth < chain.length));
				const wide = goes ? 0 : Math.max(box.left - line.left, line.right - box.right);
				// Below a box that is not drawn, there may be room.
				const high = falls || !drawn ? 0 : Math.max(box.top - line.top, line.bottom - box.bottom);
				if (wide > (drawn ? SLACK.drawn : SLACK.open) && wide > larger.wide) [larger.wide, wideOf] = [wide, at];
				if (high > SLACK.drawn && high > larger.high) [larger.high, highOf] = [high, at];
			}
		}
		// The box can grow with its text, and be too large itself for where it is.
		const [, box] = boxes;
		const around = box?.parentElement;
		if (box && around && larger.wide === 0 && lines.length > 0 && !isPlaced(box) && !isInline(around)) {
			const { left, right } = boxOf(box);
			const [least, most] = edgesOf(around);
			const by = Math.max(boxOf(around).left - Math.max(left, least), Math.min(right, most) - boxOf(around).right);
			if (by > SLACK.open) [larger.wide, wideOf] = [by, around];
		}
		if (larger.wide > 0) add("wide", element, place(wideOf), larger.wide);
		if (larger.high > 0) add("high", element, place(highOf), larger.high);
		for (const [at, by] of cuts) add("cut", element, place(at), by);
	}

	// In a drawing, the smallest box around the middle of a text is its own.
	const rects = once((svg) =>
		[...svg.querySelectorAll("rect")]
			.filter(isSeen)
			.map((rect) => ({ rect, box: rect.getBoundingClientRect() }))
			.sort((a, b) => a.box.width * a.box.height - b.box.width * b.box.height),
	);
	for (const { element, left, top, right, bottom } of seen) {
		const svg = element.closest("svg");
		if (!svg) continue;
		const [x, y] = [(left + right) / 2, (top + bottom) / 2];
		const own = rects(svg).find(({ box }) => box.left < x && x < box.right && box.top < y && y < box.bottom);
		if (!own) continue;
		const by = Math.max(own.box.left - left, right - own.box.right);
		if (by > SLACK.drawn) add("wide", element, place(own.rect), by);
	}

	for (const part of within) {
		for (const field of part.querySelectorAll<HTMLInputElement>(
			"input:not([type=radio], [type=checkbox], [type=range])",
		)) {
			const by = field.scrollWidth - field.clientWidth;
			if (by > 1 && isSeen(field)) add("cut", field, place(field), by, field.value || field.placeholder);
		}
		for (const marked of part.querySelectorAll("[data-cut]"))
			if (!/^(?:(?:start|end|above|below)(?: |(?=:)))+: \S|^all: \S/.test(marked.getAttribute("data-cut") ?? ""))
				add("mark", marked, marked.getAttribute("data-cut") ?? "", 0, "");
	}

	// Two texts in the same place count only where one is seen through the other, not where something is between them.
	const pairs = new Map<Element, Set<Element>>();
	const crossed: { one: Element; other: Element; x: number; y: number; by: number }[] = [];
	seen.sort((a, b) => a.top - b.top);
	for (const [i, one] of seen.entries()) {
		for (let j = i + 1; j < seen.length; j++) {
			const other = seen[j] as (typeof seen)[number];
			if (other.top > one.bottom - 2) break;
			if (other.element === one.element) continue;
			const [left, right] = [Math.max(one.left, other.left), Math.min(one.right, other.right)];
			const [top, bottom] = [other.top, Math.min(one.bottom, other.bottom)];
			if (right - left < 2 || bottom - top < 2 || pairs.get(one.element)?.has(other.element)) continue;
			pairs.set(one.element, (pairs.get(one.element) ?? new Set()).add(other.element));
			const by = Math.min(right - left, bottom - top);
			crossed.push({ one: one.element, other: other.element, x: (left + right) / 2, y: (top + bottom) / 2, by });
		}
	}
	if (crossed.length === 0) return found;
	/** Nothing behind it is seen: it is filled, or what is behind its texts is, over all of it. */
	const covers = once((element) =>
		[undefined, "::before", "::after"].some((part) => {
			const { content, backgroundColor, backgroundImage, width } = part
				? getComputedStyle(element, part)
				: styleOf(element);
			if (isClear(backgroundColor) && backgroundImage === "none") return false;
			return (
				!part ||
				(content !== "none" && Number.parseFloat(width) > (element.clientWidth || Number.POSITIVE_INFINITY) * 0.9)
			);
		}),
	);
	const { scrollY: before } = window;
	for (const { one, other, x, y, by } of crossed) {
		// Only what is in the window can be asked for.
		if (y < 0 || y >= innerHeight) scrollTo({ top: y + before - innerHeight / 2, behavior: "instant" });
		const there = document.elementsFromPoint(x, y + before - scrollY);
		const [first = -1, last = -1] = [there.indexOf(one), there.indexOf(other)].sort((a, b) => a - b);
		if (first >= 0 && !there.slice(first, last).some(covers)) add("over", one, words(whole(other)), by);
		if (scrollY !== before) scrollTo({ top: before, behavior: "instant" });
	}
	return found;
}

/**
 * Brings about all that can be seen of the page without leaving it, and looks at each: what opens, what is chosen, and,
 * for `scenes`, the end of every scene of the figures. `overflows` is in the page before (widths.ts).
 */
export async function lookAround(scenes: boolean): Promise<(Overflow & { scene: string })[]> {
	const all = <T extends HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];
	const frame = () => new Promise(requestAnimationFrame);
	const found: (Overflow & { scene: string })[] = [];
	/** Everything that is on its way arrives. What goes on forever stands at its start. */
	const settle = async () => {
		await document.fonts.ready;
		for (let times = 0; times < 6; times++) {
			// In the first, what listens to the sizes changes others. In the next, they are right.
			await frame();
			await frame();
			const moving = document.getAnimations().filter(({ playState }) => playState === "running");
			if (moving.length === 0) return;
			for (const animation of moving) {
				if (Number.isFinite(Number(animation.effect?.getComputedTiming().endTime))) animation.finish();
				else {
					animation.pause();
					animation.currentTime = 0;
				}
			}
		}
	};
	const look = async (within?: Element[], scene = "") => {
		await settle();
		for (const overflow of overflows(within)) found.push({ ...overflow, scene });
	};

	if (!scenes) {
		await look();
		const closed = all<HTMLDetailsElement>("details:not([open])");
		for (const details of closed) details.open = true;
		if (closed.length > 0) await look(closed);
		for (const details of closed) details.open = false;

		const { documentElement: root } = document;
		const { os } = root.dataset;
		const systems = all("[data-for]");
		const lines = systems.map(({ parentElement }) => parentElement ?? document.body);
		for (const system of new Set(systems.map((system) => system.getAttribute("data-for") ?? ""))) {
			if (system === os) continue;
			root.setAttribute("data-os", system);
			await look(lines);
		}
		if (os) root.setAttribute("data-os", os);

		// Those of a figure are its scenes.
		for (const radio of all<HTMLInputElement>("input[type=radio]")) {
			if (radio.checked || radio.closest("[data-ready]") || !radio.checkVisibility()) continue;
			radio.click();
			await look();
		}
		for (const dialog of all<HTMLDialogElement>("dialog:not([open])")) {
			dialog.showModal();
			await look([dialog]);
			dialog.close();
		}
		return found;
	}

	const figures = all("[data-ready]").map((figure) => ({
		figure,
		scenes: [...figure.querySelectorAll<HTMLElement>("[data-film-scene]")].map((scene) =>
			Number(scene.getAttribute("data-length")),
		),
	}));
	/** Those that are on the page all move on at once. One that is not comes in the place of another when it is asked for. */
	const seen = figures.filter(({ figure }) => figure.checkVisibility());
	const alone = figures.filter((figure) => !seen.includes(figure)).map((figure) => [figure]);
	const sections = [...new Set(figures.map(({ figure }) => figure.closest("section, article, main") ?? document.body))];
	for (const group of [seen, ...alone]) {
		const most = Math.max(0, ...group.map(({ scenes }) => scenes.length));
		for (let scene = 0; scene < most; scene++) {
			for (const { figure, scenes } of group) {
				const length = scenes[scene];
				if (length !== undefined)
					figure.dispatchEvent(new CustomEvent("film-seek", { detail: { scene, time: length } }));
			}
			await look(sections, String(scene + 1));
		}
	}
	return found;
}
