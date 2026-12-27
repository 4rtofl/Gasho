// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

const entities: Record<string, string> = { "<": "&lt;", ">": "&gt;", "&": "&amp;" };

/** A line of the code as HTML: its keywords in `s`, and its strings in `u`. */
export const paint = (line: string) =>
	line
		.replace(/[<>&]/g, (sign) => entities[sign] ?? sign)
		.replace(/("[^"]*")|\b(?:async|const|else|fn|for|impl|let|return|struct|type|use)\b/g, (part, string) =>
			string ? `<u>${part}</u>` : `<s>${part}</s>`,
		);
