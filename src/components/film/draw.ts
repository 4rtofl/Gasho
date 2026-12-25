// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { type Beat, keystrokes, type Look, type Scene, TRAVEL } from "./script.ts";

// In ms.
/** How long the pointer holds still before the press. */
const PRESS = 140;
/** How long it stays after the press, before it goes out of the way, and until it is not seen any more (Film.astro). */
const REST = 900;
const GONE = 250;
/** How long it takes to a place, by the way it has to go: the shortest and the longest, and what each width of the picture adds. */
const REACH = { least: 560, most: 1000, width: 700 };
/** Where it comes back, seen from what it presses next: a part of the width of the picture. */
const NEAR = 0.2;

/** Something that goes from place to place (the camera, or the pointer): where it is from each time on. */
interface Stop {
	/** When it sets off for this place, and how long it takes. The first of a scene it is at from the start. */
	at: number;
	over: number;
	transform: string;
}
interface Press {
	at: number;
	/** When the pointer sets off for it. */
	from: number;
	spot: HTMLElement;
	/** It stays pressed until the next one. */
	drags: boolean;
}
interface Point {
	x: number;
	y: number;
}
interface Track {
	camera: Stop[];
	pointer: Stop[];
	presses: Press[];
}

/** Moves an element along its stops. It is a layer of its own only on the way: letters that stand still stay sharp. */
function mover(element: HTMLElement, easing: string) {
	let under: Stop | undefined;
	let way: Animation | undefined;
	return {
		place(stops: Stop[], time: number, playing: boolean) {
			const next = stops.findLastIndex(({ at }) => at <= time);
			const stop = stops[Math.max(next, 0)];
			const from = stops[next - 1];
			if (!stop) return;
			const passed = time - stop.at;
			if (stop !== under) {
				under = stop;
				way?.cancel();
				way = undefined;
				element.style.transform = stop.transform;
				if (from && passed < stop.over) {
					way = element.animate({ transform: [from.transform, stop.transform] }, { duration: stop.over, easing });
					way.currentTime = passed;
				}
			}
			if (!way) return;
			if (playing && way.playState === "paused") way.play();
			if (!playing) {
				way.pause();
				way.currentTime = Math.min(passed, stop.over);
			}
			if (passed >= stop.over) {
				way.cancel();
				way = undefined;
			}
		},
		forget() {
			under = undefined;
		},
	};
}

/**
 * Shows the window as it is at a time of a scene. Everything follows from these two, so it does not matter what was
 * shown before.
 */
export function drawer(stage: HTMLElement, pointer: HTMLElement, scenes: readonly Scene[]) {
	/** With the titles over it. */
	const picture = stage.parentElement ?? stage;
	const parts = [...picture.querySelectorAll<HTMLElement>("[data-during]")].map((element) => ({
		element,
		spans: (element.dataset.during ?? "").split(" ").map((span) => span.split("-").map(Number)),
	}));
	const fields = parts
		.filter(({ element }) => element.dataset.typed !== undefined)
		.map(({ element, spans }) => {
			const text = [...element.textContent.trim()];
			const times = keystrokes(text.join(""), Number(element.dataset.typed) || undefined);
			return { element, spans, text, times, written: text.length };
		});
	/** Only what changes: a new text has the window laid out again. */
	function write(field: (typeof fields)[number], count: number) {
		if (field.written === count) return;
		field.written = count;
		field.element.textContent = field.text.slice(0, count).join("");
	}
	/** The beats that change the window, with the number of their moment. */
	let count = 0;
	const changes = scenes.map(({ beats }) =>
		beats.filter(({ moment }) => moment).map(({ at }) => ({ at, moment: count++ })),
	);
	const camera = mover(stage, "cubic-bezier(0.45, 0, 0.3, 1)");
	const hand = mover(pointer, "cubic-bezier(0.35, 0, 0.25, 1)");
	let tracks: Track[] | undefined;
	let shown = -1;
	let under: HTMLElement | undefined;

	function show(moment: number) {
		if (moment === shown) return;
		shown = moment;
		for (const { element, spans } of parts) {
			element.hidden = !spans.some(([from = 0, until = 0]) => from <= moment && moment < until);
		}
	}
	/** The one that is there: a part may be on a screen that is not, or in a panel that a phone leaves out. */
	function find(spot: string) {
		return [...stage.querySelectorAll<HTMLElement>(`[data-spot~="${spot}"]`)].find(
			(part) => part.getClientRects().length,
		);
	}
	/** Where a part is laid out in the window, whatever moves it now. */
	function box(part: HTMLElement) {
		let [left, top] = [0, 0];
		for (let at: Element | null = part; at instanceof HTMLElement && at !== stage; at = at.offsetParent) {
			left += at.offsetLeft;
			top += at.offsetTop;
		}
		return { left, top, right: left + part.offsetWidth, bottom: top + part.offsetHeight };
	}
	function frame({ at, zoom: wide = 1, phone = wide, tablet = wide }: Look): string | undefined {
		const { offsetWidth: width, offsetHeight: height } = stage;
		// As in the container query of Film.astro.
		const zoom = width <= 560 ? phone : width <= 860 ? tablet : wide;
		const names = typeof at === "string" ? [at] : (at ?? []);
		if (names.length === 0) return "none";
		// It is not laid out: there is no place to go to.
		if (width === 0) return;
		const boxes = names.flatMap((name) => find(name) ?? []).map(box);
		if (boxes.length === 0) return;
		const left = Math.min(...boxes.map((box) => box.left));
		const top = Math.min(...boxes.map((box) => box.top));
		const right = Math.max(...boxes.map((box) => box.right));
		const bottom = Math.max(...boxes.map((box) => box.bottom));
		const scale = Math.max(1, Math.min(zoom, (width * 0.96) / (right - left), (height * 0.94) / (bottom - top)));
		// Nothing outside of the window comes into the picture. Whole pixels of the screen keep the letters sharp.
		const shift = (middle: number, size: number) => {
			const start = Math.max(0, Math.min(middle * scale - size / 2, size * (scale - 1)));
			return -Math.round(start * devicePixelRatio) / devicePixelRatio;
		};
		return `translate(${shift((left + right) / 2, width)}px, ${shift((top + bottom) / 2, height)}px) scale(${scale})`;
	}

	/** Where the pointer comes back for its next press: near it, on the side that it was on, and in the picture. */
	function near({ x, y }: Point, before: Point, view: string): Point {
		const { offsetWidth: width, offsetHeight: height } = stage;
		const { a: scale, e, f } = new DOMMatrixReadOnly(view === "none" ? "" : view);
		const away = Math.hypot(before.x - x, before.y - y);
		const part = Math.min(1, (width * NEAR) / scale / (away || 1));
		const inside = (place: number, shift: number, size: number) =>
			Math.max(size * 0.03 - shift, Math.min(place * scale, size * 0.97 - shift)) / scale;
		return {
			x: inside(x + (before.x - x) * part, e, width),
			y: inside(y + (before.y - y) * part, f, height),
		};
	}
	const put = ({ x, y }: Point) => `translate(${x}px, ${y}px)`;

	/** Goes through all scenes at once, unseen, to find out where the parts are when they are needed. */
	function rehearse(): Track[] {
		// What moves in may push the rest along: only when it is there is everything in its place.
		const moves = picture.closest("[data-playing]");
		moves?.removeAttribute("data-playing");
		let place = "none";
		let rest = { x: stage.offsetWidth * 0.62, y: stage.offsetHeight * 0.58 };
		const found = scenes.map(({ beats }, i) => {
			const presses: Press[] = [];
			const view: Stop[] = [{ at: 0, over: 0, transform: place }];
			const path: Stop[] = [{ at: 0, over: 0, transform: put(rest) }];
			let change = 0;
			for (const { at, moment, press, drag = false, look } of beats as readonly Beat[]) {
				const spot = press && find(press);
				if (press && spot) {
					const { left, top, right, bottom } = box(spot);
					// On what is wide, near its start. In a field, after what is written there.
					const x = spot.hasAttribute("data-field")
						? right + stage.offsetWidth * 0.03
						: left + Math.min((right - left) * 0.6, stage.offsetWidth * 0.09);
					const to = { x, y: top + (bottom - top) * 0.6 };
					const before = presses.at(-1)?.at ?? -REST - GONE;
					const time = (from: Point) => {
						const way =
							Math.hypot(to.x - from.x, to.y - from.y) * new DOMMatrixReadOnly(place === "none" ? "" : place).a;
						return Math.min(REACH.most, Math.max(REACH.least, 340 + (way / stage.offsetWidth) * REACH.width));
					};
					// While nobody sees it, it can be put anywhere.
					const back = near(to, rest, place);
					if (at - PRESS - time(back) >= before + REST + GONE) rest = back;
					const from = Math.max(at - PRESS - time(rest), before + PRESS, 0);
					path.push({ at: from, over: 0, transform: put(rest) });
					path.push({ at: from, over: at - PRESS - from, transform: put(to) });
					presses.push({ at, from, spot, drags: drag });
					rest = to;
				}
				if (moment) show(changes[i]?.[change++]?.moment ?? 0);
				if (!look) continue;
				place = frame(look) ?? place;
				view.push({ at, over: at > 0 ? (look.over ?? TRAVEL) : 0, transform: place });
			}
			return { camera: view, pointer: path, presses };
		});
		moves?.setAttribute("data-playing", "");
		return found;
	}

	/** Brings the window to a time without having played until there: what has moved since has to be on its way, too. */
	function stand(number: number, time: number) {
		const born = new Map<Animation, number>();
		const now = () => picture.getAnimations({ subtree: true }).filter((animation) => animation instanceof CSSAnimation);
		shown = -1;
		for (const { at, moment } of changes[number] ?? []) {
			if (at > time) break;
			show(moment);
			for (const animation of now()) if (!born.has(animation)) born.set(animation, at);
		}
		for (const animation of now()) {
			const at = born.get(animation) ?? 0;
			const end = Number(animation.effect?.getComputedTiming().endTime);
			// What the scene starts with was there before.
			animation.currentTime = at === 0 && Number.isFinite(end) ? end : time - at;
		}
	}

	return {
		/** Shows what is there while nothing plays. */
		rest(moment: number, look: Look) {
			camera.forget();
			show(moment);
			for (const field of fields) write(field, field.text.length);
			camera.place([{ at: 0, over: 0, transform: frame(look) ?? "none" }], 0, false);
			pointer.hidden = true;
			under?.removeAttribute("data-hover");
			under = undefined;
		},
		/** The parts have to be measured again. */
		forget() {
			tracks = undefined;
		},
		/** The time is in ms, from the start of the scene. It `jumps`, unless it has been played until there. */
		draw(number: number, time: number, playing: boolean, jumps: boolean) {
			if (!tracks || jumps) {
				tracks ??= rehearse();
				camera.forget();
				hand.forget();
				stand(number, time);
			}
			const own = changes[number] ?? [];
			show(own.findLast(({ at }) => at <= time)?.moment ?? 0);
			let types = false;
			for (const field of fields) {
				const { element, spans, text, times } = field;
				if (element.hidden) continue;
				const since = own.find(({ moment }) => spans.some(([from]) => from === moment));
				const typed = since ? times.filter((typed) => typed <= time - since.at).length : text.length;
				write(field, typed);
				types ||= typed > 0 && typed < text.length;
			}

			const track = tracks[number];
			if (!track) return;
			camera.place(track.camera, time, playing);
			hand.place(track.pointer, time, playing);
			const last = track.presses.findLast(({ at }) => at - PRESS <= time);
			const next = track.presses.find(({ at }) => at - PRESS > time);
			const coming = next !== undefined && time >= next.from;
			const spot = coming ? undefined : last?.spot;
			pointer.hidden = track.presses.length === 0;
			// As on a Mac, it is not in the way of what is typed.
			pointer.toggleAttribute("data-away", !coming && (types || !last || time >= last.at + REST));
			// What it has pressed may be gone at once: from then on, nothing else is to look pressed.
			pointer.toggleAttribute("data-pressing", last !== undefined && (last.drags || time < last.at));
			if (spot !== under) {
				under?.removeAttribute("data-hover");
				spot?.setAttribute("data-hover", "");
				under = spot;
			}
		},
	};
}
