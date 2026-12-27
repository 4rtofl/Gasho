<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Published plugins

What each published plugin needs, how to use it, its settings, and what to keep in mind.

The plugins you can use in the app are Word Meaning, Just Chat, Session List Rewind, and two themes that change the colors. The others aren’t available yet. The [Plugins page](https://gasho.app/en/plugins/) shows the screens they add in moving figures. For how to install them, see [Install and uninstall](plugins.md#install-and-uninstall).

The screens of the plugins are in Japanese for now, so names on them come with the Japanese: “Peek (覗く)”.

## What you need

You only install a plugin once, even if part of it runs on your machines. Gasho automatically puts it on every machine that runs agents.

To use GitHub Implement, Git, GitHub, Kanban, and GitHub Review, install the [GitHub CLI](https://cli.github.com/) on the machines that run the agents, and log in with `gh auth login`.

## Which of these plugins to choose

| What you want to do | Plugin |
| --- | --- |
| Ask something that has nothing to do with the conversation you’re working in | [Just Chat](#just-chat) |
| Read issues and PRs that don’t have a worktree yet | [Git](#git) (not available yet) |
| Read the logs of failed CI, or see Projects and Packages | [GitHub](#github) (not available yet) |
| Read the review comments on your own PRs, comment, and merge | [GitHub Implement](#github-implement) (not available yet) |
| Have an agent review other people’s PRs | [GitHub Review](#github-review) (not available yet) |
| Ask about the conversation you’re working in | [KAIMAMI](#kaimami) (not available yet) |
| Compare the opinions of several AIs and decide | [Conversession](#conversession) (not available yet) |

You can install the four plugins for GitHub together. Git and GitHub are read-only.

## Plugins for issues and PRs

### Kanban

This plugin isn’t available yet. Track its progress in [4rtofl/Gasho.Epic#1686](https://github.com/4rtofl/Gasho.Epic/issues/1686).

It sorts worktrees and PRs into columns by rules.

- Under “Repositories to show (表示するリポジトリ)”, you can only choose GitHub repositories you’ve opened at least once in Claude Code on the machine that runs the agents
- The rules are a short piece of code that decides which column a card goes in. You choose them for each repository. With “No plugin (プラグインなし)”, every card is in “Your turn (自分の番)”. The sample “example” sorts them by who acts next: you, the agent, or GitHub
- The code of the rules is in `~/.local/share/gasho/plugin-data/kanban/plugins/` on the machine that runs the agents. When you edit and save it, open boards change right away. The same folder has a guide to writing it, and type definitions
- You can also [have Claude write the rules on the Kanban screen](https://gasho.app/en/#board) (a Beta feature)
- You can put cards you can’t deal with right now in “Blocked”, with a reason
- Switch a column to “Brief (簡潔)” to show each card in one line
- The colors of the status dots mean different things in different places. On a card, green is working and orange is waiting for you. In the sidebar, orange is working or waiting for you, and green is idle

### GitHub Implement

This plugin isn’t available yet. Track its progress in [4rtofl/Gasho.Epic#1687](https://github.com/4rtofl/Gasho.Epic/issues/1687).

It shows the PR of the worktree’s branch in a tab next to the session.

- You can comment, run failed checks again, and change assignees, reviewers, and labels
- When a new review comes in, the tab shows how many there are until you open it
- “Delete worktree and sessions (worktree とセッションを削除)”, which appears after the merge, can also delete the local branch

If you enter a time for “Minutes until a merged worktree is deleted automatically (マージされた worktree を自動で削除するまでの時間（分）)” in the settings, merged worktrees are deleted once that much time has passed since you last used them, together with their sessions and local branches. This is off by default. They’re only deleted while Gasho is open on one of your devices.

These worktrees aren’t deleted, however much time passes.

- Ones with a session that is working or waiting for you
- Ones with uncommitted changes
- Ones with commits you haven’t pushed

### GitHub Review

This plugin isn’t available yet. Track its progress in [4rtofl/Gasho.Epic#1687](https://github.com/4rtofl/Gasho.Epic/issues/1687).

It makes a worktree and a session for each PR, and has an agent review it.

- You can save review prompts in the settings, and choose one when you make a worktree. `{number}`, `{title}`, `{branch}`, and `{url}` in a prompt are replaced with those of the PR
- When a prompt is sent, instructions to post the result as a comment on the PR are added automatically. The comment is posted from the account that is logged in to the GitHub CLI
- If you choose “Clean up the worktree when done (終わったら worktree を片付ける)” when you ask it to request changes or merge, the worktree is deleted afterwards
- When your own PR is in “Needs changes (要修正)”, you can have it fixed with “Ask for a fix (修正してもらう)”
- You can also make only the worktree and session, without sending a prompt

### GitHub

This plugin isn’t available yet. Track its progress in [4rtofl/Gasho.Epic#1685](https://github.com/4rtofl/Gasho.Epic/issues/1685).

It shows GitHub Actions, Projects, and Packages in a panel beside the conversation.

- **Actions**: You can filter by workflow and branch. Failed jobs are expanded by default. If a job was run again, you can also see the earlier results and logs
- **Projects**: Besides Status, you can divide the columns by an iteration or single select field
- **Packages**: For npm and containers, you can copy the command that installs the latest version

If your GitHub CLI login doesn’t have the permissions it needs, the panel shows the command that adds them.

### Git

This plugin isn’t available yet. Track its progress in [4rtofl/Gasho.Epic#1685](https://github.com/4rtofl/Gasho.Epic/issues/1685).

It shows the issues and PRs of a repository in a panel beside the conversation. It’s called Git, but it shows the issues and PRs on GitHub.

- For PRs, you can read the results of checks and reviews together with the description
- Home shows the number of issues and PRs for each repository

## Plugins to use during a conversation

### KAIMAMI

This plugin isn’t available yet. Track its progress in [4rtofl/Gasho.Epic#1685](https://github.com/4rtofl/Gasho.Epic/issues/1685).

It asks a working session how the work is going. You can use it with Claude Code, Codex, and Antigravity sessions.

- When you click “Peek (覗く)”, it makes another session with a copy of the conversation so far (a fork), and sends the question there. The original work doesn’t stop, and nothing is added to its conversation. The fork doesn’t change any files, and is deleted once it has answered
- Each peek adds to your AI usage, because it reads the whole conversation
- Earlier answers stay in the panel, with the time
- In the settings, you can change how long the answers should be. For Claude Code sessions, you can also choose the model that answers

### OK

This plugin isn’t available yet. Track its progress in [4rtofl/Gasho.Epic#1685](https://github.com/4rtofl/Gasho.Epic/issues/1685).

When Claude Code finishes a reply, this plugin shows prompts you’re likely to send next as buttons. It only works in sessions started by Gasho.

- You can also hold down a number key to send one. This works while the cursor isn’t in the message box, and nothing is sent if you let go early
- Click “×” to hide them until the next reply
- You can change the number of suggestions in the settings, from 1 to 9
- To make the suggestions, it runs Claude Code once for every reply. It uses the light Haiku model, and you can change it to Sonnet in the settings
- The prompts you send are recorded on the machine that runs the agents, and used as examples for the next suggestions. Prompts sent in the same folder come first. If you turn off “It learns from the prompts you send (送った指示を手本にする)” in the settings, prompts are neither recorded nor used. In the settings, you can also delete what was recorded before

### Word Meaning

Select a word or phrase of up to 40 characters in a reply to see what it means in that context. Nothing is added to the conversation.

- Log in to Claude Code on the machine that runs the agents
- It runs Claude Code once for every word you look up. It uses the light Haiku model, and you can change it to Sonnet in the settings
- What you selected and the text around it are sent, up to 600 characters in all. You can change this limit in the settings

### Remote Control Shell

This plugin isn’t available yet. Track its progress in [4rtofl/Gasho.Epic#1685](https://github.com/4rtofl/Gasho.Epic/issues/1685).

It opens your usual login shell in the session’s folder.

- There is one shell for each folder. If you open it from another session in the same folder, you see the same shell
- It keeps running when you close the panel, and when you open it again, you also see the output from while it was closed. To end it, type `exit`, or click “Exit (終了)” in the panel
- Only devices registered with the Gasho server, such as the computer you open Gasho on, can use it

A command you [type after `!`](usage.md#use-slash-commands) in the message box is added to the conversation with its output, and Claude reads it, too. If you send it while Claude is working, it runs once the work is done, and you see the output all at once when it has finished.

A command you run in Remote Control Shell isn’t added to the conversation. It runs right away, even while Claude is working, and you can use vim, or commands that ask for a password or y/n.

## Plugins to ask AIs for advice

### Conversession

This plugin isn’t available yet. Track its progress in [4rtofl/Gasho.Epic#1790](https://github.com/4rtofl/Gasho.Epic/issues/1790).

Two to five AIs discuss a topic, and write up the conclusion as minutes.

- Models of Claude Code and Codex can take part. For writing the minutes, you can also choose an Antigravity model. Log in to the AIs you use on the machine that runs the agents
- You can change the time limit. The default is 15 minutes. In the first 35%, everyone answers without seeing the others’ opinions, and then they share issues and ideas. In the next 45%, they dig into the points they disagree on. In the last 20%, they work out what they can agree on and what is left open. When time is up, each one sums up once, and the minutes are written
- Click “Wrap up (まとめに入る)” to go on to the summaries and the minutes before time is up
- When you start typing during the meeting, your hand goes up automatically (挙手), and the meeting pauses
- The meeting continues to the end even if you close the screen
- During the meeting, the AIs can only speak and search the web
- For every message from an AI, `claude` or `codex` runs twice (once for the message, and once to choose who speaks next). By default, the light Haiku model chooses who speaks next. Before the meeting, you can set the maximum number of messages

### Just Chat

Chat with Claude, GPT, and Gemini without choosing a folder.

- It uses Claude Code for Claude, Codex for GPT, and Antigravity for Gemini. You can only choose the AIs that are logged in on the machine that runs the agents
- The AIs can only search the web and read web pages. They can’t read your folders or run commands
- You can open past chats from the list and continue them. You can also rename them

## Plugins that change how Gasho looks

### Session List Rewind

It changes the list in the sidebar to a list of sessions for each repository. It’s for people who run several sessions in one worktree.

- The tabs above the session no longer appear
- When you collapse a repository, its heading shows how many sessions are waiting for you
- Drag repositories and sessions to change their order. You can also go back to the order in which you last used them
- The order is worked out on the Gasho server

### Themes

ayu Dark and VS Code Dark 2026 change the colors of the whole screen. You can also choose them [under “Display (表示)” in “Settings (設定)”](usage.md#change-the-settings), without installing a plugin.

- They only apply to the device where you choose them
- If you’ve installed a theme plugin, its colors are used until you choose a theme in “Settings”
- ayu Dark has the same values as ayu Dark for editors (vscode-ayu). Only the text of buttons, and switches that are off, have different colors, because the original ones were hard to see
