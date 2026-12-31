// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * Brings the header back over the page when someone scrolls up, and takes it away when they go on. A page that scrolls
 * by itself, to a heading or a step, does not bring it: it would cover what the page has scrolled to.
 */
export function comeBack(header: HTMLElement) {
	const root = document.documentElement;
	const enough = 32;
	let last = scrollY;
	/** Where the page began to go the way it goes. */
	let turned = scrollY;
	let down = true;
	/** When someone last asked to go up. */
	let asked = Number.NEGATIVE_INFINITY;
	let finger = 0;

	/** What stays in the window while the page goes by stands under the header: `--over` is as tall as it is. */
	function show(shown: boolean) {
		if (shown === "header" in root.dataset) return;
		if (shown) {
			root.dataset.header = "over";
			root.style.setProperty("--over", `${header.offsetHeight}px`);
		} else {
			delete root.dataset.header;
			root.style.removeProperty("--over");
		}
	}
	/** Whether the page has moved under the header, so opening a menu needs its background and border. */
	function mark() {
		const above = document.querySelector<HTMLElement>("[data-offer]")?.offsetHeight ?? 0;
		header.toggleAttribute("data-scrolled", scrollY > above);
	}
	mark();
	new ResizeObserver(() => header.style.setProperty("--high", `${header.offsetHeight}px`)).observe(header);
	const ask = () => {
		asked = performance.now();
	};

	addEventListener("wheel", ({ deltaY }) => deltaY < 0 && ask(), { passive: true });
	addEventListener(
		"touchstart",
		({ touches: [touch] }) => {
			if (touch) finger = touch.clientY;
		},
		{ passive: true },
	);
	addEventListener(
		"touchmove",
		({ touches: [touch] }) => {
			if (!touch) return;
			if (touch.clientY > finger) ask();
			finger = touch.clientY;
		},
		{ passive: true },
	);
	addEventListener("keydown", ({ key, shiftKey }) => {
		if (/^(ArrowUp|PageUp|Home)$/.test(key) || (key === " " && shiftKey)) ask();
	});
	addEventListener("click", ({ target }) => {
		if (target instanceof Element && target.closest('a[href*="#"]')) show(false);
	});
	addEventListener(
		"scroll",
		() => {
			mark();
			const y = Math.max(0, scrollY);
			if (y === last) return;
			if (y > last !== down) {
				down = !down;
				turned = last;
			}
			last = y;
			// At the top it is in its own place.
			if (y === 0 || (down && y - turned > 6)) show(false);
			else if (!down && turned - y > enough && performance.now() - asked < 800) show(true);
		},
		{ passive: true },
	);
}
