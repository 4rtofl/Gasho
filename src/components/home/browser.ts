// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { plugins } from "../plugins/catalog.ts";

/** Says which of these plugins the app does not show yet, or nothing once it shows them all: catalog.ts decides. */
export function onlyInBrowser(ids: string[]) {
	const missing = plugins.filter(({ id, inApp }) => ids.includes(id) && !inApp).map(({ name }) => name);
	const names = missing.join("・").replace(/\w$/, "$& ");
	return missing.length > 0 && `${names}は、いまはブラウザーで開く Gasho に出ます。`;
}
