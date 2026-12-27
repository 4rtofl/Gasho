<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Command reference

You can also start sessions, send prompts, and delete worktrees with commands in the terminal. Agents and scripts use the same commands to work with Gasho.

Run `gasho-daemon` on the machine that runs the agents, and `gasho-hub` on the machine of the Gasho server.

## Sessions

### Start one

```sh
gasho-daemon session launch --cwd ../my-app-issue-40 \
  --name issue-40 --prompt 'Implement issue #40'
```

| Option | What it sets |
| --- | --- |
| `--cwd <folder>` | The folder to start in (required) |
| `--name <name>` | The name of the session. If you leave it out, Gasho makes one from the first prompt |
| `--prompt <prompt>` | The prompt to send once it has started. For a long one, use `--prompt-file <file>`, or `--prompt -` to read it from standard input |
| `--agent <name>` | `claude` (the default), `codex`, `antigravity`, or `qwen` |
| `--effort <level>` | How deeply it reasons. For Claude Code: `low`, `medium`, `high`, `xhigh`, or `max` |
| `--model <model>` | The model. Claude Code also takes aliases such as `sonnet`. For other agents, give the ID of a model that the agent can use. If the model can’t be used, the session doesn’t start, and the reason is shown |
| `--account <ID>` | The account to use (Claude Code only). Find the ID with `gasho-daemon account list` |
| `--trust` | Answers “yes” when asked whether to trust the folder. Only use it for a folder whose contents you’ve checked |
| `--chrome` | Turns on Claude in Chrome, which can control a browser |

Once it has started, the ID and name of the session are printed as JSON.

### Send a prompt

```sh
gasho-daemon session send issue-40 --text 'Add tests, too'
gasho-daemon session send issue-40 --file prompt.md
gasho-daemon session send issue-40 --text 'Go on' \
  --at 2027-01-12T09:00+09:00
```

Give the name or the ID of the session. With `--at`, the prompt is sent at that time. See scheduled prompts with `gasho-daemon session scheduled`, and cancel one with `gasho-daemon session unschedule <ID>`.

### Work with sessions

| Command | What it does |
| --- | --- |
| `gasho-daemon session list` | Lists the running sessions, one per line, with the name, state, folder, ID, and agent |
| `gasho-daemon session answer <name>` | Prints Claude Code’s question and its options as JSON. With `--answer <answer>`, answers it. If there are several questions, give one `--answer` for each, in the order shown. With `--id <question ID>` as well, it doesn’t answer if the question has changed. You can’t use it for permission requests or plan approvals |
| `gasho-daemon attach <terminal name>` | Opens the screen of a running Claude Code. Terminal names start with `gasho-`. Run `gasho-daemon attach` without arguments to list them. When you leave with Ctrl+], the session keeps running |
| `gasho-daemon session fork <name>` | Makes a new session that has the conversation so far |
| `gasho-daemon session remove <name>` | Ends the session and removes it from Gasho’s list. The record of the conversation stays |

### Check how the work is going

`gasho-daemon session list` shows the state of each session. With `--json`, it prints JSON.

| State | Meaning |
| --- | --- |
| `busy` | Working |
| `waiting` | Waiting for you (also when it waits for the answer to a question) |
| `idle` | Waiting for the next prompt (also when it’s suspended) |
| `unknown` | The state can’t be read |

No command prints the text of a reply. To use the result in a script, ask the agent to write it to a file, such as “Write the result to result.md”.

## Worktrees

| Command | What it does |
| --- | --- |
| `gasho-daemon worktree name <folder> <name>` | Sets the name shown in the sidebar. `--clear` removes it |
| `gasho-daemon worktree remove <folder>` | Ends the sessions, then deletes the folder. The branch stays |

If there are uncommitted changes or commits you haven’t pushed, `worktree remove` deletes nothing and stops. To delete it anyway, add `--force`.

## Automations

With `gasho-daemon automation`, you can have sessions start when something happens on GitHub or at a set time. For how to use it, see [Automations](automations.md#create-one-with-a-command).

## Accounts

You can list Claude Code accounts, and add or remove servers that have an Anthropic-compatible API.

```sh
gasho-daemon account list
gasho-daemon account add-api --name <name> \
  --url <URL> --model <model> --key-file <file>
gasho-daemon account remove <ID>
```

The API key is read from a file or from standard input (`--key-stdin`). `remove` only removes what you added with `add-api`.

## Managing gasho-daemon

| Command | What it does |
| --- | --- |
| `gasho-daemon doctor` | Checks whether everything it needs is there |
| `gasho-daemon update [version]` | Updates to the latest version, or to the version you give |
| `gasho-daemon register --server <URL> --code <registration code>` | Registers with the Gasho server. Use it to register again, too |
| `gasho-daemon hooks install` | Sets up the [hooks for notifications, permission requests, and plan approvals](daemon-setup.md#get-permission-requests-and-notifications-in-the-app) |
| `gasho-daemon service install` | Reads the settings again and restarts |

For other commands and options, run `gasho-daemon --help`.

## Managing gasho-hub

| Command | What it does |
| --- | --- |
| `gasho-hub pair` | Makes a registration code. It’s valid for 10 minutes and works only once |
| `gasho-hub devices` | Lists the registered apps and machines |
| `gasho-hub revoke <ID>` | Cancels a registration |
| `gasho-hub plugin list` | Lists the installed plugins |
| `gasho-hub plugin add <folder>` | Installs a plugin you’ve built. With `--link`, it [uses the folder directly](plugins.md#4-build-it-and-install-it-in-gasho) |
| `gasho-hub plugin remove <ID>` | Deletes a plugin and its settings |
| `gasho-hub service install` | Reads the settings again and restarts |
| `gasho-hub service use <version>` | Switches to another installed version |
