<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# gasho-daemon

エージェントを実行するマシンにインストールするプログラムで、Claude Code や Codex などのセッションを起動します。複数のマシンにインストールしても、すべてのセッションを同じアプリから操作できます。

対応しているのは macOS（Apple シリコン）と Linux（x86_64）です。アプリ上では `gasho-daemon` をインストールしたマシンが「working server」と表示されます。

## マシンを追加する

最初の 1 台は[クイックスタート](getting-started.md)か[サーバーセットアップ](https://gasho.app/download/#there)でインストールします。2 台目からはアプリから追加します。アプリが SSH で接続し、`gasho-daemon` のインストールと登録まで行います。

1. アプリの「設定」の「端末」を開き、「マシンを追加する」を押す
2. 「表示名」と、「ホスト名」に `<ユーザー名>@<アドレス>` を入力する。ポートが 22 でない場合は「詳細設定」で指定する
3. 初めて接続するマシンでは、表示されたフィンガープリントを確かめる。パスワードを聞かれたら入力する
4. 追加したマシンに使うエージェントをインストールし、[ログインする](#エージェントにログインする)
5. 追加したマシンで `gasho-daemon hooks install` を実行して[確認と通知をアプリで受け取れるようにする](#確認と通知をアプリで受け取る)
6. アプリの「リポジトリを追加」<!-- icon: folder-plus -->を押して追加したマシンのリポジトリを選択する。まだない場合は「GitHub から clone…」で取得する（そのマシンに [GitHub CLI](#セットアップを確認する) が必要）

- SSH で追加できるのは macOS と Linux のマシンです。Linux では curl も必要です
- クイックセットアップで始めた場合は、先に「端末」の「サーバーセットアップ」で Gasho サーバーを用意します
- VPS など LAN の外にあるマシンは、先に「[Tailscale で接続する](hub-setup.md#tailscale-で接続する)」の手順 1〜3 を済ませ、確認した Tailscale のアドレスで追加します

### コマンドで追加する

追加するマシンのターミナルからも登録できます。

1. 追加するマシンに git・curl と使うエージェントをインストールし、[エージェントにログインする](#エージェントにログインする)
2. Gasho サーバーのマシンで `gasho-hub pair` を実行して登録コード（10 分間有効）を発行する
3. 追加するマシンで次のコマンドを実行する

   ```sh
   curl -fsSL https://gasho.4rtofl.org/daemon/install.sh |
     sh -s -- --server http://<Gasho サーバー>:7742 \
     --code <登録コード>
   ```

   `<Gasho サーバー>` にはサーバー側のマシンのアドレスを入力する

   - **同じ LAN にある場合**：サーバー側のマシンで `ifconfig`（Linux では `ip -4 addr`）を実行し、`inet` の右に出る `192.168.…` や `10.…` を入力する
   - **VPS など LAN の外にある場合**：先に「[Tailscale で接続する](hub-setup.md#tailscale-で接続する)」の手順 1〜3 を済ませ、確認した Tailscale のアドレスを入力する
4. 追加するマシンでターミナルを開き直し、`gasho-daemon hooks install` を実行して[確認と通知をアプリで受け取れるようにする](#確認と通知をアプリで受け取る)
5. アプリの「リポジトリを追加」<!-- icon: folder-plus -->を押して追加したマシンのリポジトリを選択する。まだない場合は「GitHub から clone…」で取得する（そのマシンに [GitHub CLI](#セットアップを確認する) が必要）

`gasho-daemon` は登録が完了するとバックグラウンドで起動し、再起動後もログインすれば自動で起動します。

- アプリにはホスト名が表示されます。手順 3 のコマンドに `--name <名前>` を付けると変更できます
- Linux では `loginctl enable-linger` を一度実行しておくとログアウト中も動き続けます
- グローバル IP アドレスに `http://` で接続するには手順 3 のコマンドに `--allow-http` を付けます。通信は[暗号化されません](hub-setup.md#接続に使用する-url)

### SSH の鍵で接続できるようにする

アプリからマシンを追加するときに「SSH の鍵で接続できず、パスワード認証も許可されていません。」と表示された場合や、パスワードを毎回入力したくない場合は、手元のパソコンのターミナルで次のコマンドを実行して鍵を登録します。すでに鍵がある場合は 1 行目を省けます。

```sh
ssh-keygen -t ed25519
ssh-copy-id <ユーザー名>@<アドレス>
```

Windows では PowerShell で次のコマンドを実行します。

```powershell
ssh-keygen -t ed25519
type $env:USERPROFILE\.ssh\id_ed25519.pub |
  ssh <ユーザー名>@<アドレス> `
  "umask 077; mkdir -p ~/.ssh; cat >> ~/.ssh/authorized_keys"
```

- パスフレーズ付きの鍵は ssh-agent に登録しておきます
- `ssh <ユーザー名>@<アドレス>` で一度接続しておくと、アプリのセットアップの一覧にも表示されます

VPS の業者から鍵ファイルを受け取った場合は、上のコマンドの代わりに手元のパソコンの `~/.ssh/config`（Windows では `%USERPROFILE%\.ssh\config`）へ次のように記述します。

```text
Host vps
  HostName <アドレス>
  User <ユーザー名>
  IdentityFile ~/.ssh/<鍵のファイル>
```

Mac と Linux では `chmod 600 ~/.ssh/<鍵のファイル>` も実行します。`ssh vps` で一度接続しておくと、アプリのセットアップの一覧に `vps` が表示されます。Tailscale を設定したら `HostName` を Tailscale のアドレスに変えてもう一度接続してください。

## セットアップを確認する

インストールの完了時と `gasho-daemon doctor` の実行時に、次のものがそろっているか一覧で表示されます。`✗` と `!` の意味やログの場所は[トラブルシューティング](troubleshooting.md#最初に確認すること)をご覧ください。

| 必要なもの | 用途 |
| --- | --- |
| Claude Code | エージェントの実行と会話の見出しの作成 |
| `git` | ブランチグラフ、worktree の一覧 |
| [GitHub CLI](https://cli.github.com/)（`gh`） | PR の作成、GitHub からの clone、[自動処理](automations.md)、[プラグイン](plugins.md)の一覧、Issue や PR の情報の表示。`gh auth login` でログインしておく |
| Node.js 24 以上 | TypeScript 製プラグインのうちこのマシンで動く部分 |
| hooks | [通知と、権限の確認・計画の承認への回答](#確認と通知をアプリで受け取る) |

## エージェントにログインする

エージェントを実行するマシンに使うエージェントだけをインストールし、ログインしておきます。

| エージェント | ログインと設定 |
| --- | --- |
| [Claude Code](https://code.claude.com/docs/ja/overview) | `claude` を起動してログインする |
| [Codex](https://github.com/openai/codex) | `codex login` でログインする |
| [Antigravity](https://antigravity.google/) | `agy acp --login` でログインする |
| [Qwen Code](https://github.com/QwenLM/qwen-code) | `~/.qwen/settings.json` に使うモデルと接続先を記述する（[設定例](https://github.com/4rtofl/Gasho.Daemon/blob/main/docs/qwen-code.md)） |

ほかのエージェントだけを使う場合も Claude Code を入れておくと会話に見出しが付きます。対応機能の違いは「[エージェントごとの違い](agents.md)」をご覧ください。

## 確認と通知をアプリで受け取る

Claude Code の hooks に Gasho の設定を追加すると、権限の確認と計画の承認にアプリから回答でき、作業の完了や確認待ちの通知も届きます。次のコマンドをマシンごとに 1 回だけ実行してください。

```sh
gasho-daemon hooks install
```

- `~/.claude/settings.json` に設定が追加され、変更前のファイルはバックアップされます
- 追加される内容は `gasho-daemon hooks print` で事前に確認できます
- 実行中のセッションにも数秒で反映されます
- 質問への回答と Codex・Antigravity・Qwen Code の通知・確認にはこの設定は不要です
- ターミナルで起動した `claude` の会話は通知の対象外で、確認もこれまでどおりターミナルに表示されます。ただし指示と回答の先頭 300 文字は Gasho サーバーの操作の記録に 7 日間保存されます
- `gasho-daemon` が停止している間も Claude Code は通常どおり動作します

## アカウントを追加する

マシンでログインしているアカウントのほかに、アプリの「アカウント」から別のアカウントを追加して[使い分けられます](usage.md#アカウントを使い分ける)。

- ログインには各エージェントの公式コマンドを使い、認証情報はそのコマンドがマシン内に保存します。`gasho-daemon` が読み取ったり送信したりすることはありません
- アカウントについて Gasho サーバーに送信されるのはメールアドレス・プラン・ログインの状態だけです
- API 接続（Anthropic 互換の API を提供するサーバーへの接続）のキーは本人だけが読み取れるファイルとしてマシンに保存されます。アプリから追加した場合は Gasho サーバーを経由しますが保存はされません。アプリで入力したログインコードも同じです

## 更新する

自動更新はありません。新しいバージョンが公開されるとアプリの「端末」画面に表示されるので、「すべて更新」を押すかマシンの右の「…」から更新してください。ターミナルからも更新できます。アプリは「すべて更新」に含まれないため[別に更新します](usage.md#アプリを更新する)。

```sh
# 最新バージョンに更新する
gasho-daemon update
# バージョンを指定する。以前のバージョンに戻す場合にも使用する
gasho-daemon update <バージョン>
```

- どのエージェントの作業も更新中に停止せず続きます。ただし 1.133 以前からの更新では[Claude Code 以外の作業が止まることがあります](troubleshooting.md#gasho-daemon-を更新するとclaude-code-以外の作業が止まる)
- 承認待ちの計画がある場合は先に回答してください。再起動後はアプリから回答できなくなります
- 送信待ちの指示がある場合は送信が終わってから更新されます。5 分たっても残っている場合は更新が中止されます
- 新しいバージョンが起動しない場合は自動で以前のバージョンに戻ります

## マシンやプログラムが停止したとき

| 停止するもの | 作業 | アプリ |
| --- | --- | --- |
| 手元のパソコンを閉じる（エージェントを別のマシンで実行する場合） | 続く | ほかのパソコンで同じ一覧と会話を表示できる。次に開くと閉じている間の回答と確認が表示される |
| Gasho サーバー | 続く | 「再接続中…」と表示され指示を送れない。復帰すると自動で再接続し確認にも答えられる |
| `gasho-daemon`（更新時） | [続く](#更新する) | 再接続するまで「オフライン」と表示される |
| エージェントを実行するマシン（スリープ） | そのマシンの作業が止まり、復帰すると続く。ほかのマシンの作業は続く | 「オフライン」と表示されそのマシンに指示を送れない。復帰すると自動で再接続する |
| エージェントを実行するマシン（再起動） | 実行中の作業は中断される。編集中のファイルと会話の記録は残る | 「オフライン」と表示される。復帰すると自動で再接続する |

Mac は「システム設定」の「バッテリー」の「オプション」（デスクトップでは「エネルギー」）で「自動でスリープさせない」と書かれた項目をオンにするとスリープしなくなります（[Apple の説明](https://support.apple.com/ja-jp/guide/mac-help/mchle41a6ccd/mac)）。

エージェントを実行するマシンを再起動した後は次のようになります。

- **Claude Code**：実行中だったセッションは一覧から消え、送信待ちの指示も失われます。タブの左の「過去の会話を開き直す」から続きを再開できます
- **ほかのエージェント**：セッションは一覧に残り、送信待ちの指示も自動で送信されます
- **予約した指示**：停止中に予約時刻を過ぎた指示は送信されません。その後の予約は送信されます。Claude Code の会話に送る場合は先にその会話を開き直しておきます

## 設定

`~/.config/gasho/daemon.env` に `名前=値` の形式で 1 行に 1 つずつ記述します。変更後は承認待ちの計画に回答してから、普段 `claude` を使うターミナルで `gasho-daemon service install` を実行してください。`gasho-daemon` が再起動して設定が反映されます。

| 名前 | 内容 |
| --- | --- |
| `GASHO_CLAUDE_BIN`・`GASHO_CODEX_BIN`・`GASHO_AGY_BIN`・`GASHO_QWEN_BIN` | 各エージェントのコマンドの場所。PATH に含まれていない場合に設定する |
| `GASHO_GH_BIN` | `gh` の場所 |
| `GASHO_HIBERNATE_AFTER_MINUTES` | 使用していないセッションを休止するまでの時間（分）。初期値は 90 |
| `GASHO_HIBERNATE` | `off` にすると休止しない |
| `GASHO_PLUGINS` | `none` にするとこのマシンではプラグインを実行しない |
| `GASHO_HOOK_PORT` | hooks を受け付けるポート。初期値は 7741 で同じマシンからのみ接続できる。変更した場合は `gasho-daemon hooks install` を再度実行する |
| `GASHO_HOOK_SECRET` | hooks の送信元を検証するための値。ほかのユーザーもログインするマシンでは推測されにくい長い文字列を設定する |

## ファイルの場所

| 種類 | 場所 |
| --- | --- |
| プログラム | `~/.local/share/gasho/daemon/versions/<バージョン>/`、`~/.local/bin/gasho-daemon` |
| 登録情報 | `~/.config/gasho/daemon.json`（本人だけが読み取れる） |
| 追加したアカウント | `~/.config/gasho/accounts/`（本人だけが読み取れる） |
| 自動起動の設定（Linux） | `~/.config/systemd/user/gasho-daemon.service` |
| 自動起動の設定（macOS） | `~/Library/LaunchAgents/local.gasho.daemon.plist` |

## 配布ファイルを検証する

配布ファイルが GitHub Actions でビルドされたものかは GitHub CLI で検証できます。

```sh
url=https://gasho.4rtofl.org/daemon/<バージョン>
curl -fsSLO "$url/gasho-daemon-linux-x64.tar.gz"
gh attestation verify \
  gasho-daemon-linux-x64.tar.gz -R 4rtofl/Gasho.Daemon
```
