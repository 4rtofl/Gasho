<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Use Gasho from your phone

In the Claude app on your phone, you can also work with Claude Code sessions started by Gasho.

This uses [Remote Control](https://code.claude.com/docs/en/remote-control), an official feature of Claude Code. Gasho turns it on for every session it starts, so there is nothing to set for each one. As for a Gasho app for phones, there is a prototype for iOS in [4rtofl/Gasho.iOS](https://github.com/4rtofl/Gasho.iOS).

## What you need

- The Claude app ([iOS](https://apps.apple.com/us/app/claude-by-anthropic/id6473753684), [Android](https://play.google.com/store/apps/details?id=com.anthropic.claude))
- A paid Claude plan. On Team and Enterprise, an administrator must have turned on Remote Control
- Claude Code on the machine that runs the agents, logged in with an account on a paid plan. Sessions that use an API key or an “API connection (API 接続)” don’t appear

## Continue a conversation

1. In the Claude app on your phone, log in with the same account as Claude Code on the machine
2. Open the “Code” tab, and choose the session with the same name as in Gasho
3. Send the next prompt. If the session is asking for something, answer it

What you send in the Claude app, and the replies, also appear in the same session in Gasho. When you’re back at your computer, continue in Gasho.

- The session runs on the machine that runs the agents. Leave it on, and set it to never sleep
- A session you haven’t used for 90 minutes is suspended, and disappears from the Claude app. Send it a prompt from Gasho, and it’s back

## Get notified when a session is waiting for you

Claude Code has a setting that notifies the Claude app when a session is waiting for you.

1. On your phone, allow notifications from the Claude app
2. Start `claude` in the terminal of the machine that runs the agents, and type `/config`
3. Turn on “Push when actions required”. To be notified when work is done, too, also turn on “Push when Claude decides”

We haven’t confirmed when these notifications arrive for sessions started by Gasho. If they don’t, open the “Code” tab and answer there. For the settings, see the section on mobile push notifications in the [official documentation](https://code.claude.com/docs/en/remote-control).

## Where conversations are saved

While Remote Control is connected, the record of prompts, replies, and tool use is saved on Anthropic’s servers, as well as on the machine that runs the agents. For how long it’s kept and how to delete it, see [Claude Code’s official documentation](https://code.claude.com/docs/en/data-usage#data-retention).

You can turn off Remote Control with `disableRemoteControl` in Claude Code’s settings. Then you can’t use sessions from your phone. We haven’t confirmed whether Gasho can start sessions on a machine where Remote Control is turned off.

## What the Claude app doesn’t show

The Claude app doesn’t show the list of worktrees, the steps of the work, or sessions with Codex, Antigravity, and Qwen Code. Look at them in the Gasho app.
