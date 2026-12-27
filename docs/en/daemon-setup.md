<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# gasho-daemon

The program you install on machines that run agents. It starts sessions with Claude Code, Codex, and other agents. You can install it on several machines and still work with all the sessions in one app.

<!-- description: The program that starts sessions with Claude Code, Codex, and other agents. Install it on each machine that runs agents, and use all the sessions in one app. -->

It runs on macOS (Apple silicon) and Linux (x86_64). In the app, a machine with `gasho-daemon` is called a “working server”.

## Install it

First, get a registration code on the [Gasho server](hub-setup.md) (`gasho-hub pair`). Then run this command on the machine that will run the agents.

```sh
curl -fsSL https://gasho.4rtofl.org/daemon/install.sh |
  sh -s -- --server http://<Gasho server>:7742 \
  --code <registration code>
```

Once it’s registered, it starts in the background. After you restart the machine, it starts by itself when you log in.

- The app shows the machine’s host name. To show another name, add `--name <name>`
- On Linux, run `loginctl enable-linger` once, and it keeps running while you’re logged out
- Without a registration code, only the `gasho-daemon` command is installed. To register and start it later, run `gasho-daemon register --server <URL> --code <code>`
- For when you can use `http://`, see [URLs for connecting](hub-setup.md#urls-for-connecting). To connect to a public IP address over `http://`, you have to add `--allow-http`, or it can’t be registered

## Use the installer

The [installer](https://gasho.app/en/download/#installer) connects from your computer over `ssh`, and installs `gasho-daemon`, the Gasho server, and the app together. Open it again later to add what is missing, or to update everything at once.

### Set up an SSH key

The installer doesn’t support password logins. If `ssh` asks for a password, run these commands in the terminal of your computer to add a key. If you already have a key, skip the first line.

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
- After that, connect once with `ssh <user>@<address>`. The installer only lists machines you’ve connected to before

## Check the setup

When the installation finishes, and when you run `gasho-daemon doctor`, a list shows whether everything it needs is there.

| Mark | Meaning |
| --- | --- |
| `✓` | OK |
| `!` | You can’t use the feature named there. If you don’t need it, there’s nothing to do (for `! daemon`, you need to start it) |
| `✗` | You need to fix it |

| What it needs | What for |
| --- | --- |
| [Claude Code](https://code.claude.com/docs/en/overview) | Running agents, and writing conversation headings. Start `claude` and log in. You can start Codex sessions without Claude Code, but they have no headings, and this item stays `✗` |
| `git` | The branch graph, and the list of worktrees |
| [GitHub CLI](https://cli.github.com/) (`gh`) | Opening PRs, cloning from GitHub, [automations](automations.md), the list of [plugins](plugins.md), and showing information about issues and PRs. Log in with `gh auth login` |
| Node.js 24 or later | The part of plugins made with TypeScript that runs on this machine |
| hooks | Notifications, and answering permission requests and plan approvals (see [Get permission requests and notifications in the app](#get-permission-requests-and-notifications-in-the-app)) |

## Log in to the agents

On the machine that runs the agents, install and log in to the ones you use.

| Agent | How to log in and set it up |
| --- | --- |
| [Claude Code](https://code.claude.com/docs/en/overview) | Start `claude` and log in |
| [Codex](https://github.com/openai/codex) | Log in with `codex login` |
| [Antigravity](https://antigravity.google/) | Log in with `agy acp --login` |
| [Qwen Code](https://github.com/QwenLM/qwen-code) | Write the models you use and where to connect in `~/.qwen/settings.json` ([example, in Japanese](https://github.com/4rtofl/Gasho.Daemon/blob/main/docs/qwen-code.md)) |

Claude Code writes the conversation headings. If you only use other agents, install Claude Code as well to get headings. For what each agent supports, see [Differences between agents](agents.md).

## Get permission requests and notifications in the app

When you add Gasho’s settings to Claude Code’s hooks, you can answer permission requests and plan approvals in the app. You also get notifications when work is done or an agent is waiting for you. Run this command once on each machine.

```sh
gasho-daemon hooks install
```

- It adds settings to `~/.claude/settings.json`, and keeps a backup of the file as it was
- To see what will be added, run `gasho-daemon hooks print` first
- Running sessions pick it up within a few seconds
- You can answer questions in the app without running this command
- Notifications and permission requests from Codex, Antigravity, and Qwen Code reach the app without hooks
- You don’t get notifications for `claude` conversations you started in the terminal, and their permission requests appear in the terminal as before. But the first 300 characters of each prompt and reply are kept for 7 days in the Gasho server’s record of actions
- Claude Code works as usual while `gasho-daemon` is stopped

## Add accounts

Claude Code, Codex, and Antigravity run with the account that is logged in on the machine. To use another account, add it on the “Account (アカウント)” screen of the app. For how to switch, see [Use several accounts](usage.md#use-several-accounts).

- Logging in uses each agent’s official command. That command keeps the credentials on the machine, and `gasho-daemon` never reads or sends them
- All that is sent to the Gasho server about an account is its email address, its plan, and whether it’s logged in
- The key of an API connection (a server with an Anthropic-compatible API) is kept on the machine in a file only you can read. If you add it in the app, it passes through the Gasho server but isn’t saved there. The same goes for login codes you enter in the app

## Update it

It doesn’t update by itself. When a new version is out, it’s shown on the “Devices (端末)” screen of the app. Click “Update all (すべて更新)”, or update it from “…” to the right of the machine. You can also update it with the [installer](#use-the-installer) or in the terminal.

```sh
# Update to the latest version
gasho-daemon update
# Update to a specific version, or go back to an earlier one
gasho-daemon update <version>
```

- The work of every agent continues during the update, because agents run in a separate program from `gasho-daemon`. But when you update from 1.133 or earlier, [the work of agents other than Claude Code may stop](troubleshooting.md#work-stops-in-agents-other-than-claude-code-when-you-update-gasho-daemon)
- If a plan is waiting for approval, answer it first. After the restart, you can’t answer it in the app
- If prompts are waiting to be sent, the update starts once they’re sent. If some are still left after 5 minutes, the update is canceled
- If the new version doesn’t start, it goes back to the earlier version by itself

## When a machine or a program stops

What happens to the work and the app depends on what stopped.

| What stops | Work | App |
| --- | --- | --- |
| You close your computer | Continues | Other computers show the same list and conversations. When you open yours again, you see the replies and requests from while it was closed |
| The Gasho server | Continues | Shows “Reconnecting… (再接続中…)”, and you can’t send prompts. When the server is back, the app reconnects by itself, and you can answer requests |
| `gasho-daemon` (during an update) | [Continues](#update-it) | Shows “Offline (オフライン)” until it reconnects |
| A machine that runs agents (sleep) | Work on that machine stops, and continues when it wakes up. Work on other machines continues | Shows “Offline”, and you can’t send prompts to that machine. It reconnects by itself when the machine wakes up |
| A machine that runs agents (restart) | Work in progress is interrupted. Files being edited and the records of conversations stay | Shows “Offline”. It reconnects by itself when the machine is back |

After you restart a machine that runs agents:

- **Claude Code**: Sessions that were running are gone from the list, and prompts waiting to be sent are lost. Choose the conversation under “Reopen a past conversation (過去の会話を開き直す)” to continue it
- **Other agents**: The sessions stay in the list, and prompts waiting to be sent are sent automatically
- **Scheduled prompts**: Prompts whose time passed while the machine was off aren’t sent. Later ones are, but if one is for a Claude Code conversation, reopen that conversation before the scheduled time

## Settings

In `~/.config/gasho/daemon.env`, write one `NAME=value` per line. After a change, run `gasho-daemon service install` in the terminal where you usually run `claude`. `gasho-daemon` restarts with the new settings.

Work continues, but you can’t answer plans waiting for approval in the app anymore. Answer the plans before you run it.

| Name | What it sets |
| --- | --- |
| `GASHO_CLAUDE_BIN`, `GASHO_CODEX_BIN`, `GASHO_AGY_BIN`, `GASHO_QWEN_BIN` | Where each agent’s command is. Set it if the command isn’t in your PATH |
| `GASHO_GH_BIN` | Where `gh` is |
| `GASHO_HIBERNATE_AFTER_MINUTES` | How many minutes until an unused session is suspended. The default is 90 |
| `GASHO_HIBERNATE` | `off`: sessions are never suspended |
| `GASHO_PLUGINS` | `none`: plugins don’t run on this machine |
| `GASHO_HOOK_PORT` | The port that receives hooks. The default is 7741, and only the same machine can connect to it. If you change it, run `gasho-daemon hooks install` again |
| `GASHO_HOOK_SECRET` | A value that proves where hooks come from. On a machine that other users log in to, set a long string that is hard to guess |

## If it doesn’t work

Run `gasho-daemon doctor` and look at the items with `✗`. How to fix each is shown below it. For the log, run `journalctl --user -u gasho-daemon -n 100` on Linux, or open `~/Library/Logs/gasho-daemon.log` on macOS.

For what to do about each error message, see [Troubleshooting](troubleshooting.md).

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
