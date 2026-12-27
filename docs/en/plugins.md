<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Plugins

Plugins add screens and features to Gasho. You can install the published ones, or make your own in Rust.

These work in the app now: Word Meaning, which shows what a word you select in a reply means; Just Chat, for chatting with AIs without choosing a folder; Session List Rewind, which shows a list of sessions in the sidebar; and two themes that change the colors (ayu Dark and VS Code Dark 2026). The other plugins aren’t available yet.

The [Plugins page](https://gasho.app/en/plugins/) shows the published plugins, and how far along the others are. For what each one needs, how to use it, and its settings, see [Published plugins](published-plugins.md).

## Install and uninstall

The Gasho server gets the list of plugins with the GitHub CLI. First, run `gh auth login` on the machine where you installed the Gasho server, and log in.

1. Open “Plugins (プラグイン)” in the sidebar, and click “Browse (探す)”
2. Choose a plugin, check its [permissions](#permissions-of-plugins) and where it runs, and click “Install (入れる)”. It works right after the installation

To turn a plugin on or off, or to uninstall it (“Remove (外す)”), go to “Installed (入れているもの)”. Plugins with a new version are under “Updates (更新)”.

## Permissions of plugins

Plugins made with TypeScript run with the same permissions as Gasho. Only install plugins whose author and code you trust.

- The part that runs in the screen can do everything you can do in Gasho’s screens, including sending prompts and answering permission requests
- The part that runs on machines runs on every machine that runs agents, as the same user as `gasho-daemon`. It can read and write that user’s files, and run commands

The list of permissions you see in the app tells you what a plugin does. TypeScript code can also do things that aren’t in the list. [Code made with Rust that runs on machines](#what-the-code-on-machines-can-use) can’t do anything it has no permission for.

| Permission | What it allows |
| --- | --- |
| `session.input` | Send prompts to sessions |
| `session.launch` | Start sessions |
| `session.remove` | Delete sessions |
| `session.notification` | Know when a reply is done, and change the text of the notification |
| `worktree.remove` | Delete worktrees |
| `terminal` | Open terminals |
| `process` | Run the commands written in `gasho-plugin.json` |
| `github.read` | Read issues, PRs, and more on GitHub |
| `github.write` | Write to GitHub, such as posting comments and merging |
| `files.read` | Read files in Git repositories |
| `session.read` | Read the prompts and replies of sessions |
| `session.ask` | Copy a session, and ask the copy a question |

`process` and the ones below it are only used by code made with Rust that runs on machines.

To keep plugins from running on a machine, write `GASHO_PLUGINS=none` in `~/.config/gasho/daemon.env`, and [restart `gasho-daemon`](daemon-setup.md#settings).

## Make a plugin

You write a plugin in Rust, and build it to WebAssembly. Here, you make one that adds buttons below the conversation for the prompts you send often. To see in a figure what you get at each step, go to [Make a plugin](https://gasho.app/en/plugins/make/).

Do this on the machine where [you installed the Gasho server](hub-setup.md). You need [Rust](https://rust-lang.org/tools/install/) 1.100 or later.

### 1. Install the SDK

Set up Rust to build WebAssembly, and make a folder.

```sh
rustup target add wasm32-wasip3
cargo new --lib requests && cd requests
```

Replace what’s in [`Cargo.toml`](https://github.com/4rtofl/Gasho/blob/main/samples/requests/Cargo.toml) with this. The SDK, `gasho-plugin`, is published on GitHub, not on crates.io. It’s downloaded when you build for the first time.

<!-- sample: Cargo.toml -->

In `features`, write `daemon` or `hub`, depending on [where you add to](#places-you-can-add-to).

### 2. Create gasho-plugin.json

Create [`gasho-plugin.json`](https://github.com/4rtofl/Gasho/blob/main/samples/requests/gasho-plugin.json) in the same folder as `Cargo.toml`.

<!-- sample: gasho-plugin.json -->

- **`id`**: A name of 2 to 32 characters. It starts with a lowercase letter, and has only lowercase letters, digits, and `-`
- **`api`**: The version of the plugin API. Use the same value as `api` inside `wasm`
- **`permissions`**: Write these if the plugin does [something that needs a permission](#permissions-of-plugins), such as sending prompts or starting sessions. For `process` and the permissions below it, add `permissions` inside `wasm`, and write them there
- **`daemon`**: The name of the built file in `dist/`
- **`contributes`**: The [place you add to](#places-you-can-add-to), and the `id` of the screen to show there

### 3. Write the code for the buttons

Replace what’s in [`src/lib.rs`](https://github.com/4rtofl/Gasho/blob/main/samples/requests/src/lib.rs) with this.

<!-- sample: src/lib.rs -->

- **`render`**: Returns the screen to show. The first argument of `t.button` is the name of the button. The second is the text that `handle` gets when you click it
- **`handle`**: Runs when you click a button, and sends the prompt to the open session. If the agent is working, it gets the prompt after the current step, or after the work is done

### 4. Build it, and install it in Gasho

Copy the file you built and `gasho-plugin.json` to `dist/`, and install it. With `--link`, Gasho uses `dist/` directly.

```sh
cargo build --release --target wasm32-wasip3
mkdir -p dist && cp gasho-plugin.json dist/
cp target/wasm32-wasip3/release/requests.wasm dist/daemon.wasm
gasho-hub plugin add --link dist
```

After you change the code, build it and copy `daemon.wasm` again, and the open screen changes. After you change `gasho-plugin.json`, copy that file again, too.

## Places you can add to

You can write these in `contributes`.

| Item | Where it’s shown | `features` |
| --- | --- | --- |
| `conversationEnd`, `replyCardEnd` | At the end of the conversation, and below the latest reply | `daemon` |
| `answerSelection` | Below the text you select in a reply | `daemon` |
| `sessionHeader`, `sessionPanel` | A button in the header of the session, and the panel on the right | `daemon` |
| `worktreeTabs`, `worktreeView` | A tab next to the sessions, and what’s in it | `daemon` |
| `page`, `pagePanel` | A page you open from the sidebar, and the panel on its right | `hub` |
| `homeTile` | A tile on Home | `hub` |
| `sessionCategories` | The list of sessions in the sidebar | `hub` |
| `settings` | The settings screen of the plugin | `hub` |

Code for `daemon` runs on the machine that runs the agents, and code for `hub` runs on the Gasho server. For `hub`, replace `DaemonPlugin` and `daemon_plugin!` in the code with `HubPlugin` and `hub_plugin!`, and `daemon` in `gasho-plugin.json` with `"hub": "hub.wasm"`.

The parts other than buttons, and how to write each item, are in the [development guide of Gasho.Plugins](https://github.com/4rtofl/Gasho.Plugins/blob/main/docs/development.md#rust-で書くプラグインの-api-2x) (in Japanese). For examples of code, see the [sample](https://github.com/4rtofl/Gasho.Plugins/tree/main/sdk/gallery) that uses every part, and [Session List Rewind](https://github.com/4rtofl/Gasho.Plugins/tree/main/session-list-rewind).

## What the code on machines can use

Code for `daemon` can run commands, read from and write to GitHub, read files in Git repositories, start sessions, and read conversations. Each of these needs a [permission](#permissions-of-plugins). To run commands with the `process` permission, write the names of the commands in `commands` inside `wasm`.

Without a permission, it can only read and write the plugin’s own folder. It can’t connect to the network.

For the list of functions, see “SDK” in the [development guide](https://github.com/4rtofl/Gasho.Plugins/blob/main/docs/development.md#rust-で書くプラグインの-api-2x).

## Settings screens and themes

To add a settings screen, you only need to write it in `gasho-plugin.json`. In `settings`, write the `type` (`boolean`, `number`, `string`, or `select`), `scope`, `default`, and `label` of each item, and its field appears on the settings screen. If `scope` is `server`, all devices use the same value.

Themes you make yourself don’t change the colors of the app. For the app, choose one of the three themes [under “Display (表示)” in “Settings (設定)”](usage.md#change-the-settings).

## Use or share your plugin

- **Use it in your own Gasho**: `gasho-hub plugin add dist` copies the files you built and installs them. List your plugins with `gasho-hub plugin list`, and uninstall one with `gasho-hub plugin remove <ID>`
- **Add it to the public list**: Tell us in an [issue of Gasho.Epic](https://github.com/4rtofl/Gasho.Epic/issues/new/choose), with the template “Suggest a change (変更の提案)”. The plugins in the list are in [4rtofl/Gasho.Plugins](https://github.com/4rtofl/Gasho.Plugins), and the rules for issues and PRs are in its [`AGENTS.md`](https://github.com/4rtofl/Gasho.Plugins/blob/main/AGENTS.md) (in Japanese)
- **Use a list of your team’s own**: Set `GASHO_PLUGIN_REPO=<owner>/<repository>` in `hub.env` on the Gasho server. The repository needs releases in the same form as Gasho.Plugins (`catalog.json`)
