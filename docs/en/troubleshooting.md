<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Troubleshooting

Find the cause of a problem, and what to do about it, by the error message or by what happens. The app and `gasho-daemon` show most messages in Japanese for now, so the headings have each message as you see it, with its meaning in English.

<!-- description: Find the cause of a problem in Gasho, and what to do about it, by the error message or by what happens. The headings have each message as you see it. -->

<!-- picture: messages -->

If there is no message, choose what happens in this figure to see where the connection is cut, and what to check first. If no window appears, see [The app doesn’t open](#the-app-doesnt-open).

<!-- picture: trouble -->

## What to check first

On the machine that runs the agents, run this command.

```sh
gasho-daemon doctor
```

It lists the results for the registration, the connection, hooks, and so on. Look at the items with `✗` or `!`. What to do about each is after the `→` below it.

- `✗`: You need to fix it. But if you only use Codex, you can leave the `✗` for Claude Code as it is
- `!`: You can’t use the feature described after the `→`. If you don’t need it, there’s nothing to do. For `! daemon`, run `gasho-daemon service install` in the terminal where you usually run `claude`, to start `gasho-daemon`

In this example, the `✗` is for the Gasho server: it doesn’t accept connections from this machine. The `→` says to add the machine’s network to `GASHO_ALLOW_NETS` on the Gasho server.

<!-- picture: doctor -->

```text
gasho-daemon 1.138.0 のセットアップの確認

✓ Node.js           24.22.2
✓ 登録              「gpu-server」として http://100.64.0.10:7742 に登録済み
✗ Gasho サーバー    このマシンからの接続が許可されていません
    → Gasho サーバーの GASHO_ALLOW_NETS に、このマシンのネットワークを入れてください
✓ Claude Code       2.1.358 (Claude Code)
⋮
✗ が 1 件あります。直してから daemon を動かしてください。
```

If the list doesn’t show the cause, search this page for the message at the end of the log.

- **Linux**: `journalctl --user -u gasho-daemon -n 100`
- **macOS**: `~/Library/Logs/gasho-daemon.log`

For the log of the Gasho server, go to its machine and use `gasho-hub` instead of `gasho-daemon` in the command or path above.

## Errors in the installer

These are errors of the earlier installer, Gasho Installer. Now you can install Gasho with the [setup in the app](https://gasho.app/en/download/#there).

### 「接続できませんでした: …」 (Couldn’t connect)

The error message of `ssh` is after the “:”.

| Message after the “:” | What to do |
| --- | --- |
| Contains `Permission denied` | If you chose the machine from the list, the installer may be connecting with the user name of your computer. Add `<user>@<address>` with “+”. If it still appears, [set up a key to connect with](daemon-setup.md#set-up-an-ssh-key) |
| `Host key verification failed.` | The machine’s key has changed since you last connected. Only if you know why, such as a reinstalled OS, delete the old key with `ssh-keygen -R <address>`, and connect again with `ssh` |
| Contains `timed out` or `refused` | Check that the machine is on, and that the address and port are right |

### 「… は初めて接続するサーバーなので、足せません。」 (Can’t add a server you’ve never connected to)

With “+”, you can only add machines that this computer has connected to before with `ssh`. Run `ssh <address>` in the terminal, check the machine’s key, and type `yes`. Then add it again.

### 「入れられませんでした: gasho-hub が 403 を返しました」 (Couldn’t install: gasho-hub returned 403)

The app is installed, but it couldn’t be registered. When you install the Gasho server on a VPS or another machine outside your LAN, it doesn’t accept connections from this computer by default. Do steps 1 to 3 of [Connect with Tailscale](hub-setup.md#connect-with-tailscale), and open the app. Enter `http://<Tailscale address>:7742` with “Change (変更)” next to “Server (接続先サーバー)”, and register with a code from `gasho-hub pair`.

If it says 「入れられませんでした: gasho-hub につながりません: …」 (couldn’t connect to gasho-hub) and you’re on the same LAN, allow port 7742 in the firewall of the Gasho server’s machine.

### 「Gasho サーバーに登録できませんでした: …」 (Couldn’t register with the Gasho server)

In versions of the installer up to 1.128.0, a bug makes the registration of `gasho-daemon` fail. Install Gasho again with the [setup in the app](https://gasho.app/en/download/#there), or if everything else was installed, [register it with a command](#registration-failed-404-).

## The app can’t connect

### 「Gasho サーバーにつながりません」 (Can’t connect to the Gasho server)

The app can’t connect to the Gasho server. This appears when you open the app, together with the “Server URL (サーバー URL)” field. If the open app keeps showing “Reconnecting… (再接続中…)”, quit it and open it again to see this.

Add `/api/health` to the end of the “Server URL” (for example, `http://192.168.1.10:7742/api/health`), and open it in a browser on the same computer.

| What you see | Cause | What to do |
| --- | --- | --- |
| `{"ok":true,…}` | The Gasho server is running, and your computer can connect to it | Click “Reconnect (再接続)” in the app |
| `forbidden` | Connections from your computer’s network aren’t allowed | Add the network to `GASHO_ALLOW_NETS` on the Gasho server ([how to do it](hub-setup.md#connect-with-tailscale)) |
| A connection error right away | `gasho-hub` isn’t running, or the port is different | Run `gasho-hub service install` on the Gasho server’s machine, and check the log |
| Nothing for a long time | The address is wrong, or a firewall blocks the connection | Check the address, and allow port 7742 in the firewall |

### It connects at home, but not when you’re away

The “Server URL (サーバー URL)” is an address in your home LAN (such as `192.168.…`). Follow [Connect with Tailscale](hub-setup.md#connect-with-tailscale) to connect while away, too. You don’t need to register it again.

### 「この端末は登録されていません。」 (This device isn’t registered)

The registration was canceled, or the app is connected to a different Gasho server. Register it again under “Register this device (この端末を登録する)”, which appears together with this message.

1. If “Server (接続先サーバー)” at the bottom is wrong, click “Change (変更)” and correct it
2. Run `gasho-hub pair` on the machine of that Gasho server, enter the code under “Registration code (登録コード)”, and click “Register (登録する)”

### 「コードが正しくないか、使用済みか、期限が切れています。」 (The code is wrong, already used, or expired)

A registration code is valid for 10 minutes and works only once. Run `gasho-hub pair` on the Gasho server’s machine to get a new one.

When you register with a command, it says `registration failed (400): …`, with `the code is wrong, used or expired` in place of “…”.

If it says 「試行が多すぎます。」 (too many attempts), wait a few minutes before you enter it again.

### 「接続先の gasho-hub が古すぎます。」「この GPUI アプリが古すぎます。」 (gasho-hub or the app is too old)

The versions of the app and the Gasho server are too far apart.

- **If gasho-hub is too old**: Run the [install command](hub-setup.md#install-it) again on the Gasho server’s machine to update it to the latest version
- **If the app is too old**: [Download the latest app](getting-started.md#1-download-the-app), and replace the old one. The registration stays

### “port 7742 is in use”

This appears when you install the Gasho server. It’s installed, but it isn’t running, because another program uses port 7742. To see which program, run this command.

```sh
# macOS
lsof -nP -iTCP:7742 -sTCP:LISTEN
# Linux
ss -ltnp 'sport = :7742'
```

Stop that program, then run `gasho-hub service install`.

## Work has stopped

What you see on the screen tells you why.

| What you see | Cause and what to do |
| --- | --- |
| “Question (確認)” on a session | It’s waiting for you to allow something, answer a question, or approve a plan. [Answer it](usage.md#answer-permission-requests-and-questions), and the work continues |
| Your usage, at the bottom, is at its limit | Nothing goes on until the limit resets. [Send the next prompt](usage.md#check-your-usage) after that |
| 「working server がオフラインです。」 (The working server is offline) | The machine went to sleep or stopped. [Keep it from sleeping](daemon-setup.md#when-a-machine-or-a-program-stops) |
| The session isn’t in the list | The machine restarted. [Open the past conversation again](#conversations-are-gone-from-the-list-after-you-restart-the-machine) |
| 「中断」 (interrupted) in the conversation | An update of `gasho-daemon` stopped the work. [Send the prompt again](#work-stops-in-agents-other-than-claude-code-when-you-update-gasho-daemon) |

## A machine stays offline

### 「working server がオフラインです。」 (The working server is offline)

The `gasho-daemon` on a machine that runs agents (a working server) isn’t connected to the Gasho server. You also see this while the machine is asleep. If the machine is on, run `gasho-daemon doctor` on it.

| What it shows | What to do |
| --- | --- |
| `✗ 登録` (registration) | Register it with the Gasho server ([how to do it](#registration-failed-404-)) |
| `✗ Gasho サーバー`, つながりません (can’t connect) | Check the address, as in [Can’t connect to the Gasho server](#gasho-サーバーにつながりません-cant-connect-to-the-gasho-server) |
| `✗ Gasho サーバー`, 許可されていません (not allowed) | Add the machine’s network to `GASHO_ALLOW_NETS` on the Gasho server ([how to do it](hub-setup.md#connect-with-tailscale)) |
| `! daemon`, 動いていません (not running) | Run `gasho-daemon service install` in the terminal where you usually run `claude` (it looks for `claude` and `gh` in the PATH of that terminal) |

### “registration failed (404): …”

The port you’re registering with is wrong. Use 7742, not 7740. The “…” says `not found`, or if the [old browser version](hub-setup.md#stop-the-old-browser-version) is running, `this is gasho-web`. Run `gasho-hub pair` on the Gasho server’s machine to get a code, and run this command on the machine that runs the agents.

```sh
gasho-daemon register \
  --server http://<Gasho server>:7742 --code <registration code>
```

### “could not register gasho-senju with …”

If the port in the URL of the message is 7740, the cause is the same as above. Install Gasho Senju again with port 7742 in the [command that installs it](screen.md#install-it).

### It goes offline when you log out (Linux)

Run `loginctl enable-linger` once, and it keeps running after you close the SSH connection.

### “command not found: gasho-daemon”

You haven’t opened a new terminal since you installed it. It’s the same for `gasho-hub`. Open a new terminal, or run it with its path, as in `~/.local/bin/gasho-daemon`.

## A session doesn’t start

### 「このフォルダーは、まだ Claude Code に信頼されていません」 (Claude Code doesn’t trust this folder yet)

The first time you use a folder, Claude Code asks whether to trust it. Check what is in the folder, and click “Trust and start (信頼して起動する)”. You aren’t asked again.

When you trust a folder, its settings (the permissions and hooks in `.claude/settings.json`) take effect, too. If the repository was made by someone you don’t know, check what is in it first.

If you start the session with a command, `--trust` answers “yes” to this automatically.

### 「Claude Code の「このフォルダーを信頼するか」の確認に答えられませんでした。」 (Couldn’t answer Claude Code’s question about trusting this folder)

In the terminal, go to the folder, start `claude`, and answer whether to trust the folder. Then start the session in the app.

### 「Claude Code を起動できませんでした（時間内にセッションを確認できませんでした）。」 (Couldn’t start Claude Code: no session in time)

If `gasho-daemon` is 1.128.2 or earlier, [update it](daemon-setup.md#update-it) first. Those versions can’t answer when newer versions of Claude Code ask whether to trust the folder.

If you still get this after updating, Claude Code may have stopped at a screen that waits for an answer. In the terminal, go to the folder, start `claude`, and answer what it asks until you can enter a prompt. Then start the session again in the app.

The last 8 lines of the screen where it stopped are in the [log of `gasho-daemon`](#what-to-check-first).

### 「Claude Code にログインしていません」 (Not logged in to Claude Code)

This appears on the “Devices (端末)” screen of the app. Run `claude auth login` on that machine, and log in. For Codex, run `codex login`.

### 「会話の再開の確認で止まっています。」 (Stopped at the question about resuming the conversation)

When you open a conversation you haven’t used for a long time, Claude Code may ask in the terminal whether to resume it. On the machine that runs the agent, run the `gasho-daemon attach …` command shown in the message. Choose Resume, press Enter, and leave with Ctrl+]. The prompts waiting to be sent are then sent.

### 「.mcp.json にある MCP サーバーは、使わない設定にして起動しました」 (Started with the MCP servers in .mcp.json turned off)

The session is working normally. To use those MCP servers, go to the folder in the terminal, start `claude`, and turn them on in `/mcp`.

### Environment variables don’t reach the session

Environment variables that you `export` in your shell, and options you used in the terminal, such as `--add-dir`, aren’t passed to sessions started by Gasho. Only certain variables are, such as `PATH`, `HOME`, `SHELL`, and `LANG`. [Write them](terminal.md#before-you-move-it) in `~/.claude/settings.json`.

You can also write them in the repository’s `.claude/settings.json`, but that file gets committed, so write keys and tokens in `.claude/settings.local.json`.

### An automation doesn’t start

“History (記録)”, in the list on the left of “Reactions”, shows why it didn’t start. If nothing is there, check [the conditions of its trigger](automations.md#triggers), and that you’ve run `gh auth login` on the machine that runs the agents.

## A session isn’t in the list

### Conversations are gone from the list after you restart the machine

[Claude Code sessions that were running](daemon-setup.md#when-a-machine-or-a-program-stops) disappear from the list. The records of the conversations are still there. Open the worktree, and choose the conversation under “Reopen a past conversation (過去の会話を開き直す)” to the left of the tabs to continue it. Send prompts that were waiting to be sent again.

### A repository or worktree isn’t in the sidebar

Open “Filter and group (絞り込みと分け方)” to the right of “worktree” in the sidebar, and choose “All (すべて)” under “Filter by repository (リポジトリで絞り込む)”. If it still isn’t there, the repository hasn’t been added. Add it [on each machine](getting-started.md#5-start-your-first-session) with “Add repository (リポジトリを追加)” next to it.

## Requests or notifications don’t arrive

### Permission requests and plan approvals don’t appear in the app

Run [`gasho-daemon hooks install`](daemon-setup.md#get-permission-requests-and-notifications-in-the-app) on the machine that runs the agents. Do the same if `doctor` shows `!` or `✗` for hooks. If they still don’t appear in a running session, start a new session and check there.

### 「この質問は Gasho に届かなかったため、Gasho からは答えられません。ターミナルで答えてください。」 (This question didn’t reach Gasho, so answer it in the terminal)

`gasho-daemon` restarted while the question was shown, or the time to answer ran out. If the time ran out, it says 「質問の待ち時間が切れたため、…」. Open Claude Code’s screen in the terminal of that machine, and answer there.

1. Run `gasho-daemon attach` to list the running terminals, with their names (which start with `gasho-`) and folders
2. Run `gasho-daemon attach <name>` with the name listed next to the session’s folder
3. Answer, and leave with Ctrl+]. The session keeps running

### A permission request disappeared from the app before you answered

Permission requests and plan approvals may disappear from the app if you don’t answer them for an hour. The session is still waiting for your answer. Open Claude Code’s screen with the [steps above](#この質問は-gasho-に届かなかったためgasho-からは答えられませんターミナルで答えてください-this-question-didnt-reach-gasho-so-answer-it-in-the-terminal), and answer there.

### Notifications don’t arrive on your computer

- Run [`gasho-daemon hooks install`](daemon-setup.md#get-permission-requests-and-notifications-in-the-app) on the machine that runs the agents. Claude Code needs it to tell you that it’s done or waiting for you
- Turn on “Notify on this device (この端末に通知する)” under “Notifications (通知)” in the app’s settings. It’s off by default
- You don’t get notifications while Gasho is the front window, or while the app is closed
- Allow notifications from the app in the settings of your OS. While Focus or Do Not Disturb is on, the OS doesn’t show them

## It can’t be updated

The “Devices (端末)” screen shows why the update failed: for the Gasho server and `gasho-daemon`, under each machine, and for the app, under “GPUI”.

### 「… への更新に失敗しました（…）。何も変えていません。」 (Couldn’t update to … Nothing was changed)

It’s still running the version from before the update. What to do depends on the reason shown.

| Reason | What to do |
| --- | --- |
| 送るのを待っている入力が … 件残っているので、更新をやめました (prompts are still waiting to be sent) | Update again once the prompts are sent |
| 処理中の命令（…）が … 件、終わらなかったので、更新をやめました (commands didn’t finish) | Update again once they’ve finished |
| 読めませんでした・取れませんでした (couldn’t read or download) | Run `curl -fsSL https://gasho.4rtofl.org/daemon/latest.json` on that machine. If it doesn’t show a version number, check the machine’s network |
| SHA-256 が manifest.json と合いません (the SHA-256 doesn’t match) | The downloaded file differs from the published one. Update again. If you keep getting this, don’t install it, and report it in an [issue](https://github.com/4rtofl/Gasho.Epic/issues/new/choose) |

### 「…が起動しなかったので、…に自動で戻しました」 (… didn’t start, so it went back to …)

It has gone back to the earlier version, and is working normally. Check the log of that machine, and report it in an [issue](https://github.com/4rtofl/Gasho.Epic/issues/new/choose).

### 「このバージョンは Gasho から更新できません。」 (This version can’t be updated from Gasho)

Run the command shown with it on that machine. From the next time, you can update it in the app.

### 「… に更新できませんでした。…」 (Couldn’t update the app to …)

This appears when you update the app. You can keep using the current version. Click “Try again (もう一度)” next to it. If it keeps failing, [download the app](getting-started.md#1-download-the-app), and replace the installed one. The registration stays.

### 「… が起動しなかったので、… に戻しました。」 (… didn’t start, so the app went back to …)

The new version of the app didn’t start. You can keep using the earlier version, and update again when the next version is out. It’s the same if it says 「… に置き換えられなかったので、… のまま開き直しました。」 (the app couldn’t be replaced). Report it in an [issue](https://github.com/4rtofl/Gasho.Epic/issues/new/choose) with the type and version of your OS.

### 「… が出ています。入れたときと同じ方法で上げてください。」 (… is available. Update it the same way you installed it)

This appears, for example, when the app can’t write to its own folder. [Download the app](getting-started.md#1-download-the-app), and replace the old one. If it says 「Gasho Canary.app をアプリケーションフォルダに移して開き直すと、ここから更新できます。」 on a Mac, move `Gasho Canary.app` to the Applications folder and open it again. Then you can update it from the app.

### macOS asks for access to folders after every update

This happens on a Mac that has used `gasho-daemon` since before version 1.111.1, if you haven’t logged out since. After every update, macOS takes it for a different program.

Answer any plans waiting for approval, and run `gasho-daemon service install` once in the terminal where you usually run `claude`. From then on, macOS sees it as the same program after an update. You’re asked once more for each folder after this, so allow it.

### Work stops in agents other than Claude Code when you update gasho-daemon

This happens when you update from `gasho-daemon` 1.133 or earlier. Update it once the work is done. After you update to 1.134 or later, work continues during later updates.

When work has stopped, the conversation may show “Interrupted (中断)”. It doesn’t resume by itself, so send the prompt again.

If the work of Antigravity and Qwen Code still stops in 1.134 or later, the setting that lets it continue is off. Run this command on the machine that runs the agents. It applies to sessions you start after that.

```sh
gasho-daemon setting on acp-relay
```

## A machine is slow

Every session runs an agent’s program, which uses memory. To see how much each machine uses, look at “Memory (メモリ)” on “Home (ホーム)” in the app.

- Open sessions you no longer need in the app, and delete them with ⌘⌥W (Ctrl+Alt+W on Windows and Linux). The records of the conversations stay
- Sessions you haven’t used for 90 minutes are suspended automatically, which frees up memory. You can shorten this to as little as 60 minutes with `GASHO_HIBERNATE_AFTER_MINUTES` in the [settings of `gasho-daemon`](daemon-setup.md#settings)

## The app doesn’t open

- **Mac**: It runs on Macs with Apple silicon. It’s notarized by Apple, so click “Open” when you’re asked the first time, and it starts
- **Linux**: You need Ubuntu 22.04 or later, or Debian 12 or later. Install what it needs to open the AppImage and draw its screen with `sudo apt install fuse3 mesa-vulkan-drivers`. If it still doesn’t start, run it in the terminal, as in `~/Downloads/gasho-canary-linux-x64.AppImage`, and report the message in an issue
- **Windows**: The app isn’t signed yet, so SmartScreen may show a warning. Click “More info”, then “Run anyway”. If you installed the app with the earlier installer, it’s `gasho-gpui.exe` in `%LOCALAPPDATA%\Programs\gasho-gpui\`. It isn’t in the Start menu

## If you can’t solve it

Report it in an [issue](https://github.com/4rtofl/Gasho.Epic/issues/new/choose), with the template “Report a problem (不具合)”. The output of `gasho-daemon doctor`, the error message, and the end of the log help us find the cause. The output of `doctor` and the log contain names of machines and paths of folders, so remove anything you don’t want to make public before you paste them. Ask questions about using Gasho in the [Q&A](https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a).
