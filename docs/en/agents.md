<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Differences between agents

What you can do from the app with Claude Code, Codex, Antigravity, and Qwen Code, and when each one asks for permission (as of Gasho 1.137).

With every agent, you can send prompts and stop the work, answer permission requests and questions, switch the model and Effort, attach files, and send prompts at a set time.

## What you can do

| Action | Claude Code | Codex | Antigravity | Qwen Code |
| --- | --- | --- | --- | --- |
| Choose “Always allow (今後も許可)” (when it’s shown) | ✓ | ✓ | × | × |
| [Approve a plan](usage.md#answer-permission-requests-and-questions) | ✓ | × | × | × |
| [Run shell commands with `!`](usage.md#use-slash-commands) | ✓ | ✓ | × | × |
| [Fork a conversation](usage.md#open-or-fork-past-conversations) | ✓ | ✓ | × | × |
| See work in the background | ✓ | ✓ | × | × |
| [Give work to other agents](usage.md#split-one-task-across-several-agents) (Beta) | ✓ | ✓ | ✓ | × |
| Turn Ultracode and Fast on or off | ✓ | × | × | × |
| [See usage and limits](usage.md#check-your-usage) | ✓ | ✓ | ✓ | × |
| [Use several accounts](usage.md#use-several-accounts) | ✓ | ✓ | ✓ | × |
| Switch an ongoing conversation to another account | ✓ | × | × | × |
| [Control a computer’s screen](screen.md) (Beta) | ✓ | ✓ | ✓ | × |
| [Start from an automation](automations.md) | ✓ | × | × | × |
| [Continue a conversation on your phone](iphone.md) | ✓ | × | × | × |

Other agents can give work to Qwen Code. Antigravity shows its usage for each group of models, such as “Gemini Models”. With Qwen Code, you can only choose Effort for models that have levels written in its settings file.

## While an agent is working

| Agent | When the agent gets a prompt you send while it’s working | When you update `gasho-daemon` |
| --- | --- | --- |
| Claude Code | During the work | The work continues |
| Codex | After the work is done | The work continues |
| Antigravity | During the work | The work continues |
| Qwen Code | Not tested | The work continues |

If the work can’t continue, the conversation shows “Interrupted (中断)”. It doesn’t resume by itself, so send the prompt again. If the machine that runs the agents stops, [the work of every agent stops](daemon-setup.md#when-a-machine-or-a-program-stops).

## When agents ask for permission

- **Claude Code and Codex**: They follow their own permission settings. In auto mode, Claude Code pushes to the repository it’s working in without asking, if it’s an ordinary push. To be asked before a push, [add two rules to Claude Code’s settings](https://gasho.app/en/automations/#ask)
- **Antigravity**: It starts in auto mode, so it doesn’t ask before each edit or command
- **Qwen Code**: By default it doesn’t ask, and decides by itself whether a command may run. To be asked, change its settings file
