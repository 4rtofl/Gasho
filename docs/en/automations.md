<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Automations

Start a session and send it a prompt when something happens on GitHub, at a set time, or when another session stops to ask a question. In the app, these are called “Reactions”.

<!-- description: Start a session and send it a prompt when something happens on GitHub, at a set time, or when another session stops to ask. The app calls these “Reactions”. -->

For example, you can automate work like this.

- When a review requests changes on a PR, address the comments in its worktree
- When CI fails on a PR, find the cause and fix it
- When you’re asked for a review, read the diff and sum up the main points
- At 9:00 on weekday mornings, sum up the open issues and PRs

Choose the conditions on the [Automations page](https://gasho.app/en/automations/), and it shows a prompt and a command that create the automation.

GitHub events are read with the GitHub CLI on the machine that runs the agents. Log in there first with `gh auth login`.

## Create an automation

1. Open “Reactions” in the sidebar, click “New Reaction (新しい Reaction)”, set an emoji and a name, and click “Create (作成する)”. If you have two or more machines that run agents, also choose the machine for it under “working server”
2. In the conversation that opens, write what to do and when

   ```text
   When @team-lead requests changes in a review on a PR in
   my-org/my-app, address the comments in its worktree
   ```

3. If the repository, the person, or something else isn’t clear, you’re asked about it, so answer. Once a table shows what was decided, the automation is active

You can change the trigger or the prompt in the same conversation.

You can also ask for one in another session, such as “When CI fails, start a session that fixes it”. In that case, you see what it will do and are asked to confirm before it’s added.

Whether a session asks before it pushes depends on Claude Code’s permission settings. In auto mode, it doesn’t ask. To be asked, [change Claude Code’s settings](#be-asked-before-a-push).

## Triggers

| Trigger | Conditions you can set |
| --- | --- |
| A PR was reviewed | The reviewer, the result (approved, changes requested, or commented), and text in the review |
| A review was requested on a PR | Who was asked (such as you), and the author of the PR |
| CI finished on a PR | Success or failure. You can’t filter by the author of the PR |
| An issue or a PR got a comment | Issue or PR, who commented, and text in the comment |
| A scheduled time was reached | The time and the days of the week, by the clock of the machine that runs the agents |
| A Claude Code session stopped | The folder, how it stopped (waiting for an answer, or finished a reply), and text in the question or the last reply |

Review requests only count when they’re made to a person. Requests to a team don’t start a session.

For CI, the 50 most recently updated open PRs are checked, whoever opened them. If you set the session to start in “the worktree of the PR’s branch”, only PRs with a local worktree count.

“A Claude Code session stopped” doesn’t start a session in these cases.

- It stopped for a permission request or a plan approval
- The session that stopped was started by an automation
- The session that stopped was started in the terminal (only sessions started by Gasho count)
- You answered the question yourself before the automation started

## The folder where the session starts

Choose one of these.

- **The worktree of the PR’s branch**: Among the repositories you’ve added to Gasho, it looks for the worktree of the PR’s branch and starts there. If there is no worktree, or the PR is from a fork, it doesn’t make one, and skips the event
- **A folder you choose**: It always starts in the same folder

If the trigger is “A Claude Code session stopped”, it can also start in the folder of the session that stopped.

It can’t start in a folder that Claude Code doesn’t trust yet. Start a session in that folder once, and trust it first.

## See the results

The first reply of the session is posted in the automation’s conversation under “Reactions”. To see how it got there and what came after, click “Open session (セッションを開く)”.

To see when it ran, and why events were skipped, open “History (記録)” in the list on the left.

## Turn it on or off, or run it now

Use the switch at the top of the conversation to turn an automation on or off. Click “Run now (今すぐ動かす)” to run it by hand.

- Turning it off doesn’t stop sessions that are running. To stop one, open it and click “Stop (停止)”
- Events that happen while it’s off aren’t handled when you turn it back on
- If it starts in the worktree of the PR’s branch, or in the folder of the session that stopped, you can’t use “Run now”, because there is no PR or session to run it for

## Be asked before a push

In auto mode, Claude Code pushes to the repository it’s working in, and opens the PRs you asked for, without asking. Add this to `~/.claude/settings.json` on the machine that runs the agents, and it stops first and shows “Allow (許可)” and “Deny (拒否)” in the app.

```json
{
  "permissions": {
    "ask": ["Bash(git push *)", "Bash(gh pr create *)"]
  }
}
```

- If you already have this file, add `permissions` and keep the rest. If it already has `permissions`, add `ask` inside it
- To answer in the app, you first need to run [`gasho-daemon hooks install`](daemon-setup.md#get-permission-requests-and-notifications-in-the-app) on that machine
- It only stops commands that start like this. It doesn’t stop one written as `git -C . push`. To stop them however they’re written, use a PreToolUse hook that checks the whole command ([official documentation](https://code.claude.com/docs/en/auto-mode-config#add-a-human-checkpoint))

## Details and limits

- GitHub events are checked every minute. It can take about a minute from an event until the session starts
- One automation starts only once for the same event. If you run CI again on the same commit and the result is the same, it doesn’t start again
- If you don’t specify the author, a comment or review from anyone starts a session, and the agent reads what it says. In a public repository, always specify the author
- GitHub treats your own replies to a review as reviews, so those can start a session, too. If you let the agent reply, set the author or the result as a condition
- All automations together can start up to 20 sessions a day. Any more are skipped, and appear in “History”
- GitHub events that happened while the machine that runs the agents was off are handled when it’s back on. If several set times passed while it was off, the automation runs only once, for the last one

## Create one with a command

You can also create and change automations in the terminal of the machine that runs the agents.

```sh
gasho-daemon automation add --name review-fixes \
  --on review --author team-lead --state changes_requested --repo my-org/my-app \
  --worktree --prompt 'Address the review comments on PR #{number}'
```

| `--on` | Conditions |
| --- | --- |
| `review` | `--author <user>`, `--state <result>` (`approved`, `changes_requested`, `commented`), `--body <text>` |
| `review-request` | `--reviewer <user>` (`@me` for yourself), `--author <user>` |
| `checks` | `--conclusion <result>` (`success`, `failure`) |
| `comment` | `--comment-on <kind>` (`issue`, `pr`), `--author <user>`, `--body <text>` |
| `schedule` | `--at 09:00`, `--days mon,tue,wed,thu,fri` (every day if you leave it out) |
| `session` | `--in <folder>` (required, and includes its subfolders), `--state <how it stopped>` (`question`: waiting for an answer, `ended`: finished a reply), `--body <text>` |

Set the folder to start in with `--worktree` (the worktree of the PR’s branch, or for `session`, the folder of the session that stopped) or `--cwd <folder>`. To use `--worktree` with `comment`, you also need `--comment-on pr`. With `--chrome`, the session starts with Claude in Chrome, which can control a browser.

These are replaced in the prompt with what the event was about.

| Text | Replaced with |
| --- | --- |
| `{number}` | The number of the issue or PR |
| `{repo}` | The repository, as `my-org/my-app` |
| `{branch}` | The branch of the PR |
| `{url}` | The URL of the issue, PR, review, or comment |
| `{author}` | Who wrote the review or comment. For a review request, the author of the PR |
| `{title}` | The title of the issue or PR. For a session, the name of the session that stopped |
| `{session}`, `{cwd}` | The ID and the folder of the session that stopped. Only for a session trigger |

When a session stops to ask a question, a session started by an automation can answer it. `gasho-daemon session answer <ID of the session that stopped>` shows the question and its options. To send an answer, run it with `--id <question ID> --answer <answer>`.

Refer to an automation by its name.

```sh
gasho-daemon automation list
gasho-daemon automation edit review-fixes --author alice
gasho-daemon automation pause review-fixes
gasho-daemon automation resume review-fixes
gasho-daemon automation runs review-fixes --limit 20
gasho-daemon automation remove review-fixes
```
