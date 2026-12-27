// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { html, text } from "../texts";
import { at, block, box, chip, chipWidth, colors, dot, icon, line, lines, width, text as write } from "./draw";
import { panel } from "./pages";

const { raised, edge, text: letters, dim, busy, idle, good, bad } = colors;
const small = { size: 25, weight: 400, fill: dim };
const body = { size: 30, weight: 500 };

interface Theme {
	paper: string;
	side: string;
	border: string;
	ink: string;
	soft: string;
	/** The button, and what is on it. */
	accent: string;
	on: string;
}
const ayu: Theme = {
	paper: "#10141c",
	side: "#0d1017",
	border: "#1b1f29",
	ink: "#c5c3bb",
	soft: "#5b6579",
	accent: "#e6b450",
	on: "#10141c",
};
const vscode: Theme = {
	paper: "#121314",
	side: "#191a1b",
	border: "#2a2b2c",
	ink: "#bbbebf",
	soft: "#8c8c8c",
	accent: "#297aa0",
	on: "#ffffff",
};
/** A session in the colors of a theme, with the part that has its button. */
const theme = ({ paper, side, border, ink }: Theme, name: string, says: string, ...parts: string[]) =>
	box(0, 0, 700, 700, { r: 26, fill: paper }) +
	`<path d="M26 0H190V700H0V26A26 26 0 0 1 26 0Z" fill="${side}"/>` +
	line("M190 0V700", border) +
	["login-error", "readme", "sign-up"]
		.map((name, i) => dot(32, 64 + i * 62, 7, busy) + write(name, 52, 73 + i * 62, { size: 25, fill: ink }))
		.join("") +
	write(name, 226, 72, { size: 32, weight: 650, fill: ink }) +
	block(says, 226, 146, 320, { size: 29, weight: 400, fill: ink }) +
	parts.join("") +
	box(0, 0, 700, 700, { r: 26, stroke: edge });

const word = () => text("plugins-word-meaning-same-word");
/** The lines of the answer. The last one is only what is after the word: the word stands on a color. */
const answer = () => {
	const [first = "", second = "", last = ""] = html("og-plugins-word-meaning", { word: word() }).split("<br>");
	return [first, second, last.split("</mark>")[1]?.trim() ?? ""] as const;
};
const wide = () => width(word(), { size: 35, weight: 650 });

/** A part of each plugin's screen, as on its card on the site (components/plugins, `Crop.astro`). */
export const pictures: Record<string, () => string> = {
	"github-implement": () =>
		panel(
			write(text("sample-login-error"), 34, 56, { size: 27, fill: dim }),
			box(268, 14, 128, 74, { r: 14, fill: raised }),
			icon("git-pull-request", 300, 51, 30, good),
			write("#42", 322, 61, { size: 28, weight: 650 }),
			line("M0 88H700", edge),
			write(text("sample-login-error-pull"), 34, 152, { size: 36, weight: 650 }),
			box(34, 188, 700, 116, { r: 18, fill: "#0b1f17", stroke: "#1c6b4a" }),
			icon("circle-check", 78, 246, 40, good),
			write(text("plugins-github-implement-can"), 116, 257, { size: 32, weight: 650 }),
			chip(
				text("plugins-github-implement-merge"),
				Math.max(366, 134 + width(text("plugins-github-implement-can"), { size: 32, weight: 650 })),
				216,
				{ fill: "#e5e5e5", color: "#171717", h: 62 },
			),
			...["lint", "typecheck", "build", "test"].map(
				(name, i) =>
					icon("circle-check", 54, 352 + i * 56, 32, good) +
					write(name, 88, 362 + i * 56, { size: 30, mono: true, weight: 400 }),
			),
		),
	git: () =>
		panel(
			write("Issues", 34, 66, { size: 34, weight: 650 }),
			write("example/sample-site", 160, 65, small),
			...(
				[
					[31, text("plugins-git-no-message"), "bug"],
					[29, text("plugins-git-og-image"), "enhancement"],
					[26, text("plugins-git-long-lead"), "bug"],
					[22, text("plugins-git-reply-number"), "enhancement"],
				] as const
			).map(([number, title, label], i) =>
				at(
					0,
					98 + i * 118,
					i === 0 ? box(16, 0, 700, 108, { r: 14, fill: raised }) : line("M34 -5H700", edge),
					icon("circle-dot", 52, 38, 30, good),
					write(title, 84, 48, { size: 30, weight: 600 }),
					write(`#${number}`, 84, 87, small),
					dot(154, 79, 7, label === "bug" ? "#d73a4a" : "#a2eeef"),
					write(label, 170, 87, small),
				),
			),
		),
	github: () =>
		panel(
			icon("circle-x", 56, 56, 36, bad),
			write("CI #82", 88, 68, { size: 36, weight: 650 }),
			write("feat/sign-up", 226, 67, { size: 26, mono: true, weight: 400, fill: dim }),
			line("M0 100H700", edge),
			icon("circle-check", 56, 146, 30, good),
			write("Run npm ci", 88, 156, { ...body, mono: true, weight: 400 }),
			icon("circle-x", 56, 204, 30, bad),
			write("Run npm test", 88, 214, { ...body, mono: true, weight: 400 }),
			box(34, 250, 700, 400, { r: 16, fill: "#160b0c", stroke: "#5c2325" }),
			write(text("plugins-github-test"), 100, 306, { size: 28, weight: 500, fill: bad }),
			icon("x", 74, 296, 30, bad),
			write("AssertionError:", 62, 362, { size: 27, mono: true, weight: 400, fill: dim }),
			write("'2026-12-23' !==", 62, 412, { size: 30, mono: true, weight: 500 }),
			write("'2026-12-24'", 62, 460, { size: 30, mono: true, weight: 500 }),
		),
	kanban: () =>
		(
			[
				[text("app-board-mine"), busy, ["readme", "update-deps"]],
				[text("app-board-agent"), idle, ["top-page"]],
				[text("app-board-github"), "#00a6f4", ["og-image", "login-error"]],
			] as [string, string, string[]][]
		)
			.map(([name, color, cards], i) =>
				at(
					i * 262,
					0,
					box(0, 0, 246, 700, { r: 22, fill: "#17181b" }),
					dot(28, 42, 8, color),
					write(name, 46, 50, { size: 22, weight: 650 }),
					...cards.map((card, j) =>
						at(
							14,
							76 + j * 142,
							box(0, 0, 218, 126, { r: 14, fill: "#0a0a0a", stroke: edge }),
							write(card, 16, 50, { size: 26, weight: 600 }),
							card === "top-page" ? icon("git-branch", 32, 90, 26, dim) : icon("git-pull-request", 32, 90, 26, good),
							line("M58 90h92", "#ffffff2e", 8),
						),
					),
				),
			)
			.join(""),
	"github-review": () =>
		panel(
			write(text("og-plugins-github-review-asked"), 34, 64, { size: 30, weight: 650 }),
			chip(text("plugins-github-review-batch"), 34, 94, { fill: "#e5e5e5", color: "#171717", h: 66, size: 30 }),
			...(
				[
					[text("plugins-github-review-pull-search"), text("plugins-github-review-good"), good],
					[text("plugins-github-review-pull-invite"), text("plugins-github-review-bad"), bad],
					[text("plugins-github-review-pull-pricing"), text("plugins-github-review-reviewing"), dim],
				] as const
			).map(([title, verdict, color], i) =>
				at(
					0,
					194 + i * 122,
					line("M34 0H700", edge),
					icon("git-pull-request", 52, 42, 30, good),
					write(title, 84, 52, { size: 30, weight: 600 }),
					dot(92, 86, 7, color),
					write(verdict, 110, 95, { size: 26, weight: 600, fill: color }),
				),
			),
		),
	kaimami: () =>
		panel(
			write(text("plugins-kaimami-peek"), 34, 66, { size: 36, weight: 700 }),
			write(
				text("sample-readme"),
				Math.max(124, 52 + width(text("plugins-kaimami-peek"), { size: 36, weight: 700 })),
				65,
				small,
			),
			box(34, 96, 700, 80, { r: 16, fill: raised, stroke: edge }),
			write(text("plugins-kaimami-card-question"), 62, 146, body),
			write(text("plugins-kaimami-leaves-nothing"), 34, 222, { ...small, size: 24 }),
			...(
				[
					[text("plugins-kaimami-now"), text("plugins-kaimami-card-now")],
					[text("plugins-kaimami-finished"), text("plugins-kaimami-card-finished")],
					[text("plugins-kaimami-next"), text("plugins-kaimami-next-says")],
				] as const
			).map(([name, value], i) =>
				at(
					34,
					276 + i * 92,
					write(name, 0, 24, { size: 25, weight: 650, fill: busy }),
					write(value, 0, 64, { ...body, size: 29 }),
				),
			),
		),
	"session-list-rewind": () =>
		panel(
			write("sample-app", 34, 58, { size: 27, fill: dim }),
			...(
				[
					[text("sample-login-error"), "fix/login-error", idle],
					[text("plugins-kit-tests"), "fix/login-error", busy],
					[text("sample-sign-up"), "feat/sign-up", busy, text("app-confirm")],
					[text("sample-readme"), "docs/readme", idle],
				] as [string, string, string, string?][]
			).map(([name, branch, color, mark], i) =>
				at(
					16,
					84 + i * 110,
					i === 1 ? box(0, 0, 700, 100, { fill: raised }) : "",
					dot(30, 38, 8, color),
					write(name, 56, 48, { size: 32, weight: 600 }),
					write(branch, 56, 84, { size: 24, weight: 400, fill: dim, mono: true }),
					mark
						? chip(mark, Math.min(430, 520 - chipWidth(mark, { size: 25, pad: 16 })), 24, {
								fill: "#262626",
								h: 48,
								size: 25,
								pad: 16,
								r: 11,
							})
						: "",
				),
			),
		),
	"remote-control-shell": () =>
		panel(
			write(text("app-shell"), 34, 62, { size: 34, weight: 700 }),
			write("build-server · /work/sign-up", 154, 61, small),
			line("M0 92H700", edge),
			...(
				[
					[["you@build-server", "#4ade80"]],
					[["$ npm run dev", letters]],
					[],
					[
						["VITE", "#4ade80"],
						["ready in 412 ms", letters],
					],
					[
						["Local:", letters],
						["http://localhost:5173/", "#22d3ee"],
					],
					[],
					[
						["[vite]", "#22d3ee"],
						["hmr update", "#4ade80"],
						["/src/sign-up.tsx", letters],
					],
				] as [string, string][][]
			).map((parts, i) => {
				let x = 34;
				return parts
					.map(([value, fill]) => {
						const part = write(value, x, 146 + i * 54, { size: 30, mono: true, weight: 400, fill });
						x += (value.length + 1) * 18;
						return part;
					})
					.join("");
			}),
		),
	ok: () =>
		panel(
			write(text("plugins-ok-card-answer"), 34, 78, { size: 35, weight: 650 }),
			block(text("og-plugins-ok-says"), 34, 138, 490, { ...body, weight: 400, fill: dim }),
			...[text("plugins-ok-card-ci"), text("plugins-ok-card-merge"), text("plugins-ok-card-others")].map((value, i) =>
				at(
					34,
					226 + i * 96,
					box(0, 0, chipWidth(value, { size: 32, pad: 0 }) + 104, 78, {
						r: 39,
						fill: raised,
						stroke: i === 0 ? letters : edge,
					}),
					`<circle cx="42" cy="39" r="19" fill="none" stroke="${i === 0 ? busy : edge}" stroke-width="3"/>`,
					write(String(i + 1), 42, 48, { size: 25, weight: 650, from: "middle" }),
					write(value, 76, 50, { size: 32, weight: 600 }),
				),
			),
		),
	"word-meaning": () =>
		panel(
			write(answer()[0], 34, 80, { size: 34, weight: 500 }),
			write(answer()[1], 34, 136, { size: 34, weight: 500 }),
			box(28, 160, wide() + 12, 54, { r: 8, fill: "#2f5fa8" }),
			write(word(), 34, 200, { size: 35, weight: 650 }),
			write(answer()[2], 46 + wide(), 200, { size: 34, weight: 500 }),
			box(34, 240, 700, 400, { r: 20, fill: raised, stroke: edge }),
			icon("book-open", 80, 290, 30, dim),
			write(text("plugins-word-meaning-ask"), 108, 300, { ...small, size: 27 }),
			block(text("og-plugins-word-meaning-means"), 64, 360, 430, { size: 33, weight: 600 }),
		),
	"just-chat": () => {
		const question = { size: 31, weight: 500 };
		const asked = lines(text("plugins-just-chat-question"), 380, question);
		const answer = asked.length * 46 + 130;
		return panel(
			box(120, 36, 600, asked.length * 46 + 34, { r: 24, fill: "#262626" }),
			...asked.map((words, i) => write(words, 150, 84 + i * 46, question)),
			icon("sparkle", 56, answer - 12, 34, "#d97757"),
			block(html("plugins-just-chat-answer-month").replace(/<\/?b>/g, ""), 92, answer, 430, { size: 31, weight: 500 }),
			box(34, 372, 700, 120, { r: 26, fill: raised, stroke: edge }),
			...["Claude", "GPT", "Gemini"].reduce<{ all: string[]; x: number }>(
				({ all, x }, name, i) => ({
					all: [
						...all,
						chip(name, x, 402, { fill: i === 0 ? "#e5e5e5" : "#2a2a2a", color: i === 0 ? "#171717" : letters, h: 60 }),
					],
					x: x + chipWidth(name) + 14,
				}),
				{ all: [], x: 62 },
			).all,
		);
	},
	conversession: () =>
		(
			[
				["GPT", "#00bcff", "#0a2230", text("plugins-conversession-card-token"), 0],
				["Opus", "#ffb900", "#2a1f08", text("plugins-conversession-card-cookie"), 40],
				["Sonnet", "#00d492", "#08241a", text("plugins-conversession-card-where"), 0],
			] as [string, string, string, string, number][]
		)
			.map(([name, color, fill, value, x], i) =>
				at(
					x,
					i * 180,
					box(0, 0, 500, 162, { r: 22, fill, stroke: color }),
					write(name, 28, 48, { size: 27, weight: 700, fill: color }),
					block(value, 28, 94, 450, { size: 29, weight: 500 }, 1.4),
				),
			)
			.join(""),
	"ayu-dark": () =>
		theme(
			ayu,
			text("sample-contact-form"),
			text("plugins-ayu-dark-mail-doing"),
			write("npm test", 226, 322, { size: 27, mono: true, weight: 400, fill: ayu.soft }),
			chip(text("app-allow"), 226, 366, { fill: ayu.accent, color: ayu.on, h: 66, size: 31, pad: 34 }),
		),
	"vscode-dark-2026": () =>
		theme(
			vscode,
			text("sample-api-types"),
			text("plugins-kit-types-answer"),
			box(226, 300, 420, 146, { r: 24, fill: vscode.side, stroke: vscode.border }),
			write(text("app-continue"), 252, 350, { size: 26, weight: 400, fill: vscode.soft }),
			dot(500, 402, 27, vscode.accent),
			icon("arrow-up", 500, 402, 32, vscode.on),
		),
};
