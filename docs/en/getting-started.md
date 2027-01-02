<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Quickstart

Install Gasho on one computer, and send your first prompt from the app.

The app’s screens are in Japanese for now. The Docs give the Japanese next to each name you need to find: “Register (登録する)”.

<!-- picture: ways -->

- [Run everything on this computer](#1-download-the-app)

  Follow steps 1 to 5 on this page. For Mac, Windows, and Linux

- [Run agents on another machine](https://gasho.app/en/download/#there)

  From the app on your computer, connect over SSH and install Gasho on another Mac or Linux machine. Your computer can be a Windows PC, too

- [Try the demo](https://gasho.app/en/start/)

  Send a prompt, allow a command, and answer a question on a sample screen

## What Gasho is made of

Gasho is an agentic development environment (ADE), a place to develop software with AI agents. On a single computer, it works once you have these three parts.

| Name | What it does | Set up in step |
| --- | --- | --- |
| App | Sends your prompts | 1 and 2 |
| `gasho-daemon` | Manages the sessions | 3 and 4 |
| Claude Code or another agent | Does the work you ask for | 3 |

To run agents on another machine, to connect from other devices, or to use plugins or screen control, you also need the Gasho server (`gasho-hub`), which relays the traffic. The setup in the app calls it the “Relay server (中継サーバー)”.

When this computer sleeps, [the agents stop working too](https://gasho.app/en/how-it-works/#stops).

## 1. Download the app

Download the app for your computer.

- [Mac](https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/gasho-canary-darwin-arm64.dmg): Apple silicon
- [Windows](https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/gasho-canary-windows-x64.msi): x64
- [Linux](https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/gasho-canary-linux-x64.AppImage): x86_64. Ubuntu 22.04 or later, Debian 12 or later. You can get a deb or an rpm from the [release on GitHub](https://github.com/4rtofl/Gasho.GPUI/releases/latest)

For now, the only download is Gasho Canary. There is no stable version yet.

## 2. Install the app

Open the file you downloaded in step 1.

- **Mac**: Open the file, move the `Gasho Canary.app` in it to the Applications folder, and open it
- **Windows**: Open the file to install the app, then open `Gasho Canary` from the Start menu. It isn’t signed yet, so SmartScreen may show a warning. If it does, click “More info”, then “Run anyway”
- **Linux (deb or rpm)**: Install a deb with `sudo apt install ~/Downloads/gasho-canary_*_amd64.deb`, or an rpm with `sudo dnf install ~/Downloads/gasho-canary-*.x86_64.rpm`. Then open `Gasho Canary` from your list of apps
- **Linux (AppImage)**: Make the file executable and open it with these commands

```sh
chmod +x ~/Downloads/gasho-canary-linux-x64.AppImage
~/Downloads/gasho-canary-linux-x64.AppImage
```

If it doesn’t open, see [Troubleshooting](troubleshooting.md#the-app-doesnt-open).

## 3. Go through the quick setup

1. Click “Get started (始める)”, and choose “Quick setup (クイックセットアップ)”. `gasho-daemon` is installed automatically
2. Click “Install (インストール)” for the agent you use, read the terms, and click “Agree and install (同意してインストール)”. Then click “Log in (ログイン)”, and log in to it. If you’ve already installed an agent, you can use it as it is
3. If you need them, set up Git and the GitHub CLI on the same screen. If Git isn’t installed on your Mac or Linux machine, run the command you see there in the terminal
4. Click “Open Gasho (Gasho を開く)”

You’re done when “Home (ホーム)” opens. You don’t need a Gasho server or a registration code.

## 4. Get permission requests in the app

This lets you answer Claude Code’s permission requests and plan approvals in the app. You also need it to get a notification when work is done. Open a terminal (PowerShell on Windows), and run this command.

```sh
gasho-daemon hooks install
```

You’re done when you see a line that starts with `installed Gasho hooks into`. This adds settings to `~/.claude/settings.json`, and keeps a backup of the file as it was. When you start `claude` in a terminal, it still asks you there as before.

## 5. Start your first session

1. To the right of “worktree” in the sidebar, click “Add repository (リポジトリを追加)” <!-- icon: folder-plus -->and choose a repository from the list. If it isn’t there, enter the path of its folder, starting with `/`, or get it with “Clone from GitHub… (GitHub から clone…)”, which needs the [GitHub CLI](daemon-setup.md#check-the-setup)
2. Choose the worktree that appears (a working folder for one branch), and click “+” to the right of the tabs
3. If you see “Claude Code doesn’t trust this folder yet (このフォルダーは、まだ Claude Code に信頼されていません)”, check what is in the folder, then click “Trust and start (信頼して起動する)”
4. Write a prompt in the message box, and press Enter to send it. A good first prompt only reads files, such as “Give me an overview of this repository. Don’t change any files.”

When the agent needs your permission, “Allow (許可)” and “Deny (拒否)” buttons appear. When the work is done, you see the reply.

## If you only use Codex

You can start Codex sessions without Claude Code. Only these steps are different.

- **Step 3**: Instead of Claude Code, install Codex and log in to it
- **Step 4**: Skip it
- **Step 5**: The list of repositories is empty, so enter a path. Right-click “+” to the right of the tabs, and choose Codex. If you set “Default agent (既定のエージェント)” to Codex under “Defaults (既定)” in “Settings (設定)”, clicking “+” starts Codex from then on

[Conversation headings](usage.md#how-conversations-are-shown) aren’t added automatically without Claude Code.

## If you install with commands

On Mac and Linux, you can also install the Gasho server and `gasho-daemon` with commands, instead of going through the quick setup. Do steps 1 and 2 first.

### 1. Set up git and Claude Code

- **git**: On a Mac, run `git --version` in the terminal. If it shows a version, git is ready. If not, macOS asks whether to install it. On Ubuntu, install git and curl with `sudo apt install git curl`
- **Claude Code**: [Install it](https://code.claude.com/docs/en/overview), then run `claude` in the terminal and log in. You need this even if you use the VS Code extension

### 2. Install the Gasho server

Run this command in the terminal. The script is from 4rtofl, the developers of Gasho.

```sh
curl -fsSL https://gasho.4rtofl.org/hub/install.sh | sh
```

You’re done when you see `it answers on port 7742`.

### 3. Install gasho-daemon and register it with the server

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

### 4. Show permission requests in the app

Run the same command as in [step 4 of the Quickstart](#4-get-permission-requests-in-the-app).

```sh
gasho-daemon hooks install
```

You’re done when you see a line that starts with `installed Gasho hooks into`.

### 5. Register the app with the Gasho server

1. In the app, click “Get started (始める)”, and choose “Already have a Gasho server? (Gasho サーバーを構築済み？)”
2. Enter `http://localhost:7742` under “Relay server address (中継サーバーのアドレス)”, and click “Next (次へ)”

When the “Register this device (この端末を登録する)” screen appears, get the second registration code, for the app, in the terminal.

```sh
gasho-hub pair
```

Enter it under “Registration code (登録コード)” in the app, and click “Register (登録する)”. You’re done when “Home (ホーム)” opens.

If you only use Codex, you can ignore the `✗` for Claude Code in the list of step 3, and skip step 4.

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
