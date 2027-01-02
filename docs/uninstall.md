<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# アンインストール

Gasho のプログラムを停止し、ファイルを削除する手順です。リポジトリ・worktree・エージェントとの会話の記録は削除されません。

会話の記録は Claude Code や Codex が自身のフォルダー（`~/.claude/` など）に保存しているため、Gasho をアンインストールした後も作業していたフォルダーで `claude --resume` を実行すれば続きから再開できます。Claude Code の記録は初期設定では 30 日で削除されます。

まとめてアンインストールするコマンドはまだありません。手順 1 から順に進めてください。アプリだけを消す場合は手順 5 だけを実行します。

## 1. セッションを終了する

アプリでセッションを 1 つずつ開き、⌘⌥W（Windows・Linux は Ctrl+Alt+W）ですべて削除します。エージェントは終了し会話の記録は残ります。残りのセッション数は「ホーム」の「作業中」「確認待ち」「待機中」で確認できます。残したまま進めると Claude Code はバックグラウンドで動き続け、ほかのエージェントの作業は途中で止まることがあります。

アプリの「アカウント」で追加したアカウントがある場合はここでログアウトしてください。Mac では追加した Claude Code アカウントのログイン情報がキーチェーンに保存されるため、後でフォルダーを削除しても残ります。

## 2. gasho-daemon を停止する

`gasho-daemon` をインストールしたマシンごとに実行します。

まず Claude Code の設定 `~/.claude/settings.json` を開き、`hooks` の各イベントから `command` に `gasho-daemon` を含む次のような項目を削除します。

```json
{ "hooks": [{
  "type": "command",
  "command": "/…/gasho-daemon hooks relay http://…/hooks",
  "timeout": 5
}] }
```

変更前のバックアップは同じフォルダーの `settings.json.gasho-backup-…` にあります。

Antigravity を使っていた場合は `gasho-daemon` が自動で追加した hook も削除します。

```sh
gasho-daemon antigravity-hooks uninstall
```

続けてバックグラウンドで動いているプログラムを停止します。Mac では次のコマンドを実行します。

```sh
launchctl bootout gui/$(id -u)/local.gasho.daemon
rm ~/Library/LaunchAgents/local.gasho.daemon.plist
```

Linux では次のコマンドを実行します。

```sh
systemctl --user disable --now gasho-daemon
rm ~/.config/systemd/user/gasho-daemon.service
```

Linux で `loginctl enable-linger` を実行していてほかのプログラムで使っていない場合は、`loginctl disable-linger` で元に戻します。

## 3. Gasho サーバーを停止する

Gasho サーバーをインストールしたマシンで `gasho-hub` と `gasho-web` を停止します。Mac では次のコマンドを実行します。

```sh
launchctl bootout gui/$(id -u)/local.gasho.hub
launchctl bootout gui/$(id -u)/local.gasho.web
rm ~/Library/LaunchAgents/local.gasho.hub.plist
rm ~/Library/LaunchAgents/local.gasho.web.plist
```

Linux では次のコマンドを実行します。

```sh
systemctl --user disable --now gasho-hub
systemctl --user disable --now gasho-web
rm ~/.config/systemd/user/gasho-hub.service
rm ~/.config/systemd/user/gasho-web.service
```

`gasho-web` を入れていないマシンでは該当行で「見つからない」というエラーになりますが、そのまま進めて問題ありません。

## 4. ファイルを削除する

次のファイルを削除します。削除すると元に戻せないため、自作プラグインやプラグインデータを残したい場合は先に `~/.local/share/gasho/` にある `plugins/`・`plugin-data/`・`hub-plugin-data/` を別の場所にコピーしてください。

| 種類 | 場所 |
| --- | --- |
| プログラム・データベース・プラグイン・指示に添付したファイル | `~/.local/share/gasho/` |
| コマンド | `~/.local/bin/` の `gasho-daemon`・`gasho-hub`・`gasho-web` |
| 登録情報・設定・アプリで追加したアカウントのログイン情報・自動処理 | `~/.config/gasho/` |
| 一時ファイル | `~/.cache/gasho/` |
| ログ（Mac） | `~/Library/Logs/` の `gasho-` で始まるファイル |

アプリで追加したアカウントのフォルダーには会話の記録へのリンクが入っていますが、フォルダーを消しても記録本体は残ります。

インストール時にシェルの設定へコマンドの場所が追加されていることがあります。`~/.zshrc`（bash では `~/.bashrc` か `~/.bash_profile`、ほかのシェルでは `~/.profile`）に `# added by gasho-` で始まる行がある場合はその行と次の `export PATH=…` の行を削除します。fish では `~/.config/fish/conf.d/` の `gasho-daemon.fish`・`gasho-hub.fish`・`gasho-web.fish` を削除します。ただし `~/.local/bin` をほかのコマンドでも使っている場合はこれらの行とファイルを残してください。

## 5. アプリを削除する

次の表のアプリと設定・登録情報を削除します。現在配布しているアプリの名前は Gasho Canary です。

| OS | アプリ | 設定と登録情報 |
| --- | --- | --- |
| Mac | 「アプリケーション」の `Gasho Canary.app` | `~/Library/Application Support/gasho/` |
| Windows | Windows の「設定」の「アプリ」で `Gasho Canary` をアンインストールする | `%APPDATA%\gasho\` の `gpui-canary.json`・`gpui.json`・`installer.json`・`plugins\` |
| Linux | AppImage はダウンロードしたファイル。deb は `sudo apt remove gasho-canary`、rpm は `sudo dnf remove gasho-canary` | `~/.config/gasho/` の `gpui-canary.json`・`gpui.json`・`installer.json`・`plugins/` |

Windows と Linux では設定フォルダーごと削除せず、表に挙げたファイルだけを削除してください。同じフォルダーに Gasho Senju の登録情報（Linux ではさらに `gasho-daemon` と Gasho サーバーの登録情報、追加アカウントのログイン情報、自動処理）が保存されているためです。手順 4 で `~/.config/gasho/` を削除した Linux マシンには設定は残っていません。

Windows では、アプリと一緒にインストールされた `gasho-daemon` も削除されます。セッションのターミナルが動いている間はアンインストールできないので、先にセッションを終了してください。

zip や tar.gz を展開して使っていた場合は、展開したフォルダー（以前の Docs の手順では `~/gasho/`）を削除します。

以前のインストーラー（Gasho Installer）を使った場合は次のファイルも削除します。

- Mac：表のアプリと `~/.local/bin/gasho-gpui`
- Windows：`%LOCALAPPDATA%\Programs\gasho-gpui\`
- Linux：`~/.local/share/gasho/gpui/` と `~/.local/bin/gasho-gpui`

Linux で deb・rpm 以外を使っていた場合は、メニューの項目とアイコンも削除します。

```sh
cd ~/.local/share
rm -f applications/gasho-gpui.desktop
rm -f applications/gasho-gpui-canary.desktop
rm -f icons/hicolor/256x256/apps/gasho-gpui.png
rm -f icons/hicolor/256x256/apps/gasho-gpui-canary.png
```

ほかのパソコンで Gasho を使い続ける場合は、アンインストールしたパソコンの登録も Gasho サーバーで取り消します。登録の一覧は `gasho-hub devices` で確認できます。

```sh
gasho-hub revoke <ID>
```

## 6. Gasho Senju をアンインストールする

エージェントが操作するパソコン（Gasho Senju をインストールしたパソコン）だけで実行します。Mac では次のコマンドを実行します。

```sh
pkill -x gasho-senju
rm -r "/Applications/Gasho Senju.app"
rm ~/Library/LaunchAgents/org.4rtofl.gasho-senju.login.plist
rm -f ~/.config/gasho/senju.json ~/.local/state/gasho/senju.jsonl
rm -f ~/.local/state/gasho/senju.jsonl.1
```

Linux では次のコマンドを実行します。

```sh
pkill -x gasho-senju
rm ~/.local/bin/gasho-senju
rm ~/.config/autostart/local.gasho.senju.desktop
rm -f ~/.local/share/applications/local.gasho.senju.desktop
rm -f ~/.config/gasho/senju.json ~/.local/state/gasho/senju.jsonl
rm -f ~/.local/state/gasho/senju.jsonl.1
rm -f ~/.local/state/gasho/senju-wayland.token
```

Windows では Gasho Senju を終了してから `%LOCALAPPDATA%\Programs\gasho-senju\`、`%APPDATA%\gasho\` の `senju.json`・`senju-settings.json`、`%LOCALAPPDATA%\gasho\` の `senju.jsonl`・`senju.jsonl.1`（操作の記録）を削除します。ログオン時の自動起動は次のコマンドで解除します。

```powershell
reg delete HKCU\Software\Microsoft\Windows\CurrentVersion\Run `
  /v "Gasho Senju" /f
```

Gasho Senju の登録も手順 5 と同じく Gasho サーバーで `gasho-hub revoke` を実行して取り消します。
