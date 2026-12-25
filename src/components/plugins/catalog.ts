// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { inLanguage, nearest, perLanguage } from "../../languages.ts";
import { text } from "../../texts.ts";

export interface Plugin {
	id: string;
	name: string;
	/** Of its latest release. The app shows it with the name. */
	version: string;
	genre: GenreId;
	/** What the app says it does. Only the pictures of the app show it. */
	does: string;
	/** What it gets used for, in a few words. */
	use: string;
	/** What it does, in a sentence. */
	lead: string;
	/** Reads GitHub with the gh of the machines that run the agents. */
	gh?: true;
	/** The agents whose sessions it works with, of a plugin that does not take every one. */
	agents?: string;
	/** What else has to be there before it goes in. */
	needs?: string;
	/** What one has to know before it goes in, in a sentence: what it costs, whose name it uses, what has to be set first. */
	notice?: string;
	/** What one does once it is in, up to the first use. None, if it leaves nothing to do. */
	begin?: readonly string[];
	/** What the app asks before it goes in, each with what the plugin does with it. Those with the same share its line. */
	permissions?: Partial<Record<PermissionId, string>>;
	/** Its part on the machines is one for Node.js, until 4rtofl/Gasho.Epic#1674. The others are wasm, which needs none. */
	node?: true;
	/** Its screen shows in the app, too. All that the pages say about the browser comes from this: see `browserOnly`. */
	inApp?: true;
	/** A theme that the app has without it, to be picked in its settings. Only Gasho in the browser needs the plugin. */
	builtIn?: true;
}

/** The letters that the app makes from a name (`monogram` of Gasho.GPUI): "GitHub Review" → "GR", "Git", "GitHub" → "GH", "カンバン" → "カ". */
export function monogram(name: string) {
	const [first = "", second] = name.split(" ");
	if (!/^[a-z]/i.test(first)) return first.slice(0, 1);
	if (second) return (first.slice(0, 1) + second.slice(0, 1)).toUpperCase();
	if (first.length <= 3) return first;
	const capitals = first.match(/[A-Z]/g) ?? [];
	return capitals.length >= 2 ? capitals.slice(0, 2).join("") : first.slice(0, 1).toUpperCase();
}

/** The genres, as the app lists them. */
export const genres = perLanguage(() => ({
	links: text("window-plugins-links"),
	work: text("window-plugins-work"),
	watch: text("window-plugins-watch"),
	look: text("window-plugins-look"),
	tools: text("window-plugins-tools"),
	themes: text("window-plugins-themes"),
	others: text("window-plugins-others"),
}));
type GenreId = keyof ReturnType<typeof genres>;

/** What a plugin may ask for, as the app says it. */
export const permissionNames = perLanguage(() => ({
	"session.input": text("plugins-may-input"),
	"session.launch": text("plugins-may-launch"),
	"session.remove": text("plugins-may-remove-session"),
	"worktree.remove": text("plugins-may-remove-worktree"),
	"session.notification": text("plugins-may-notification"),
	terminal: text("plugins-may-terminal"),
	process: text("plugins-may-process"),
	"github.read": text("plugins-may-github-read"),
	"github.write": text("plugins-may-github-write"),
	"files.read": text("plugins-may-files-read"),
	"session.read": text("plugins-may-session-read"),
}));
type PermissionId = keyof ReturnType<typeof permissionNames>;

/**
 * The catalog of 4rtofl/Gasho.Plugins, by genre. The names, the versions, the genres, the permissions and `does` are the
 * app's, and `npm run compare` finds the Japanese ones there.
 */
const catalog = perLanguage(() => [
	{
		id: "github-implement",
		name: "GitHub Implement",
		version: "1.13.1",
		genre: "links",
		does: text("plugins-github-implement-does"),
		use: text("plugins-github-implement-use"),
		lead: text("plugins-github-implement-lead"),
		begin: [text("plugins-github-implement-step-tab")],
		gh: true,
		permissions: {
			"worktree.remove": text("plugins-github-implement-may-remove"),
			"github.read": text("plugins-github-implement-may-read"),
			"github.write": text("plugins-github-implement-may-write"),
			process: text("plugins-github-implement-may-run"),
		},
	},
	{
		id: "git",
		name: "Git",
		version: "1.2.0",
		genre: "links",
		does: text("plugins-git-does"),
		use: text("plugins-git-use"),
		lead: text("plugins-git-lead"),
		begin: [text("plugins-git-step-open")],
		gh: true,
	},
	{
		id: "github",
		name: "GitHub",
		version: "2.2.0",
		genre: "links",
		does: text("plugins-github-does"),
		use: text("plugins-github-use"),
		lead: text("plugins-github-lead"),
		begin: [text("plugins-github-step-open")],
		gh: true,
	},
	{
		id: "kanban",
		name: text("app-board"),
		version: "1.4.0",
		genre: "work",
		does: text("plugins-kanban-does"),
		use: text("plugins-kanban-use"),
		lead: text("plugins-kanban-lead"),
		notice: text("plugins-kanban-notice"),
		begin: [text("plugins-kanban-step-repositories"), text("plugins-kanban-step-rules")],
		gh: true,
		permissions: {
			"session.input": text("plugins-kanban-may-send"),
			"session.launch": text("plugins-kanban-may-launch"),
			process: text("plugins-kanban-may-run"),
		},
	},
	{
		id: "github-review",
		name: "GitHub Review",
		version: "1.43.0",
		genre: "work",
		does: text("plugins-github-review-does"),
		use: text("plugins-github-review-use"),
		lead: text("plugins-github-review-lead"),
		notice: text("plugins-github-review-notice"),
		begin: [text("plugins-github-review-step-start")],
		gh: true,
		permissions: {
			"session.input": text("plugins-github-review-may-sessions"),
			"session.launch": text("plugins-github-review-may-sessions"),
			"session.remove": text("plugins-github-review-may-sessions"),
			"session.notification": text("plugins-github-review-may-sessions"),
			"worktree.remove": text("plugins-github-review-may-worktrees"),
			process: text("plugins-github-review-may-worktrees"),
			"files.read": text("plugins-github-review-may-worktrees"),
			"github.read": text("plugins-github-review-may-read"),
		},
	},
	{
		id: "kaimami",
		name: "KAIMAMI",
		version: "1.2.0",
		genre: "watch",
		does: text("plugins-kaimami-does"),
		use: text("plugins-kaimami-use"),
		lead: text("plugins-kaimami-lead"),
		begin: [text("plugins-kaimami-step-open"), text("plugins-kaimami-step-ask")],
		agents: text("plugins-kaimami-agents"),
		notice: text("plugins-kaimami-notice"),
		node: true,
	},
	{
		id: "session-list-rewind",
		name: "Session List Rewind",
		version: "1.1.0",
		genre: "look",
		does: text("plugins-session-list-rewind-does"),
		use: text("plugins-session-list-rewind-use"),
		lead: text("plugins-session-list-rewind-lead"),
	},
	{
		id: "remote-control-shell",
		name: "Remote Control Shell",
		version: "1.1.3",
		genre: "tools",
		does: text("plugins-remote-control-shell-does"),
		use: text("plugins-remote-control-shell-use"),
		lead: text("plugins-remote-control-shell-lead"),
		begin: [text("plugins-remote-control-shell-step-open")],
		permissions: {
			terminal: text("plugins-remote-control-shell-may-open"),
		},
	},
	{
		id: "ok",
		name: "OK",
		version: "1.4.0",
		genre: "others",
		does: text("plugins-ok-does"),
		use: text("plugins-ok-use"),
		lead: text("plugins-ok-lead"),
		begin: [text("plugins-ok-step-send")],
		agents: text("plugins-ok-agents"),
		notice: text("plugins-ok-notice"),
		permissions: {
			"session.input": text("plugins-ok-may-send"),
			"session.read": text("plugins-ok-may-read"),
			process: text("plugins-ok-may-run"),
		},
	},
	{
		id: "word-meaning",
		name: "Word Meaning",
		version: "1.2.1",
		genre: "others",
		does: text("plugins-word-meaning-does"),
		use: text("plugins-word-meaning-use"),
		lead: text("plugins-word-meaning-lead"),
		begin: [text("plugins-word-meaning-step-select")],
		needs: text("plugins-word-meaning-need-claude"),
		notice: text("plugins-word-meaning-notice"),
		permissions: {
			process: text("plugins-word-meaning-may-run"),
		},
		inApp: true,
	},
	{
		id: "just-chat",
		name: "Just Chat",
		version: "1.3.0",
		genre: "others",
		does: text("plugins-just-chat-does"),
		use: text("plugins-just-chat-use"),
		lead: text("plugins-just-chat-lead"),
		begin: [text("plugins-just-chat-step-start")],
		needs: text("plugins-just-chat-need-login"),
		permissions: {
			"session.launch": text("plugins-just-chat-may-launch"),
			"session.input": text("plugins-just-chat-may-send"),
			"session.remove": text("plugins-just-chat-may-end"),
		},
		inApp: true,
	},
	{
		id: "conversession",
		name: "Conversession",
		version: "1.1.1",
		genre: "others",
		does: text("plugins-conversession-does"),
		use: text("plugins-conversession-use"),
		lead: text("plugins-conversession-lead"),
		begin: [text("plugins-conversession-step-start")],
		needs: text("plugins-conversession-need-login"),
		notice: text("plugins-conversession-notice"),
		permissions: {
			process: text("plugins-conversession-may-run"),
		},
	},
	{
		id: "ayu-dark",
		name: "ayu Dark",
		version: "1.0.4",
		genre: "themes",
		does: text("plugins-ayu-dark-does"),
		use: text("plugins-ayu-dark-use"),
		lead: text("plugins-ayu-dark-lead"),
		inApp: true,
		builtIn: true,
	},
	{
		id: "vscode-dark-2026",
		name: "VS Code Dark 2026",
		version: "1.0.4",
		genre: "themes",
		does: text("plugins-vscode-dark-2026-does"),
		use: text("plugins-vscode-dark-2026-use"),
		lead: text("plugins-vscode-dark-2026-lead"),
		inApp: true,
		builtIn: true,
	},
]);
export type PluginId = ReturnType<typeof catalog>[number]["id"];
export const plugins: () => readonly (Plugin & { id: PluginId })[] = catalog;

/** Its heading in the docs/published-plugins.md that the pages lead to. The themes share one. */
export const headingOf = ({ id, genre }: Pick<Plugin, "id" | "genre">) =>
	inLanguage(nearest("/docs/published-plugins/"), () => {
		const name = plugins().find((plugin) => plugin.id === id)?.name ?? id;
		return genre === "themes" ? genres().themes : name.toLowerCase().replaceAll(" ", "-");
	});

/** The ones that show in the browser only, until 4rtofl/Gasho.Epic#1678. Without any, no page says where a plugin works. */
export const browserOnly = () => plugins().filter(({ inApp }) => !inApp);
/** The same for one written in TypeScript, as on /plugins/make/. That issue leaves it out: the app shows the ones in Rust. */
export const typescriptInApp: boolean = false;
