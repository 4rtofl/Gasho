// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** How much of a figure has to be in view for it to get its turn, and to keep it. */
const ENOUGH = { start: 0.6, stay: 0.25 };

interface Figure {
	element: HTMLElement;
	onTurn: (has: boolean) => void;
}
const figures: Figure[] = [];
let current: Figure | undefined;
/** The reader has pressed something in it while this much of it was in view. */
let pressed: { figure: Figure; share: number } | undefined;
let request = 0;

function view({ element }: Figure) {
	const { top, bottom, height } = element.getBoundingClientRect();
	const inView = Math.min(bottom, innerHeight) - Math.max(top, 0);
	return {
		// A phone on its side has no room for all of it.
		share: height > 0 ? inView / Math.min(height, innerHeight) : 0,
		fromMiddle: Math.abs(top + bottom - innerHeight),
	};
}

function choose() {
	request = 0;
	const views = figures
		.map((figure) => ({ figure, ...view(figure) }))
		.filter(
			({ figure, share }) => share >= (figure === current ? ENOUGH.stay : ENOUGH.start) || figure === pressed?.figure,
		)
		// Of two that are all in view, the one closer to the middle of the screen.
		.sort((a, b) => Math.round((b.share - a.share) * 20) || a.fromMiddle - b.fromMiddle);
	const held = views.find(({ figure }) => figure === pressed?.figure);
	if (pressed && (held?.share ?? 0) < Math.min(pressed.share, ENOUGH.start) - 0.01) pressed = undefined;
	const next = pressed?.figure ?? views.find(({ share }) => share >= ENOUGH.stay)?.figure;
	if (next === current) return;
	const before = current;
	current = next;
	before?.onTurn(false);
	next?.onTurn(true);
}
const look = () => {
	if (request === 0) request = requestAnimationFrame(choose);
};
const sizes = new ResizeObserver(look);

/**
 * Of all the figures on the page, only the one that is seen most has its turn to move. The element is what has to be in
 * view. Returns a function for when the reader presses something in the figure: it gets its turn until it scrolls away.
 */
export function takeTurns(element: HTMLElement, onTurn: Figure["onTurn"]) {
	if (figures.length === 0) {
		addEventListener("scroll", look, { passive: true });
		addEventListener("resize", look);
		// What is above a figure changes its size, too.
		sizes.observe(document.body);
	}
	const figure = { element, onTurn };
	figures.push(figure);
	sizes.observe(element);
	return () => {
		pressed = { figure, share: view(figure).share };
		choose();
	};
}
