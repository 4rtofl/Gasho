<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# gasho-daemon

エージェントを実行するマシンにインストールするプログラムで、Claude Code や Codex などのセッションを起動します。複数のマシンにインストールしても、すべてのセッションを同じアプリで操作できます。

対応しているのは、macOS（Apple シリコン）と Linux（x86_64）です。アプリの画面では、`gasho-daemon` をインストールしたマシンは「working server」と表示されます。

## インストールする

先に、[Gasho サーバー](hub-setup.md)で登録コードを発行しておきます（`gasho-hub pair`）。続けて、エージェントを実行するマシンで次のコマンドを実行します。

```sh
curl -fsSL https://gasho.4rtofl.org/daemon/install.sh |
  sh -s -- --server http://<Gasho サーバー>:7742 --code <登録コード>
```

登録が完了すると、バックグラウンドで起動します。マシンを再起動した後は、ログインすると自動で起動します。

- アプリにはホスト名が表示されます。表示名は `--name <名前>` で変更できます
- Linux では `loginctl enable-linger` を一度実行しておくと、ログアウト中も動作を続けます
- 登録コードを指定しない場合は、`gasho-daemon` のコマンドだけがインストールされます。後から `gasho-daemon register --server <URL> --code <登録コード>` を実行すると、登録して起動します
- `http://` を使用できる条件は、「[接続に使用する URL](hub-setup.md#接続に使用する-url)」をご覧ください。グローバル IP アドレスに `http://` で接続する場合は、`--allow-http` を付けないと登録できません

## セットアップを確認する

インストールの完了時と `gasho-daemon doctor` の実行時に、必要なものがそろっているかどうかが一覧で表示されます。

| 記号 | 意味 |
| --- | --- |
| `✓` | 問題なし |
| `!` | 記載された機能を使えない状態。使わない機能であれば、対応は不要（`! daemon` の場合は、起動が必要） |
| `✗` | 解決が必要 |

| 必要なもの | 用途 |
| --- | --- |
| [Claude Code](https://code.claude.com/docs/ja/overview) | エージェントの実行と、会話の見出しの作成。`claude` を起動して、ログインを済ませておく。Codex のセッションは Claude Code がなくても起動できるが、見出しは付かず、この項目は `✗` のままになる |
| `git` | ブランチグラフ、worktree の一覧 |
| [GitHub CLI](https://cli.github.com/)（`gh`） | GitHub からの clone、[自動処理](automations.md)、GitHub 関連のプラグイン |
| Node.js 24 以上 | プラグインのうち、このマシンで動作する部分 |
| hooks | 通知と、権限の確認・計画の承認への回答（「[確認と通知をアプリで受け取る](#確認と通知をアプリで受け取る)」を参照） |

Codex・Antigravity・Qwen Code は、使うものだけをそれぞれの手順でインストールし、ログインしておきます。対応機能の違いは、[エージェントとアカウント](https://gasho.app/agents/)のページをご覧ください。

## 確認と通知をアプリで受け取る

Claude Code の hooks に Gasho の設定を追加すると、権限の確認と計画の承認にアプリから回答できます。作業の完了や確認待ちの通知も届くようになります。次のコマンドを、マシンごとに 1 回だけ実行してください。

```sh
gasho-daemon hooks install
```

- `~/.claude/settings.json` に設定が追加されます。変更前のファイルはバックアップされます
- 追加される内容は、`gasho-daemon hooks print` で事前に確認できます
- 実行中のセッションにも、数秒で反映されます
- 質問には、このコマンドを実行しなくてもアプリから回答できます
- Codex・Antigravity・Qwen Code の通知と確認は、hooks を設定しなくてもアプリに届きます
- ターミナルで起動した `claude` の会話は通知の対象外です。確認はこれまでどおりターミナルに表示されます。ただし、指示と回答の先頭 300 文字は、Gasho サーバーの操作の記録に 7 日間保存されます
- `gasho-daemon` が停止している間も、Claude Code は通常どおり動作します

## アカウントを追加する

Claude Code・Codex・Antigravity は、マシンでログインしているアカウントで動作します。別のアカウントを使う場合は、アプリの「アカウント」から追加します。切り替え方は、「[アカウントを使い分ける](usage.md#アカウントを使い分ける)」をご覧ください。

- ログインには、各エージェントの公式コマンドを使用します。認証情報はそのコマンドがマシン内に保存し、`gasho-daemon` が読み取ったり送信したりすることはありません
- アカウントについて Gasho サーバーに送信されるのは、メールアドレス・プラン・ログインの状態だけです
- API 接続（Anthropic 互換の API を提供するサーバーへの接続）のキーは、本人だけが読み取れるファイルとしてマシンに保存されます。アプリから追加した場合は Gasho サーバーを経由しますが、Gasho サーバーには保存されません

## 更新する

自動更新はありません。新しいバージョンが公開されると、アプリの「端末」画面に表示されます。「すべて更新」を押すか、マシンの右の「…」から更新してください。ターミナルからも更新できます。

```sh
# 最新バージョンに更新する
gasho-daemon update
# バージョンを指定する。以前のバージョンに戻す場合にも使用する
gasho-daemon update <バージョン>
```

- Claude Code のセッションは停止しません。`gasho-daemon` とは別のプログラムで動作しているためです
- Antigravity と Qwen Code のセッションは、作業中の場合に停止します。Codex も停止することがあります。いずれも、次の指示で続きから再開します
- 承認待ちの計画がある場合は、先に回答してください。再起動した後は、アプリから回答できなくなります
- 送信待ちの指示がある場合は、送信が終わってから更新されます。5 分経過しても残っている場合は、更新が中止されます
- 新しいバージョンが起動しない場合は、自動で以前のバージョンに戻ります

## 設定

`~/.config/gasho/daemon.env` に、`名前=値` の形式で 1 行に 1 つずつ記述します。変更した後は、普段 `claude` を使うターミナルで `gasho-daemon service install` を実行してください。`gasho-daemon` が再起動し、設定が反映されます。

Claude Code の作業は継続しますが、ほかのエージェントは作業の途中で停止することがあり、承認待ちの計画にはアプリから回答できなくなります。ほかのエージェントの作業と、計画への回答を済ませてから実行してください。

| 名前 | 内容 |
| --- | --- |
| `GASHO_CLAUDE_BIN`・`GASHO_CODEX_BIN`・`GASHO_AGY_BIN`・`GASHO_QWEN_BIN` | 各エージェントのコマンドの場所。PATH に含まれていない場合に設定する |
| `GASHO_GH_BIN` | `gh` の場所 |
| `GASHO_HIBERNATE_AFTER_MINUTES` | 使用していないセッションを休止するまでの時間（分）。初期値は 90 |
| `GASHO_HIBERNATE` | `off` にすると、休止しない |
| `GASHO_PLUGINS` | `none` にすると、このマシンではプラグインを実行しない |
| `GASHO_HOOK_PORT` | hooks を受け付けるポート。初期値は 7741 で、同じマシンからのみ接続できる。変更した場合は、`gasho-daemon hooks install` を再度実行する |
| `GASHO_HOOK_SECRET` | hooks の送信元を検証するための値。ほかのユーザーもログインするマシンでは、推測されにくい長い文字列を設定する |

## 正常に動作しない場合

`gasho-daemon doctor` を実行し、`✗` の項目を確認します。対処法は、その下に表示されます。「登録」の対処法に表示されるコマンドは、URL のポートを 7740 から 7742 に変更して実行してください。ログは、Linux では `journalctl --user -u gasho-daemon -n 100`、macOS では `~/Library/Logs/gasho-daemon.log` で確認できます。

エラーメッセージごとの対処法は、[トラブルシューティング](troubleshooting.md)をご覧ください。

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
