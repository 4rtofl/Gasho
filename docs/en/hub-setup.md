<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Gasho server

The program that relays the traffic between the app and the machines that run agents. Install it on one of your machines that is always on.

It runs on macOS (Apple silicon) and Linux (x86_64). It can be the same machine that runs the agents, or a separate one.

## Install it

With “Server setup (サーバーセットアップ)” in the app, you can install it from your computer over SSH ([steps on the download page](https://gasho.app/en/download/#there)). The app calls it the “Relay server (中継サーバー)”.

To install it with a command, run this on the machine that will be the Gasho server. It installs into your home folder, so you don’t need `sudo`. If it’s already installed, this updates it to the latest version.

```sh
curl -fsSL https://gasho.4rtofl.org/hub/install.sh | sh
```

This installs `gasho-hub` and starts it in the background. After you restart the machine, it starts by itself when you log in.

- The app and `gasho-daemon` connect to port 7742. To connect from other machines in the LAN, allow it in this machine’s firewall
- On Linux, run `loginctl enable-linger` once, and it keeps running while you’re logged out
- To use plugins, install the [GitHub CLI](https://cli.github.com/) on this machine too, and run `gh auth login`

### Install it on a VPS

On a VPS or another machine outside your LAN, set up Tailscale before you install. You don’t need to open port 7742 in the provider’s firewall ([Tailscale’s explanation](https://tailscale.com/docs/reference/faq/firewall-ports)).

1. Connect that machine and your computer with steps 1 and 2 of [Connect with Tailscale](#connect-with-tailscale)
2. On that machine, run `tailscale ip -4` to see its Tailscale address
3. If your provider gave you a key file, [set it up first](daemon-setup.md#set-up-an-ssh-key)
4. Continue with the [steps on the download page](https://gasho.app/en/download/#there). Under “Add a machine (マシンを追加する)” in the app, enter `<user>@<Tailscale address>` as the “Host name (ホスト名)”

## Register apps and machines

Get a registration code with this command. The code is valid for 10 minutes and works only once.

```sh
gasho-hub pair
```

- **App**: The first time you open the app, click “Get started (始める)”, and choose “Already have a Gasho server? (Gasho サーバーを構築済み？)”. Enter `http://<Gasho server>:7742` under “Relay server address (中継サーバーのアドレス)”, and enter the code on the next screen, “Register this device (この端末を登録する)”. If you installed the server with the server setup, the app is registered automatically
- **Machine that runs agents**: Use the code in the [steps to add it with commands](daemon-setup.md#add-it-with-commands)

You can also get a registration code with “+” on the “Devices (端末)” screen of an app that is already registered. In the command shown with it, change `localhost` to the Gasho server’s address. When you cancel a registration, that device is disconnected within 30 seconds.

A registered device can read the conversations of every session, send prompts and shell commands, answer requests, and edit files. You can’t set permissions for each user. Pushes and PRs are made with the GitHub account on the machine that runs the agents. To keep the work of several people separate, set up a Gasho server and a machine that runs agents for each person.

```sh
# List the registered apps and machines
gasho-hub devices
# Cancel a registration
gasho-hub revoke <ID>
```

## URLs for connecting

Which URL to use for the app and `gasho-daemon` depends on where you connect from.

| Where you connect from | URL | What to set up |
| --- | --- | --- |
| The same machine as the Gasho server | `http://127.0.0.1:7742` (or `http://localhost:7742`) | Nothing |
| A LAN you trust, such as at home | `http://<LAN address>:7742` ([how to find it](daemon-setup.md#add-it-with-commands)) | Nothing |
| Away from home, or a VPS (with Tailscale) | `http://<Tailscale address>:7742` | [Connect with Tailscale](#connect-with-tailscale) |
| Away from home (with HTTPS) | `https://<your host name>` | [Connect with HTTPS](#connect-with-https) |

Traffic over `http://` isn’t encrypted (over Tailscale, Tailscale encrypts it). On a laptop you carry around, use the Tailscale or HTTPS URL. The same URL works at home and away.

### Connect with Tailscale

Tailscale is a VPN that connects your own machines to each other with encryption. By default, only connections from the LAN are accepted, so these steps also allow connections from Tailscale. If you’re about to install on a VPS, see [Install it on a VPS](#install-it-on-a-vps) first.

1. Install [Tailscale](https://tailscale.com/download) on the Gasho server’s machine and on the machine that connects from outside the LAN, and log in with the same account. Keep it running on both. On Linux without a screen, open the URL that [`sudo tailscale up`](https://tailscale.com/docs/install/linux) shows, and log in there
2. On the Gasho server’s machine, run this command to add a `GASHO_ALLOW_NETS` line to `hub.env`. If the line is already there, edit the file instead

   ```sh
   mkdir -p ~/.config/gasho
   echo 'GASHO_ALLOW_NETS=lan,tailscale' \
     >> ~/.config/gasho/hub.env
   ```

3. On the same machine, restart the Gasho server and check its Tailscale address. On a Mac, the Tailscale icon in the menu bar shows it, too

   ```sh
   gasho-hub service install
   tailscale ip -4
   ```

4. Connect the computer you use while away to another network, such as your phone’s hotspot. Then quit the app and open it again. The “Server URL (サーバー URL)” field only appears while the app can’t connect
5. Change “Server URL” to `http://<Tailscale address>:7742`, and click “Reconnect (再接続)”

You don’t need to register the app, or any `gasho-daemon` in the LAN, again.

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
- **Machine that runs agents**: The Gasho server’s own machine keeps working with `http://127.0.0.1:7742`, unless you changed the port. Register other machines again after you answer plans waiting for approval. Run `gasho-hub pair` on the Gasho server to get a code, and run this command on each machine. `gasho-daemon` restarts, but work continues

```sh
gasho-daemon register --server <new URL> --code <registration code>
```

A machine you register again appears in the list as a new one. Set the names of its worktrees and the headings of the sidebar again. The old registration stays in the list, so cancel it with `gasho-hub revoke <ID>`.

## Move to another machine

Do this when, for example, you started on a laptop and want to move the Gasho server to a machine that is always on.

1. [Install the Gasho server](#install-it) on the new machine
2. If you connect with Tailscale (such as when you move to a VPS), do steps 1 to 3 of [Connect with Tailscale](#connect-with-tailscale) on the new machine. Write your other settings in `hub.env` again there, too
3. [Stop the Gasho server](uninstall.md#3-stop-the-gasho-server) on the old machine. Only do step 3 there. Don’t do step 4, “Delete the files”, because it also deletes that machine’s `gasho-daemon` registration, the logins of accounts you added, the repositories you added, and your automations
4. Run `gasho-hub pair` on the new machine to get a registration code. Quit the app and open it again. When it shows “Can’t connect to the Gasho server (Gasho サーバーにつながりません)”, click “Register again (登録し直す)”. Enter `http://<address of the new machine>:7742` ([how to find it](daemon-setup.md#add-it-with-commands)) with “Change (変更)” next to “Server (接続先サーバー)”, and register with the code
5. For each machine that runs agents, answer plans waiting for approval, get a new code, and register it again

   ```sh
   gasho-daemon register \
     --server http://<address of the new machine>:7742 \
     --code <registration code>
   ```

Sessions, the repositories you added, and automations are kept on the machines that run the agents, so they work as before. These are kept on the Gasho server, so they don’t move to the new machine.

- Plugins and their data
- The names of worktrees, the headings of the sidebar, and the list of notifications
- The app’s settings that [apply on all your computers](usage.md#change-the-settings)
- The registration of computers that agents control. Register them again with a new code

## Update it

Update it on the “Devices (端末)” screen of the app, like [`gasho-daemon`](daemon-setup.md#update-it). “Update all (すべて更新)” updates both, but not the app, which you [update separately](usage.md#update-the-app).

- No sessions stop. The app is only disconnected for the few seconds it takes to restart
- After the new version starts, you can still go back to an earlier one from “…” to the right of the Gasho server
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

## Where files are

| Kind | Place |
| --- | --- |
| Program | `~/.local/share/gasho/hub/versions/<version>/`, `~/.local/bin/gasho-hub` |
| Database (registrations, notifications, the record of actions, settings, and so on) | `~/.local/share/gasho/hub.db` |
| Automatic start (Linux) | `~/.config/systemd/user/gasho-hub.service` |
| Automatic start (macOS) | `~/Library/LaunchAgents/local.gasho.hub.plist` |

The records of conversations are kept on the machines that run the agents.
