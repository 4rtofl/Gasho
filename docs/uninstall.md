<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Gasho を外す

入れたプログラムを止めて、ファイルを消すまでの手順です。リポジトリ・worktree・エージェントとの会話は、消えずに残ります。

会話の記録は、Claude Code や Codex が自分のフォルダー（`~/.claude/` など）に書いたものです。Gasho を外したあとも、作業していたフォルダーのターミナルで `claude --resume` を流すと、続きから始められます。

アプリだけを外すときは、5 だけを行います。

## 1. セッションを終わらせる

アプリでセッションを 1 つずつ開き、⌘⌥W（Windows と Linux は Ctrl+Alt+W）で全部終わらせます。残っている数は、「ホーム」の「作業中」「確認待ち」「待機中」で見ます。残したまま進めると、Claude Code は裏で動き続け、ほかのエージェントの作業は途中で止まることがあります。

アプリの「アカウント」でアカウントを足していたら、ここでログアウトします。Mac では、足した Claude Code のアカウントのログインがキーチェーンにあり、あとでフォルダーを消しても残るからです。

## 2. エージェントを動かすマシンから外す

`gasho-daemon` を入れたマシンごとに流します。

まず、Claude Code の設定から、Gasho の hooks を消します。`~/.claude/settings.json` を開き、`hooks` の中の、`command` に `gasho-daemon` がある項目を消します。`gasho-daemon hooks install` が残した前の写しは、同じフォルダーの `settings.json.gasho-backup-…` にあります。

Antigravity を使っていたときは、`gasho-daemon` が自分で足した hook も外します。

```sh
gasho-daemon antigravity-hooks uninstall
```

続けて、裏で動いているものを止めます。Mac では、次の 2 行です。

```sh
launchctl bootout gui/$(id -u)/local.gasho.daemon
rm ~/Library/LaunchAgents/local.gasho.daemon.plist
```

Linux では、次の 2 行です。

```sh
systemctl --user disable --now gasho-daemon
rm ~/.config/systemd/user/gasho-daemon.service
```

Linux で `loginctl enable-linger` を流してあり、ほかのプログラムでも使っていなければ、`loginctl disable-linger` で戻します。

## 3. Gasho サーバーを外す

Gasho サーバーを入れた 1 台で、`gasho-hub` と `gasho-web` を止めます。Mac では、次のとおりです。

```sh
launchctl bootout gui/$(id -u)/local.gasho.hub
launchctl bootout gui/$(id -u)/local.gasho.web
rm ~/Library/LaunchAgents/local.gasho.hub.plist
rm ~/Library/LaunchAgents/local.gasho.web.plist
```

Linux では、次のとおりです。

```sh
systemctl --user disable --now gasho-hub
systemctl --user disable --now gasho-web
rm ~/.config/systemd/user/gasho-hub.service
rm ~/.config/systemd/user/gasho-web.service
```

`gasho-web` を入れていないマシンでは、その行が「見つからない」と返します。そのまま進めます。

## 4. ファイルを消す

次のものを消すと、元に戻せません。自分で作ったプラグインと、プラグインのデータを残すときは、先に `~/.local/share/gasho/plugins/` と `plugin-data/`・`hub-plugin-data/` を別の場所に写します。

| もの | 場所 |
| --- | --- |
| プログラム・データベース・プラグイン・指示に添えたファイル | `~/.local/share/gasho/` |
| コマンド | `~/.local/bin/` の `gasho-daemon`・`gasho-hub`・`gasho-web` |
| 登録・設定・アプリで足したアカウントのログイン・自動処理 | `~/.config/gasho/` |
| 一時的なファイル | `~/.cache/gasho/` |
| ログ（Mac） | `~/Library/Logs/` の `gasho-` で始まるファイル |

アプリで足したアカウントのフォルダーには、会話の記録へのリンクが入っています。フォルダーごと消しても、記録そのものは残ります。

入れたときに、シェルの設定にコマンドの場所を足していることがあります。`~/.zshrc`（bash では `~/.bashrc` か `~/.bash_profile`、ほかのシェルでは `~/.profile`）に `# added by gasho-` で始まる行があれば、その行と、次の `export PATH=…` の行を消します。fish では、`~/.config/fish/conf.d/` の `gasho-daemon.fish`・`gasho-hub.fish`・`gasho-web.fish` を消します。`~/.local/bin` をほかのコマンドにも使っているときは、残します。

## 5. アプリを消す

| OS | アプリ | 設定と登録 |
| --- | --- | --- |
| Mac | 「アプリケーション」の `Gasho Canary.app` | `~/Library/Application Support/gasho/` |
| Windows | 展開したフォルダー | `%APPDATA%\gasho\` の `gpui-canary.json`・`gpui.json`・`installer.json`・`plugins\` |
| Linux | 展開したフォルダー（手順のとおりなら `~/gasho/`） | `~/.config/gasho/` の `gpui-canary.json`・`gpui.json`・`installer.json`・`plugins/` |

全部を外していて、4 で `~/.config/gasho/` を消したマシンには、設定はもう残っていません。アプリだけを外すときは、設定のフォルダーごと消さず、表のものだけを消します。同じフォルダーに、`gasho-daemon` と Gasho サーバーの登録・足したアカウントのログイン・自動処理・Gasho Senju の登録も入っているためです。

インストーラーで入れたときは、次のものを消します。

- Mac：表のアプリと、`~/.local/bin/gasho-gpui`
- Windows：`%LOCALAPPDATA%\Programs\gasho-gpui\`
- Linux：`~/.local/share/gasho/gpui/` と、`~/.local/bin/gasho-gpui`

Linux では、メニューの項目とアイコンも消します。

```sh
cd ~/.local/share
rm -f applications/gasho-gpui.desktop
rm -f applications/gasho-gpui-canary.desktop
rm -f icons/hicolor/256x256/apps/gasho-gpui.png
rm -f icons/hicolor/256x256/apps/gasho-gpui-canary.png
```

ほかのパソコンで Gasho を使い続けるときは、Gasho サーバーで、外したパソコンの登録も消します。登録の一覧は `gasho-hub devices` で見られます。

```sh
gasho-hub revoke <ID>
```

## 6. Gasho Senju を外す

画面を操作させる Gasho Senju を入れたパソコンだけで行います。Mac では、次のとおりです。

```sh
pkill -x gasho-senju
rm -r "/Applications/Gasho Senju.app"
rm ~/Library/LaunchAgents/org.4rtofl.gasho-senju.login.plist
rm -f ~/.config/gasho/senju.json ~/.local/state/gasho/senju.jsonl
rm -f ~/.local/state/gasho/senju.jsonl.1
```

Linux では、次のとおりです。

```sh
pkill -x gasho-senju
rm ~/.local/bin/gasho-senju
rm ~/.config/autostart/local.gasho.senju.desktop
rm -f ~/.local/share/applications/local.gasho.senju.desktop
rm -f ~/.config/gasho/senju.json ~/.local/state/gasho/senju.jsonl
rm -f ~/.local/state/gasho/senju.jsonl.1
rm -f ~/.local/state/gasho/senju-wayland.token
```

Windows では、Gasho Senju を終わらせてから、`%LOCALAPPDATA%\Programs\gasho-senju\` と、`%APPDATA%\gasho\` の `senju.json`・`senju-settings.json`、`%LOCALAPPDATA%\gasho\` の `senju.jsonl` と `senju.jsonl.1`（操作の記録）を消します。ログオンのときに始まる設定は、次で消します。

```powershell
reg delete HKCU\Software\Microsoft\Windows\CurrentVersion\Run `
  /v "Gasho Senju" /f
```

Gasho Senju の登録も、5 と同じように、Gasho サーバーで `gasho-hub revoke` を流して消します。
