<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# gasho-daemon

エージェントを動かすマシンに入れて、Claude Code や Codex などのセッションを起動するプログラムです。何台に入れてもよく、どのマシンのセッションも、同じアプリに並びます。

入れるマシンは、macOS（Apple シリコン）か Linux（x86_64）です。アプリの画面では、`gasho-daemon` を入れたマシンを「working server」と呼びます。

## 入れる

先に、[Gasho サーバー](hub-setup.md)で登録コードを出します（`gasho-hub pair`）。続けて、エージェントを動かすマシンで流します。

```sh
curl -fsSL https://gasho.4rtofl.org/daemon/install.sh |
  sh -s -- --server http://<Gasho サーバー>:7742 --code <登録コード>
```

登録が済むと、裏で動き始めます。マシンを起動し直したあとは、ログインすると自動で始まります。

- アプリに出る名前は、ホスト名になります。`--name <名前>` で変えられます
- Linux では、`loginctl enable-linger` を一度流しておきます。ログアウトしているあいだも動きます
- 登録コードを付けずに流すと、`gasho-daemon` のコマンドだけが入ります。あとで `gasho-daemon register --server <URL> --code <登録コード>` を流すと、登録して動き始めます
- `http://` を使ってよい場面は、「[外からもつなぐ](hub-setup.md#外からもつなぐ)」にまとめています。公の IP アドレスへの `http://` では、`--allow-http` を付けないと登録できません

## 足りないものを確かめる

入れ終わったときと、`gasho-daemon doctor` を流したときに、要るものがそろっているかの一覧が出ます。

| 印 | 意味 |
| --- | --- |
| `✓` | そろっている |
| `!` | 無くても動くが、書いてある機能が使えない |
| `✗` | 直さないと、書いてあるものが動かない |

| 要るもの | 何に使うか |
| --- | --- |
| [Claude Code](https://code.claude.com/docs/ja/overview) | エージェントと、会話の見出し。先に `claude` を起動して、ログインしておきます。無くても、Codex のセッションは起動できます。見出しは付かず、この行に `✗` が出続けます |
| `git` | ブランチグラフ、worktree の一覧 |
| [GitHub CLI](https://cli.github.com/)（`gh`） | GitHub からの clone、[自動処理](automations.md)、GitHub のプラグイン |
| Node.js 24 以上 | プラグインの、このマシンで動く部分 |
| hooks | 通知と、権限の確認・計画の承認への回答（次の「[確認と通知をアプリで受ける](#確認と通知をアプリで受ける)」） |

Codex・Antigravity・Qwen Code は、使うものだけを、それぞれの手順で入れてログインしておきます。使える機能の違いは、「[エージェントとアカウント](https://gasho.app/agents/)」のページにあります。

## 確認と通知をアプリで受ける

Claude Code の権限の確認と計画の承認にアプリから答え、回答が終わったことや確認待ちを通知で受け取るには、Claude Code の hooks に Gasho の行を足します。1 台につき 1 回だけ流します。

```sh
gasho-daemon hooks install
```

- `~/.claude/settings.json` に足します。前のファイルは、写しを残します
- 足す中身は、`gasho-daemon hooks print` で先に見られます
- 動いているセッションにも、数秒で反映されます
- 質問への回答は、hooks が無くてもアプリからできます
- Codex・Antigravity・Qwen Code の通知と確認は、hooks を足さなくてもアプリに届きます
- ターミナルで起動した `claude` の会話は、通知されません。確認は、いままでどおりターミナルに出ます。指示と回答のはじめの 300 文字は、Gasho サーバーの操作の記録に 7 日残ります
- `gasho-daemon` が止まっているあいだも、Claude Code はふだんどおり動きます

## アカウントを足す

Claude Code・Codex・Antigravity は、そのマシンでログインしているアカウントで動きます。別のアカウントは、アプリの「アカウント」で足します。使い分け方は、「[アカウントを使い分ける](usage.md#アカウントを使い分ける)」にあります。

- ログインは、それぞれの公式のコマンドが行います。認証情報は、そのコマンドがマシンの中に保存します。`gasho-daemon` は、読むことも、送ることもしません
- Gasho サーバーに送るのは、メールアドレス・プラン・ログインしているかどうかです
- API 接続のキーは、そのマシンの、本人だけが読めるファイルに置きます。アプリから足すと Gasho サーバーを通りますが、Gasho サーバーは保存しません

## 更新する

自動では更新しません。新しい版が出ると、アプリの「端末」の画面に出ます。「すべて更新」を押すか、そのマシンの右の「…」から更新します。ターミナルからもできます。

```sh
# 最新の版にする
gasho-daemon update
# 版を決める。前の版に戻すときも使う
gasho-daemon update <版>
```

- Claude Code のセッションは止まりません。動かしているのは、`gasho-daemon` とは別のプログラムです
- Antigravity と Qwen Code のセッションは、作業中なら止まります。Codex も止まることがあります。どれも、次の指示で続きから始まります
- 計画の承認を待っていれば、先に答えます。起動し直したあとは、アプリから答えられません
- 送るのを待っている指示があれば、送り終えてから切り替えます。5 分たっても残っているときは、更新をやめます
- 新しい版が起動しなければ、自動で前の版に戻ります

## 設定

`~/.config/gasho/daemon.env` に、1 行に 1 つ、`名前=値` の形で書きます。書いたら、ふだん `claude` を使うターミナルで `gasho-daemon service install` を流して、起動し直します。Claude Code の作業は続きます。ほかのエージェントは作業中だと止まることがあり、待っている計画の承認にはアプリから答えられなくなるので、どちらも済ませてから流します。

| 名前 | 決めること |
| --- | --- |
| `GASHO_CLAUDE_BIN`・`GASHO_CODEX_BIN`・`GASHO_AGY_BIN`・`GASHO_QWEN_BIN` | それぞれのエージェントのコマンドの場所。PATH に無いときに書く |
| `GASHO_GH_BIN` | `gh` の場所 |
| `GASHO_HIBERNATE_AFTER_MINUTES` | 使っていないセッションを休止するまでの分（90） |
| `GASHO_HIBERNATE` | `off` で、休止しない |
| `GASHO_PLUGINS` | `none` で、このマシンではプラグインを動かさない |
| `GASHO_HOOK_PORT` | hooks を受けるポート（7741）。同じマシンの中からだけつながる。変えたら、`gasho-daemon hooks install` を流し直す |
| `GASHO_HOOK_SECRET` | hooks の送り手を確かめる値。ほかの人もログインするマシンでは、長いでたらめな文字を書く |

## 動かないとき

`gasho-daemon doctor` を流します。`✗` の行が原因で、直し方はその下に出ます。登録の直し方に出る URL のポートは、7740 でなく 7742 にして流します。ログは、Linux では `journalctl --user -u gasho-daemon -n 100`、macOS では `~/Library/Logs/gasho-daemon.log` です。

出た文ごとの直し方は、「[うまく動かないとき](troubleshooting.md)」にあります。

## ファイルの場所

| もの | 場所 |
| --- | --- |
| プログラム | `~/.local/share/gasho/daemon/versions/<版>/`、`~/.local/bin/gasho-daemon` |
| 登録 | `~/.config/gasho/daemon.json`。本人だけが読める |
| 足したアカウント | `~/.config/gasho/accounts/`。本人だけが読める |
| 常駐の設定（Linux） | `~/.config/systemd/user/gasho-daemon.service` |
| 常駐の設定（macOS） | `~/Library/LaunchAgents/local.gasho.daemon.plist` |

配っているファイルが GitHub Actions で作られたことは、GitHub CLI で確かめられます。

```sh
url=https://gasho.4rtofl.org/daemon/<版>
curl -fsSLO "$url/gasho-daemon-linux-x64.tar.gz"
gh attestation verify \
  gasho-daemon-linux-x64.tar.gz -R 4rtofl/Gasho.Daemon
```

プラグインの SDK を GitHub Packages から入れる設定は、「[SDK を入れる](plugins.md#1-sdk-を入れる)」にあります。
