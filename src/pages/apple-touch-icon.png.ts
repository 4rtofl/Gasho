// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { resolve } from "node:path";
import type { APIRoute } from "astro";
import sharp from "sharp";
import { colors } from "../og/draw";

const hands = 136;
const margin = (180 - hands) / 2;
const background = colors.paper;

/** The icon on the home screen of an iPhone, which cuts the corners and would put black behind what is transparent. */
export const GET: APIRoute = async () => {
	const icon = await sharp(resolve("public/icon.svg"), { density: 288 })
		.resize(hands)
		.flatten({ background })
		.extend({ top: margin, bottom: margin, left: margin, right: margin, background })
		.removeAlpha()
		.png()
		.toBuffer();
	return new Response(new Uint8Array(icon), { headers: { "Content-Type": "image/png" } });
};
