// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** The window in most demos. It is a small one, so that its letters are large. */
export const WINDOW = [1280, 660] as const;
/** A window from its top, as large as it gets without the sidebar (Window.astro): no letters are cut off at an edge. */
export const besideIn = (width: number) => ({ at: "beside", zoom: width / (width - 248), phone: 1 }) as const;
export const beside = besideIn(WINDOW[0]);
