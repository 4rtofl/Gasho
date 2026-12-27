<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Using the app

What is on the app’s screen, how to send prompts, and how to answer when an agent asks.

If you’re new to Gasho, read these four sections in order.

1. [What is on the screen](#what-is-on-the-screen)
2. [Send a prompt](#send-a-prompt)
3. [Answer permission requests and questions](#answer-permission-requests-and-questions)
4. [Read the reply](#read-the-reply)

Come back to the other sections [when you need them](#look-things-up-when-you-need-them).

The app’s screens are in Japanese for now, so names on them come with the Japanese: “Stop (停止)”.

## What is on the screen

<!-- picture: screen -->

1. **Worktrees**: A folder for each piece of work. Click one to open its sessions in tabs
2. **Tabs**: Your conversations with agents (sessions). “+” starts a new session
3. **Prompt and reply**: One prompt, and the reply to it
4. **Earlier and later prompts**: Each mark is one prompt. Click it to go to that prompt and its reply
5. **Message box**: Where you write prompts for the agent
6. **Memory and usage**: How much of the machine’s memory, the context, and your usage limits is used. Click for details

The marks to the left of worktrees and tabs, and the marks for prompts, show the state by color.

| Mark | State |
| --- | --- |
| <!-- icon: idle --><!-- icon: done -->Green | The work is finished |
| <!-- icon: busy --><!-- icon: work -->Orange or yellow | The agent is working, or waiting for you |
| <!-- icon: ask -->Blue, or “Question (確認)” | The agent is waiting for your answer |
| <!-- icon: bell -->Bell | There is a notification you haven’t read |

## Send a prompt

Start a session with “+” to the right of the tabs, write a prompt in the message box, and press Enter to send it. Shift+Enter starts a new line. For ideas on what to ask, see [Example prompts](#example-prompts).

- **Choose a model and Effort**: Choose them below the message box. Effort sets how much the agent thinks before it replies. The change applies from the next prompt you send
- **Attach files**: Drop them on the message box, or choose “Attach files (ファイルを添付)” from “+” in the message box. You can attach up to 5 files at a time, 10 MB in total
- **Stop the work**: Click “Stop (停止)”. Esc works too, when the latest prompt is on the screen and the cursor is in the message box
- **Send the next prompt while the agent works**: The agent gets it after the current step, or after the work is done. While a prompt is waiting for the work to finish, you can cancel it under “Prompts sent (送った指示)”
- **Send a prompt at a set time**: Choose “Schedule a message (メッセージを予約)” from “+” in the message box. The time is first set to just after your usage limit resets. The message is sent even while the app is closed, but may not be if [the machine](daemon-setup.md#when-a-machine-or-a-program-stops) that runs the agent was off. You can’t attach files

## Answer permission requests and questions

While an agent waits for your answer, its request is shown above the message box. You can still write the next prompt in the box.

<!-- picture: answers -->

| Kind | How to answer |
| --- | --- |
| Permission request | Choose “Allow (許可)”, “Always allow (今後も許可)”, or “Deny (拒否)”. The keys 1, 2, and 3 work, too |
| Question | Choose an option and click “Answer (回答する)”. You can also answer in your own words |
| Plan approval | Read the plan, and choose how to go ahead |

- What an agent asks about depends on the agent and its settings. See [When agents ask for permission](agents.md#when-agents-ask-for-permission)
- If Claude Code’s permission requests and plan approvals don’t appear, run [`gasho-daemon hooks install`](daemon-setup.md#get-permission-requests-and-notifications-in-the-app) on the machine that runs the agent
- If a question says “Answer in terminal (ターミナルで答える)”, answer it in the terminal of the machine that runs the agent. The command shown there opens Claude Code’s screen. When you leave it with Ctrl+], the session keeps running

## Read the reply

While an agent works, “Right now (いまの様子)” shows what it’s doing, and “Steps (作業工程)” lists the steps and the one it’s on. When the work is done, only the reply stays.

To go back to an earlier prompt and its reply, click a mark above the message box, or press ← or → while the box is empty. In “List (一覧)”, you can look for one by the first line of the prompt or the reply.

## Look things up when you need them

| What you want to know about | Sections |
| --- | --- |
| Sending prompts | [Example prompts](#example-prompts), [Slash commands](#use-slash-commands), [Starting sessions](#start-a-session) |
| Dividing the work | [Working in parallel](#work-in-parallel-with-worktrees), [Splitting a task across agents](#split-one-task-across-several-agents), [Organizing the sidebar](#organize-the-sidebar), [Deleting worktrees](#delete-a-worktree) |
| Conversations and changes | [Past conversations](#open-or-fork-past-conversations), [How conversations are shown](#how-conversations-are-shown), [Files and branches](#look-at-files-and-branches), [Notifications](#home-and-notifications) |
| Choosing agents and accounts | [Accounts](#use-several-accounts), [Usage](#check-your-usage), [Differences between agents](#differences-between-agents) |
| Managing the app | [Several computers](#use-gasho-on-several-computers), [Updates](#update-the-app), [Settings](#change-the-settings), [Shortcuts](#keyboard-shortcuts) |

### Example prompts

Change the numbers and names to your own, and send these as they are.

- **Work on two issues at once**: While one waits for your answer, work on the other continues. To open PRs, you need to be logged in to the [GitHub CLI](daemon-setup.md#check-the-setup)

  ```text
  Work on issues #40 and #35 in separate sessions,
  each in its own worktree. Open a PR when each is done
  ```

- **Address all review comments in one go**: The replies are posted from the GitHub CLI account on the machine that runs the agent

  ```text
  Read all the review comments on PR #42 and address them.
  After you push, reply to each comment with what you changed
  ```

- **Check a screen you’ve built**: First install [Gasho Senju, for screen control](screen.md#install-it)

  ```text
  Start the app, and check what the sign-up page shows
  when it’s submitted with empty fields
  ```

- **Ask another agent for a review**: Send this in a new [session with Codex or another agent](#start-a-session)

  ```text
  Read the diff from main, and list what should be fixed,
  most important first. Don’t change any files
  ```

- **Ask something else without stopping the work**: [Fork the conversation](#open-or-fork-past-conversations), and ask in the new session

  ```text
  Do the changes so far affect any other screens?
  Don’t change any files
  ```

Send the next two in the conversation that opens when you [create an automation](automations.md#create-an-automation).

- **Fix CI that fails overnight**: First, make a worktree for the PR’s branch, and set the machine that runs the agent to [never sleep](daemon-setup.md#when-a-machine-or-a-program-stops)

  ```text
  When CI fails on a PR in sample-app, find the cause
  in that PR’s worktree, fix it, and push
  ```

- **List the PRs that need your reply every morning**

  ```text
  At 9:00 on weekday mornings, list the open PRs
  that need a reply from me
  ```

### Use slash commands

| What you type | What it does |
| --- | --- |
| `/` | Suggests skills and your own commands. Claude Code’s commands, such as `/clear` and `/compact`, aren’t suggested, but you can type and send them |
| `!` and a command | Runs a shell command (for example, `!git status`) |
| `@` and a path | Refers to a file. File names aren’t suggested |

For what `/model` and similar commands do, see [Do in the app what you do in the terminal](terminal.md#do-in-the-app-what-you-do-in-the-terminal). For commands you can’t send, see [What the app can’t do](terminal.md#what-the-app-cant-do).

### Start a session

| Where | How |
| --- | --- |
| In the open worktree | Click “+” to the right of the tabs |
| In another folder or on another machine | Press ⌘N (Ctrl+N on Windows and Linux), and choose a machine, an agent, and a folder. You can also make a folder with “New folder (新しいフォルダー)” or “Clone from GitHub (GitHub から clone)” |

- To choose the agent and account, right-click or press and hold “+”. The agent and model used when you just click “+” are set under “Defaults (既定)” in the [settings](#change-the-settings)
- In a folder that Claude Code doesn’t trust yet, you’re asked to confirm first. When you click “Trust and start (信頼して起動する)”, the settings and hooks in the folder take effect, too. If the repository is new to you, check what is in it first

### Work in parallel with worktrees

With a separate worktree (another working folder of the same repository) for each task, several sessions can change the same file at the same time without overwriting each other’s changes.

You can let the agent make the worktrees. Claude Code started by Gasho has a skill (`gasho:launch-gasho-session`) that makes a worktree, starts a new session in it, and gives it a prompt. For what to send, see [Example prompts](#example-prompts).

To make one yourself, use `git worktree add` as usual. Worktrees of the repositories you’ve added appear in the sidebar automatically.

```sh
git worktree add -b fix/login-error ../my-app-login-error origin/main
```

A worktree is an ordinary folder, so you can open it in your editor or in tmux.

### Split one task across several agents

Send one prompt to a session started with “Orchestration (オーケストレーション)”, and several agents split the work and put the results together in one reply (Beta). There are two ways to start one.

- **The screen you open with ⌘N (Ctrl+N on Windows and Linux)**: Turn on “Orchestration (オーケストレーション)” and start the session
- **“+” for a repository or next to the tabs**: Right-click or press and hold it, and choose “Start with orchestration… (オーケストレーションで起動…)”

The agent that gets your prompt first can be Claude Code, Codex, or Antigravity. Qwen Code can’t be that agent, but others can give work to it.

- **Where the work appears**: Work that changes files is done in a new worktree, listed under the original one. Research and reviews appear as tabs in the same worktree. You can open any of them to see how it’s going. If one shows “Question (確認)”, open it and answer
- **Models for each role**: Under “Orchestration (オーケストレーション)” in the settings, you can change the order of models for each role, such as design, implementation, and code review. The first one in the list that can be used does the work
- **When a limit is near**: The work switches automatically to the next model for its role. The agent that got your prompt first doesn’t switch automatically. Choose the model to continue with under “Hand over the orchestrator (司令塔の引き継ぎ)” above the message box
- **Cost**: What each agent uses counts toward that agent’s usage. Several agents run at the same time, so it can use more than working with one

### Organize the sidebar

- **Add a repository**: Click “Add repository (リポジトリを追加)” <!-- icon: folder-plus -->to the right of “worktree”
- **Group worktrees**: With “Filter and group (絞り込みと分け方)” <!-- icon: list-filter -->to the left of “Add repository”, group them by repository, by state (working or idle), or by headings of your own. Make headings under “Sidebar (サイドバー)” in “Settings (設定)”, and drag worktrees to them
- **Give a worktree a name**: Right-click it and choose “Rename… (名前を変更…)” to set a name to show instead of the branch. The name appears in the app on all your computers
- **Change the order**: Drag a worktree

### Delete a worktree

Right-click a worktree and choose “Delete… (削除…)” to end its sessions and delete the folder.

- If there are uncommitted changes or commits you haven’t pushed, it stops and shows what you would lose. Nothing is deleted until you click “Discard changes and delete (変更を捨てて削除)”
- Files excluded by `.gitignore`, such as `.env`, are deleted without a warning. Copy any you need first
- The records of the conversations stay on [the machine that runs the agents](spec.md#where-data-is-saved-and-for-how-long)
- You can’t delete the repository’s main folder from the app

To delete several at once, ask Claude Code: “Clean up the merged worktrees, together with their sessions.”

### Open or fork past conversations

- “Past conversations (過去の会話)” to the left of the tabs lists up to 30 conversations in that worktree, newest first. It includes Claude Code and Codex conversations from the terminal, and Claude Code conversations from the VS Code extension, if they were on the same machine. Choose one to continue it
- To continue in Gasho a conversation that is open in the terminal, end it there first. For Claude Code, see [how to use “Move to Gasho (Gasho に移す)”](terminal.md#continue-a-conversation-from-the-terminal)
- To make a new session that has the conversation so far, right-click the tab and choose “Fork… (フォーク…)”. You can continue the original session, too
- A session you haven’t used for 90 minutes is suspended to free up memory. Send the next prompt, and it continues where it left off

### How conversations are shown

- Each reply gets a heading that sums it up. Claude Code’s Haiku writes it from the prompt and the reply (also in conversations with Codex and other agents)
- If the first line of a reply starts with ✅, ⏳, or ❓, that line becomes the heading, and Haiku isn’t used. To always get replies like this, write something like this in `CLAUDE.md`: “Start the first line of your reply with ✅ (done), ⏳ (in progress), or ❓ (question), and keep it to a short summary”
- Point at a number such as `#42` in a reply to see the title, state, and number of changed lines of the issue or PR. You need to have run `gh auth login` on the machine that runs the agent
- Commands running in the background are listed under “Running in the background (バックグラウンドで実行中)”, where you can stop them

To compare numbers or show how they change over time, the agent puts a chart or a table in its reply. You can also ask for one: “Make it a chart”.

<!-- picture: chart -->

If you ask for a table, you can sort it by clicking the name of a column. If it has more than 10 rows, you can search it, too.

### Look at files and branches

- “Files (ファイル)” shows what is in the session’s folder. You can edit and save text files. If the agent changes a file while you’re editing it, you’re asked before it’s overwritten
- Click the branch name to open the branch graph
- The app doesn’t show diffs of the changes. Use your editor or the PR on GitHub
- Click an image in a conversation to enlarge it

### Home and notifications

“Home (ホーム)” shows the sessions waiting for you, notifications, your token usage, and the connected machines. Sessions that stopped for a question or a permission request are at the top of the list.

To get notifications on your computer, turn on “Notify on this device (この端末に通知する)” under “Notifications (通知)” in “Settings (設定)”. A notification only shows the session’s name and its kind (done, waiting for you, waiting for input, or error), and nothing from the conversation. For notifications from Claude Code, you also need to run [`gasho-daemon hooks install`](daemon-setup.md#get-permission-requests-and-notifications-in-the-app) on the machine that runs the agents.

### Use several accounts

On the “Account (アカウント)” screen, you can add Claude Code, Codex, and Antigravity accounts for each machine, and choose the default one for new sessions. You can also add a server with an Anthropic-compatible API as an “API connection (API 接続)”.

To move a running Claude Code session to another account, choose “Switch account (アカウントを切り替え)” from “+” in the message box. You can continue the same conversation when you get close to a usage limit.

- You can’t switch while the agent is working, or while prompts are waiting to be sent or background work is left. Switch once they’re done
- A session that uses an API connection can’t be moved to another account

You can register up to 20 accounts for each agent, including the one you first logged in with. You choose one for each session, so sessions with different accounts can run at the same time.

### Check your usage

Your usage for 5 hours and for 1 week is shown at the bottom of the screen. The 5-hour limit shows how long until it resets, such as “3h08m 後” (in 3 hours 8 minutes), and the 1-week limit shows the date it resets, such as “12/28 まで” (until December 28). Click it for the time and other details. The white line on a bar shows how much of the week has passed. If the bar is past the line, at this rate you’ll reach the limit before it resets.

When you reach a limit, the work stops partway. [Schedule a message](#send-a-prompt) for a time after the reset, and your next prompt is sent then.

The usage comes from each agent’s official CLI. For Claude Code, it’s shown when you use it with a Claude plan. It isn’t shown for Qwen Code.

### Differences between agents

You can send prompts and answer questions with any of Claude Code, Codex, Antigravity, and Qwen Code. For what you can’t do with some of them, and when each one asks for permission, see [Differences between agents](agents.md).

### Use Gasho on several computers

Apps connected to the same Gasho server show the same sessions and conversations on every computer. If two machines have the same repository, the list shows it separately for each machine.

| Scope | What |
| --- | --- |
| Shared by all your computers | The list of sessions and the conversations, answers to requests, which notifications are read, and names you gave to worktrees and sessions |
| Separate on each computer | Prompts you’ve started writing (lost when you close the app), and the order of worktrees and tabs |
| Separate on each machine that runs agents | Repositories and worktrees, the agents’ logins and accounts, and Claude Code’s settings and skills |

You can’t move an ongoing conversation to another machine. On another machine, add the repository and start a new conversation.

### Update the app

The Gasho server and `gasho-daemon` are updated with [“Update all (すべて更新)”](hub-setup.md#update-it). It doesn’t include the app, which you update as follows.

When a new version is out, “Update (更新)” appears next to “Devices (端末)” in the sidebar. Open “Devices”, the list of your registered computers and machines, and click “Update to … (… に更新)” under “GPUI”. When you click “Update (更新する)” to confirm, the app downloads the new version and restarts. Running sessions don’t stop.

- Nothing is downloaded until you click “Update (更新する)”
- If you have an unsent prompt or unsaved changes to a file, the app doesn’t restart by itself. Send or save them, then click “Reopen (開き直す)”
- If the new version doesn’t start, the app goes back to the earlier version by itself and restarts
- In versions 1.127 to 1.129 of the app, click “Update and reopen (更新して開き直す)” in the banner at the top of the screen

### Change the settings

“Settings (設定)” in the sidebar opens over the current screen. You can search it with “Search settings (設定を探す)”.

| Item | Only on this computer | On all your computers |
| --- | --- | --- |
| General (一般) | The key that sends a prompt (Enter, or Ctrl+Enter, which is ⌘+Enter on a Mac) | |
| Display (表示) | Colors (theme), and the text size of conversations | |
| Notifications (通知) | Notifications on this computer, on or off | Which kinds of notifications “Home” shows |
| Defaults (既定) | | The agent that “+” starts, and the model and Effort of new sessions for each agent. The list of models shows API prices, too |
| Orchestration (オーケストレーション) | | For [splitting a task](#split-one-task-across-several-agents): the models and Effort for each role, and the usage at which to switch to another model |
| Sidebar (サイドバー) | Whether to show the names of items, or only their icons | The headings for worktrees, and the order of items such as “Home” |
| Plugins (プラグイン) | Depends on the plugin | Depends on the plugin |

You can choose from four themes: Gasho (the default), Light (ライト), ayu Dark, and VS Code Dark 2026. Terminals keep their dark background even in Light.

### Keyboard shortcuts

On Windows and Linux, use Ctrl instead of ⌘.

| Keys | What they do |
| --- | --- |
| ⌘K | Open the command palette, to search worktrees, sessions, and actions. You can also narrow it down by part of a machine’s name |
| ⌘N | Start a new session |
| ⌘B | Collapse or expand the sidebar |
| ⌘, | Open the settings |
| Ctrl+Tab, Ctrl+Shift+Tab | Go to the next or previous tab (Ctrl on a Mac, too) |
| ⌘1 to ⌘8, ⌘9 | Go to the tab with that number, or to the last tab |
| ⌘⌥↑, ⌘⌥↓ (Ctrl+Alt+↑, Ctrl+Alt+↓) | Go to the worktree above or below |
| ⌘⌥W (Ctrl+Alt+W) | Delete the open session (asks you first) |
| ⌘[, ⌘] (Alt+←, Alt+→) | Go back to the previous screen, or forward to the next |
| ← → | Go to the earlier or later prompt (while the message box is empty) |
| Esc | Go back to the latest prompt. If it’s on the screen and the cursor is in the message box, stop the work |
