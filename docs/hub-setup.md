<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Gasho サーバー

各マシンのセッションをまとめて、アプリに渡すプログラムです。自分のマシンのうち、いつも動いている 1 台に入れます。

入れるマシンは、macOS（Apple シリコン）か Linux（x86_64）です。エージェントを動かすマシンと同じでも、別でもかまいません。

## 入れる

Gasho サーバーにするマシンで流します。もう入っているマシンで流すと、最新の版に上がります。

```sh
curl -fsSL https://gasho.4rtofl.org/hub/install.sh | sh
```

次の 2 つが入り、裏で動き始めます。マシンを起動し直したあとは、ログインすると自動で始まります。

| 名前 | ポート | すること |
| --- | --- | --- |
| `gasho-hub` | 7742 | アプリと `gasho-daemon` がつながる |
| `gasho-web` | 7740 | ブラウザーで開く Gasho の画面を配る |

- ほかのマシンからつなぐときは、ファイアウォールで両方のポートを通します
- Linux では、`loginctl enable-linger <ユーザー>` を一度流しておきます。ログインしていないあいだも動きます
- プラグインを使うときは、このマシンにも [GitHub CLI](https://cli.github.com/) を入れて、`gh auth login` をしておきます

## アプリとマシンを登録する

登録コードを出します。10 分のあいだ、1 回だけ使えます。

```sh
gasho-hub pair
```

- **アプリ**：初めに出る「この端末を登録する」に、`http://<Gasho サーバー>:7742` と登録コードを入れます
- **エージェントを動かすマシン**：[gasho-daemon を入れるコマンド](daemon-setup.md#入れる)の `--code` に渡します

登録したあとのアプリからも、「端末」の画面の「コードを発行」で出せます。登録を取り消すと、その端末は 30 秒以内に切れます。

```sh
gasho-hub devices        # 登録したものの一覧
gasho-hub revoke <ID>    # 取り消す
```

## 外からもつなぐ

`http://` の通信は暗号化されません。`http://` で使ってよいのは、次の 3 つだけです。

- 同じマシンの中（`http://127.0.0.1:7742`）
- [Tailscale](https://tailscale.com/) のアドレス。通信は Tailscale が暗号化します
- 自宅の LAN のような、信頼できるネットワークの中

ノート PC のように持ち出す機械は、LAN の中で使うときも、Tailscale か HTTPS の URL で登録します。

### Tailscale でつなぐ

はじめは、LAN からの接続だけを受けます。Tailscale からも受けるには、Gasho サーバーのマシンの `~/.config/gasho/hub.env` と `~/.config/gasho/web.env` の両方に、次の行を書きます。

```ini
GASHO_ALLOW_NETS=lan,tailscale
```

書いたら、起動し直します。

```sh
gasho-hub service install
gasho-web service install
```

アプリと `gasho-daemon` には、`http://<Tailscale のアドレス>:7742` を入れます。

### HTTPS でつなぐ

[Tailscale Serve](https://tailscale.com/kb/1312/serve) などのプロキシを Gasho サーバーと同じマシンで動かし、`https://` を受けさせます。たとえば、`https://gasho.example.ts.net` を 7740 へ、`https://gasho.example.ts.net:8443` を 7742 へ渡すときは、次のように書きます。

```ini
# ~/.config/gasho/hub.env
GASHO_HUB_HOST=127.0.0.1
GASHO_HUB_ALLOW_ORIGINS=https://gasho.example.ts.net
```

```ini
# ~/.config/gasho/web.env
GASHO_WEB_HOST=127.0.0.1
GASHO_HUB_URL=https://gasho.example.ts.net:8443
```

書いたら、Tailscale のときと同じ 2 つのコマンドで起動し直します。アプリと `gasho-daemon` には、`https://gasho.example.ts.net:8443` を入れます。

- `http://` では、ほかのマシンからつながらなくなります。`http://` で登録していた機械は、新しい URL で登録し直します
- プロキシを通る接続は、`GASHO_ALLOW_NETS` では絞れません。つないでよい相手は、プロキシの側で絞ります

### URL を変えたとき

同じホストのままでポートを変えたときと、`http://` を `https://` に変えたときは、登録した機械が新しい URL を自分で見つけます。

ホストの名前やアドレスを変えたときは、それぞれの機械で登録し直します。`gasho-daemon` は、Gasho サーバーで `gasho-hub pair` を流してコードを出し、登録し直すマシンで次を流します。

```sh
gasho-daemon register --server <新しい URL> --code <登録コード>
```

前の登録は一覧に残るので、`gasho-hub revoke <ID>` で取り消します。

## 更新する

自動では更新しません。新しい版が出ると、アプリの「端末」の画面に出ます。「すべて更新」を押すか、Gasho サーバーの右の「…」から更新します。

- セッションは止まりません。Gasho サーバーを起動し直す数秒のあいだだけ、アプリの接続が切れます
- 新しい版が起動しなければ、自動で前の版に戻ります。新しい版で動き始めたあとも、同じ「…」から前の版に戻せます
- データベースは、更新の前に写しを残します

## 設定

`~/.config/gasho/hub.env` と `~/.config/gasho/web.env` に、1 行に 1 つ、`名前=値` の形で書きます。書いたら、`gasho-hub service install` か `gasho-web service install` で起動し直します。

| 名前 | 書くファイル | 決めること |
| --- | --- | --- |
| `GASHO_HUB_PORT` | `hub.env` | `gasho-hub` のポート（7742） |
| `GASHO_HUB_HOST` | `hub.env` | `gasho-hub` が受けるアドレス（`0.0.0.0`。すべて） |
| `GASHO_HUB_ALLOW_ORIGINS` | `hub.env` | ブラウザーで開く Gasho を、別の名前やポートで出すときの URL |
| `GASHO_PLUGIN_REPO` | `hub.env` | [プラグインの一覧](plugins.md#使う配る)を取るリポジトリ |
| `GASHO_WEB_PORT` | 両方 | `gasho-web` のポート（7740） |
| `GASHO_WEB_HOST` | `web.env` | `gasho-web` が受けるアドレス（`0.0.0.0`。すべて） |
| `GASHO_HUB_URL` | `web.env` | ブラウザーから見た `gasho-hub` の URL。ポートを変えたときと、プロキシを使うとき |
| `GASHO_ALLOW_NETS` | 両方 | つないでよい相手（`lan`）。`lan`・`tailscale`・`203.0.113.0/24` のようなアドレスの範囲を、`,` で並べる |

## 動かないとき

- **ログを見る**：Linux は `journalctl --user -u gasho-hub -n 100`、macOS は `~/Library/Logs/gasho-hub.log`
- **入れたのに始まらない**：7742 をほかのプログラムが使っていると、常駐を始めずに終わります。そのプログラムを止めて、画面に出たコマンドで始めます
- **アプリがつながらない**：同じマシンのブラウザーで `http://127.0.0.1:7740` が開くかを見ます。同じマシンで開いて、ほかのマシンからつながらないときは、ファイアウォールと `GASHO_ALLOW_NETS` を確かめます

## ファイルの場所

| もの | 場所 |
| --- | --- |
| プログラム | `~/.local/share/gasho/hub/versions/<版>/`、`~/.local/bin/gasho-hub` |
| データベース（登録・通知・操作の記録・設定など） | `~/.local/share/gasho/hub.db` |
| 常駐の設定（Linux） | `~/.config/systemd/user/gasho-hub.service` |
| 常駐の設定（macOS） | `~/Library/LaunchAgents/local.gasho.hub.plist` |

会話の記録のファイルは、エージェントを動かすマシンにあります。
