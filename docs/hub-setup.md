<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Gasho サーバー

アプリとエージェントを実行するマシンの通信を中継するプログラムです。常時稼働している自分のマシン 1 台にインストールします。

対応しているのは macOS（Apple シリコン）と Linux（x86_64）です。エージェントを実行するマシンと同じでも別でも構いません。

## インストールする

アプリの[サーバーセットアップ](https://gasho.app/download/#there)を使うと、手元のパソコンから SSH で接続してインストールできます。アプリでは「中継サーバー」と表示されます。

コマンドでインストールする場合は、Gasho サーバーにするマシンで次のコマンドを実行します。インストール先はホームフォルダーなので `sudo` は不要です。すでにインストール済みのマシンで実行すると最新バージョンに更新されます。

```sh
curl -fsSL https://gasho.4rtofl.org/hub/install.sh | sh
```

`gasho-hub` がインストールされ、バックグラウンドで起動します。再起動後もログインすると自動で起動します。

- アプリと `gasho-daemon` は 7742 番ポートに接続します。LAN 内のほかのマシンから接続する場合はファイアウォールで許可してください
- Linux では `loginctl enable-linger` を一度実行しておくとログアウト中も動き続けます
- プラグインを使う場合は、このマシンにも [GitHub CLI](https://cli.github.com/) をインストールして `gh auth login` を済ませておきます

### VPS にインストールする

VPS など LAN の外にあるマシンでは、インストール前に Tailscale を設定しておきます。業者側のファイアウォールで 7742 番ポートを開ける必要はありません（[Tailscale の説明](https://tailscale.com/docs/reference/faq/firewall-ports)）。

1. 「[Tailscale で接続する](#tailscale-で接続する)」の手順 1 と 2 でそのマシンと手元のパソコンをつなぐ
2. そのマシンで `tailscale ip -4` を実行し、Tailscale のアドレスを確認する
3. 業者から鍵ファイルを受け取った場合は[先に設定する](daemon-setup.md#ssh-の鍵で接続できるようにする)
4. [ダウンロードのページの手順](https://gasho.app/download/#there)に進み、アプリの「マシンを追加する」で「ホスト名」に `<ユーザー名>@<確認したアドレス>` を入力する

## アプリとマシンを登録する

次のコマンドで登録コードを発行します。コードは 10 分間有効で、1 回だけ使用できます。

```sh
gasho-hub pair
```

- **アプリ**：初回の画面で「始める」を押し、「Gasho サーバーを構築済み？」を選択します。「中継サーバーのアドレス」に `http://<Gasho サーバー>:7742` を入力し、次の「この端末を登録する」画面で登録コードを入力します。サーバーセットアップでインストールした場合は自動で登録されます
- **エージェントを実行するマシン**：[コマンドで追加する手順](daemon-setup.md#コマンドで追加する)で使います

登録コードは登録済みアプリの「端末」画面の「＋」からも発行できます。一緒に表示されるコマンドの `localhost` は Gasho サーバーのアドレスに書き換えてください。登録を取り消すと、その端末の接続は 30 秒以内に切断されます。

登録した端末からはすべてのセッションの会話を読め、指示やシェルコマンドの送信、確認への回答、ファイルの編集まで行えます。ユーザーごとの権限は分けられず、push と PR の作成はエージェントを実行するマシンの GitHub アカウントで行われます。分けて使いたい場合は Gasho サーバーと実行先のマシンを 1 人に 1 組用意してください。

```sh
# 登録済みのアプリとマシンの一覧
gasho-hub devices
# 登録の取り消し
gasho-hub revoke <ID>
```

## 接続に使用する URL

アプリと `gasho-daemon` に指定する URL は接続元によって異なります。

| 接続元 | 指定する URL | 必要な設定 |
| --- | --- | --- |
| Gasho サーバーと同じマシン | `http://127.0.0.1:7742`（`http://localhost:7742` も同じ） | なし |
| 自宅など信頼できる LAN 内 | `http://<LAN のアドレス>:7742`（[調べ方](daemon-setup.md#コマンドで追加する)） | なし |
| 外出先や VPS（Tailscale を使用） | `http://<Tailscale のアドレス>:7742` | [Tailscale で接続する](#tailscale-で接続する) |
| 外出先（HTTPS を使用） | `https://<自分のホスト名>` | [HTTPS で接続する](#https-で接続する) |

`http://` の通信は暗号化されません（Tailscale 経由の場合は Tailscale が暗号化します）。持ち運ぶノート PC では Tailscale か HTTPS の URL を使ってください。自宅でも外出先でも同じ URL で接続できます。

### Tailscale で接続する

Tailscale は自分のマシンどうしを暗号化してつなぐ VPN です。初期設定では LAN からの接続だけを受け付けるため、次の手順で Tailscale からの接続も許可します。これから VPS にインストールする場合は先に「[VPS にインストールする](#vps-にインストールする)」をご覧ください。

1. Gasho サーバーのマシンと LAN の外から接続するマシンの両方に [Tailscale](https://tailscale.com/download) をインストールし、同じアカウントでログインして起動したままにする。画面のない Linux では [`sudo tailscale up`](https://tailscale.com/docs/install/linux) で表示される URL を開いてログインする
2. サーバー側のマシンで次のコマンドを実行し、`hub.env` に `GASHO_ALLOW_NETS` の行を追加する。すでに行がある場合はファイルを開いて編集する

   ```sh
   mkdir -p ~/.config/gasho
   echo 'GASHO_ALLOW_NETS=lan,tailscale' \
     >> ~/.config/gasho/hub.env
   ```

3. 同じマシンで Gasho サーバーを再起動し、Tailscale のアドレスを確認する。Mac ではメニューバーの Tailscale アイコンからも確認できる

   ```sh
   gasho-hub service install
   tailscale ip -4
   ```

4. 外出先で使うパソコンをスマートフォンのテザリングなど別の回線に接続し、アプリを一度終了して開き直す。「サーバー URL」の入力欄は接続できないときだけ表示される
5. 「サーバー URL」を `http://<確認したアドレス>:7742` に変更して「再接続」を押す

登録済みのアプリと LAN 内にある `gasho-daemon` は登録し直す必要はありません。

### HTTPS で接続する

Gasho サーバーと同じマシンで HTTPS 接続を受け付けるプロキシを動かします。プロキシには [Tailscale Serve](https://tailscale.com/docs/features/tailscale-serve) などが使えます。以下はホスト名が `gasho.example.ts.net` の場合の例です。

1. プロキシで `https://gasho.example.ts.net` を 7742 番ポートに転送する
2. Gasho サーバーのマシンにある `hub.env` に次のように記述する

   ```ini
   # ~/.config/gasho/hub.env
   GASHO_HUB_HOST=127.0.0.1
   GASHO_HUB_URL=https://gasho.example.ts.net
   ```

3. `gasho-hub service install` を実行して再起動する
4. アプリと `gasho-daemon` の URL を `https://gasho.example.ts.net` に変更する（[手順](#url-を変更した場合)）

次の点に注意してください。

- この設定にすると `http://` で接続できるのは同じマシンだけになります
- プロキシ経由の接続には `GASHO_ALLOW_NETS` の制限が適用されないため、接続元の制限はプロキシ側で設定してください

### URL を変更した場合

ホスト名・アドレス・ポートを変更したときや `http://` から `https://` に切り替えたときは次の対応が必要です。

- **アプリ**：接続できなくなったらアプリを一度終了して開き直します。表示された「サーバー URL」の入力欄に新しい URL を入力し、「再接続」を押します。登録し直す必要はありません
- **エージェントを実行するマシン**：Gasho サーバーと同じマシンはポートを変えていなければ `http://127.0.0.1:7742` のまま動作します。ほかのマシンは承認待ちの計画に回答してから登録し直します。Gasho サーバーで `gasho-hub pair` を実行してコードを発行し、対象のマシンで次のコマンドを実行してください。`gasho-daemon` が再起動しますが作業は続きます

```sh
gasho-daemon register --server <新しい URL> --code <登録コード>
```

登録し直したマシンは新しいマシンとして一覧に表示されるため、worktree に付けた名前とサイドバーの見出しは設定し直してください。以前の登録も一覧に残るので `gasho-hub revoke <ID>` で取り消します。

## 別のマシンに移行する

ノート PC で使い始めた後に Gasho サーバーを常時稼働のマシンへ移す場合などの手順です。

1. 新しいマシンに [Gasho サーバーをインストールする](#インストールする)
2. Tailscale で接続する場合（VPS に移す場合など）は、新しいマシンで「[Tailscale で接続する](#tailscale-で接続する)」の手順 1〜3 を済ませ、`hub.env` のほかの設定も記述し直す
3. 以前のマシンで [Gasho サーバーを停止する](uninstall.md#3-gasho-サーバーを停止する)。実行するのはリンク先の手順 3 だけで、手順 4 の「ファイルを削除する」は実行しない（そのマシンの `gasho-daemon` の登録、追加したアカウントのログイン、登録したリポジトリ、自動処理も削除されるため）
4. 新しいマシンで `gasho-hub pair` を実行して登録コードを発行する。アプリを一度終了して開き直すと「Gasho サーバーにつながりません」と表示されるので「登録し直す」を押し、「接続先サーバー」の「変更」で `http://<新しいマシンのアドレス>:7742`（[調べ方](daemon-setup.md#コマンドで追加する)）を入力して発行したコードで登録する
5. エージェントを実行するマシンごとに承認待ちの計画に回答してから新しいコードを発行し、登録し直す

   ```sh
   gasho-daemon register \
     --server http://<新しいマシンのアドレス>:7742 \
     --code <登録コード>
   ```

セッション・登録したリポジトリ・自動処理はエージェントを実行するマシン側に保存されているため移行後もそのまま使えます。次のデータは Gasho サーバーに保存されているため引き継がれません。

- プラグインとそのデータ
- worktree に付けた名前、サイドバーの見出し、通知の一覧
- アプリの設定のうち[すべてのパソコンに反映されるもの](usage.md#設定を変更する)
- エージェントが操作するパソコンの登録（新しいコードで登録し直します）

## 更新する

[`gasho-daemon`](daemon-setup.md#更新する) と同じく、アプリの「端末」画面で更新します。「すべて更新」を押すと両方が更新されます。アプリは含まれないため[別に更新してください](usage.md#アプリを更新する)。

- セッションは停止しません。再起動する数秒の間だけアプリの接続が切れます
- 新しいバージョンが起動した後も Gasho サーバーの右の「…」から以前のバージョンに戻せます
- 更新前にデータベースのバックアップが自動で作成されます

## 以前のブラウザー版を止める

ブラウザーで Gasho を開くためのプログラム（`gasho-web`）の提供は終了しました。新しくインストールするマシンには入りませんが、以前から入っているマシンでは Gasho サーバーを更新しても古いバージョンのまま動き続けます。止めるには Gasho サーバーのマシンで次のコマンドを実行します。

```sh
# macOS
launchctl bootout gui/$(id -u)/local.gasho.web
launchctl disable gui/$(id -u)/local.gasho.web
# Linux
systemctl --user disable --now gasho-web
```

止めると次のように変わります。

- ブラウザーでは Gasho を開けなくなり、ブラウザー通知も届かなくなります。[アプリ](getting-started.md#1-アプリをダウンロードする)で同じ Gasho サーバーに接続すればセッションはそのまま続けられます
- [準備中のプラグイン](https://gasho.app/plugins/)はアプリが対応するまで使えなくなります
- 1 分ほどで `gasho-hub` が 7740 番ポートを引き継ぎ、以前の URL（`http://<Gasho サーバー>:7740`）で登録したマシンとアプリへ新しい URL を伝えます。`~/.config/gasho/web.env` はそのときに読み込むため残しておいてください

## 設定

`~/.config/gasho/hub.env` に `名前=値` の形式で 1 行に 1 つずつ記述します。変更後は `gasho-hub service install` を実行して再起動してください。

| 名前 | 内容 |
| --- | --- |
| `GASHO_HUB_PORT` | `gasho-hub` のポート。初期値は 7742 |
| `GASHO_HUB_HOST` | `gasho-hub` が接続を受け付けるアドレス。初期値は `0.0.0.0`（すべて） |
| `GASHO_HUB_URL` | 接続に使う `gasho-hub` の URL。プロキシを使う場合に設定する。以前の URL で登録したマシンとアプリにもこの URL が伝わる |
| `GASHO_WEB_PORT` | 以前の URL で登録したマシンとアプリに新しい URL を伝えるポート。初期値は 7740。`0` にすると使用しない |
| `GASHO_PLUGIN_REPO` | [プラグインの一覧](plugins.md#作成したプラグインを使う配布する)を取得するリポジトリ |
| `GASHO_ALLOW_NETS` | 接続を許可するネットワーク。初期値の `lan` は同じマシンと `192.168.…`・`10.…`・`172.16.…`〜`172.31.…` などのプライベートアドレスを指す。`tailscale` や `203.0.113.0/24` のようなアドレス範囲を `,` で区切って追加できる |

## ファイルの場所

| 種類 | 場所 |
| --- | --- |
| プログラム | `~/.local/share/gasho/hub/versions/<バージョン>/`、`~/.local/bin/gasho-hub` |
| データベース（登録・通知・操作の記録・設定など） | `~/.local/share/gasho/hub.db` |
| 自動起動の設定（Linux） | `~/.config/systemd/user/gasho-hub.service` |
| 自動起動の設定（macOS） | `~/Library/LaunchAgents/local.gasho.hub.plist` |

会話の記録はエージェントを実行するマシンに保存されています。
