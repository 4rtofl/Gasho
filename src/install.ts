// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { downloads, hubPort } from "./facts.ts";
import { text } from "./texts.ts";

/** What is to be filled in. */
export const code = () => `<${text("common-pairing-code")}>`;
const server = () => `<${text("common-server")}>`;
const joins = (program: string, server: string) => [
	"curl -fsSL",
	`https://gasho.4rtofl.org/${program}/install.sh |`,
	`sh -s -- --server http://${server}:${hubPort}`,
	`--code ${code()}`,
];
/** What is typed on a machine, in the parts between which a line may end. */
export const commands = () => ({
	hub: ["curl -fsSL", "https://gasho.4rtofl.org/hub/install.sh | sh"],
	pair: ["gasho-hub pair"],
	daemon: joins("daemon", "127.0.0.1"),
	hooks: ["gasho-daemon hooks install"],
	/** Where the Gasho server is on another machine. */
	daemonAway: joins("daemon", server()),
	senju: joins("senju", server()),
});
/** A command in the lines that a block of code shows it in. What is to be filled in is seen on a phone, too. */
export const block = (parts: string[]) =>
	parts.join(" ").replace("| sh -s", "|\n  sh -s").replace(" --code", " \\\n  --code");
/** The app on Linux, from the download to its first start. */
export const startOnLinux = `chmod +x ~/Downloads/${downloads.app.linux.file}
~/Downloads/${downloads.app.linux.file}`;
