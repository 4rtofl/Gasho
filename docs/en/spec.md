<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# How it works

Gasho has three parts: the app, the Gasho server, and `gasho-daemon`. Sessions run on the machine that runs the agents, and you see how they’re doing and send prompts in the app.

<!-- description: Gasho has three parts: the app, the Gasho server, and gasho-daemon. Sessions run on the machines that run agents, and you follow and prompt them in the app. -->

[How it works and where data goes](https://gasho.app/en/how-it-works/) shows, in a figure, the route that prompts, replies, code, and logins take, and where they’re saved. Prompts and replies go through the Gasho server that you installed yourself, and are never sent to Gasho’s developers.

## What each program does

| Name | Runs on | What it does |
| --- | --- | --- |
| App | Your computer | Shows the screens, and sends what you do and your prompts to the Gasho server |
| `gasho-hub` | The Gasho server’s machine (port 7742) | Relays the traffic between the app and `gasho-daemon`, and saves registrations, notifications, and settings |
| `gasho-daemon` | The machine that runs the agents | Starts sessions, and reads and sends the contents of conversations, Git, and files |
| `gasho-terminal-host` | The machine that runs the agents | Takes the place of a terminal, and runs Claude Code in it. It runs separately from `gasho-daemon`, so updating `gasho-daemon` doesn’t stop your sessions |
| `gasho-senju` | The computer that an agent controls | Takes screenshots and moves the mouse and keyboard as the agent asks (Beta) |

The app and `gasho-daemon` each open their own connection to the Gasho server. Only the Gasho server’s machine accepts incoming connections.

## From sending a prompt to seeing the reply

1. The app sends the prompt to the Gasho server
2. The Gasho server passes it to `gasho-daemon` on the machine that has the session
3. `gasho-daemon` sends the prompt to the agent. For Claude Code, it does this in the same way as typing in the terminal. For Codex, Antigravity, and Qwen Code, it uses what their official commands provide for other programs (app-server for Codex, ACP for the other two)
4. The agent adds to the record of the conversation, and `gasho-daemon` reads what was added and sends it to the Gasho server
5. The Gasho server sends it to every screen that has the conversation open

Gasho runs the official commands of Claude Code and Codex as they are. The models you can use and your usage limits are the same as in the terminal. To use the same Claude Code settings across an organization, use the official [managed settings](https://code.claude.com/docs/en/managed-settings).

## Where data is saved, and for how long

| Data | Where | How long |
| --- | --- | --- |
| Code and worktrees | The machine that runs the agents | Until you delete them |
| Records of Claude Code conversations | `~/.claude/projects/` on the same machine | As set in [Claude Code](https://code.claude.com/docs/en/data-usage). The default is 30 days. You can also [delete them yourself](https://code.claude.com/docs/en/claude-directory#clear-local-data) |
| The same records, for the time that Remote Control is connected | [Anthropic’s servers](iphone.md#records-saved-on-anthropics-servers) | As Anthropic defines it |
| Files attached to prompts | `~/.local/share/gasho/attachments/` on the same machine | Until the session ends. They stay while it’s suspended |
| Logins of agents | The same machine (saved by each agent’s official command) | Until you log out |
| The record of actions (the first 300 characters of prompts and replies) | `~/.local/share/gasho/hub.db` on the Gasho server | 7 days |
| Notifications (the first 300 characters of replies) | The same `hub.db` | 30 days |
| Token usage for each day | The same `hub.db` | 370 days |
| The list of current sessions (names, folders, and what is waiting to be sent or answered) | The same `hub.db` | Overwritten at every change |
| Registrations, and the names you gave to worktrees | The same `hub.db` | Until you delete them. For a registration, the time you canceled it stays, too |
| The backup of `hub.db` from before an update | `hub.db.before-<version>` in the same folder | Until the next update |
| Settings such as the text size and the key that sends | Your computer | Until you delete them |

Up to 500 characters of a prompt waiting to be sent are saved (a scheduled prompt is saved in full), and up to 4,000 characters of an edit waiting for permission. A plan waiting for approval is saved until you answer it. The contents of files you open in the app aren’t saved on the Gasho server. For edits and the results of commands shown in a conversation, up to 2,000 characters each are sent to the app.

On machines where you ran `gasho-daemon hooks install`, the record of what you do with `claude` in the terminal is saved for 7 days in the same way.

## Ports and connections

Use these lists to set up a firewall, or to apply for permission at work.

| Port | What for | When you need to allow it |
| --- | --- | --- |
| 7742 | `gasho-hub` on the Gasho server | When the app, `gasho-daemon`, or Gasho Senju is on another machine |
| 7740 | `gasho-hub` on the Gasho server | When machines or apps registered with the old URL (port 7740) need to get the new one |
| 7741 | `gasho-daemon` on the machine that runs the agents | Never (only the same machine can connect to it) |

Connections to the outside use HTTPS (443). The installer also connects over SSH (usually port 22) to the machine you’re installing on.

If you connect through a proxy, write the [proxy settings of Claude Code](https://code.claude.com/docs/en/network-config#proxy-configuration) under `env` in `~/.claude/settings.json`. Values you `export` in your shell don’t reach sessions started by Gasho.

| Connects to | From | What for |
| --- | --- | --- |
| `gasho.4rtofl.org` | The app, the installer, the Gasho server, `gasho-daemon` | Checking for new versions, and downloading them |
| `github.com`, `release-assets.githubusercontent.com` | The same four | Downloading files |
| `github.com` | `gh` and `git` on the machine that runs the agents | Cloning and pushing repositories |
| `claude.ai` | The machine that runs the agents | Installing Claude Code with the installer |
| `api.github.com` | The Gasho server, and `gh` on the machine that runs the agents | The list of plugins, the cards of issues and PRs, automations |
| `avatars.githubusercontent.com` | The app | The author’s picture on the cards of issues and PRs |
| The host of an image in a reply | The app | Showing the image |
| AI services (for Qwen Code and API connections, the server you set) | The machine that runs the agents | Running agents, and reading their usage. For where Claude Code connects, see the [official list](https://code.claude.com/docs/en/network-config) |

Gasho works even if the developers’ server (`gasho.4rtofl.org`) is down. Only update checks and downloads don’t work during that time.

Plugins you install, and commands that agents run, may connect to other places.

## Data sent to the outside

Besides what agents need to work, the following is sent. Each request includes your IP address, as it does when you open a website.

- **Conversation headings**: Each time a reply is done, the first 300 characters of the prompt and up to 6,000 characters of the reply are sent to Claude’s Haiku model. This includes conversations with Codex, Antigravity, and Qwen Code. For a session that uses an API connection, they’re sent to that server. Nothing is sent from machines that can’t use Claude Code. If the first line of the reply is in the [form that is used as the heading](usage.md#how-conversations-are-shown), nothing is sent either
- **Records of conversations**: While a Claude Code session is open, [Remote Control](iphone.md#records-saved-on-anthropics-servers) also saves them on Anthropic’s servers
- **Screenshots**: When you allow [screen control](screen.md) (Beta), the whole screen of the computer that the agent controls is captured and sent to the AI service. If you set it to [“Don’t allow (使わせない)”](screen.md#allow-control), nothing is sent
- **Images**: To show images in replies, and the pictures on the cards of issues and PRs, the app sends a request to where the image is. You can’t turn this off
- **Plugins**: Plugins that connect to the outside each send data to different places. If you don’t install them, nothing is sent
- **Update checks by the Gasho server**: Every 30 minutes, it sends its current version to `gasho.4rtofl.org`. To turn this off, add `GASHO_LATEST_CHECK=off` to `~/.config/gasho/hub.env`, and restart the Gasho server
- **Update checks by the app**: When it starts, and every hour, it gets the number of the latest version from `gasho.4rtofl.org`. It doesn’t send its current version or anything about the machine. The app does this from version 1.127. You can’t turn it off
- **Installing and updating**: When you do it, the current version and the type of machine are sent to `gasho.4rtofl.org` and GitHub
- **The list of plugins**: Every 6 hours, it’s downloaded from GitHub with your `gh` login. Machines where `gh` isn’t logged in don’t do this

You can read the source code for [starting Claude Code](https://github.com/4rtofl/Gasho.Daemon/blob/main/daemon/src/launch.rs), [writing headings](https://github.com/4rtofl/Gasho.Daemon/blob/main/daemon/src/turn_titles.rs), [checking for updates](https://github.com/4rtofl/Gasho.Hub/blob/main/go/internal/latest/latest.go), [the list of plugins](https://github.com/4rtofl/Gasho.Hub/blob/main/go/internal/catalog/catalog.go), and [downloads](https://github.com/4rtofl/Gasho.Daemon/blob/main/daemon/src/release.rs).

## What is added to sessions started by Gasho

These are added to Claude Code when Gasho starts it. Gasho passes them when it starts a session, so your `~/.claude/settings.json` doesn’t change.

- **Remote Control**: The official feature of Claude Code for [working from the Claude app on your phone](iphone.md)
- **Skills**: Four of them: make a worktree and start a session, create an automation, delete a worktree, and check your work in Chrome
- **MCP tools**: One that shows the steps of the work under “Steps (作業工程)”, some that show [charts and tables](usage.md#how-conversations-are-shown) in replies, and the ones for [screen control](screen.md)
- **A status line**: Sends the context and usage to the app. Your own status line still appears in the terminal
- **Extra instructions**: How to work in worktrees, and how to use the tools above
- **Hooks**: One shows questions in the app. Another runs when Claude is about to start a subagent (another Claude inside Claude Code) in a separate worktree. It makes Claude start a Gasho session instead, so that this work appears in the app’s list, too

The hooks that show permission requests and plan approvals in the app, and send notifications, are separate. You add them to `~/.claude/settings.json` with [`gasho-daemon hooks install`](daemon-setup.md#get-permission-requests-and-notifications-in-the-app).

Codex, Antigravity, and Qwen Code get the same tools (except screen control for Qwen Code), and are told to start a Gasho session when they work in a worktree.

## Suspended sessions

A session you haven’t used for 90 minutes is suspended automatically to free up memory. The conversation is saved, so when you send the next prompt, it continues where it left off. Sessions that are working or waiting for you aren’t suspended.

## How the app draws its screen

The app is a native app written in Rust, with no browser inside. It draws its screen with GPUI, like the Zed editor.

| Action | Time to draw |
| --- | --- |
| Move the selection by one line in the command palette, while searching 1,000 sessions | 1.26 ms |
| Redraw the sidebar with 500 worktrees | 3.8 ms |

These are medians measured with the release build on Linux, without the time the GPU takes. On a 60 Hz screen, one frame is 16.7 ms.

## Read more

These are in Japanese.

- [Docs of Gasho.Hub](https://github.com/4rtofl/Gasho.Hub/tree/main/docs): Installation, how updates work, and the messages exchanged with the app and `gasho-daemon`
- [Docs of Gasho.Daemon](https://github.com/4rtofl/Gasho.Daemon/tree/main/docs): Installation, how accounts are protected, and how each agent is run
- [Docs of Gasho.Legacy](https://github.com/4rtofl/Gasho.Legacy/tree/main/docs): Records of the design and research from before Gasho was split into its current parts
