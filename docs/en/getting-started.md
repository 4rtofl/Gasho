<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Quickstart

Install Gasho on one Mac or Linux machine, and send your first prompt from the app.

The app’s screens are in Japanese for now. The Docs give the Japanese next to each name you need to find: “Register (登録する)”.

<!-- picture: ways -->

- [Install everything on this computer](#1-download-the-app)

  Follow steps 1 to 7 on this page. For Mac and Linux

- [Run agents on another machine](https://gasho.app/en/download/#installer)

  Open the installer on your computer, and install Gasho on a machine you can reach over SSH. Works from Windows, too

- [Try the demo](https://gasho.app/en/start/)

  Send a prompt, allow a command, and answer a question on a sample screen

## What Gasho is made of

Gasho is an agentic development environment (ADE), a place to develop software with AI agents. It works once you have these four parts.

| Name | What it does | Set up in step |
| --- | --- | --- |
| App | Sends your prompts | 1 and 6 |
| Gasho server (`gasho-hub`) | Relays the traffic | 3 |
| `gasho-daemon` | Manages the sessions | 4 and 5 |
| Claude Code or another agent | Does the work you ask for | 2 |

When this computer sleeps, [the agents stop working too](https://gasho.app/en/how-it-works/#stops).

## 1. Download the app

Download the app for your computer. You’ll open it in step 6.

- [Mac](https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/gasho-gpui-darwin-arm64.zip): Apple silicon
- [Linux](https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/gasho-gpui-linux-x64.tar.gz): x86_64. Ubuntu 22.04 or later, Debian 12 or later
- [Windows](https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/gasho-gpui-windows-x64.zip): x64. You also need [another machine](https://gasho.app/en/download/#installer) to run the agents

For now, the only download is Gasho Canary. There is no stable version yet.

## 2. Set up git and Claude Code

- **git**: On a Mac, run `git --version` in the terminal. If it shows a version, git is ready. If not, macOS asks whether to install it. On Ubuntu, install git and curl with `sudo apt install git curl`
- **Claude Code**: [Install it](https://code.claude.com/docs/en/overview), then run `claude` in the terminal and log in. You need this even if you use the VS Code extension

## 3. Install the Gasho server

Run this command in the terminal. The script is from 4rtofl, the developers of Gasho.

```sh
curl -fsSL https://gasho.4rtofl.org/hub/install.sh | sh
```

You’re done when you see `it answers on port 7742`.

## 4. Install gasho-daemon and register it with the server

Use the Gasho server’s command (`gasho-hub`) to get the first registration code, for `gasho-daemon`.

```sh
gasho-hub pair
```

The code is to the right of `registration code:`. It’s valid for 10 minutes and works only once. If `gasho-hub` isn’t found, open a new terminal.

Replace `<registration code>` with that code, and run this command.

```sh
curl -fsSL https://gasho.4rtofl.org/daemon/install.sh |
  sh -s -- --server http://127.0.0.1:7742 \
  --code <registration code>
```

You’re done when the list at the end has no `✗`.

- If there is a `✗`, follow the instructions after the `→` below it
- You can ignore a `!` for a feature you don’t use. The `!` for `hooks` goes away in the next step

## 5. Get permission requests in the app

This lets you answer Claude Code’s permission requests and plan approvals in the app. You also need it to get a notification when work is done.

```sh
gasho-daemon hooks install
```

You’re done when you see a line that starts with `installed Gasho hooks into`. This adds settings to `~/.claude/settings.json`, and keeps a backup of the file as it was. When you start `claude` in a terminal, it still asks you there as before.

## 6. Register the app with the server

Open the app you downloaded in step 1.

- Mac: Unzip it, move `Gasho Canary.app` to the Applications folder, and open it
- Linux: Run these commands. The first line installs libraries the app needs to draw its screen

```sh
sudo apt install libxkbcommon-x11-0 mesa-vulkan-drivers
mkdir -p ~/gasho
tar -xzf ~/Downloads/gasho-gpui-linux-x64.tar.gz -C ~/gasho
~/gasho/gasho-gpui
```

When the “Register this device (この端末を登録する)” screen appears, get the second registration code, for the app, in the terminal.

```sh
gasho-hub pair
```

Enter it under “Registration code (登録コード)” in the app, and click “Register (登録する)”. You’re done when “Home (ホーム)” opens.

Leave “Server (接続先サーバー)” as it is. The `http://localhost:7742` shown there is the same place as the `http://127.0.0.1:7742` in step 4.

## 7. Start your first session

1. To the right of “worktree” in the sidebar, click “Add repository (リポジトリを追加)” <!-- icon: folder-plus -->and choose a repository from the list. If it isn’t there, enter the path of its folder, starting with `/`, or get it with “Clone from GitHub… (GitHub から clone…)”, which needs the [GitHub CLI](daemon-setup.md#check-the-setup)
2. Choose the worktree that appears (a working folder for one branch), and click “+” to the right of the tabs
3. If you see “Claude Code doesn’t trust this folder yet (このフォルダーは、まだ Claude Code に信頼されていません)”, check what is in the folder, then click “Trust and start (信頼して起動する)”
4. Write a prompt in the message box, and press Enter to send it. A good first prompt only reads files, such as “Give me an overview of this repository. Don’t change any files.”

When the agent needs your permission, “Allow (許可)” and “Deny (拒否)” buttons appear. When the work is done, you see the reply.

## If you only use Codex

You can start Codex sessions without Claude Code. Only these steps are different.

- **Step 2**: Instead of Claude Code, install [Codex](https://github.com/openai/codex) and log in with `codex login`
- **Step 4**: You can ignore the `✗` for Claude Code
- **Step 5**: Skip it
- **Step 7**: The list of repositories is empty, so enter a path. Right-click “+” to the right of the tabs, and choose Codex. If you set “Default agent (既定のエージェント)” to Codex under “Defaults (既定)” in “Settings (設定)”, clicking “+” starts Codex from then on

[Conversation headings](usage.md#how-conversations-are-shown) aren’t added automatically without Claude Code.

## Next steps

If something goes wrong, look up the error message in [Troubleshooting](troubleshooting.md).

- [GitHub CLI](daemon-setup.md#check-the-setup): Set up `gh`, which you need for opening PRs, cloning from GitHub, and automations
- [Moving from the terminal](terminal.md): What is different from the terminal, and how to continue a conversation you’ve started there
- [Example prompts](usage.md#example-prompts): Prompts you can send as they are, such as working on two issues at once or addressing review comments
- [Using the app](usage.md): The screen, answering questions, and working in parallel with worktrees
- [Gasho server](hub-setup.md): Connect from other machines, or from a laptop while you’re away
- [gasho-daemon](daemon-setup.md): Add machines to run agents on, and more agents
- [Automations](automations.md): Start sessions when a review comes in, or at a set time
- [Plugins](plugins.md): Make plugins that add to the screens
- [llms.txt](https://gasho.app/en/llms.txt): A list of the Docs in Markdown. Give an agent this URL when you ask it about Gasho
