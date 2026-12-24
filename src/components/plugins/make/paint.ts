// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

const entities: Record<string, string> = { "<": "&lt;", ">": "&gt;", "&": "&amp;" };

/** A line of the code as HTML: its keywords in `s`, and its strings in `u`. */
export const paint = (line: string) =>
	line
		.replace(/[<>&]/g, (sign) => entities[sign] ?? sign)
		.replace(/"[^"]*"/g, "<u>$&</u>")
		.replace(/^( *)(import|const|function|return|export default)\b/, "$1<s>$2</s>");
