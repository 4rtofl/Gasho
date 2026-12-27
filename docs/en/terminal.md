<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Moving from the terminal

For people who use Claude Code in the terminal: what is different in Gasho, and how to continue a conversation you’ve already started. Your settings in `~/.claude` and your login work as they are.

<!-- description: For people who use Claude Code in the terminal: what is different in Gasho, and how to continue a conversation there. Your settings and login work as they are. -->

## What is different from the terminal

| Task | Terminal | Gasho |
| --- | --- | --- |
| Run several sessions | Switch tabs and look at them one by one | One list shows which are working and which are waiting for you |
| Close the window | The work ends too (unless you use tmux) | The work continues. When the agents run on another machine, it continues even if you close your computer |
| Run on another machine | Connect over SSH | Sessions on every machine are in the same list |
| Answer a permission request | Open that terminal and choose | Click a button. You can get notifications, too |
| Where conversations are recorded | `~/.claude/projects/` | The same place. While a session is open, it’s also saved on [Anthropic’s servers](https://gasho.app/en/how-it-works/#services) |

When Gasho starts Claude Code, it [adds a few things, such as skills and a status line](spec.md#what-is-added-to-sessions-started-by-gasho).

## Continue a conversation from the terminal

To move a conversation that is open in the terminal, end it there first, then open it again in Gasho.

### Before you move it

- **Put options and environment variables in the settings**: Options you gave to `claude` and variables you set with `export` don’t carry over. Write them in `~/.claude/settings.json`

  ```json
  {
    "permissions": { "additionalDirectories": ["../docs"] },
    "env": { "API_URL": "http://localhost:3000" }
  }
  ```

- **Allow the repository’s MCP servers**: Run `claude` in the repository’s folder, and allow them when it asks. Servers you haven’t allowed don’t work in Gasho either
- **Get permission requests in the app**: Run [`gasho-daemon hooks install`](daemon-setup.md#get-permission-requests-and-notifications-in-the-app) on the machine that runs the agents. It keeps the hooks you have

### Move it to Gasho

<!-- picture: move -->

1. **Click “Move to Gasho (Gasho に移す)”**: It appears at the top of the screen when you open, in the app, the folder (worktree) that the conversation is in
2. **End the conversation in the terminal**: Every conversation in this worktree that is open outside Gasho ends. Work in progress and background commands stop, too
3. **Open the same conversation from the past ones**: The conversation is still recorded, so you can open it with the clock button to the left of the tabs. Claude continues with everything said so far
4. **Continue the conversation**: Send the next prompt from the message box

## Do in the app what you do in the terminal

| Terminal | App |
| --- | --- |
| `Esc` | Works the same. Clicking “Stop (停止)” stops it, too |
| `/model`, `/effort` | Type them in the message box in the same way. With a value, as in `/model sonnet`, it switches without opening the list. You can also choose below the message box |
| `/ultracode`, `/fast` | Type them in the message box in the same way. Each one turns its feature on or off |
| `/resume` | Open it from “Past conversations (過去の会話)” |
| `/usage`, `/cost`, `/stats` | Type them in the message box in the same way. Your usage is also shown at the bottom of the screen |
| `/context` | Shown at the bottom of the screen |
| `/<skill>`, `!<command>`, `/clear`, `/compact` | Type them in the message box in the same way |
| `@<path>`, pasting images | Works the same, but file names aren’t suggested |
| `claude` | Click “+” to the right of the tabs |
| `cd`, `ssh` | Choose a worktree in the sidebar |

Changes to things such as the model or Effort only apply to the session you make them in. For the app’s keys, see [Keyboard shortcuts](usage.md#keyboard-shortcuts).

## What the app can’t do

| Task | What to do instead |
| --- | --- |
| See the diff of the changes | Use your editor or the PR on GitHub |
| Switch permission modes (Shift+Tab) | Open the session in the terminal |
| Open screens such as `/rewind`, `/permissions`, `/hooks`, and `/memory` | Open the session in the terminal |
| Send `/config`, `/mcp`, `/plugin`, or `/export` without arguments | Open the session in the terminal. With arguments, you can send them from the app (for example, `/export notes.md`) |
| Show your own status line | Context and usage are shown at the bottom of the screen |
| Run subagents that use worktrees | Claude starts them as separate sessions, which appear in the sidebar |

To open a session in the terminal, run `gasho-daemon attach <terminal name>` on the machine that runs the agent ([how to find the terminal name](cli.md#work-with-sessions)). When you close it with Ctrl+], the work continues.
