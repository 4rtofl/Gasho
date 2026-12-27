<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# アンインストール

Gasho のプログラムを停止し、ファイルを削除する手順です。リポジトリ・worktree・エージェントとの会話の記録は削除されません。

会話の記録は、Claude Code や Codex が自身のフォルダー（`~/.claude/` など）に保存しています。Gasho をアンインストールした後も、作業していたフォルダーで `claude --resume` を実行すると、続きから再開できます。Claude Code の記録は、初期設定では 30 日で削除されます。

まとめてアンインストールするコマンドは、まだありません。手順 1 から順に進めます。アプリだけをアンインストールする場合は、手順 5 だけを実行してください。

## 1. セッションを終了する

アプリでセッションを 1 つずつ開き、⌘⌥W（Windows と Linux は Ctrl+Alt+W）ですべて削除します。エージェントが終了し、会話の記録は残ります。残りのセッションの数は、「ホーム」の「作業中」「確認待ち」「待機中」で確認できます。残したまま進めると、Claude Code はバックグラウンドで動作を続け、ほかのエージェントの作業は途中で停止することがあります。

アプリの「アカウント」でアカウントを追加した場合は、ここでログアウトしてください。Mac では、追加した Claude Code のアカウントのログイン情報がキーチェーンに保存されており、後でフォルダーを削除しても残ります。

## 2. gasho-daemon を停止する

`gasho-daemon` をインストールしたマシンごとに実行します。

まず、Claude Code の設定 `~/.claude/settings.json` を開き、`hooks` の各イベントから、`command` に `gasho-daemon` を含む次のような項目を削除します。

```json
{ "hooks": [{
  "type": "command",
  "command": "/…/gasho-daemon hooks relay http://…/hooks",
  "timeout": 5
}] }
```

変更前のバックアップは、同じフォルダーの `settings.json.gasho-backup-…` にあります。

Antigravity を使用していた場合は、`gasho-daemon` が自動で追加した hook も削除します。

```sh
gasho-daemon antigravity-hooks uninstall
```

続けて、バックグラウンドで動作しているプログラムを停止します。Mac では、次のコマンドを実行します。

```sh
launchctl bootout gui/$(id -u)/local.gasho.daemon
rm ~/Library/LaunchAgents/local.gasho.daemon.plist
```

Linux では、次のコマンドを実行します。

```sh
systemctl --user disable --now gasho-daemon
rm ~/.config/systemd/user/gasho-daemon.service
```

Linux で `loginctl enable-linger` を実行していて、ほかのプログラムで使用していない場合は、`loginctl disable-linger` で元に戻します。

## 3. Gasho サーバーを停止する

Gasho サーバーをインストールしたマシンで、`gasho-hub` と `gasho-web` を停止します。Mac では、次のコマンドを実行します。

```sh
launchctl bootout gui/$(id -u)/local.gasho.hub
launchctl bootout gui/$(id -u)/local.gasho.web
rm ~/Library/LaunchAgents/local.gasho.hub.plist
rm ~/Library/LaunchAgents/local.gasho.web.plist
```

Linux では、次のコマンドを実行します。

```sh
systemctl --user disable --now gasho-hub
systemctl --user disable --now gasho-web
rm ~/.config/systemd/user/gasho-hub.service
rm ~/.config/systemd/user/gasho-web.service
```

`gasho-web` をインストールしていないマシンでは、該当する行で「見つからない」というエラーになりますが、そのまま進めて問題ありません。

## 4. ファイルを削除する

次のファイルを削除します。削除すると元に戻せないため、自作のプラグインとプラグインのデータを残す場合は、先に `~/.local/share/gasho/` にある `plugins/`・`plugin-data/`・`hub-plugin-data/` を別の場所にコピーしてください。

| 種類 | 場所 |
| --- | --- |
| プログラム・データベース・プラグイン・指示に添付したファイル | `~/.local/share/gasho/` |
| コマンド | `~/.local/bin/` の `gasho-daemon`・`gasho-hub`・`gasho-web` |
| 登録情報・設定・アプリで追加したアカウントのログイン情報・自動処理 | `~/.config/gasho/` |
| 一時ファイル | `~/.cache/gasho/` |
| ログ（Mac） | `~/Library/Logs/` の `gasho-` で始まるファイル |

アプリで追加したアカウントのフォルダーには、会話の記録へのリンクが含まれています。フォルダーを削除しても、記録そのものは残ります。

インストール時に、シェルの設定にコマンドの場所が追加されていることがあります。`~/.zshrc`（bash では `~/.bashrc` か `~/.bash_profile`、ほかのシェルでは `~/.profile`）に `# added by gasho-` で始まる行がある場合は、その行と次の `export PATH=…` の行を削除します。fish では、`~/.config/fish/conf.d/` の `gasho-daemon.fish`・`gasho-hub.fish`・`gasho-web.fish` を削除します。ただし、`~/.local/bin` をほかのコマンドでも使用している場合は、これらの行とファイルを残してください。

## 5. アプリを削除する

次の表のアプリと、設定・登録情報を削除します。現在配布しているアプリの名前は、Gasho Canary です。

| OS | アプリ | 設定と登録情報 |
| --- | --- | --- |
| Mac | 「アプリケーション」の `Gasho Canary.app` | `~/Library/Application Support/gasho/` |
| Windows | 展開したフォルダー | `%APPDATA%\gasho\` の `gpui-canary.json`・`gpui.json`・`installer.json`・`plugins\` |
| Linux | 展開したフォルダー（Docs の手順どおりの場合は `~/gasho/`） | `~/.config/gasho/` の `gpui-canary.json`・`gpui.json`・`installer.json`・`plugins/` |

Windows と Linux では、設定のフォルダーごと削除せず、表に記載したファイルだけを削除してください。同じフォルダーに、Gasho Senju の登録情報（Linux ではさらに、`gasho-daemon` と Gasho サーバーの登録情報、追加したアカウントのログイン情報、自動処理）が保存されているためです。手順 4 で `~/.config/gasho/` を削除した Linux のマシンには、設定は残っていません。

インストーラーを使用した場合は、次のファイルも削除します。

- Mac：表のアプリと、`~/.local/bin/gasho-gpui`
- Windows：`%LOCALAPPDATA%\Programs\gasho-gpui\`
- Linux：`~/.local/share/gasho/gpui/` と、`~/.local/bin/gasho-gpui`

Linux では、メニューの項目とアイコンも削除します。

```sh
cd ~/.local/share
rm -f applications/gasho-gpui.desktop
rm -f applications/gasho-gpui-canary.desktop
rm -f icons/hicolor/256x256/apps/gasho-gpui.png
rm -f icons/hicolor/256x256/apps/gasho-gpui-canary.png
```

ほかのパソコンで Gasho を使い続ける場合は、アンインストールしたパソコンの登録も Gasho サーバーで取り消します。登録の一覧は、`gasho-hub devices` で確認できます。

```sh
gasho-hub revoke <ID>
```

## 6. Gasho Senju をアンインストールする

エージェントが操作するパソコン（Gasho Senju をインストールしたパソコン）だけで実行します。Mac では、次のコマンドを実行します。

```sh
pkill -x gasho-senju
rm -r "/Applications/Gasho Senju.app"
rm ~/Library/LaunchAgents/org.4rtofl.gasho-senju.login.plist
rm -f ~/.config/gasho/senju.json ~/.local/state/gasho/senju.jsonl
rm -f ~/.local/state/gasho/senju.jsonl.1
```

Linux では、次のコマンドを実行します。

```sh
pkill -x gasho-senju
rm ~/.local/bin/gasho-senju
rm ~/.config/autostart/local.gasho.senju.desktop
rm -f ~/.local/share/applications/local.gasho.senju.desktop
rm -f ~/.config/gasho/senju.json ~/.local/state/gasho/senju.jsonl
rm -f ~/.local/state/gasho/senju.jsonl.1
rm -f ~/.local/state/gasho/senju-wayland.token
```

Windows では、Gasho Senju を終了してから、`%LOCALAPPDATA%\Programs\gasho-senju\`、`%APPDATA%\gasho\` の `senju.json`・`senju-settings.json`、`%LOCALAPPDATA%\gasho\` の `senju.jsonl`・`senju.jsonl.1`（操作の記録）を削除します。ログオン時の自動起動は、次のコマンドで解除します。

```powershell
reg delete HKCU\Software\Microsoft\Windows\CurrentVersion\Run `
  /v "Gasho Senju" /f
```

Gasho Senju の登録も、手順 5 と同じように、Gasho サーバーで `gasho-hub revoke` を実行して取り消します。
