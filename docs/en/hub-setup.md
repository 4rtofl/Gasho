<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Gasho server

The program that relays the traffic between the app and the machines that run agents. Install it on one of your machines that is always on.

It runs on macOS (Apple silicon) and Linux (x86_64). It can be the same machine that runs the agents, or a separate one.

## Install it

Run this command on the machine that will be the Gasho server. It installs into your home folder, so you don’t need `sudo`. If it’s already installed, this updates it to the latest version.

```sh
curl -fsSL https://gasho.4rtofl.org/hub/install.sh | sh
```

This installs `gasho-hub` and starts it in the background. After you restart the machine, it starts by itself when you log in.

- The app and `gasho-daemon` connect to port 7742. To connect from other machines, allow it in the firewall
- On Linux, run `loginctl enable-linger` once, and it keeps running while you’re logged out
- To use plugins, install the [GitHub CLI](https://cli.github.com/) on this machine too, and run `gh auth login`

### Install it on a VPS

On a VPS or another machine outside your LAN, set up Tailscale before you install. Then you can register the app with the Tailscale address from the start.

1. On that machine and on your computer, do steps 1 and 2 of [Connect with Tailscale](#connect-with-tailscale)
2. On that machine, run `tailscale ip -4` to see its Tailscale address
3. From your computer, connect once with `ssh <user>@<Tailscale address>`
4. In the [installer](https://gasho.app/en/download/#installer), add the same `<user>@<Tailscale address>` with “+”, and install

## Register apps and machines

Get a registration code with this command. The code is valid for 10 minutes and works only once.

```sh
gasho-hub pair
```

- **App**: Enter the code on the “Register this device (この端末を登録する)” screen, which appears the first time you open the app. If the Gasho server is another machine, also click “Change (変更)” next to “Server (接続先サーバー)” and enter `http://<Gasho server>:7742`
- **Machine that runs agents**: Give the code as `--code` in the [command that installs gasho-daemon](daemon-setup.md#install-it)

You can also get a registration code with “+” on the “Devices (端末)” screen of an app that is already registered. When you cancel a registration, that device is disconnected within 30 seconds.

A registered device can read the conversations of every session, send prompts and shell commands, answer requests, and edit files. You can’t set permissions for each user. Pushes and PRs are made with the GitHub account that is logged in on the machine that runs the agents. To keep the work of several people separate, set up a Gasho server and a machine that runs agents for each person.

```sh
# List the registered apps and machines
gasho-hub devices
# Cancel a registration
gasho-hub revoke <ID>
```

## URLs for connecting

The app and `gasho-daemon` connect to the URL of the Gasho server. Which URL to use, and what to set up, depends on where you connect from.

| Where you connect from | URL | What to set up |
| --- | --- | --- |
| The same machine as the Gasho server | `http://127.0.0.1:7742` (or `http://localhost:7742`) | Nothing |
| A LAN you trust, such as at home | `http://<LAN address>:7742` | Nothing |
| Away from home, or a VPS (with Tailscale) | `http://<Tailscale address>:7742` | [Connect with Tailscale](#connect-with-tailscale) |
| Away from home (with HTTPS) | `https://<your host name>` | [Connect with HTTPS](#connect-with-https) |

Traffic over `http://` isn’t encrypted (over Tailscale, Tailscale encrypts it). On a laptop you carry around, use the Tailscale or HTTPS URL. The same URL works at home and away.

### Connect with Tailscale

By default, only connections from the LAN are accepted. These steps allow connections from Tailscale, too. If you’re about to install on a VPS, see [Install it on a VPS](#install-it-on-a-vps) first.

1. Install [Tailscale](https://tailscale.com/download) on the Gasho server’s machine and on the computer you use while away, and log in with the same account
2. On the Gasho server’s machine, run this command to add a `GASHO_ALLOW_NETS` line to `hub.env`. If the line is already there, edit the file instead

   ```sh
   mkdir -p ~/.config/gasho
   echo 'GASHO_ALLOW_NETS=lan,tailscale' \
     >> ~/.config/gasho/hub.env
   ```

3. On the same machine, restart the Gasho server and check its Tailscale address

   ```sh
   gasho-hub service install
   tailscale ip -4
   ```

4. Connect the computer you use while away to another network, such as your phone’s hotspot. Then quit the app and open it again. The “Server URL (サーバー URL)” field only appears while the app can’t connect
5. Change “Server URL” to `http://<Tailscale address>:7742`, and click “Reconnect (再接続)”

The registration stays as it is. To register a new app, enter the same URL with “Change (変更)” next to “Server (接続先サーバー)” on the registration screen. You don’t need to change the settings of any `gasho-daemon` in the LAN.

### Connect with HTTPS

On the same machine as the Gasho server, run a proxy that accepts HTTPS connections, such as [Tailscale Serve](https://tailscale.com/docs/features/tailscale-serve). In this example, the host name is `gasho.example.ts.net`.

1. In the proxy, forward `https://gasho.example.ts.net` to port 7742
2. Write this in `hub.env` on the Gasho server’s machine

   ```ini
   # ~/.config/gasho/hub.env
   GASHO_HUB_HOST=127.0.0.1
   GASHO_HUB_URL=https://gasho.example.ts.net
   ```

3. Run `gasho-hub service install` to restart it
4. Change the URL of the app and of `gasho-daemon` to `https://gasho.example.ts.net` ([how to do it](#if-you-change-the-url))

Keep these in mind.

- With these settings, only the Gasho server’s own machine can connect over `http://`
- `GASHO_ALLOW_NETS` doesn’t limit connections that come through the proxy. Limit where they come from in the proxy

### If you change the URL

When you change the host name, address, or port, or switch from `http://` to `https://`, do the following.

- **App**: When it can’t connect anymore, quit it and open it again. Enter the new URL in the “Server URL (サーバー URL)” field that appears, and click “Reconnect (再接続)”. You don’t need to register it again
- **Machine that runs agents**: The Gasho server’s own machine keeps working with `http://127.0.0.1:7742`, unless you changed the port. Other machines have to be registered again. Run `gasho-hub pair` on the Gasho server to get a code, and run this command on each machine

```sh
gasho-daemon register --server <new URL> --code <registration code>
```

This restarts `gasho-daemon`. Claude Code goes on working, but other agents may stop in the middle of their work, and you can’t answer plans waiting for approval in the app anymore. Wait for the other agents to finish and answer the plans before you run it.

A machine you register again appears in the list as a new one. Set the names of its worktrees and the headings of the sidebar again. The old registration stays in the list, so cancel it with `gasho-hub revoke <ID>`.

## Move to another machine

Do this when, for example, you started on a laptop and want to move the Gasho server to a machine that is always on.

1. [Install the Gasho server](#install-it) on the new machine
2. [Stop the Gasho server](uninstall.md#3-stop-the-gasho-server) on the old machine. Only do step 3 there. Don’t do step 4, “Delete the files”, because it also deletes that machine’s `gasho-daemon` registration, the logins of accounts you added, the repositories you added, and your automations
3. Run `gasho-hub pair` on the new machine to get a registration code. Quit the app and open it again. When it shows “Can’t connect to the Gasho server (Gasho サーバーにつながりません)”, click “Register again (登録し直す)”. Enter `http://<new machine>:7742` with “Change (変更)” next to “Server (接続先サーバー)”, and register with the code
4. For each machine that runs agents, get a new code and register it again. This restarts `gasho-daemon`, so first let agents other than Claude Code finish their work, and answer plans waiting for approval (Claude Code goes on working)

   ```sh
   gasho-daemon register --server http://<new machine>:7742 \
     --code <registration code>
   ```

Sessions, the repositories you added, and automations are kept on the machines that run the agents, so they work as before. These are kept on the Gasho server, so they don’t move to the new machine.

- Plugins and their data
- The names of worktrees, the headings of the sidebar, and the list of notifications
- The app’s settings that [apply on all your computers](usage.md#change-the-settings)
- The settings in `hub.env`. Write them again on the new machine
- The registration of computers that agents control. Register them again with a new code

## Update it

It doesn’t update by itself. When a new version is out, it’s shown on the “Devices (端末)” screen of the app. Click “Update all (すべて更新)”, or update it from “…” to the right of the Gasho server.

- Updating the Gasho server doesn’t stop any sessions. The app is only disconnected for the few seconds it takes to restart
- “Update all” also updates `gasho-daemon`. [Work in progress goes on](daemon-setup.md#update-it)
- If the new version doesn’t start, it goes back to the earlier version by itself. You can also go back later from the same “…”
- The database is backed up automatically before the update

## Stop the old browser version

The program for opening Gasho in a browser (`gasho-web`) is no longer provided. New installations don’t include it, but on machines that already have it, the old version keeps running even after you update the Gasho server. To stop it, run these commands on the Gasho server’s machine.

```sh
# macOS
launchctl bootout gui/$(id -u)/local.gasho.web
launchctl disable gui/$(id -u)/local.gasho.web
# Linux
systemctl --user disable --now gasho-web
```

This is what changes.

- You can’t open Gasho in a browser anymore, and you don’t get notifications in the browser. Connect to the same Gasho server with the [app](getting-started.md#1-download-the-app), and you can continue your sessions as they are
- Plugins that [aren’t available in the app yet](https://gasho.app/en/plugins/) can’t be used until the app supports them
- After about a minute, `gasho-hub` takes over port 7740. Machines and apps registered with the old URL (`http://<Gasho server>:7740`) get the new URL from it. It reads `~/.config/gasho/web.env` for this, so keep that file

## Settings

In `~/.config/gasho/hub.env`, write one `NAME=value` per line. After a change, run `gasho-hub service install` to restart it.

| Name | What it sets |
| --- | --- |
| `GASHO_HUB_PORT` | The port of `gasho-hub`. The default is 7742 |
| `GASHO_HUB_HOST` | The address where `gasho-hub` accepts connections. The default is `0.0.0.0` (all) |
| `GASHO_HUB_URL` | The URL of `gasho-hub` for connecting. Set it if you use a proxy. `gasho-hub` gives this URL to machines and apps registered with an old one |
| `GASHO_WEB_PORT` | The port where machines and apps registered with an old URL get the new one. The default is 7740. `0` turns it off |
| `GASHO_PLUGIN_REPO` | The repository that the [list of plugins](plugins.md#use-or-share-your-plugin) is read from |
| `GASHO_ALLOW_NETS` | The networks that may connect. The default, `lan`, is the same machine and private addresses: `192.168.…`, `10.…`, `172.16.…` to `172.31.…`, and so on. Add `tailscale`, or a range of addresses such as `203.0.113.0/24`, separated by `,` |

## If it doesn’t work

Check the log. On Linux, run `journalctl --user -u gasho-hub -n 100`. On macOS, open `~/Library/Logs/gasho-hub.log`.

If the app can’t connect, or the server doesn’t start after you install it, see [Troubleshooting](troubleshooting.md#the-app-cant-connect).

## Where files are

| Kind | Place |
| --- | --- |
| Program | `~/.local/share/gasho/hub/versions/<version>/`, `~/.local/bin/gasho-hub` |
| Database (registrations, notifications, the record of actions, settings, and so on) | `~/.local/share/gasho/hub.db` |
| Automatic start (Linux) | `~/.config/systemd/user/gasho-hub.service` |
| Automatic start (macOS) | `~/Library/LaunchAgents/local.gasho.hub.plist` |

The records of conversations are kept on the machines that run the agents.
