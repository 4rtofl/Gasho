<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Gasho サーバー

アプリと、エージェントを実行するマシンの間の通信を中継するプログラムです。自分のマシンのうち、常時稼働している 1 台にインストールします。

対応しているのは、macOS（Apple シリコン）と Linux（x86_64）です。エージェントを実行するマシンと同じでも、別でも構いません。

## インストールする

Gasho サーバーにするマシンで、次のコマンドを実行します。インストール先はホームフォルダーなので、`sudo` は不要です。インストール済みのマシンで実行すると、最新バージョンに更新されます。

```sh
curl -fsSL https://gasho.4rtofl.org/hub/install.sh | sh
```

次の 2 つがインストールされ、バックグラウンドで起動します。マシンを再起動した後は、ログインすると自動で起動します。

| 名前 | ポート | 役割 |
| --- | --- | --- |
| `gasho-hub` | 7742 | アプリと `gasho-daemon` からの接続を受け付ける |
| `gasho-web` | 7740 | ブラウザーで開く Gasho の画面を配信する |

- ほかのマシンから接続する場合は、ファイアウォールで 7742 番ポートを許可します。ブラウザーでも開く場合は、7740 番ポートも許可してください
- Linux では `loginctl enable-linger` を一度実行しておくと、ログアウト中も動作を続けます
- プラグインを使う場合は、このマシンにも [GitHub CLI](https://cli.github.com/) をインストールし、`gh auth login` を実行しておきます

### VPS にインストールする

VPS など、LAN の外にあるマシンでは、インストールする前に Tailscale を設定しておきます。最初から Tailscale のアドレスでアプリを登録できます。

1. そのマシンと手元のパソコンで、「[Tailscale で接続する](#tailscale-で接続する)」の手順 1 と 2 を済ませる
2. そのマシンで `tailscale ip -4` を実行し、Tailscale のアドレスを確認する
3. 手元のパソコンから、`ssh <ユーザー名>@<確認したアドレス>` で一度接続する
4. [インストーラー](https://gasho.app/download/#installer)の「＋」から、同じ `<ユーザー名>@<確認したアドレス>` を追加してインストールする

## アプリとマシンを登録する

次のコマンドで登録コードを発行します。コードは 10 分間有効で、1 回だけ使用できます。

```sh
gasho-hub pair
```

- **アプリ**：初回に表示される「この端末を登録する」画面で、登録コードを入力します。Gasho サーバーが別のマシンにある場合は、「接続先サーバー」の「変更」を押して `http://<Gasho サーバー>:7742` も入力します
- **ブラウザー**：`http://<Gasho サーバー>:7740`（Gasho サーバーのマシンで開く場合は `http://127.0.0.1:7740`）を開き、登録コードを入力します
- **エージェントを実行するマシン**：[gasho-daemon のインストールコマンド](daemon-setup.md#インストールする)の `--code` に指定します

登録コードは、登録済みのアプリの「端末」画面にある「＋」からも発行できます。登録を取り消すと、その端末の接続は 30 秒以内に切断されます。

登録した端末からは、すべてのセッションの会話を読み、指示やシェルのコマンドを送り、確認に回答し、ファイルを編集できます。ユーザーごとの権限は設定できません。push と PR の作成は、エージェントを実行するマシンで GitHub にログインしているアカウントで行われます。分けて使う場合は、Gasho サーバーとエージェントを実行するマシンを 1 人ずつ用意してください。

```sh
# 登録済みのアプリとマシンの一覧
gasho-hub devices
# 登録の取り消し
gasho-hub revoke <ID>
```

## 接続に使用する URL

アプリと `gasho-daemon` は、Gasho サーバーの URL を指定して接続します。URL と必要な設定は、接続元によって異なります。

| 接続元 | 指定する URL | 必要な設定 |
| --- | --- | --- |
| Gasho サーバーと同じマシン | `http://127.0.0.1:7742`（`http://localhost:7742` も同じ） | なし |
| 自宅など、信頼できる LAN 内 | `http://<LAN のアドレス>:7742` | なし |
| 外出先や VPS（Tailscale を使用） | `http://<Tailscale のアドレス>:7742` | [Tailscale で接続する](#tailscale-で接続する) |
| 外出先（HTTPS を使用） | `https://<自分のホスト名>:8443` | [HTTPS で接続する](#https-で接続する) |

`http://` の通信は暗号化されません（Tailscale 経由の場合は、Tailscale が暗号化します）。持ち運ぶノート PC では、Tailscale か HTTPS の URL を使用してください。自宅でも外出先でも、同じ URL で接続できます。

### Tailscale で接続する

初期設定では、LAN からの接続だけを受け付けます。次の手順で、Tailscale からの接続も許可します。これから VPS にインストールする場合は、先に「[VPS にインストールする](#vps-にインストールする)」をご覧ください。

1. Gasho サーバーのマシンと、外出先で使うパソコンの両方に [Tailscale](https://tailscale.com/download) をインストールし、同じアカウントでログインする
2. Gasho サーバーのマシンで次のコマンドを実行し、`hub.env` と `web.env` の両方に `GASHO_ALLOW_NETS` の行を追加する。すでに行がある場合は、ファイルを開いて編集する

   ```sh
   mkdir -p ~/.config/gasho
   echo 'GASHO_ALLOW_NETS=lan,tailscale' |
     tee -a ~/.config/gasho/hub.env ~/.config/gasho/web.env
   ```

3. 同じマシンで Gasho サーバーを再起動し、Tailscale のアドレスを確認する

   ```sh
   gasho-hub service install
   gasho-web service install
   tailscale ip -4
   ```

4. 外出先で使うパソコンを、スマートフォンのテザリングなど別の回線に接続し、アプリを一度終了して開き直す。「サーバー URL」の入力欄は、接続できないときだけ表示される
5. 「サーバー URL」を `http://<確認したアドレス>:7742` に変更し、「再接続」を押す

登録済みの情報はそのまま使えます。新しくアプリを登録する場合は、登録画面の「接続先サーバー」の「変更」で同じ URL を入力します。LAN 内にある `gasho-daemon` の設定は、変更不要です。

### HTTPS で接続する

Gasho サーバーと同じマシンで、HTTPS の接続を受け付けるプロキシを動作させます。プロキシには、[Tailscale Serve](https://tailscale.com/docs/features/tailscale-serve) などを使用できます。以下は、ホスト名が `gasho.example.ts.net` の場合の例です。

1. プロキシで、`https://gasho.example.ts.net` を 7740 番ポートに、`https://gasho.example.ts.net:8443` を 7742 番ポートに転送する
2. Gasho サーバーのマシンにある 2 つのファイルに、次のように記述する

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

3. `gasho-hub service install` と `gasho-web service install` を実行して再起動する
4. アプリと `gasho-daemon` の URL を `https://gasho.example.ts.net:8443` に変更する（[手順](#url-を変更した場合)）

次の点に注意してください。

- この設定にすると、`http://` で接続できるのは Gasho サーバーと同じマシンだけになります
- プロキシ経由の接続には、`GASHO_ALLOW_NETS` の制限が適用されません。接続元の制限は、プロキシ側で設定してください

### URL を変更した場合

ホスト名・アドレス・ポートを変更したときや、`http://` から `https://` に切り替えたときは、次の対応が必要です。

- **アプリ**：接続できなくなったら、アプリを一度終了して開き直します。表示された「サーバー URL」の入力欄に新しい URL を入力し、「再接続」を押します。登録し直す必要はありません
- **エージェントを実行するマシン**：Gasho サーバーと同じマシンは、ポートを変更していなければ `http://127.0.0.1:7742` のまま動作します。ほかのマシンは登録し直す必要があります。Gasho サーバーで `gasho-hub pair` を実行してコードを発行し、対象のマシンで次のコマンドを実行します

```sh
gasho-daemon register --server <新しい URL> --code <登録コード>
```

実行すると、`gasho-daemon` が再起動します。Claude Code の作業は継続しますが、ほかのエージェントは作業の途中で停止することがあり、承認待ちの計画にはアプリから回答できなくなります。ほかのエージェントの作業と、計画への回答を済ませてから実行してください。

登録し直したマシンは、新しいマシンとして一覧に表示されます。worktree に付けた名前と、サイドバーの見出しは、設定し直してください。以前の登録も一覧に残るため、`gasho-hub revoke <ID>` で取り消します。

## 別のマシンに移行する

ノート PC で使い始めた後に、Gasho サーバーを常時稼働のマシンに移す場合などの手順です。

1. 新しいマシンに [Gasho サーバーをインストールする](#インストールする)
2. 以前のマシンで [Gasho サーバーを停止する](uninstall.md#3-gasho-サーバーを停止する)。実行するのはリンク先の手順 3 だけで、手順 4 の「ファイルを削除する」は実行しない（そのマシンの `gasho-daemon` の登録、追加したアカウントのログイン、登録したリポジトリ、自動処理も削除されるため）
3. 新しいマシンで `gasho-hub pair` を実行し、登録コードを発行する。アプリを一度終了して開き直すと「Gasho サーバーにつながりません」と表示されるので、「登録し直す」を押す。「接続先サーバー」の「変更」で `http://<新しいマシン>:7742` を入力し、発行したコードで登録する
4. エージェントを実行するマシンごとに、新しいコードを発行して登録し直す。`gasho-daemon` が再起動するため、Claude Code 以外のエージェントの作業と承認待ちの計画は、先に済ませておく（Claude Code の作業は継続する）

   ```sh
   gasho-daemon register --server http://<新しいマシン>:7742 \
     --code <登録コード>
   ```

セッション・登録したリポジトリ・自動処理は、エージェントを実行するマシンに保存されているため、移行後もそのまま使えます。次のデータは Gasho サーバーに保存されているため、引き継がれません。

- プラグインとそのデータ
- worktree に付けた名前、サイドバーの見出し、通知の一覧
- アプリの設定のうち、[すべての端末に反映されるもの](usage.md#設定を変更する)
- `hub.env` と `web.env` の設定。新しいマシンで設定し直します
- ブラウザーと、Gasho Senju をインストールしたパソコンの登録。新しいコードで登録し直します

## 更新する

自動更新はありません。新しいバージョンが公開されると、アプリの「端末」画面に表示されます。「すべて更新」を押すか、Gasho サーバーの右の「…」から更新してください。

- Gasho サーバーを更新しても、セッションは停止しません。再起動する数秒の間だけ、アプリの接続が切れます
- 「すべて更新」では、`gasho-daemon` も更新されます。Claude Code 以外のエージェントは、[作業中の場合に停止することがあります](daemon-setup.md#更新する)
- 新しいバージョンが起動しない場合は、自動で以前のバージョンに戻ります。起動した後も、同じ「…」から以前のバージョンに戻せます
- 更新の前に、データベースのバックアップが自動で作成されます

## 設定

`~/.config/gasho/hub.env` と `~/.config/gasho/web.env` に、`名前=値` の形式で 1 行に 1 つずつ記述します。変更した後は、再起動が必要です。`hub.env` を変更した場合は `gasho-hub service install`、`web.env` を変更した場合は `gasho-web service install` を実行してください。

| 名前 | 記述するファイル | 内容 |
| --- | --- | --- |
| `GASHO_HUB_PORT` | `hub.env` | `gasho-hub` のポート。初期値は 7742 |
| `GASHO_HUB_HOST` | `hub.env` | `gasho-hub` が接続を受け付けるアドレス。初期値は `0.0.0.0`（すべて） |
| `GASHO_HUB_ALLOW_ORIGINS` | `hub.env` | ブラウザーで開く Gasho を別のホスト名やポートで公開する場合の URL |
| `GASHO_PLUGIN_REPO` | `hub.env` | [プラグインの一覧](plugins.md#作成したプラグインを使う配布する)を取得するリポジトリ |
| `GASHO_WEB_PORT` | 両方 | `gasho-web` のポート。初期値は 7740 |
| `GASHO_WEB_HOST` | `web.env` | `gasho-web` が接続を受け付けるアドレス。初期値は `0.0.0.0`（すべて） |
| `GASHO_HUB_URL` | `web.env` | ブラウザーから見た `gasho-hub` の URL。ポートを変更した場合や、プロキシを使う場合に設定する |
| `GASHO_ALLOW_NETS` | 両方 | 接続を許可するネットワーク。初期値の `lan` は、同じマシンと、`192.168.…`・`10.…`・`172.16.…`〜`172.31.…` などのプライベートアドレスを指す。`tailscale` や、`203.0.113.0/24` のようなアドレスの範囲を `,` で区切って追加できる |

## 正常に動作しない場合

ログを確認します。Linux では `journalctl --user -u gasho-hub -n 100`、macOS では `~/Library/Logs/gasho-hub.log` です。

アプリが接続できない場合や、インストール後に起動しない場合の対処法は、[トラブルシューティング](troubleshooting.md#アプリが接続できない)をご覧ください。

## ファイルの場所

| 種類 | 場所 |
| --- | --- |
| プログラム | `~/.local/share/gasho/hub/versions/<バージョン>/`、`~/.local/bin/gasho-hub` |
| データベース（登録・通知・操作の記録・設定など） | `~/.local/share/gasho/hub.db` |
| 自動起動の設定（Linux） | `~/.config/systemd/user/gasho-hub.service` |
| 自動起動の設定（macOS） | `~/Library/LaunchAgents/local.gasho.hub.plist` |

会話の記録は、エージェントを実行するマシンに保存されています。
