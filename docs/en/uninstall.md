<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Uninstall

How to stop Gasho’s programs and delete its files. Your repositories, your worktrees, and the records of your conversations with agents aren’t deleted.

Claude Code and Codex keep the records of conversations in their own folders (such as `~/.claude/`). After you uninstall Gasho, you can run `claude --resume` in the folder you worked in to continue where you left off. By default, Claude Code deletes its records after 30 days.

There is no single command that uninstalls everything yet. Follow the steps in order from step 1. To uninstall only the app, do only step 5.

## 1. End your sessions

In the app, open the sessions one by one, and delete them all with ⌘⌥W (Ctrl+Alt+W on Windows and Linux). The agents end, and the records of the conversations stay. To see how many sessions are left, look at “Working (作業中)”, “Waiting for you (確認待ち)”, and “Idle (待機中)” on “Home (ホーム)”. If you continue with sessions left, Claude Code keeps running in the background, and the work of other agents may stop partway.

If you added accounts on the “Account (アカウント)” screen of the app, log out of them now. On a Mac, the logins of Claude Code accounts you added are in the keychain, and stay there even if you delete Gasho’s folders later.

## 2. Stop gasho-daemon

Do this on every machine where you installed `gasho-daemon`.

First, open Claude Code’s settings, `~/.claude/settings.json`, and under each event in `hooks`, delete the item like this one, whose `command` contains `gasho-daemon`.

```json
{ "hooks": [{
  "type": "command",
  "command": "/…/gasho-daemon hooks relay http://…/hooks",
  "timeout": 5
}] }
```

The file as it was is kept as `settings.json.gasho-backup-…` in the same folder.

If you used Antigravity, also remove the hook that `gasho-daemon` added automatically.

```sh
gasho-daemon antigravity-hooks uninstall
```

Next, stop the program running in the background. On a Mac, run these commands.

```sh
launchctl bootout gui/$(id -u)/local.gasho.daemon
rm ~/Library/LaunchAgents/local.gasho.daemon.plist
```

On Linux, run these commands.

```sh
systemctl --user disable --now gasho-daemon
rm ~/.config/systemd/user/gasho-daemon.service
```

If you ran `loginctl enable-linger` on Linux, and no other program needs it, undo it with `loginctl disable-linger`.

## 3. Stop the Gasho server

On the machine where you installed the Gasho server, stop `gasho-hub` and `gasho-web`. On a Mac, run these commands.

```sh
launchctl bootout gui/$(id -u)/local.gasho.hub
launchctl bootout gui/$(id -u)/local.gasho.web
rm ~/Library/LaunchAgents/local.gasho.hub.plist
rm ~/Library/LaunchAgents/local.gasho.web.plist
```

On Linux, run these commands.

```sh
systemctl --user disable --now gasho-hub
systemctl --user disable --now gasho-web
rm ~/.config/systemd/user/gasho-hub.service
rm ~/.config/systemd/user/gasho-web.service
```

On a machine without `gasho-web`, its lines give a “not found” error. You can ignore it and continue.

## 4. Delete the files

Delete these files. You can’t get them back, so if you want to keep plugins you made or the data of plugins, first copy `plugins/`, `plugin-data/`, and `hub-plugin-data/` in `~/.local/share/gasho/` to another place.

| Kind | Place |
| --- | --- |
| Programs, the database, plugins, files attached to prompts | `~/.local/share/gasho/` |
| Commands | `gasho-daemon`, `gasho-hub`, and `gasho-web` in `~/.local/bin/` |
| Registrations, settings, logins of accounts added in the app, automations | `~/.config/gasho/` |
| Temporary files | `~/.cache/gasho/` |
| Logs (Mac) | Files that start with `gasho-` in `~/Library/Logs/` |

The folders of accounts added in the app contain links to the records of conversations. Deleting the folders doesn’t delete the records themselves.

The installation may have added the folder of the commands to PATH in your shell’s settings. If `~/.zshrc` (`~/.bashrc` or `~/.bash_profile` for bash, `~/.profile` for other shells) has a line that starts with `# added by gasho-`, delete it and the `export PATH=…` line after it. For fish, delete `gasho-daemon.fish`, `gasho-hub.fish`, and `gasho-web.fish` in `~/.config/fish/conf.d/`. If other commands also use `~/.local/bin`, keep these lines and files.

## 5. Delete the app

Delete the app, its settings, and its registration, as in this table. The app that you can download now is called Gasho Canary.

| OS | App | Settings and registration |
| --- | --- | --- |
| Mac | `Gasho Canary.app` in Applications | `~/Library/Application Support/gasho/` |
| Windows | Uninstall `Gasho Canary` under “Apps” in the Windows settings | `gpui-canary.json`, `gpui.json`, `installer.json`, and `plugins\` in `%APPDATA%\gasho\` |
| Linux | For an AppImage, the file you downloaded. For a deb, `sudo apt remove gasho-canary`. For an rpm, `sudo dnf remove gasho-canary` | `gpui-canary.json`, `gpui.json`, `installer.json`, and `plugins/` in `~/.config/gasho/` |

On Windows and Linux, don’t delete the whole settings folder, only the files in the table. The same folder holds the registration of Gasho Senju (and on Linux, also the registrations of `gasho-daemon` and the Gasho server, the logins of accounts you added, and your automations). On a Linux machine where you deleted `~/.config/gasho/` in step 4, no settings are left.

On Windows, this also removes the `gasho-daemon` that was installed with the app. You can’t uninstall the app while the terminals of sessions are running, so end the sessions first.

If you extracted a zip or tar.gz, delete the folder you extracted (`~/gasho/` if you followed the earlier Docs).

If you used the earlier installer, Gasho Installer, also delete these.

- Mac: The app in the table, and `~/.local/bin/gasho-gpui`
- Windows: `%LOCALAPPDATA%\Programs\gasho-gpui\`
- Linux: `~/.local/share/gasho/gpui/`, and `~/.local/bin/gasho-gpui`

On Linux, unless you used a deb or an rpm, delete the menu items and icons, too.

```sh
cd ~/.local/share
rm -f applications/gasho-gpui.desktop
rm -f applications/gasho-gpui-canary.desktop
rm -f icons/hicolor/256x256/apps/gasho-gpui.png
rm -f icons/hicolor/256x256/apps/gasho-gpui-canary.png
```

If you keep using Gasho on other computers, also cancel the registration of this computer on the Gasho server. To see the registrations, run `gasho-hub devices`.

```sh
gasho-hub revoke <ID>
```

## 6. Uninstall Gasho Senju

Do this only on computers that agents control, where you installed Gasho Senju. On a Mac, run these commands.

```sh
pkill -x gasho-senju
rm -r "/Applications/Gasho Senju.app"
rm ~/Library/LaunchAgents/org.4rtofl.gasho-senju.login.plist
rm -f ~/.config/gasho/senju.json ~/.local/state/gasho/senju.jsonl
rm -f ~/.local/state/gasho/senju.jsonl.1
```

On Linux, run these commands.

```sh
pkill -x gasho-senju
rm ~/.local/bin/gasho-senju
rm ~/.config/autostart/local.gasho.senju.desktop
rm -f ~/.local/share/applications/local.gasho.senju.desktop
rm -f ~/.config/gasho/senju.json ~/.local/state/gasho/senju.jsonl
rm -f ~/.local/state/gasho/senju.jsonl.1
rm -f ~/.local/state/gasho/senju-wayland.token
```

On Windows, quit Gasho Senju, then delete `%LOCALAPPDATA%\Programs\gasho-senju\`, `senju.json` and `senju-settings.json` in `%APPDATA%\gasho\`, and `senju.jsonl` and `senju.jsonl.1` (the record of actions) in `%LOCALAPPDATA%\gasho\`. To stop it from starting when you log in, run this command.

```powershell
reg delete HKCU\Software\Microsoft\Windows\CurrentVersion\Run `
  /v "Gasho Senju" /f
```

As in step 5, also cancel the registration of Gasho Senju, with `gasho-hub revoke` on the Gasho server.
