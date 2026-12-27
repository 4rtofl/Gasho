<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# クイックスタート

Mac または Linux のマシン 1 台に Gasho をインストールし、アプリから最初の指示を送るまでの手順です。

<!-- picture: ways -->

- [このパソコンにすべてインストールする](#1-アプリをダウンロードする)

  このページの手順 1〜7 を順に進めます。Mac と Linux に対応しています

- [別のマシンで実行する](https://gasho.app/download/#installer)

  手元のパソコンでインストーラーを開き、SSH で接続できるマシンにインストールします。Windows でも使えます

- [操作を体験する](https://gasho.app/start/)

  指示の送信、許可、質問への回答といった基本操作を、見本の画面で体験できます

## Gasho の構成

Gasho は、AI エージェントを使って開発するための環境（ADE：Agentic Development Environment）です。次の 4 つがそろうと使えます。

| 名前 | 役割 | 用意する手順 |
| --- | --- | --- |
| アプリ | 指示を送る | 1 と 6 |
| Gasho サーバー（`gasho-hub`） | 通信を中継する | 3 |
| `gasho-daemon` | セッションを管理する | 4 と 5 |
| Claude Code など | 指示を受けて作業する | 2 |

このパソコンがスリープすると、[エージェントの作業も止まります](https://gasho.app/how-it-works/#stops)。

## 1. アプリをダウンロードする

手元のパソコンに合ったアプリをダウンロードします。開くのは手順 6 です。

- [Mac](https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/gasho-gpui-darwin-arm64.zip)：Apple シリコン
- [Linux](https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/gasho-gpui-linux-x64.tar.gz)：x86_64。Ubuntu 22.04 以降、Debian 12 以降
- [Windows](https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/gasho-gpui-windows-x64.zip)：x64。エージェントを実行する[別のマシン](https://gasho.app/download/#installer)も必要です

現在配布しているのは、Gasho Canary だけです。正式版は、まだありません。

## 2. git と Claude Code を用意する

- **git**：Mac では、ターミナルで `git --version` を実行し、バージョンが表示されれば用意できています。ない場合は、インストールするかを聞かれます。Ubuntu では、curl と一緒に `sudo apt install git curl` でインストールします
- **Claude Code**：[インストール](https://code.claude.com/docs/ja/overview)し、ターミナルで `claude` を起動してログインします。VS Code の拡張機能を使っている場合も、インストールが必要です

## 3. Gasho サーバーをインストールする

ターミナルで次のコマンドを実行します。スクリプトは、Gasho の開発元（4rtofl）が配布しています。

```sh
curl -fsSL https://gasho.4rtofl.org/hub/install.sh | sh
```

`it answers on port 7742` と表示されれば完了です。

## 4. gasho-daemon をインストールして登録する

Gasho サーバーのコマンド（`gasho-hub`）で、`gasho-daemon` 用に 1 つ目の登録コードを発行します。

```sh
gasho-hub pair
```

`registration code:` の右が登録コードです。10 分間有効で、1 回だけ使用できます。`gasho-hub` が見つからないと表示された場合は、ターミナルを開き直してください。

`<登録コード>` をそのコードに置き換えて、次のコマンドを実行します。

```sh
curl -fsSL https://gasho.4rtofl.org/daemon/install.sh |
  sh -s -- --server http://127.0.0.1:7742 \
  --code <登録コード>
```

最後に表示される一覧に `✗` がなければ完了です。

- `✗` がある場合は、その下の `→` の案内のとおりに直します
- `!` は、使わない機能であれば対応不要です。`hooks` の `!` は、次の手順でなくなります

## 5. アプリから許可できるようにする

Claude Code の権限の確認と計画の承認に、アプリから回答できるようにします。作業の完了を通知で受け取る場合にも必要です。

```sh
gasho-daemon hooks install
```

`installed Gasho hooks into` で始まる行が表示されれば完了です。`~/.claude/settings.json` に設定が追加され、変更前の内容はバックアップされます。ターミナルで起動した `claude` の確認は、今までどおりターミナルに表示されます。

## 6. アプリを開いて登録する

手順 1 でダウンロードしたアプリを開きます。

- Mac：展開した `Gasho Canary.app` を、「アプリケーション」フォルダーに移動して開きます
- Linux：次のコマンドを実行します。1 行目は、画面の表示に必要なライブラリのインストールです

```sh
sudo apt install libxkbcommon-x11-0 mesa-vulkan-drivers
mkdir -p ~/gasho
tar -xzf ~/Downloads/gasho-gpui-linux-x64.tar.gz -C ~/gasho
~/gasho/gasho-gpui
```

「この端末を登録する」画面が表示されたら、ターミナルで、アプリ用に 2 つ目の登録コードを発行します。

```sh
gasho-hub pair
```

アプリの「登録コード」に入力し、「登録する」を押します。「ホーム」が開けば完了です。

「接続先サーバー」は変更不要です。表示される `http://localhost:7742` は、手順 4 の `http://127.0.0.1:7742` と同じ場所を指します。

## 7. 最初のセッションを起動する

1. サイドバーの「worktree」の右にある「リポジトリを追加」<!-- icon: folder-plus -->を押し、一覧からリポジトリを選択する。一覧にない場合は、`/` で始まるフォルダーのパスを入力するか、「GitHub から clone…」で取得する（[GitHub CLI](daemon-setup.md#セットアップを確認する) が必要）
2. 表示された worktree（ブランチごとの作業用フォルダー）を選択し、タブの右の「＋」を押す
3. 「このフォルダーは、まだ Claude Code に信頼されていません」と表示されたら、フォルダーの内容を確認して「信頼して起動する」を押す
4. 入力欄に指示を書き、Enter で送信する。最初は「このリポジトリの概要をまとめて。ファイルは変更しないで」のような、読み取りだけの指示がおすすめ

作業中に確認が必要になると、「許可」「拒否」のボタンが表示されます。作業が終わると、回答が表示されます。

## Codex だけで使う場合

Claude Code がなくても、Codex のセッションは起動できます。次の手順だけが異なります。

- **手順 2**：Claude Code の代わりに [Codex](https://github.com/openai/codex) をインストールし、`codex login` でログインします
- **手順 4**：Claude Code の `✗` は、そのままで構いません
- **手順 5**：不要です
- **手順 7**：リポジトリの一覧が空になるため、パスを入力します。タブの右の「＋」は、右クリックして Codex を選択します。「設定」の「既定」で「既定のエージェント」を Codex にすると、次からは「＋」を押すだけで起動します

[会話の見出し](usage.md#会話の表示)は、Claude Code がないと自動では付きません。

## 次のステップ

うまく進まない場合は、[トラブルシューティング](troubleshooting.md)でエラーメッセージから対処法を探せます。

- [GitHub CLI](daemon-setup.md#セットアップを確認する)：PR の作成、GitHub からの clone、自動処理に必要な `gh` の用意
- [ターミナルからの移行](terminal.md)：ターミナルとの違いと、進行中の会話を引き継ぐ手順
- [指示の例](usage.md#指示の例)：2 つの Issue を同時に進める、レビューの指摘に対応するなど、そのまま送れる指示
- [アプリの基本操作](usage.md)：画面の見方、質問への回答、worktree での並行作業
- [Gasho サーバー](hub-setup.md)：ほかのマシンや外出先のノート PC から接続する方法
- [gasho-daemon](daemon-setup.md)：エージェントを実行するマシンや、使うエージェントを追加する方法
- [自動処理](automations.md)：レビューや決まった時刻をトリガーにしたセッションの起動
- [プラグイン](plugins.md)：画面を拡張するプラグインの作成方法
- [llms.txt](https://gasho.app/llms.txt)：Docs の Markdown 版の一覧。エージェントに Gasho について質問するときに、この URL を渡す
