// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * What the site says of Gasho and Gasho itself decides, each once. The pages take it from here. docs/ has it written
 * out, for GitHub, and sentences.ts stops the build where the two differ.
 *
 * `@from` is where Gasho has a value: the repository, the file, and the line in it with # for the value, or with
 * "# × 60" where Gasho counts in sixtieths of ours. `npm run compare` reads them there (compare.ts).
 */

/**
 * The minutes that a pairing code can be used for.
 * @from Gasho.Hub/go/internal/auth/auth.go PairingCodeTTL = # * time.Minute
 */
export const codeMinutes = 10;

/**
 * The minutes until a session that is not used is put to sleep.
 * @from Gasho.Daemon/daemon/src/hibernate.rs DEFAULT_HIBERNATE_MINUTES: f64 = #
 */
export const sleepMinutes = 90;
/**
 * The fewest that it can be set to.
 * @from Gasho.Daemon/daemon/src/hibernate.rs MIN_HIBERNATE_MINUTES: f64 = #
 */
export const leastSleepMinutes = 60;

/**
 * The minutes between two looks at GitHub for the Reactions.
 * @from Gasho.Daemon/daemon/src/daemon/automations.rs AUTOMATIONS_EVERY: Duration = Duration::from_secs(# × 60)
 */
export const reactionMinutes = 1;
/**
 * The sessions that all of the Reactions start in a day.
 * @from Gasho.Daemon/daemon/src/automations.rs DAILY_LIMIT: usize = #
 */
export const reactionSessions = 20;
/**
 * The open pull requests whose CI is looked at.
 * @from Gasho.Daemon/daemon/src/automations/github.rs open: search(query: $open, type: ISSUE, first: #)
 */
export const reactionPulls = 50;

/**
 * The accounts of an agent, with the one that was there first.
 * @from Gasho.Daemon/daemon/src/accounts.rs MAX_ACCOUNTS: usize = #
 */
export const accounts = 20;

/**
 * The files that go with a message.
 * @from Gasho.GPUI/src/attachment.rs MAX_FILES: usize = #
 */
export const attachedFiles = 5;
/**
 * All of them together.
 * @from Gasho.GPUI/src/attachment.rs MAX_TOTAL_BYTES: usize = # × 1_048_576
 */
export const attachedMegabytes = 10;

/**
 * How long the Gasho server keeps what happened, the notifications, and the tokens used in a day.
 * @from Gasho.Hub/go/internal/store/relay.go eventTTLMs = # × 86_400_000
 */
export const eventDays = 7;
/** @from Gasho.Hub/go/internal/store/relay.go notificationTTLMs = # × 86_400_000 */
export const notificationDays = 30;
/** @from Gasho.Hub/go/internal/store/relay.go return dayOf(now + 9*3_600_000 - # × 86_400_000) */
export const tokenDays = 370;

/**
 * The letters of a prompt and of an answer that the Gasho server keeps, in what happened and in a notification.
 * @from Gasho.Daemon/daemon/src/hooks.rs ev.summary = Some(clip(prompt, #))
 * @from Gasho.Daemon/daemon/src/hooks.rs clip(text("last_assistant_message").unwrap_or(""), #)
 * @from Gasho.Hub/go/internal/relay/notify.go maxBody = #
 */
export const keptLetters = 300;
/**
 * Those of a prompt that waits to be sent.
 * @from Gasho.Daemon/daemon/src/launch.rs WAITING_TEXT: usize = #
 */
export const waitingLetters = 500;
/**
 * Those of an edit that waits for a permission.
 * @from Gasho.Daemon/daemon/src/permissions.rs MAX_INPUT: usize = #
 */
export const askedLetters = 4000;
/**
 * The hours that a permission or a plan can be answered in the app. After them, Claude Code asks in its terminal only.
 * @from Gasho.Daemon/daemon/src/session_args.rs PERMISSION_TIMEOUT_S: u64 = # × 3600
 */
export const answerHours = 1;
/**
 * Those of a text that an agent types on a screen.
 * @from Gasho.Daemon/daemon/src/daemon/screen.rs format!("打つ「{}」", crate::util::clip(text, #))
 */
export const typedLetters = 80;
/**
 * Those of an edit, or of what a command printed, in a conversation. One line for each kind of agent.
 * @from Gasho.Daemon/daemon/src/transcript.rs MAX_TOOL: usize = #
 * @from Gasho.Daemon/daemon/src/codex_map.rs MAX_TOOL: usize = #
 * @from Gasho.Daemon/daemon/src/codex_acp.rs MAX_TOOL: usize = #
 * @from Gasho.Daemon/daemon/src/antigravity.rs MAX_TOOL: usize = #
 */
export const shownLetters = 2000;
/**
 * Those of the prompt and of the answer that a title is made from.
 * @from Gasho.Daemon/daemon/src/turns.rs PROMPT_CHARS: usize = #
 */
export const titlePromptLetters = 300;
/** @from Gasho.Daemon/daemon/src/turn_titles.rs REPLY_CHARS: usize = # */
export const titleAnswerLetters = 6000;

/**
 * The size at which Gasho Senju starts a new file of its record.
 * @from Gasho.Senju/core/src/record.rs MAX_BYTES: u64 = # × 1_048_576
 */
export const recordMegabytes = 16;

/**
 * How often something new is looked for: by the Gasho server, by the app, and in the catalog.
 * @from Gasho.Hub/go/internal/latest/latest.go Interval = # * time.Minute
 */
export const serverUpdateMinutes = 30;
/** @from Gasho.GPUI/src/ui/app_update.rs EVERY: Duration = Duration::from_secs(# × 3600) */
export const appUpdateHours = 1;
/** @from Gasho.Hub/go/internal/catalog/catalog.go ReadEvery = # * time.Hour */
export const catalogHours = 6;

/** @from Gasho.Hub/go/internal/config/config.go DefaultPort = # */
export const hubPort = 7742;
/**
 * Once of gasho-web, the screen in a browser. There, gasho-hub tells those that registered with it where it is now.
 * @from Gasho.Hub/go/internal/origins/origins.go DefaultWebPort = #
 */
export const webPort = 7740;
/** @from Gasho.Daemon/daemon/src/config.rs Err(_) => Ok(#) */
export const hooksPort = 7741;

/**
 * The oldest Ubuntu that the programs for Linux run on, which they are built on, and its glibc.
 * @from Gasho.GPUI/.github/workflows/release-build.yml container: ubuntu:#
 */
export const ubuntu = "22.04";
/**
 * @from Gasho.GPUI/scripts/elf.ts GLIBC_MAX = "#"
 * @from Gasho.Installer/scripts/native.ts GLIBC_MAX = "#"
 * @from Gasho.Senju/scripts/native.ts GLIBC_MAX = "#"
 */
export const glibc = "2.35";

/**
 * The Rust that a plugin needs at least.
 * @from Gasho.Plugins/Cargo.toml rust-version = "#"
 */
export const rust = "1.100";
/**
 * The places of the app that a plugin can add to, as gasho-plugin.json names them. docs/plugins.md lists them, and
 * compare.ts reads them in Gasho.GPUI.
 */
export const pluginPlaces = [
	"answerSelection",
	"conversationEnd",
	"homeTile",
	"page",
	"pagePanel",
	"replyCardEnd",
	"sessionCategories",
	"sessionHeader",
	"sessionPanel",
	"settings",
	"worktreeTabs",
	"worktreeView",
] as const;

/** The files of the latest releases. Their size is as GitHub shows it: 1 MB is 1024 KB, so the Finder shows more. */
export const downloads = {
	app: {
		folder: "https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/",
		macos: { file: "gasho-gpui-darwin-arm64.zip", megabytes: 34 },
		windows: { file: "gasho-gpui-windows-x64.zip", megabytes: 39 },
		linux: { file: "gasho-gpui-linux-x64.tar.gz", megabytes: 44 },
	},
	installer: {
		folder: "https://github.com/4rtofl/Gasho.Installer/releases/latest/download/",
		macos: { file: "gasho-installer-darwin-arm64.zip", megabytes: 7 },
		windows: { file: "gasho-installer-windows-x64.zip", megabytes: 9 },
		linux: { file: "gasho-installer-linux-x64.tar.gz", megabytes: 15 },
	},
};

/**
 * The app that `downloads` has. Until 4rtofl/Gasho.Epic#1022 that is Gasho Canary alone: then change its name here, what
 * the pages say of it in src/locales/ja/edition.ftl, and the folder above, since the latest release stays Gasho Canary's.
 * The build names the sentences of docs/ that are left.
 */
export const editionName = "Gasho Canary";

/** "2,000". */
export const grouped = (value: number) => value.toLocaleString("en");
