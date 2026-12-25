// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import sharp from "sharp";
import { at, block, box, colors, lines, text, width } from "./draw";
import type { Card } from "./pages";

const hands = readFileSync(resolve("public/icon.svg"), "utf8").replace("<svg ", '<svg width="50" height="50" ');

/** The image that a link to a page is shown with: 1200 by 630, often made less than half as large. */
export const image = ({ title, tag, about, picture }: Card) => {
	const how = { size: 100, weight: 700, tight: true, fill: colors.ink };
	const widest = Math.max(...title.map((line) => width(line, how)));
	const size = Math.min(about ? 88 : 104, (100 * 530) / widest);
	const step = size * 1.26;
	const small = { size: 32, weight: 500, fill: colors.soft };
	const under = about ? lines(about, 530, small).length : 0;
	const last = 566 - (under > 0 ? under * 48 + 12 : 0);
	const first = last - (title.length - 1) * step;
	return sharp(
		Buffer.from(
			`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">${[
				box(0, 0, 1200, 630, { r: 0, fill: colors.paper }),
				at(640, 96, picture),
				at(58, 57, hands),
				text("Gasho", 120, 97, { size: 42, weight: 650, fill: colors.ink, tight: true }),
				tag ? text(tag, 60, first - size - 18, { size: 34, weight: 500, fill: colors.soft }) : "",
				about ? block(about, 60, last + 66, 530, small, 1.5) : "",
				...title.map((line, i) => text(line, 60, first + i * step, { ...how, size })),
			].join("")}</svg>`,
		),
	)
		.jpeg({ quality: 88, chromaSubsampling: "4:4:4" })
		.toBuffer();
};
