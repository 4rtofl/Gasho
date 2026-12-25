// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** Marks, in the list of a page's parts, the one that is read: the last whose heading is in the upper third. */
export function follow(nav: HTMLElement) {
	const lists = [...nav.querySelectorAll("ul")];
	const parts = [...nav.querySelectorAll("a")].flatMap((link) => {
		const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
		return heading ? [{ link, heading }] : [];
	});
	if (parts.length === 0) return;
	let current: HTMLAnchorElement | undefined;
	let waits = false;

	function mark() {
		waits = false;
		if (nav.offsetParent === null) return;
		const top = (part: (typeof parts)[number]) => part.heading.getBoundingClientRect().top;
		// The last parts can be too short to get that far up: the end of the page is the last part.
		const left = document.documentElement.scrollHeight - innerHeight - scrollY;
		const line = Math.max(innerHeight / 3, innerHeight - left);
		// Where a link has led, it is that part, however short.
		const chosen = parts.find(({ link }) => link.hash === location.hash);
		const there = chosen && top(chosen) >= 0 && (top(chosen) < 60 || left < 2);
		const link = (there ? chosen : parts.findLast((part) => top(part) <= line))?.link;
		if (link === current) return;
		current?.removeAttribute("aria-current");
		link?.setAttribute("aria-current", "true");
		current = link;
		for (const list of lists) {
			const here = link && list.contains(link);
			if (here) list.style.setProperty("--from", `${link.offsetTop}px`);
			list.style.setProperty("--long", String(here ? link.offsetHeight : 0));
		}
		// A list longer than the window moves along.
		if (!link || nav.scrollHeight <= nav.clientHeight) return;
		const above = lists.find((list) => list.contains(link))?.offsetTop ?? 0;
		nav.scrollTop = above + link.offsetTop - nav.clientHeight / 2;
	}
	const soon = () => {
		if (waits) return;
		waits = true;
		requestAnimationFrame(mark);
	};
	addEventListener("scroll", soon, { passive: true });
	addEventListener("resize", soon);
	addEventListener("hashchange", soon);
	mark();
}
