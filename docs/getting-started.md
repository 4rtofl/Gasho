<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# クイックスタート

手元のパソコン 1 台に Gasho をインストールし、アプリから最初の指示を送るまでの手順です。

<!-- picture: ways -->

- [このパソコンですべて実行する](#1-アプリをダウンロードする)

  このページの手順 1〜5 を順に進めます。Mac・Windows・Linux に対応しています

- [別のマシンで実行する](https://gasho.app/download/#there)

  手元のアプリから SSH で接続し、別の Mac か Linux にインストールします。手元のパソコンは Windows でも構いません

- [操作を体験する](https://gasho.app/start/)

  指示の送信・許可・質問への回答といった基本操作を見本の画面で体験できます

## Gasho の構成

Gasho は AI エージェントを使って開発するための環境（ADE：Agentic Development Environment）です。1 台のパソコンでは次の 3 つがそろうと使えます。

| 名前 | 役割 | 用意する手順 |
| --- | --- | --- |
| アプリ | 指示を送る | 1 と 2 |
| `gasho-daemon` | セッションを管理する | 3 と 4 |
| Claude Code など | 指示を受けて作業する | 3 |

別のマシンで実行する場合、ほかの端末からも使う場合、プラグインや画面操作を使う場合は、通信を中継する Gasho サーバー（`gasho-hub`）も必要です。アプリのセットアップの画面では「中継サーバー」と表示されます。

このパソコンがスリープすると、[エージェントの作業も止まります](https://gasho.app/how-it-works/#stops)。

## 1. アプリをダウンロードする

手元のパソコンに合ったアプリをダウンロードします。

- [Mac](https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/gasho-canary-darwin-arm64.dmg)：Apple シリコン
- [Windows](https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/gasho-canary-windows-x64.msi)：x64
- [Linux](https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/gasho-canary-linux-x64.AppImage)：x86_64。Ubuntu 22.04 以降、Debian 12 以降。deb と rpm は [GitHub のリリース](https://github.com/4rtofl/Gasho.GPUI/releases/latest)からダウンロードできます

現在配布しているのは Gasho Canary だけです。正式版はまだありません。

## 2. アプリをインストールする

手順 1 でダウンロードしたファイルを開きます。

- **Mac**：ファイルを開き、中の `Gasho Canary.app` を「アプリケーション」フォルダーに移動して開きます
- **Windows**：ファイルを開くとインストールされるので、スタートメニューから `Gasho Canary` を開きます。まだ署名がないため、SmartScreen の警告が出ることがあります。その場合は「詳細情報」の「実行」を押します
- **Linux（deb・rpm）**：deb は `sudo apt install ~/Downloads/gasho-canary_*_amd64.deb`、rpm は `sudo dnf install ~/Downloads/gasho-canary-*.x86_64.rpm` でインストールし、アプリの一覧から `Gasho Canary` を開きます
- **Linux（AppImage）**：次のコマンドで実行の許可を付けて開きます

```sh
chmod +x ~/Downloads/gasho-canary-linux-x64.AppImage
~/Downloads/gasho-canary-linux-x64.AppImage
```

開かない場合は[トラブルシューティング](troubleshooting.md#アプリが開かない)をご覧ください。

## 3. クイックセットアップを進める

1. 「始める」を押し、「クイックセットアップ」を選択する。`gasho-daemon` が自動でインストールされる
2. 使うエージェントの「インストール」を押し、規約を確認して「同意してインストール」を押す。終わったら「ログイン」を押してログインする。すでにインストールしてあるエージェントはそのまま使える
3. 必要に応じて Git と GitHub CLI も同じ画面で用意する。Mac と Linux で Git が入っていない場合は、表示されるコマンドをターミナルで実行する
4. 「Gasho を開く」を押す

「ホーム」が開けば完了です。Gasho サーバーと登録コードは必要ありません。

## 4. アプリから許可できるようにする

Claude Code の権限の確認と計画の承認にアプリから回答できるようにします。作業の完了を通知で受け取る場合にも必要です。ターミナル（Windows では PowerShell）を開き、次のコマンドを実行します。

```sh
gasho-daemon hooks install
```

`installed Gasho hooks into` で始まる行が表示されれば完了です。`~/.claude/settings.json` に設定が追加され、変更前の内容はバックアップされます。ターミナルで起動した `claude` の確認は今までどおりターミナルに表示されます。

## 5. 最初のセッションを起動する

1. サイドバーの「worktree」の右にある「リポジトリを追加」<!-- icon: folder-plus -->を押し、一覧からリポジトリを選択する。一覧にない場合は `/` で始まるフォルダーのパスを入力するか、「GitHub から clone…」で取得する（[GitHub CLI](daemon-setup.md#セットアップを確認する) が必要）
2. 表示された worktree（ブランチごとの作業用フォルダー）を選択し、タブの右の「＋」を押す
3. 「このフォルダーは、まだ Claude Code に信頼されていません」と表示されたら、フォルダーの内容を確認して「信頼して起動する」を押す
4. 入力欄に指示を書き、Enter で送信する。最初は「このリポジトリの概要をまとめて。ファイルは変更しないで」のような読み取りだけの指示がおすすめ

作業中に確認が必要になると「許可」「拒否」のボタンが表示されます。作業が終わると回答が表示されます。

## Codex だけで使う場合

Claude Code がなくても Codex のセッションは起動できます。次の手順だけが異なります。

- **手順 3**：Claude Code の代わりに Codex をインストールしてログインします
- **手順 4**：不要です
- **手順 5**：リポジトリの一覧が空になるためパスを入力します。タブの右の「＋」を右クリックして Codex を選択してください。「設定」の「既定」で「既定のエージェント」を Codex にすると、次からは「＋」を押すだけで起動します

[会話の見出し](usage.md#会話の表示)は Claude Code がないと自動では付きません。

## コマンドでインストールする場合

Mac と Linux では、クイックセットアップの代わりに、Gasho サーバーと `gasho-daemon` をコマンドでインストールすることもできます。先に手順 1 と 2 を済ませておきます。

### 1. git と Claude Code を用意する

- **git**：Mac ではターミナルで `git --version` を実行し、バージョンが表示されれば用意できています。入っていない場合はインストールの案内が出ます。Ubuntu では curl と一緒に `sudo apt install git curl` でインストールします
- **Claude Code**：[インストール](https://code.claude.com/docs/ja/overview)してターミナルで `claude` を起動し、ログインしておきます。VS Code の拡張機能を使っている場合もインストールが必要です

### 2. Gasho サーバーをインストールする

ターミナルで次のコマンドを実行します。スクリプトは Gasho の開発元（4rtofl）が配布しています。

```sh
curl -fsSL https://gasho.4rtofl.org/hub/install.sh | sh
```

`it answers on port 7742` と表示されれば完了です。

### 3. gasho-daemon をインストールして登録する

Gasho サーバーのコマンド（`gasho-hub`）で `gasho-daemon` 用の登録コード（1 つ目）を発行します。

```sh
gasho-hub pair
```

`registration code:` の右が登録コードです。10 分間有効で、1 回だけ使用できます。`gasho-hub` が見つからないと表示された場合はターミナルを開き直してください。

`<登録コード>` をそのコードに置き換えて次のコマンドを実行します。

```sh
curl -fsSL https://gasho.4rtofl.org/daemon/install.sh |
  sh -s -- --server http://127.0.0.1:7742 \
  --code <登録コード>
```

最後に表示される一覧に `✗` がなければ完了です。

- `✗` がある場合は、その下の `→` の案内のとおりに直します
- `!` は、使わない機能であれば対応不要です。`hooks` の `!` は、次の手順でなくなります

### 4. 権限の確認をアプリに表示する

[クイックスタートの手順 4](#4-アプリから許可できるようにする)と同じコマンドを実行します。

```sh
gasho-daemon hooks install
```

`installed Gasho hooks into` で始まる行が表示されれば完了です。

### 5. アプリを Gasho サーバーに登録する

1. アプリで「始める」を押し、「Gasho サーバーを構築済み？」を選択する
2. 「中継サーバーのアドレス」に `http://localhost:7742` を入力し、「次へ」を押す

「この端末を登録する」画面が表示されたら、ターミナルでアプリ用の登録コード（2 つ目）を発行します。

```sh
gasho-hub pair
```

アプリの「登録コード」に入力し、「登録する」を押します。「ホーム」が開けば完了です。

Codex だけで使う場合は、手順 3 の一覧で Claude Code に付く `✗` はそのままで構いません。手順 4 は不要です。

## 次のステップ

うまく進まない場合は [トラブルシューティング](troubleshooting.md) でエラーメッセージから対処法を探せます。

- [GitHub CLI](daemon-setup.md#セットアップを確認する)：PR の作成、GitHub からの clone、自動処理に必要な `gh` の用意
- [ターミナルからの移行](terminal.md)：ターミナルとの違いと、進行中の会話を引き継ぐ手順
- [指示の例](usage.md#指示の例)：2 つの Issue を同時に進める、レビューの指摘に対応するなど、そのまま送れる指示
- [アプリの基本操作](usage.md)：画面の見方、質問への回答、worktree での並行作業
- [Gasho サーバー](hub-setup.md)：ほかのマシンや外出先のノート PC から接続する方法
- [gasho-daemon](daemon-setup.md)：エージェントを実行するマシンや、使うエージェントを追加する方法
- [自動処理](automations.md)：レビューや決まった時刻をトリガーにしたセッションの起動
- [プラグイン](plugins.md)：画面を拡張するプラグインの作成方法
- [llms.txt](https://gasho.app/llms.txt)：Docs の Markdown 版の一覧。エージェントに Gasho について質問するときはこの URL を渡す
