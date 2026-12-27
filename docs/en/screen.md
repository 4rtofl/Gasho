<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Screen control (Beta)

An agent looks at a computer’s screen, clicks, and types, to check how the app you’re building works. To use it, install Gasho Senju, the program for screen control, on the computer that the agent will control.

<!-- description: An agent looks at a computer’s screen, clicks, and types, to check the app you’re building. Install Gasho Senju on the computer that the agent will control. -->

The figures on the [Screen control page](https://gasho.app/en/screen/) show how you allow it, and which keys stop it.

## Install it

It runs on macOS 14 or later (Apple silicon), Windows 10 (1703 or later) and 11 (x64), and Linux (x86_64, glibc 2.35 or later, with X11, GNOME 45 or later, KDE Plasma 6.1 or later, or Hyprland).

Get a registration code with “+” on the “Devices (端末)” screen of the app. If the computer that the agent will control runs macOS or Linux, run this command on it.

```sh
curl -fsSL https://gasho.4rtofl.org/senju/install.sh |
  sh -s -- --server http://<Gasho server>:7742 \
  --code <registration code>
```

| OS | What else to do |
| --- | --- |
| macOS | After you install it, allow Screen Recording and Accessibility. Then quit Gasho Senju from its icon in the menu bar, and open it again |
| Linux | First, install the PipeWire library (GNOME and KDE Plasma usually include it). To start it at login on Hyprland, add `exec-once = ~/.local/bin/gasho-senju run` to `~/.config/hypr/hyprland.conf` |
| Windows | Instead of running the command, [download the zip file](https://github.com/4rtofl/Gasho.Senju/releases), open it, and enter the URL of the Gasho server and the registration code on the screen that appears |

Only Claude Code, Codex, and Antigravity sessions that you start after installing it can control the screen. Qwen Code isn’t supported. For the full requirements, see the [README of Gasho.Senju](https://github.com/4rtofl/Gasho.Senju#readme).

## Allow control

You set how much to allow for each computer that agents control. The default is “Always ask (毎回聞く)”.

| Setting | What happens |
| --- | --- |
| Don’t allow (使わせない) | Everything is denied without asking you |
| Always ask (毎回聞く) | You’re asked before the agent views the screen, and before it controls it |
| Allow viewing (見るのは聞かない) | You’re only asked before the agent controls the screen |
| Allow control (聞かずに操作させる) | You’re never asked |

Everything the agent does goes through the Gasho server. The server stops what you haven’t allowed, so it never reaches the computer.

When you allow control with “For this session (このセッションのあいだ)”, only that session can control the computer. If another session tries to, you’re asked to choose “Move to this session (このセッションに移す)” or “Deny (断る)”. A computer set to “Allow control” can be controlled by several sessions at the same time.

If you choose “Deny”, that session doesn’t ask for the same permission again. If you only denied control, it may still ask to view the screen.

Permissions end in these cases. After that, you’re asked again.

| Permission that ends | When it ends |
| --- | --- |
| The permission of one session | When the session ends, or when you click “Revoke (やめさせる)” on “Home (ホーム)” |
| Every permission for a computer | When you stop control on that computer, or change its setting to “Don’t allow” |
| The permissions of all sessions on the same machine | When the machine that runs the agents loses its connection |

## Stop the agent

Press the stop keys on the computer that the agent controls. While it’s stopped, everything the agent tries to do is denied. Press the keys again to resume.

| Computer the agent controls | Stop keys | If you touch the mouse or keyboard | Where you see that it’s running |
| --- | --- | --- | --- |
| macOS | Control+Option+Shift+S | It stops | Menu bar |
| Windows | Ctrl+Alt+Shift+S | It stops (you can turn this off) | Notification area |
| Linux (GNOME) | Ctrl+Alt+Shift+S | It doesn’t stop | The sharing icon in the top bar |
| Linux (KDE Plasma) | Ctrl+Alt+Shift+S | It doesn’t stop | The sharing icon and a notification |
| Linux (Hyprland) | Ctrl+Alt+Shift+S | It doesn’t stop | Nothing |
| Linux (X11) | Ctrl+Alt+Shift+S | It stops | The top right of the screen |

- **GNOME**: The stop keys work on GNOME 48 or later. On 47 or earlier, stop it from the sharing icon in the top bar
- **GNOME and KDE Plasma**: The first time you use it, you’re asked whether to allow these keys. If you stop it from the sharing icon, the agent can’t control the screen until you restart Gasho Senju
- **Hyprland**: Assign the keys in Hyprland’s settings first. If you haven’t, stop it in the Gasho app, or quit `gasho-senju`

## When a person has to step in

In these cases, what the agent tries to do is denied, and the “Devices (端末)” screen of the app shows “Needs you at the device (人の操作が要ります)”. It resumes once a person has taken care of it.

| What happened | What Gasho Senju does |
| --- | --- |
| The screen is locked (macOS, Windows) | It doesn’t unlock the screen. It waits until a person does |
| The OS asks for a permission | It waits until a person answers, such as for Screen Recording, Accessibility, or UAC |
| A window runs as administrator (Windows) | While the window is in front, it waits until a person is done with it. If the window is behind others, only clicks on the area it covers are denied |

## Where screenshots and typed text are kept

Screenshots show the whole screen. You can’t show the agent only one app or window, so close anything you don’t want it to see. Typed text is recorded, too, so use a test password when you check your app.

| Place | Screenshots | Typed text |
| --- | --- | --- |
| Computer the agent controls (Gasho Senju) | Not kept | Kept in full in `senju.jsonl`. When it goes over 16 MB, the oldest entries are deleted |
| Gasho server | Not kept | Up to 80 characters stay in the record of actions for 7 days |
| Machine that runs the agent | Kept in the record of the conversation (for Claude Code, in `~/.claude/projects/`) | Kept in full in the record of the conversation |
| AI service | Sent | Written by the AI model |

### Leave no record on the computer the agent controls

Where `senju.jsonl` is, and how to stop recording, depends on the OS.

| OS | Place | How to stop recording |
| --- | --- | --- |
| macOS | `~/.local/state/gasho/` | Quit it from its icon in the menu bar, and start it with `open -a "Gasho Senju" --args run --no-log`. It still records when it starts by itself at login |
| Windows | `%LOCALAPPDATA%\gasho\` | Turn off “Write a log (ログを書く)” in the menu of its icon in the notification area. It stays off the next time it starts |
| Linux | `~/.local/state/gasho/` | Start it with `gasho-senju run --no-log`. To stop recording when it starts by itself at login, too, add `--no-log` to the `Exec` line of `~/.config/autostart/local.gasho.senju.desktop` |

To delete the record, quit Gasho Senju, then delete `senju.jsonl`. If there is a `senju.jsonl.1`, delete it, too.
