<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# クイックスタート

Mac または Linux のマシン 1 台に Gasho をインストールし、アプリから最初の指示を送るまでの手順です。

<!-- picture: ways -->

- [このパソコンにすべてインストールする](#事前準備)

  このページの手順 1〜5 を順に進めます。Mac と Linux に対応しています

- [別のマシンで実行する](https://gasho.app/download/#installer)

  手元のパソコンでインストーラーを開き、SSH で接続できるマシンにインストールします

- [インストールする前に試す](https://gasho.app/start/)

  指示の送信、許可、質問への回答といった基本操作をブラウザーで体験できます

アプリを接続済みの場合は、[手順 4 のリポジトリの登録](#4-リポジトリを登録する)から始めてください。

## 事前準備

- macOS（Apple シリコン）または Linux（x86_64）のマシン
- [Claude Code](https://code.claude.com/docs/ja/overview)。ターミナルで `claude` を起動し、ログインを済ませておきます。VS Code の拡張機能だけでは `claude` コマンドがインストールされないため、別途インストールしてください。Codex・Antigravity・Qwen Code を使う場合は、それぞれのコマンドもインストールしてログインします。Claude Code がなくても Codex のセッションは起動できますが、回答の見出しは付きません（見出しは Claude Code で作成するため）
- `git` と `curl`。`git --version` でバージョンが表示されれば、インストール済みです。Mac に `git` がない場合は、このコマンドを実行すると、インストールするかどうかの確認が表示されます。Ubuntu では `sudo apt install git curl` でインストールできます
- [GitHub CLI](https://cli.github.com/)（`gh`）。`gh auth login` でログインしておきます。PR の作成、GitHub からの clone、[自動処理](automations.md)、[プラグイン](plugins.md)の一覧、Issue や PR の情報の表示に使用します

## Gasho の構成

Gasho は ADE（Agentic Development Environment）、つまり AI エージェントを使って開発するための環境です。次の 3 つのプログラムで構成されています。

| 名前 | 役割 | インストール先 |
| --- | --- | --- |
| アプリ | worktree（ブランチごとの作業用フォルダー）とセッションを表示し、指示を送る | 手元のパソコン |
| Gasho サーバー（`gasho-hub`） | アプリと `gasho-daemon` の通信を中継する | 常時稼働のマシン 1 台 |
| `gasho-daemon` | Claude Code や Codex のセッションを管理する | エージェントを実行するマシン（複数台可） |

この手順では、3 つとも同じマシンにインストールします。Gasho サーバーと `gasho-daemon` のインストール先はホームフォルダーなので、`sudo` は不要です。

- エージェントを実行するマシンがスリープすると、[作業も停止します](https://gasho.app/how-it-works/#stops)
- Windows のパソコンから操作する場合は、手順 1 と 2 を Mac か Linux のマシンで、手順 3 を Windows で行います
- アプリの画面では、`gasho-daemon` をインストールしたマシンは「working server」と表示されます

## 1. Gasho サーバーをインストールする

ターミナルで次のコマンドを実行します。

```sh
curl -fsSL https://gasho.4rtofl.org/hub/install.sh | sh
```

インストールが完了すると、バックグラウンドで起動します。続けて、マシンの登録に使うコードを発行します。

```sh
gasho-hub pair
```

登録コードは 10 分間有効で、1 回だけ使用できます。`gasho-hub` が見つからないと表示された場合は、ターミナルを開き直してから実行してください。

## 2. gasho-daemon をインストールする

`<登録コード>` を手順 1 で発行したコードに置き換えて、次のコマンドを実行します。

```sh
curl -fsSL https://gasho.4rtofl.org/daemon/install.sh |
  sh -s -- --server http://127.0.0.1:7742 --code <登録コード>
```

最後に、セットアップの確認結果が一覧で表示されます。`✗` の項目は、表示された方法で解決してください。Codex だけを使う場合、Claude Code の `✗` はそのままで構いません。`!` の項目は、記載された機能を使わなければ対応不要です。

続けて、Claude Code の hooks を設定します。権限の確認や計画の承認にアプリから回答する場合と、作業の完了を通知で受け取る場合に必要です。`~/.claude/settings.json` に設定が追加され、変更前の内容は同じフォルダーにバックアップされます。Codex など、ほかのエージェントだけを使う場合は不要です。

```sh
gasho-daemon hooks install
```

## 3. アプリを接続する

OS に合ったアプリ（[Mac](https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/gasho-gpui-darwin-arm64.zip)・[Windows](https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/gasho-gpui-windows-x64.zip)・[Linux](https://github.com/4rtofl/Gasho.GPUI/releases/latest/download/gasho-gpui-linux-x64.tar.gz)）をダウンロードし、展開します。現在配布しているのは、新機能を先に試せる Gasho Canary です。

- Mac：`Gasho Canary.app` を「アプリケーション」フォルダーに移動して開きます
- Windows：`gasho-gpui.exe` を開きます。SmartScreen の確認が表示されたら、「詳細情報」の「実行」を押します
- Linux（Ubuntu 22.04 以降）：次のコマンドを実行します。1 行目では、画面の表示に必要なライブラリをインストールします。一度起動すると、アプリの一覧にも表示されます

```sh
sudo apt install libxkbcommon-x11-0 mesa-vulkan-drivers
mkdir -p ~/gasho
tar -xzf ~/Downloads/gasho-gpui-linux-x64.tar.gz -C ~/gasho
~/gasho/gasho-gpui
```

アプリを開くと、「この端末を登録する」画面が表示されます。もう一度 `gasho-hub pair` を実行し、新しく発行されたコードを「登録コード」に入力して「登録する」を押します。

| 項目 | 入力する内容 |
| --- | --- |
| 登録コード | 新しく発行したコード。手順 2 で使用したコードは使えない |
| この端末の名前 | パソコンの名前が入力済み。変更は任意 |
| 接続先サーバー | `http://localhost:7742` が入力済み。Gasho サーバーが同じマシンにある場合は、変更不要 |

Gasho サーバーが別のマシンにある場合は、「登録する」を押す前に、「接続先サーバー」の「変更」から[そのマシンの URL](hub-setup.md#接続に使用する-url)を入力します。そのマシンのファイアウォールで、7742 番ポートも許可しておいてください。

接続が完了すると、ホームが開きます。

## 4. リポジトリを登録する

1. サイドバーの「worktree」の右にある「リポジトリを追加」を押す
2. 一覧からリポジトリを選択する。一覧にない場合は、`/` で始まるフォルダーのパスを入力する。ローカルにないリポジトリは、「GitHub から clone…」で取得する
3. 登録したリポジトリの worktree がサイドバーに表示される

一覧には、Claude Code で開いて信頼したことのあるリポジトリが表示されます。Codex だけを使っている場合は空になるため、パスを入力してください。

## 5. セッションを起動して指示を送る

1. サイドバーで worktree を選択し、タブの右の「＋」を押すと、その worktree で Claude Code が起動する。Codex などを使う場合は、「＋」を右クリックして選択する。常に Codex を使う場合は、「設定」の「Codex」で「既定のエージェントにする」をオンにする
2. 「このフォルダーは、まだ Claude Code に信頼されていません」と表示されたら、フォルダーの内容を確認して「信頼して起動する」を押す
3. 入力欄に指示を書き、Enter で送信する。最初は「このリポジトリの概要をまとめて。ファイルは変更しないで」のような、読み取りだけの指示がおすすめ

作業中に確認が必要になると、入力欄に「許可」「拒否」のボタンが表示されます。作業が終わると、最後の回答が画面に表示されます。

## 次のステップ

うまく進まない場合は、[トラブルシューティング](troubleshooting.md)でエラーメッセージから対処法を探せます。

- [ターミナルからの移行](terminal.md)：ターミナルとの違いと、進行中の会話を引き継ぐ手順
- [指示の例](usage.md#指示の例)：2 つの Issue を同時に進める、レビューの指摘に対応するなど、そのまま送れる指示
- [アプリの基本操作](usage.md)：worktree での並行作業、質問への回答、過去の会話の再開
- [Gasho サーバー](hub-setup.md)：ほかのマシンや外出先のノート PC から接続する方法
- [gasho-daemon](daemon-setup.md)：エージェントを実行するマシンを追加する方法
- [自動処理](automations.md)：レビューや決まった時刻をトリガーにしたセッションの起動
- [プラグイン](plugins.md)：画面を拡張するプラグインの作成方法
- [llms.txt](https://gasho.app/llms.txt)：Docs の Markdown 版の一覧。エージェントに Gasho について質問するときに、この URL を渡す
