// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { at, block, box, chip, chipWidth, colors, dot, icon, line, text } from "./draw";
import { panel } from "./pages";

const { raised, edge, text: letters, dim, busy, idle, good, bad } = colors;
const small = { size: 25, weight: 400, fill: dim };
const body = { size: 30, weight: 500 };

const theme = (paper: string, side: string, border: string, ink: string, soft: string, accent: string, on: string) =>
	box(0, 0, 700, 700, { r: 26, fill: paper }) +
	`<path d="M26 0H190V700H0V26A26 26 0 0 1 26 0Z" fill="${side}"/>` +
	line("M190 0V700", border) +
	["login-error", "readme", "sign-up"]
		.map(
			(name, i) =>
				dot(32, 64 + i * 62, 7, i === 2 ? idle : busy) + text(name, 52, 73 + i * 62, { size: 25, fill: ink }),
		)
		.join("") +
	text("ログインのエラー", 226, 72, { size: 32, weight: 650, fill: ink }) +
	block("入力の確かめ方を直して、テストを足しました。", 226, 146, 320, { size: 29, weight: 400, fill: ink }) +
	text("npm test", 226, 322, { size: 27, mono: true, weight: 400, fill: soft }) +
	chip("許可", 226, 366, { fill: accent, color: on, h: 66, size: 31, pad: 34 }) +
	box(0, 0, 700, 700, { r: 26, stroke: edge });

/** A part of each plugin's screen, as on its card on the site (components/plugins, `Crop.astro`). */
export const pictures: Record<string, () => string> = {
	"github-implement": () =>
		panel(
			text("ログインのエラー", 34, 56, { size: 27, fill: dim }),
			box(268, 14, 128, 74, { r: 14, fill: raised }),
			icon("git-pull-request", 300, 51, 30, good),
			text("#42", 322, 61, { size: 28, weight: 650 }),
			line("M0 88H700", edge),
			text("ログインのエラーを直す", 34, 152, { size: 36, weight: 650 }),
			box(34, 188, 700, 116, { r: 18, fill: "#0b1f17", stroke: "#1c6b4a" }),
			icon("circle-check", 78, 246, 40, good),
			text("マージできます", 116, 257, { size: 32, weight: 650 }),
			chip("マージする…", 366, 216, { fill: "#e5e5e5", color: "#171717", h: 62 }),
			...["lint", "typecheck", "build", "test"].map(
				(name, i) =>
					icon("circle-check", 54, 352 + i * 56, 32, good) +
					text(name, 88, 362 + i * 56, { size: 30, mono: true, weight: 400 }),
			),
		),
	git: () =>
		panel(
			text("Issues", 34, 66, { size: 34, weight: 650 }),
			text("example/sample-site", 160, 65, small),
			...(
				[
					[31, "送信したあとに、何も出ない", "bug"],
					[29, "問い合わせの種類を選べるようにする", "enhancement"],
					[26, "キーボードだけで、最後まで送れない", "bug"],
					[22, "返信のメールに、受付番号を入れる", "enhancement"],
				] as const
			).map(([number, title, label], i) =>
				at(
					0,
					98 + i * 118,
					i === 0 ? box(16, 0, 700, 108, { r: 14, fill: raised }) : line("M34 -5H700", edge),
					icon("circle-dot", 52, 38, 30, good),
					text(title, 84, 48, { size: 30, weight: 600 }),
					text(`#${number}`, 84, 87, small),
					dot(154, 79, 7, label === "bug" ? "#d73a4a" : "#a2eeef"),
					text(label, 170, 87, small),
				),
			),
		),
	github: () =>
		panel(
			icon("circle-x", 56, 56, 36, bad),
			text("CI #82", 88, 68, { size: 36, weight: 650 }),
			text("feat/sign-up", 226, 67, { size: 26, mono: true, weight: 400, fill: dim }),
			line("M0 100H700", edge),
			icon("circle-check", 56, 146, 30, good),
			text("Run npm ci", 88, 156, { ...body, mono: true, weight: 400 }),
			icon("circle-x", 56, 204, 30, bad),
			text("Run npm test", 88, 214, { ...body, mono: true, weight: 400 }),
			box(34, 250, 700, 400, { r: 16, fill: "#160b0c", stroke: "#5c2325" }),
			text("今日が誕生日の人を登録できる", 100, 306, { size: 28, weight: 500, fill: bad }),
			icon("x", 74, 296, 30, bad),
			text("AssertionError:", 62, 362, { size: 27, mono: true, weight: 400, fill: dim }),
			text("'2026-12-23' !==", 62, 412, { size: 30, mono: true, weight: 500 }),
			text("'2026-12-24'", 62, 460, { size: 30, mono: true, weight: 500 }),
		),
	kanban: () =>
		(
			[
				["自分の番", busy, ["ログインのエラー", "登録の画面"]],
				["エージェント作業中", idle, ["README", "依存の更新", "型の定義"]],
				["GitHub 待ち", "#00a6f4", ["トップページ"]],
			] as [string, string, string[]][]
		)
			.map(([name, color, cards], i) =>
				at(
					i * 262,
					0,
					box(0, 0, 246, 700, { r: 22, fill: "#17181b" }),
					dot(28, 42, 8, color),
					text(name, 46, 50, { size: 22, weight: 650 }),
					...cards.map((card, j) =>
						at(
							14,
							76 + j * 142,
							box(0, 0, 218, 126, { r: 14, fill: "#0a0a0a", stroke: edge }),
							text(card, 16, 50, { size: 23, weight: 600 }),
							icon("git-pull-request", 32, 90, 26, good),
							line("M58 90h92", "#ffffff2e", 8),
						),
					),
				),
			)
			.join(""),
	"github-review": () =>
		panel(
			text("レビューを頼まれた Pull request", 34, 64, { size: 30, weight: 650 }),
			chip("まとめてレビューさせる", 34, 94, { fill: "#e5e5e5", color: "#171717", h: 66, size: 30 }),
			...(
				[
					["検索の結果を 20 件ずつ出す", "マージ可能", good],
					["招待のメールを送り直せるようにする", "要修正", busy],
					["料金の表を、狭い画面で読めるようにする", "レビュー中", dim],
				] as const
			).map(([title, verdict, color], i) =>
				at(
					0,
					194 + i * 122,
					line("M34 0H700", edge),
					icon("git-pull-request", 52, 42, 30, good),
					text(title, 84, 52, { size: 30, weight: 600 }),
					dot(92, 86, 7, color),
					text(verdict, 110, 95, { size: 26, weight: 600, fill: color }),
				),
			),
		),
	kaimami: () =>
		panel(
			text("覗く", 34, 66, { size: 36, weight: 700 }),
			text("README を書き直す", 124, 65, small),
			box(34, 96, 700, 80, { r: 16, fill: raised, stroke: edge }),
			text("あとどのくらい？", 62, 146, body),
			text("会話には何も残さず、セッションも止めない", 34, 222, { ...small, size: 24 }),
			...(
				[
					["いま", "例を書き直している"],
					["済んだこと", "「はじめに」と「入れ方」"],
					["次・残り", "例が動くかを確かめる"],
				] as const
			).map(([name, value], i) =>
				at(
					34,
					276 + i * 92,
					text(name, 0, 24, { size: 25, weight: 650, fill: busy }),
					text(value, 0, 64, { ...body, size: 31 }),
				),
			),
		),
	"session-list-rewind": () =>
		panel(
			text("sample-app", 34, 58, { size: 27, fill: dim }),
			...(
				[
					["ログインのエラー", "fix/login-error", idle],
					["テストを足す", "fix/login-error", busy],
					["登録の画面", "feat/sign-up", busy, "確認"],
					["README を書き直す", "docs/readme", idle],
				] as [string, string, string, string?][]
			).map(([name, branch, color, mark], i) =>
				at(
					16,
					84 + i * 110,
					i === 1 ? box(0, 0, 700, 100, { fill: raised }) : "",
					dot(30, 38, 8, color),
					text(name, 56, 48, { size: 32, weight: 600 }),
					text(branch, 56, 84, { size: 24, weight: 400, fill: dim, mono: true }),
					mark ? chip(mark, 430, 24, { fill: "#17395c", h: 48, size: 25, pad: 16, r: 11 }) : "",
				),
			),
		),
	"remote-control-shell": () =>
		panel(
			text("シェル", 34, 62, { size: 34, weight: 700 }),
			text("build-server", 154, 61, small),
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
						["/src/form.ts", letters],
					],
				] as [string, string][][]
			).map((parts, i) => {
				let x = 34;
				return parts
					.map(([value, fill]) => {
						const part = text(value, x, 146 + i * 54, { size: 30, mono: true, weight: 400, fill });
						x += (value.length + 1) * 18;
						return part;
					})
					.join("");
			}),
		),
	ok: () =>
		panel(
			text("入力の確かめ方を直しました", 34, 78, { size: 35, weight: 650 }),
			block("テストを 1 つ足し、PR #42 を更新しました。", 34, 138, 490, { ...body, weight: 400, fill: dim }),
			...["CI の結果を教えて", "マージして", "ほかの画面も直して"].map((value, i) =>
				at(
					34,
					226 + i * 96,
					box(0, 0, chipWidth(value, { size: 32, pad: 0 }) + 104, 78, {
						r: 39,
						fill: raised,
						stroke: i === 0 ? letters : edge,
					}),
					`<circle cx="42" cy="39" r="19" fill="none" stroke="${i === 0 ? busy : edge}" stroke-width="3"/>`,
					text(String(i + 1), 42, 48, { size: 25, weight: 650, from: "middle" }),
					text(value, 76, 50, { size: 32, weight: 600 }),
				),
			),
		),
	"word-meaning": () =>
		panel(
			text("二度届いても、結果は", 34, 80, { size: 34, weight: 500 }),
			text("変わりません。この処理は", 34, 136, { size: 34, weight: 500 }),
			box(28, 160, 82, 54, { r: 8, fill: "#2f5fa8" }),
			text("冪等", 34, 200, { size: 35, weight: 650 }),
			text("です。", 116, 200, { size: 34, weight: 500 }),
			box(34, 240, 700, 400, { r: 20, fill: raised, stroke: edge }),
			icon("book-open", 80, 290, 30, dim),
			text("意味を調べる", 108, 300, { ...small, size: 27 }),
			block("何度やっても、1 回やったときと同じ結果になること。", 64, 360, 430, { size: 33, weight: 600 }),
		),
	"just-chat": () =>
		panel(
			box(120, 40, 600, 78, { r: 24, fill: "#262626" }),
			text("409 と 422 の使い分けは？", 154, 90, { size: 31, weight: 500 }),
			icon("sparkle", 56, 184, 34, "#d97757"),
			block("いまの状態とぶつかるなら 409、中身が決まりに合わないなら 422 です。", 92, 196, 420, {
				size: 31,
				weight: 500,
			}),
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
		),
	conversession: () =>
		(
			[
				["GPT", "#00bcff", "#0a2230", "同じ API を呼べます。", 0],
				["Opus", "#ffb900", "#2a1f08", "Cookie に HttpOnly を付けます。", 40],
				["Sonnet", "#00d492", "#08241a", "先に、使う場所を決めませんか。", 0],
			] as [string, string, string, string, number][]
		)
			.map(([name, color, fill, value, x], i) =>
				at(
					x,
					i * 180,
					box(0, 0, 500, 162, { r: 22, fill, stroke: color }),
					text(name, 28, 48, { size: 27, weight: 700, fill: color }),
					block(value, 28, 94, 450, { size: 29, weight: 500 }, 1.4),
				),
			)
			.join(""),
	"ayu-dark": () => theme("#10141c", "#0d1017", "#1b1f29", "#c5c3bb", "#5b6579", "#e6b450", "#10141c"),
	"vscode-dark-2026": () => theme("#121314", "#191a1b", "#2a2b2c", "#bbbebf", "#8c8c8c", "#297aa0", "#ffffff"),
};
