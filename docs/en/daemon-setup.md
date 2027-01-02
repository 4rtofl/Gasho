<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# gasho-daemon

The program you install on machines that run agents. It starts sessions with Claude Code, Codex, and other agents. You can install it on several machines and still work with all the sessions in one app.

<!-- description: The program that starts sessions with Claude Code, Codex, and other agents. Install it on each machine that runs agents, and use all the sessions in one app. -->

It runs on macOS (Apple silicon) and Linux (x86_64). In the app, a machine with `gasho-daemon` is called a “working server”.

## Add a machine

Set up your first machine with the [Quickstart](getting-started.md) or the [server setup](https://gasho.app/en/download/#there). From the second machine on, add them in the app. It connects over SSH, installs `gasho-daemon`, and registers it.

1. In the app, open “Devices (端末)” in “Settings (設定)”, and click “Add a machine (マシンを追加する)”
2. Enter a “Display name (表示名)”, and `<user>@<address>` under “Host name (ホスト名)”. If the port isn’t 22, set it in “Advanced settings (詳細設定)”
3. If you haven’t connected to the machine before, check the fingerprint you see. If you’re asked for a password, enter it
4. Install the agents you use on the machine you added, and [log in to them](#log-in-to-the-agents)
5. On the machine you added, run `gasho-daemon hooks install` to [get permission requests and notifications in the app](#get-permission-requests-and-notifications-in-the-app)
6. In the app, click “Add repository (リポジトリを追加)” <!-- icon: folder-plus -->and choose a repository on the machine you added. If there’s none yet, get one with “Clone from GitHub… (GitHub から clone…)”, which needs the [GitHub CLI](#check-the-setup) on that machine

- You can add macOS and Linux machines over SSH. A Linux machine also needs curl
- If you started with the quick setup, first set up a Gasho server with “Server setup (サーバーセットアップ)” in “Devices (端末)”
- For a VPS or another machine outside the LAN, first do steps 1 to 3 of [Connect with Tailscale](hub-setup.md#connect-with-tailscale), and add it with the Tailscale address you see there

### Add it with commands

You can also register a machine from its own terminal.

1. On the machine you’re adding, install git, curl, and the agents you use, and [log in to the agents](#log-in-to-the-agents)
2. On the Gasho server’s machine, run `gasho-hub pair` to get a registration code (valid for 10 minutes)
3. On the machine you’re adding, run this command

   ```sh
   curl -fsSL https://gasho.4rtofl.org/daemon/install.sh |
     sh -s -- --server http://<Gasho server>:7742 \
     --code <registration code>
   ```

   For `<Gasho server>`, enter the address of the Gasho server’s machine

   - **On the same LAN**: Run `ifconfig` on the Gasho server’s machine (`ip -4 addr` on Linux), and use the address after `inet` that looks like `192.168.…` or `10.…`
   - **Outside the LAN, such as a VPS**: First do steps 1 to 3 of [Connect with Tailscale](hub-setup.md#connect-with-tailscale), and use the Tailscale address you see there
4. On the machine you’re adding, open a new terminal and run `gasho-daemon hooks install` to [get permission requests and notifications in the app](#get-permission-requests-and-notifications-in-the-app)
5. In the app, click “Add repository (リポジトリを追加)” <!-- icon: folder-plus -->and choose a repository on the machine you added. If there’s none yet, get one with “Clone from GitHub… (GitHub から clone…)”, which needs the [GitHub CLI](#check-the-setup) on that machine

Once it’s registered, `gasho-daemon` starts in the background. After you restart the machine, it starts by itself when you log in.

- The app shows the machine’s host name. To show another name, add `--name <name>` to the command in step 3
- On Linux, run `loginctl enable-linger` once, and it keeps running while you’re logged out
- To connect to a public IP address over `http://`, add `--allow-http` to the command in step 3. The traffic [isn’t encrypted](hub-setup.md#urls-for-connecting)

### Set up an SSH key

If you see “Couldn’t connect with an SSH key, and the machine doesn’t allow passwords. (SSH の鍵で接続できず、パスワード認証も許可されていません。)” when you add a machine in the app, or don’t want to enter the password every time, run these commands in the terminal of your computer to add a key. If you already have a key, skip the first line.

```sh
ssh-keygen -t ed25519
ssh-copy-id <user>@<address>
```

On Windows, run these in PowerShell.

```powershell
ssh-keygen -t ed25519
type $env:USERPROFILE\.ssh\id_ed25519.pub |
  ssh <user>@<address> `
  "umask 077; mkdir -p ~/.ssh; cat >> ~/.ssh/authorized_keys"
```

- If the key has a passphrase, add it to ssh-agent
- If you connect once with `ssh <user>@<address>`, the setup in the app lists the machine, too

If your VPS provider gave you a key file, write this in `~/.ssh/config` on your computer (`%USERPROFILE%\.ssh\config` on Windows) instead of running the commands above.

```text
Host vps
  HostName <address>
  User <user>
  IdentityFile ~/.ssh/<key file>
```

On Mac and Linux, also run `chmod 600 ~/.ssh/<key file>`. Once you’ve connected with `ssh vps`, the setup in the app lists `vps`. After you set up Tailscale, change `HostName` to the Tailscale address, and connect once more.

## Check the setup

When the installation finishes, and when you run `gasho-daemon doctor`, a list shows whether these are there. For what `✗` and `!` mean, and where the log is, see [Troubleshooting](troubleshooting.md#what-to-check-first).

| What it needs | What for |
| --- | --- |
| Claude Code | Running agents, and writing conversation headings |
| `git` | The branch graph, and the list of worktrees |
| [GitHub CLI](https://cli.github.com/) (`gh`) | Opening PRs, cloning from GitHub, [automations](automations.md), the list of [plugins](plugins.md), and showing information about issues and PRs. Log in with `gh auth login` |
| Node.js 24 or later | The part of plugins made with TypeScript that runs on this machine |
| hooks | [Notifications, and answering permission requests and plan approvals](#get-permission-requests-and-notifications-in-the-app) |

## Log in to the agents

On the machine that runs the agents, install and log in to the ones you use.

| Agent | How to log in and set it up |
| --- | --- |
| [Claude Code](https://code.claude.com/docs/en/overview) | Start `claude` and log in |
| [Codex](https://github.com/openai/codex) | Log in with `codex login` |
| [Antigravity](https://antigravity.google/) | Log in with `agy acp --login` |
| [Qwen Code](https://github.com/QwenLM/qwen-code) | Write the models you use and where to connect in `~/.qwen/settings.json` ([example, in Japanese](https://github.com/4rtofl/Gasho.Daemon/blob/main/docs/qwen-code.md)) |

If you only use other agents, install Claude Code as well to get conversation headings. For what each agent supports, see [Differences between agents](agents.md).

## Get permission requests and notifications in the app

When you add Gasho’s settings to Claude Code’s hooks, you can answer permission requests and plan approvals in the app. You also get notifications when work is done or an agent is waiting for you. Run this command once on each machine.

```sh
gasho-daemon hooks install
```

- It adds settings to `~/.claude/settings.json`, and keeps a backup of the file as it was
- To see what will be added, run `gasho-daemon hooks print` first
- Running sessions pick it up within a few seconds
- You don’t need this to answer questions, or for notifications and permission requests from Codex, Antigravity, and Qwen Code
- You don’t get notifications for `claude` conversations you started in the terminal, and their permission requests appear in the terminal as before. But the first 300 characters of each prompt and reply are kept for 7 days in the Gasho server’s record of actions
- Claude Code works as usual while `gasho-daemon` is stopped

## Add accounts

Besides the account that is logged in on the machine, you can add others on the “Account (アカウント)” screen of the app, and [switch between them](usage.md#use-several-accounts).

- Logging in uses each agent’s official command. That command keeps the credentials on the machine, and `gasho-daemon` never reads or sends them
- All that is sent to the Gasho server about an account is its email address, its plan, and whether it’s logged in
- The key of an API connection (a server with an Anthropic-compatible API) is kept on the machine in a file only you can read. If you add it in the app, it passes through the Gasho server but isn’t saved there. The same goes for login codes you enter in the app

## Update it

It doesn’t update by itself. When a new version is out, it’s shown on the “Devices (端末)” screen of the app. Click “Update all (すべて更新)”, or update it from “…” to the right of the machine. You can also update it in the terminal. “Update all (すべて更新)” doesn’t include the app, which you [update separately](usage.md#update-the-app).

```sh
# Update to the latest version
gasho-daemon update
# Update to a specific version, or go back to an earlier one
gasho-daemon update <version>
```

- The work of every agent continues during the update. But when you update from 1.133 or earlier, [the work of agents other than Claude Code may stop](troubleshooting.md#work-stops-in-agents-other-than-claude-code-when-you-update-gasho-daemon)
- If a plan is waiting for approval, answer it first. After the restart, you can’t answer it in the app
- If prompts are waiting to be sent, the update starts once they’re sent. If some are still left after 5 minutes, the update is canceled
- If the new version doesn’t start, it goes back to the earlier version by itself

## When a machine or a program stops

| What stops | Work | App |
| --- | --- | --- |
| You close your computer (when the agents run on another machine) | Continues | Other computers show the same list and conversations. When you open yours again, you see the replies and requests from while it was closed |
| The Gasho server | Continues | Shows “Reconnecting… (再接続中…)”, and you can’t send prompts. When the server is back, the app reconnects by itself, and you can answer requests |
| `gasho-daemon` (during an update) | [Continues](#update-it) | Shows “Offline (オフライン)” until it reconnects |
| A machine that runs agents (sleep) | Work on that machine stops, and continues when it wakes up. Work on other machines continues | Shows “Offline”, and you can’t send prompts to that machine. It reconnects by itself when the machine wakes up |
| A machine that runs agents (restart) | Work in progress is interrupted. Files being edited and the records of conversations stay | Shows “Offline”. It reconnects by itself when the machine is back |

To keep a Mac from sleeping, open System Settings > Battery > Options (on a desktop Mac, Energy), and turn on the item that starts with “Prevent automatic sleeping” ([Apple’s guide](https://support.apple.com/en-us/guide/mac-help/mchle41a6ccd/mac)).

After you restart a machine that runs agents:

- **Claude Code**: Sessions that were running are gone from the list, and prompts waiting to be sent are lost. Choose the conversation under “Reopen a past conversation (過去の会話を開き直す)” to the left of the tabs to continue it
- **Other agents**: The sessions stay in the list, and prompts waiting to be sent are sent automatically
- **Scheduled prompts**: Prompts whose time passed while the machine was off aren’t sent. Prompts scheduled for later are still sent. If one is for a Claude Code conversation, reopen that conversation before the scheduled time

## Settings

In `~/.config/gasho/daemon.env`, write one `NAME=value` per line. After a change, answer any plans waiting for approval, and run `gasho-daemon service install` in the terminal where you usually run `claude`. `gasho-daemon` restarts with the new settings.

| Name | What it sets |
| --- | --- |
| `GASHO_CLAUDE_BIN`, `GASHO_CODEX_BIN`, `GASHO_AGY_BIN`, `GASHO_QWEN_BIN` | Where each agent’s command is. Set it if the command isn’t in your PATH |
| `GASHO_GH_BIN` | Where `gh` is |
| `GASHO_HIBERNATE_AFTER_MINUTES` | How many minutes until an unused session is suspended. The default is 90 |
| `GASHO_HIBERNATE` | `off`: sessions are never suspended |
| `GASHO_PLUGINS` | `none`: plugins don’t run on this machine |
| `GASHO_HOOK_PORT` | The port that receives hooks. The default is 7741, and only the same machine can connect to it. If you change it, run `gasho-daemon hooks install` again |
| `GASHO_HOOK_SECRET` | A value that proves where hooks come from. On a machine that other users log in to, set a long string that is hard to guess |

## Where files are

| Kind | Place |
| --- | --- |
| Program | `~/.local/share/gasho/daemon/versions/<version>/`, `~/.local/bin/gasho-daemon` |
| Registration | `~/.config/gasho/daemon.json` (only you can read it) |
| Added accounts | `~/.config/gasho/accounts/` (only you can read it) |
| Automatic start (Linux) | `~/.config/systemd/user/gasho-daemon.service` |
| Automatic start (macOS) | `~/Library/LaunchAgents/local.gasho.daemon.plist` |

## Verify the downloads

With the GitHub CLI, you can verify that a downloaded file was built by GitHub Actions.

```sh
url=https://gasho.4rtofl.org/daemon/<version>
curl -fsSLO "$url/gasho-daemon-linux-x64.tar.gz"
gh attestation verify \
  gasho-daemon-linux-x64.tar.gz -R 4rtofl/Gasho.Daemon
```
