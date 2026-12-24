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

- ほかのマシンからつなぐときは、ファイアウォールで 7742 を通します。ブラウザーでも開くなら、7740 も通します
- Linux では、`loginctl enable-linger` を一度流しておきます。ログアウトしているあいだも動きます
- プラグインを使うときは、このマシンにも [GitHub CLI](https://cli.github.com/) を入れて、`gh auth login` をしておきます

## アプリとマシンを登録する

登録コードを出します。10 分のあいだ、1 回だけ使えます。

```sh
gasho-hub pair
```

- **アプリ**：初めに出る「この端末を登録する」に、登録コードを入れます。Gasho サーバーが別のマシンなら、「接続先サーバー」の「変更」を押して、`http://<Gasho サーバー>:7742` も入れます
- **エージェントを動かすマシン**：[gasho-daemon を入れるコマンド](daemon-setup.md#入れる)の `--code` に渡します

登録したあとのアプリからも、「端末」の画面の「＋」で出せます。登録を取り消すと、その端末は 30 秒以内に切れます。

```sh
gasho-hub devices        # 登録したものの一覧
gasho-hub revoke <ID>    # 取り消す
```

## 外からもつなぐ

アプリと `gasho-daemon` は、Gasho サーバーの URL でつなぎます。どこからつなぐかで、URL と、しておくことが変わります。

| つなぐ所 | 入れる URL | しておくこと |
| --- | --- | --- |
| Gasho サーバーと同じマシン | `http://127.0.0.1:7742` | なし |
| 自宅などの、信頼できる LAN の中 | `http://<LAN のアドレス>:7742` | なし |
| 外から、または VPS へ、Tailscale で | `http://<Tailscale のアドレス>:7742` | [Tailscale でつなぐ](#tailscale-でつなぐ) |
| 外から、HTTPS で | `https://<自分の名前>:8443` | [HTTPS でつなぐ](#https-でつなぐ) |

`http://` の通信は暗号化されません（Tailscale の中では、Tailscale が暗号化します）。ノート PC のように持ち出すパソコンは、Tailscale か HTTPS の URL に変えておきます。家の中でも外でも、同じ URL でつながります。

### Tailscale でつなぐ

はじめは、LAN からの接続だけを受けます。Tailscale からの接続も受けるようにします。VPS のように LAN の外にあるマシンでは、Gasho サーバーを入れる前に 1 と 2 を済ませておくと、アプリをはじめから Tailscale のアドレスで登録できます。

1. Gasho サーバーのマシンと、外で使うパソコンの両方に [Tailscale](https://tailscale.com/download) を入れて、同じアカウントでログインする
2. Gasho サーバーのマシンで次を流して、`hub.env` と `web.env` の両方に `GASHO_ALLOW_NETS` の行を足す。もうその行があれば、ファイルを開いて直す

   ```sh
   mkdir -p ~/.config/gasho
   echo 'GASHO_ALLOW_NETS=lan,tailscale' |
     tee -a ~/.config/gasho/hub.env ~/.config/gasho/web.env
   ```

3. 同じマシンで、Gasho サーバーを起動し直し、Tailscale のアドレスを出す

   ```sh
   gasho-hub service install
   gasho-web service install
   tailscale ip -4
   ```

4. 外で使うパソコンを、スマートフォンのテザリングなど、別の回線につなぐ。アプリを一度終わらせて開き直すと、つながらないので、「サーバー URL」の欄が出る
5. `http://<出たアドレス>:7742` に書き換えて、「再接続」を押す

登録はそのまま残ります。これから登録するアプリでは、登録の画面の「接続先サーバー」の「変更」で、同じ URL を入れます。LAN の中にある `gasho-daemon` は、変えなくてかまいません。

### HTTPS でつなぐ

`https://` を受けるプロキシを、Gasho サーバーと同じマシンで動かします。例では、[Tailscale Serve](https://tailscale.com/docs/features/tailscale-serve) などで `gasho.example.ts.net` という名前を使います。

1. プロキシに、`https://gasho.example.ts.net` を 7740 へ、`https://gasho.example.ts.net:8443` を 7742 へ渡させる
2. Gasho サーバーのマシンの 2 つのファイルに、次のように書く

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

3. `gasho-hub service install` と `gasho-web service install` を流して、起動し直す
4. アプリと `gasho-daemon` の URL を、`https://gasho.example.ts.net:8443` にする（[URL を変えたとき](#url-を変えたとき)）

気を付けること：

- この設定にすると、`http://` でつなげるのは、Gasho サーバーと同じマシンだけになります
- プロキシを通る接続は、`GASHO_ALLOW_NETS` では絞れません。つないでよい相手は、プロキシの側で絞ります

### URL を変えたとき

同じホストのままでポートを変えたときと、`http://` を `https://` に変えたときは、登録したマシンとアプリが新しい URL を自分で見つけます。

ホストの名前やアドレスを変えたときは、次のようにします。

- **アプリ**：つながらなくなったら、アプリを一度終わらせて開き直します。「サーバー URL」の欄が出るので、新しい URL に変えて、「再接続」を押します。登録は残ります
- **エージェントを動かすマシン**：Gasho サーバーと同じマシンは、`http://127.0.0.1:7742` のままで動きます。ほかのマシンは登録し直します。Gasho サーバーで `gasho-hub pair` を流してコードを出し、そのマシンで次を流します

```sh
gasho-daemon register --server <新しい URL> --code <登録コード>
```

流すと、`gasho-daemon` が起動し直します。Claude Code の作業は続き、作業中の Codex・Antigravity・Qwen Code は止まるので、終わってから流します。マシンの前の登録は一覧に残るので、`gasho-hub revoke <ID>` で取り消します。

## 別のマシンに移す

ノート PC で始めて、あとから、いつも動くマシンに Gasho サーバーを置くときの手順です。

1. 新しいマシンに [Gasho サーバーを入れる](#入れる)
2. 前のマシンで、[Gasho サーバーを止める](uninstall.md#3-gasho-サーバーを外す)。行うのは、リンク先の 3 だけです。その下の「4. ファイルを消す」まで行うと、そのマシンの `gasho-daemon` の登録、足したアカウントのログイン、登録したリポジトリ、自動処理も消えます
3. 新しいマシンで `gasho-hub pair` を流して、コードを出す。アプリを一度終わらせて開き直すと、「Gasho サーバーにつながりません」と出る。「登録し直す」を押し、「接続先サーバー」の「変更」で `http://<新しいマシン>:7742` を入れて、コードで登録する
4. エージェントを動かすマシンごとに、新しいコードを出して登録し直す。`gasho-daemon` が起動し直し、Claude Code の作業は続く。作業中の Codex・Antigravity・Qwen Code は止まるので、終わってから流す

   ```sh
   gasho-daemon register --server http://<新しいマシン>:7742 \
     --code <登録コード>
   ```

セッション・登録したリポジトリ・自動処理は、エージェントを動かすマシンにあるので、そのまま出ます。次のものは Gasho サーバーにあるので、引き継ぎません。

- プラグインと、そのデータ
- worktree に付けた名前と見出し、通知の一覧
- アプリの「設定」で、[「すべて」の端末で変わるもの](usage.md#設定を変える)
- `hub.env` と `web.env` に書いた設定。新しいマシンに書き直します
- ブラウザーと、Gasho Senju を入れたパソコンの登録。新しいコードで登録し直します

## 更新する

自動では更新しません。新しい版が出ると、アプリの「端末」の画面に出ます。「すべて更新」を押すか、Gasho サーバーの右の「…」から更新します。

- Gasho サーバーを更新しても、セッションは止まりません。起動し直す数秒のあいだだけ、アプリの接続が切れます
- 「すべて更新」では、`gasho-daemon` も更新します。Claude Code のほかのエージェントは、[作業中だと止まることがあります](daemon-setup.md#更新する)
- 新しい版が起動しなければ、自動で前の版に戻ります。新しい版で動き始めたあとも、同じ「…」から前の版に戻せます
- データベースは、更新の前に写しを残します

## 設定

`~/.config/gasho/hub.env` と `~/.config/gasho/web.env` に、1 行に 1 つ、`名前=値` の形で書きます。書いたら、`gasho-hub service install` か `gasho-web service install` で起動し直します。

| 名前 | 書くファイル | 決めること |
| --- | --- | --- |
| `GASHO_HUB_PORT` | `hub.env` | `gasho-hub` のポート。はじめは 7742 |
| `GASHO_HUB_HOST` | `hub.env` | `gasho-hub` が受けるアドレス。はじめは `0.0.0.0`（すべて） |
| `GASHO_HUB_ALLOW_ORIGINS` | `hub.env` | ブラウザーで開く Gasho を、別の名前やポートで出すときの URL |
| `GASHO_PLUGIN_REPO` | `hub.env` | [プラグインの一覧](plugins.md#使う配る)を取るリポジトリ |
| `GASHO_WEB_PORT` | 両方 | `gasho-web` のポート。はじめは 7740 |
| `GASHO_WEB_HOST` | `web.env` | `gasho-web` が受けるアドレス。はじめは `0.0.0.0`（すべて） |
| `GASHO_HUB_URL` | `web.env` | ブラウザーから見た `gasho-hub` の URL。ポートを変えたときと、プロキシを使うとき |
| `GASHO_ALLOW_NETS` | 両方 | つないでよい相手。はじめは `lan` だけで、同じマシンと、`192.168.…`・`10.…`・`172.16.…`〜`172.31.…` のような、社内や家の中のアドレスを指す。`tailscale` や、`203.0.113.0/24` のようなアドレスの範囲を、`,` で並べて足す |

## 動かないとき

ログを見ます。Linux では `journalctl --user -u gasho-hub -n 100`、macOS では `~/Library/Logs/gasho-hub.log` です。

アプリがつながらないときと、入れたのに始まらないときの直し方は、「[うまく動かないとき](troubleshooting.md#アプリがつながらない)」にあります。

## ファイルの場所

| もの | 場所 |
| --- | --- |
| プログラム | `~/.local/share/gasho/hub/versions/<版>/`、`~/.local/bin/gasho-hub` |
| データベース（登録・通知・操作の記録・設定など） | `~/.local/share/gasho/hub.db` |
| 常駐の設定（Linux） | `~/.config/systemd/user/gasho-hub.service` |
| 常駐の設定（macOS） | `~/Library/LaunchAgents/local.gasho.hub.plist` |

会話の記録のファイルは、エージェントを動かすマシンにあります。
