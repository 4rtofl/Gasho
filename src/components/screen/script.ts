// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { motion } from "../film/motion.ts";
import { calls, decide, type Policy, type State, words } from "./rules.ts";

/** How long a call takes on the computer's screen. */
const TAKES = 1150;

export function run(root: HTMLElement) {
	const rows = [...root.querySelectorAll<HTMLElement>("[data-call]")];
	const shown = [...root.querySelectorAll<HTMLElement>("[data-from]")];
	const find = (selector: string) => root.querySelector<HTMLElement>(selector) as HTMLElement;
	const pictures = find(".both");
	const card = find("[data-card]");
	const asks = find("[data-asks]");
	const note = find("[data-note]");
	const says = find("[data-says]");
	const stop = find("[data-stop]");
	const again = find("[data-again]");
	let state: State = { policy: "ask", refused: false, stopped: false };
	let at = calls.length;
	let asked = 0;
	let once = false;
	let waiting = 0;

	const put = (stage: "asks" | "works" | "done" | "refused" | "stopped", text: string) => {
		root.dataset.stage = stage;
		says.textContent = text;
		const ended = stage !== "asks" && stage !== "works";
		again.hidden = !ended;
		stop.hidden = ended;
	};
	const mark = (i: number, does: "waits" | "works" | "done" | "refused", text: string) => {
		const row = rows[i];
		const result = row?.querySelector("[data-result]");
		if (!row || !result) return;
		row.dataset.call = does;
		result.textContent = text;
	};
	/** The computer's screen, once the call `i` has come to it. */
	const draw = (i: number) => {
		root.dataset.doing = String(i);
		for (const part of shown) part.classList.toggle("on", i >= Number(part.dataset.from));
	};

	function next(focus = false) {
		const call = calls[at];
		if (!call) return put("done", `5 回の操作のうち、確認が表示されたのは ${asked} 回です。`);
		const answer = once ? "goes" : decide(state, call.level);
		if (answer === "goes") {
			const free = !once && !state.granted;
			put("works", free ? "設定で許可しているので、確認なしで実行されます。" : "許可したので、実行されます。");
			once = false;
			mark(at, "works", "");
			draw(at);
			waiting = window.setTimeout(() => {
				mark(at, "done", "完了");
				at++;
				next(focus);
			}, TAKES);
		} else if (answer === "asks") {
			asked++;
			const repeats = asked > 1 && !state.granted && state.policy === "ask";
			put(
				"asks",
				repeats
					? "「今回だけ」を選んだので、もう一度確認が表示されます。"
					: `${words[call.level]}前に確認が表示されます。${at ? "" : "下のボタンで答えてください。"}`,
			);
			mark(at, "waits", "回答待ち");
			asks.textContent = words[call.level];
			note.hidden = call.level === "view";
			if (focus) card.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
		} else {
			mark(at, "refused", answer.why ? `拒否（${answer.why}）` : "拒否");
			if (state.stopped) put("stopped", "停止しました。それまでの許可も、すべて取り消されます。");
			else
				put(
					"refused",
					state.refused
						? call.level === "view"
							? "断りました。このセッションでは、このあと、見る許可も操作する許可も求められません。"
							: "断りました。このセッションでは、このあと、操作する許可は求められません。見る許可は、もう一度求められることがあります。"
						: "「使わせない」に設定しているので、確認なしで拒否されます。",
				);
		}
	}

	function start(policy = state.policy) {
		clearTimeout(waiting);
		state = { policy, refused: false, stopped: false };
		at = asked = 0;
		once = false;
		draw(-1);
		for (const row of rows) {
			row.dataset.call = "";
			row.querySelector("[data-result]")?.replaceChildren();
		}
		next();
	}

	root.addEventListener("change", ({ target }) => {
		if (!(target instanceof HTMLInputElement)) return;
		start(target.value as Policy);
		if (pictures.getBoundingClientRect().bottom > innerHeight)
			root.scrollIntoView({ behavior: motion.welcome ? "smooth" : "auto" });
	});
	root.addEventListener("click", ({ target, detail }) => {
		// The choice that is made already changes nothing, but it is one to begin with.
		if (target instanceof HTMLInputElement && !calls[at]) return start(target.value as Policy);
		const button = target instanceof Element ? target.closest<HTMLElement>("button") : null;
		if (!button) return;
		const level = calls[at]?.level;
		if (button === again) return start();
		if (button === stop) {
			clearTimeout(waiting);
			state = { ...state, granted: undefined, stopped: true };
		} else if (button.dataset.answer === "once") once = true;
		else if (button.dataset.answer === "always") state.granted = level;
		else if (button.dataset.answer === "deny") state.refused = true;
		next(detail === 0);
	});
	again.hidden = false;
}
