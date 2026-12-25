// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

export type Point = [along: number, across: number];

/** Goes on, turns aside at `knee`, and goes on again. */
export function step(
	[along, across]: Point,
	[endAlong, end]: Point,
	knee: number,
	firstCorner: number,
	secondCorner = firstCorner,
) {
	const height = Math.abs(end - across);
	const way = end > across ? 1 : -1;
	const sweep = way > 0 ? 1 : 0;
	const corner = (radius: number, turn: number, dx: number, dy: number) =>
		`a${radius} ${radius} 0 0 ${turn} ${dx} ${dy}`;
	if (height === 0) return `M${along} ${across}H${endAlong}`;
	if (height < firstCorner + secondCorner) {
		// Too close for two whole corners: they meet halfway.
		const width = Number(Math.sqrt(firstCorner ** 2 - (firstCorner - height / 2) ** 2).toFixed(2));
		const half = (way * height) / 2;
		return `M${along} ${across}H${knee - width}${corner(firstCorner, sweep, width, half)}${corner(firstCorner, 1 - sweep, width, half)}H${endAlong}`;
	}
	return [
		`M${along} ${across}H${knee - firstCorner}`,
		corner(firstCorner, sweep, firstCorner, way * firstCorner),
		`V${end - way * secondCorner}`,
		corner(secondCorner, 1 - sweep, secondCorner, way * secondCorner),
		`H${endAlong}`,
	].join("");
}

/** `count` places, `gap` apart, around a middle. */
export const spread = (count: number, gap: number, middle: number) =>
	Array.from({ length: count }, (_, i) => middle + (i - (count - 1) / 2) * gap);
