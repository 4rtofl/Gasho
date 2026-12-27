<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# gasho-daemon

エージェントを実行するマシンにインストールするプログラムで、Claude Code や Codex などのセッションを起動します。複数のマシンにインストールしても、すべてのセッションを同じアプリで操作できます。

対応しているのは、macOS（Apple シリコン）と Linux（x86_64）です。アプリの画面では、`gasho-daemon` をインストールしたマシンは「working server」と表示されます。

## マシンを追加する

最初の 1 台は、[クイックスタート](getting-started.md)か[インストーラー](https://gasho.app/download/#installer)でインストールします。2 台目からは、次の順に追加します。

1. 追加するマシンに、git・curl と、使うエージェントをインストールし、[エージェントにログインする](#エージェントにログインする)
2. Gasho サーバーのマシンで `gasho-hub pair` を実行し、登録コード（10 分間有効）を発行する
3. 追加するマシンで、次のコマンドを実行する

   ```sh
   curl -fsSL https://gasho.4rtofl.org/daemon/install.sh |
     sh -s -- --server http://<Gasho サーバー>:7742 \
     --code <登録コード>
   ```

   `<Gasho サーバー>` には、Gasho サーバーのマシンのアドレスを入力する

   - **同じ LAN にある場合**：Gasho サーバーのマシンで `ifconfig`（Linux では `ip -4 addr`）を実行し、`inet` の右に表示される `192.168.…` や `10.…` を入力する
   - **VPS など、LAN の外にある場合**：先に「[Tailscale で接続する](hub-setup.md#tailscale-で接続する)」の手順 1〜3 を済ませ、確認した Tailscale のアドレスを入力する
4. 追加するマシンでターミナルを開き直し、`gasho-daemon hooks install` を実行して、[確認と通知をアプリで受け取れるようにする](#確認と通知をアプリで受け取る)
5. アプリの「リポジトリを追加」<!-- icon: folder-plus -->を押し、追加したマシンのリポジトリを選択する。まだない場合は「GitHub から clone…」で取得する（そのマシンに [GitHub CLI](#セットアップを確認する) が必要）

`gasho-daemon` は、登録が完了するとバックグラウンドで起動します。マシンを再起動した後は、ログインすると自動で起動します。

- アプリにはホスト名が表示されます。手順 3 のコマンドに `--name <名前>` を付けると変更できます
- Linux では `loginctl enable-linger` を一度実行しておくと、ログアウト中も動作を続けます
- グローバル IP アドレスに `http://` で接続するには、手順 3 のコマンドに `--allow-http` を付けます。通信は[暗号化されません](hub-setup.md#接続に使用する-url)

## インストーラーを使う

[インストーラー](https://gasho.app/download/#installer)を使うと、手元のパソコンから `ssh` で接続し、`gasho-daemon`・Gasho サーバー・アプリをまとめてインストールできます。

もう一度開くと、まとめての更新と、マシンや足りないものの追加ができます。「マシンを足す」から `<ユーザー名>@<アドレス>` を追加し、「Daemon」の「インストール」を押すと、「[マシンを追加する](#マシンを追加する)」の手順 2 と 3 が終わります。

最初のマシンをコマンドでインストールした場合は、2 台目もコマンドで追加してください。インストーラーを初めて開いたときは、Gasho サーバーのインストールを省略できません。

### SSH の鍵で接続できるようにする

インストーラーは、パスワード認証に対応していません。`ssh` でパスワードを聞かれる場合は、手元のパソコンのターミナルで次のコマンドを実行し、鍵を登録します。すでに鍵がある場合、1 行目は不要です。

```sh
ssh-keygen -t ed25519
ssh-copy-id <ユーザー名>@<アドレス>
```

Windows では、PowerShell で次のコマンドを実行します。

```powershell
ssh-keygen -t ed25519
type $env:USERPROFILE\.ssh\id_ed25519.pub |
  ssh <ユーザー名>@<アドレス> `
  "umask 077; mkdir -p ~/.ssh; cat >> ~/.ssh/authorized_keys"
```

- パスフレーズ付きの鍵は、ssh-agent に登録しておきます
- 登録した後、`ssh <ユーザー名>@<アドレス>` で一度接続しておきます。インストーラーで追加できるのは、接続したことのあるマシンだけです

VPS の業者から鍵のファイルを受け取った場合は、上のコマンドの代わりに、手元のパソコンの `~/.ssh/config`（Windows では `%USERPROFILE%\.ssh\config`）に次のように記述します。

```text
Host vps
  HostName <アドレス>
  User <ユーザー名>
  IdentityFile ~/.ssh/<鍵のファイル>
```

Mac と Linux では、`chmod 600 ~/.ssh/<鍵のファイル>` も実行します。`ssh vps` で一度接続すると、インストーラーの「＋」から `vps` を追加できます。Tailscale を設定したら、`HostName` を Tailscale のアドレスに変更し、もう一度接続してください。

## セットアップを確認する

インストールの完了時と `gasho-daemon doctor` の実行時に、次のものがそろっているかどうかが一覧で表示されます。`✗` と `!` の意味とログの場所は、[トラブルシューティング](troubleshooting.md#最初に確認すること)をご覧ください。

| 必要なもの | 用途 |
| --- | --- |
| Claude Code | エージェントの実行と、会話の見出しの作成 |
| `git` | ブランチグラフ、worktree の一覧 |
| [GitHub CLI](https://cli.github.com/)（`gh`） | PR の作成、GitHub からの clone、[自動処理](automations.md)、[プラグイン](plugins.md)の一覧、Issue や PR の情報の表示。`gh auth login` でログインしておく |
| Node.js 24 以上 | TypeScript で作成されたプラグインの、このマシンで動作する部分 |
| hooks | [通知と、権限の確認・計画の承認への回答](#確認と通知をアプリで受け取る) |

## エージェントにログインする

エージェントを実行するマシンに、使うエージェントだけをインストールし、ログインしておきます。

| エージェント | ログインと設定 |
| --- | --- |
| [Claude Code](https://code.claude.com/docs/ja/overview) | `claude` を起動してログインする |
| [Codex](https://github.com/openai/codex) | `codex login` でログインする |
| [Antigravity](https://antigravity.google/) | `agy acp --login` でログインする |
| [Qwen Code](https://github.com/QwenLM/qwen-code) | `~/.qwen/settings.json` に、使うモデルと接続先を記述する（[設定例](https://github.com/4rtofl/Gasho.Daemon/blob/main/docs/qwen-code.md)） |

ほかのエージェントだけを使う場合も、Claude Code をインストールしておくと、会話に見出しが付きます。対応機能の違いは、「[エージェントごとの違い](agents.md)」をご覧ください。

## 確認と通知をアプリで受け取る

Claude Code の hooks に Gasho の設定を追加すると、権限の確認と計画の承認にアプリから回答できます。作業の完了や確認待ちの通知も届くようになります。次のコマンドを、マシンごとに 1 回だけ実行してください。

```sh
gasho-daemon hooks install
```

- `~/.claude/settings.json` に設定が追加されます。変更前のファイルはバックアップされます
- 追加される内容は、`gasho-daemon hooks print` で事前に確認できます
- 実行中のセッションにも、数秒で反映されます
- 質問への回答と、Codex・Antigravity・Qwen Code の通知と確認には、この設定は不要です
- ターミナルで起動した `claude` の会話は通知の対象外です。確認はこれまでどおりターミナルに表示されます。ただし、指示と回答の先頭 300 文字は、Gasho サーバーの操作の記録に 7 日間保存されます
- `gasho-daemon` が停止している間も、Claude Code は通常どおり動作します

## アカウントを追加する

マシンでログインしているアカウントのほかに、アプリの「アカウント」から別のアカウントを追加して、[使い分けられます](usage.md#アカウントを使い分ける)。

- ログインには、各エージェントの公式コマンドを使用します。認証情報はそのコマンドがマシン内に保存し、`gasho-daemon` が読み取ったり送信したりすることはありません
- アカウントについて Gasho サーバーに送信されるのは、メールアドレス・プラン・ログインの状態だけです
- API 接続（Anthropic 互換の API を提供するサーバーへの接続）のキーは、本人だけが読み取れるファイルとしてマシンに保存されます。アプリから追加した場合は Gasho サーバーを経由しますが、Gasho サーバーには保存されません。アプリで入力したログインコードも同じです

## 更新する

自動更新はありません。新しいバージョンが公開されると、アプリの「端末」画面に表示されます。「すべて更新」を押すか、マシンの右の「…」から更新してください。[インストーラー](#インストーラーを使う)とターミナルからも更新できます。アプリは「すべて更新」に含まれないため、[別に更新します](usage.md#アプリを更新する)。

```sh
# 最新バージョンに更新する
gasho-daemon update
# バージョンを指定する。以前のバージョンに戻す場合にも使用する
gasho-daemon update <バージョン>
```

- どのエージェントの作業も、更新中に停止せずに続きます。ただし、1.133 以前からの更新では、[Claude Code 以外の作業が止まることがあります](troubleshooting.md#gasho-daemon-を更新するとclaude-code-以外の作業が止まる)
- 承認待ちの計画がある場合は、先に回答してください。再起動した後は、アプリから回答できなくなります
- 送信待ちの指示がある場合は、送信が終わってから更新されます。5 分経過しても残っている場合は、更新が中止されます
- 新しいバージョンが起動しない場合は、自動で以前のバージョンに戻ります

## マシンやプログラムが停止したとき

| 停止するもの | 作業 | アプリ |
| --- | --- | --- |
| 手元のパソコンを閉じる（エージェントを別のマシンで実行する場合） | 続く | ほかのパソコンで、同じ一覧と会話を表示できる。次に開くと、閉じている間の回答と確認が表示される |
| Gasho サーバー | 続く | 「再接続中…」と表示され、指示を送れない。復帰すると自動で再接続し、確認にも答えられる |
| `gasho-daemon`（更新時） | [続く](#更新する) | 再接続するまで「オフライン」と表示される |
| エージェントを実行するマシン（スリープ） | そのマシンの作業が止まり、復帰すると続く。ほかのマシンの作業は続く | 「オフライン」と表示され、そのマシンに指示を送れない。復帰すると自動で再接続する |
| エージェントを実行するマシン（再起動） | 実行中の作業は中断される。編集中のファイルと会話の記録は残る | 「オフライン」と表示される。復帰すると自動で再接続する |

Mac は、「システム設定」の「バッテリー」の「オプション」（デスクトップでは「エネルギー」）で、「自動でスリープさせない」と書かれた項目をオンにすると、スリープしなくなります（[Apple の説明](https://support.apple.com/ja-jp/guide/mac-help/mchle41a6ccd/mac)）。

エージェントを実行するマシンを再起動した後は、次のようになります。

- **Claude Code**：実行中だったセッションは一覧から消え、送信待ちの指示も失われます。タブの左の「過去の会話を開き直す」で、続きから再開できます
- **ほかのエージェント**：セッションは一覧に残り、送信待ちの指示も自動で送信されます
- **予約した指示**：停止している間に予約の時刻を過ぎた指示は、送信されません。その後の予約は送信されます。Claude Code の会話に送る場合は、先にその会話を開き直しておきます

## 設定

`~/.config/gasho/daemon.env` に、`名前=値` の形式で 1 行に 1 つずつ記述します。変更した後は、承認待ちの計画に回答してから、普段 `claude` を使うターミナルで `gasho-daemon service install` を実行してください。`gasho-daemon` が再起動し、設定が反映されます。

| 名前 | 内容 |
| --- | --- |
| `GASHO_CLAUDE_BIN`・`GASHO_CODEX_BIN`・`GASHO_AGY_BIN`・`GASHO_QWEN_BIN` | 各エージェントのコマンドの場所。PATH に含まれていない場合に設定する |
| `GASHO_GH_BIN` | `gh` の場所 |
| `GASHO_HIBERNATE_AFTER_MINUTES` | 使用していないセッションを休止するまでの時間（分）。初期値は 90 |
| `GASHO_HIBERNATE` | `off` にすると、休止しない |
| `GASHO_PLUGINS` | `none` にすると、このマシンではプラグインを実行しない |
| `GASHO_HOOK_PORT` | hooks を受け付けるポート。初期値は 7741 で、同じマシンからのみ接続できる。変更した場合は、`gasho-daemon hooks install` を再度実行する |
| `GASHO_HOOK_SECRET` | hooks の送信元を検証するための値。ほかのユーザーもログインするマシンでは、推測されにくい長い文字列を設定する |

## ファイルの場所

| 種類 | 場所 |
| --- | --- |
| プログラム | `~/.local/share/gasho/daemon/versions/<バージョン>/`、`~/.local/bin/gasho-daemon` |
| 登録情報 | `~/.config/gasho/daemon.json`（本人だけが読み取れる） |
| 追加したアカウント | `~/.config/gasho/accounts/`（本人だけが読み取れる） |
| 自動起動の設定（Linux） | `~/.config/systemd/user/gasho-daemon.service` |
| 自動起動の設定（macOS） | `~/Library/LaunchAgents/local.gasho.daemon.plist` |

## 配布ファイルを検証する

配布しているファイルが GitHub Actions でビルドされたものであることは、GitHub CLI で検証できます。

```sh
url=https://gasho.4rtofl.org/daemon/<バージョン>
curl -fsSLO "$url/gasho-daemon-linux-x64.tar.gz"
gh attestation verify \
  gasho-daemon-linux-x64.tar.gz -R 4rtofl/Gasho.Daemon
```
