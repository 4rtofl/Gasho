<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# プラグイン

Gasho の画面や機能を拡張する仕組みです。公開されているプラグインをインストールできるほか、Rust で自作することもできます。

現在アプリで動作するのは、回答の中で選択した語の意味を表示する Word Meaning、フォルダーを選ばずに AI とチャットできる Just Chat、サイドバーにセッションの一覧を表示する Session List Rewind、配色を変更する 2 つのテーマ（ayu Dark と VS Code Dark 2026）です。ほかのプラグインは準備中で、まだ使えません。

公開中のプラグインと、準備中のプラグインの対応状況は、[プラグインのページ](https://gasho.app/plugins/)で確認できます。必要なものと、使い方・設定は「[公開中のプラグイン](published-plugins.md)」にまとめています。

## インストールとアンインストール

プラグインの一覧は、Gasho サーバーが GitHub CLI を使って取得します。先に、Gasho サーバーをインストールしたマシンで `gh auth login` を実行し、ログインしておいてください。

1. サイドバーの「プラグイン」を開き、「探す」を押す
2. プラグインを選択し、[権限](#プラグインの権限)と動作する場所を確認して「入れる」を押す。インストール後、すぐに有効になる

有効・無効の切り替えとアンインストール（「外す」）は、「入れているもの」で行います。新しいバージョンがあるプラグインは「更新」に表示されます。

## プラグインの権限

TypeScript で作成されたプラグインは、Gasho と同じ権限で動作します。作者とコードを信頼できるプラグインだけをインストールしてください。

- 画面側の処理は、指示の送信や権限の確認への回答を含め、Gasho の画面でできるすべての操作を実行できます
- マシン側の処理は、エージェントを実行するすべてのマシンで、`gasho-daemon` と同じユーザーとして動作します。そのユーザーのファイルを読み書きしたり、コマンドを実行したりできます

画面に表示される権限の一覧は、プラグインが行う操作を示すもので、TypeScript の処理は一覧にない操作も実行できます。[Rust で作成されたマシン側の処理](#マシン側で使える-api)は、権限のない操作を実行できません。

| 権限 | 内容 |
| --- | --- |
| `session.input` | セッションに指示を送る |
| `session.launch` | セッションを起動する |
| `session.remove` | セッションを削除する |
| `session.notification` | 回答の完了を受け取り、通知の文面を変更する |
| `worktree.remove` | worktree を削除する |
| `terminal` | ターミナルを開く |
| `process` | `gasho-plugin.json` に記述したコマンドを実行する |
| `github.read` | GitHub の Issue や PR などを読む |
| `github.write` | コメントの投稿やマージなど、GitHub に書き込む |
| `files.read` | Git リポジトリのファイルを読む |
| `session.read` | セッションの指示と回答を読む |
| `session.ask` | セッションを複製し、複製したほうに質問する |

`process` から下は、Rust で作成されたマシン側の処理だけが使う権限です。

プラグインを実行したくないマシンでは、`~/.config/gasho/daemon.env` に `GASHO_PLUGINS=none` と記述し、[`gasho-daemon` を再起動](daemon-setup.md#設定)してください。

## プラグインを作る

プラグインは Rust で書き、WebAssembly にビルドします。ここで作るのは、よく使う指示のボタンを会話の下に表示するプラグインです。出来上がりを図で見ながら進める場合は、[プラグインを作る](https://gasho.app/plugins/make/)のページをご覧ください。

[Gasho サーバーをインストールした](hub-setup.md)マシンで進めます。[Rust](https://rust-lang.org/ja/tools/install/) 1.100 以上が必要です。

### 1. SDK をインストールする

Rust のコードを WebAssembly にビルドできるようにし、フォルダーを作ります。

```sh
rustup target add wasm32-wasip3
cargo new --lib requests && cd requests
```

[`Cargo.toml`](https://github.com/4rtofl/Gasho/blob/main/samples/requests/Cargo.toml) を次の内容に書き換えます。SDK の `gasho-plugin` は crates.io ではなく GitHub で公開しており、最初にビルドするときにダウンロードされます。

<!-- sample: Cargo.toml -->

`features` には、[追加する場所](#画面に追加できる場所)に合わせて `daemon` か `hub` を指定します。

### 2. gasho-plugin.json を作成する

`Cargo.toml` と同じフォルダーに、[`gasho-plugin.json`](https://github.com/4rtofl/Gasho/blob/main/samples/requests/gasho-plugin.json) を作成します。

<!-- sample: gasho-plugin.json -->

- **`id`**：英小文字で始まり、英小文字・数字・`-` で書いた 2〜32 文字の名前です
- **`api`**：プラグイン API のバージョンです。`wasm` の中の `api` と同じ値にします
- **`permissions`**：指示の送信やセッションの起動など、[権限が必要な操作](#プラグインの権限)を行う場合に書きます。`process` から下の権限は、`wasm` の中に `permissions` を追加して書きます
- **`daemon`**：ビルドしたファイルの名前です
- **`contributes`**：[画面に追加する場所](#画面に追加できる場所)と、そこに表示する画面の `id` です

### 3. ボタンのコードを書く

[`src/lib.rs`](https://github.com/4rtofl/Gasho/blob/main/samples/requests/src/lib.rs) を次の内容に書き換えます。

<!-- sample: src/lib.rs -->

- **`render`**：表示する画面を返します。`t.button` の 1 つ目の引数はボタンの名前、2 つ目は、押したときに `handle` に渡される文字列です
- **`handle`**：ボタンを押すと呼び出され、開いているセッションに指示を送ります。エージェントの作業中に送った指示は、現在の手順の後か、作業の完了後に届きます

### 4. ビルドして Gasho にインストールする

ビルドしたファイルと `gasho-plugin.json` を `dist/` にコピーし、インストールします。`--link` を付けると、Gasho は `dist/` を直接参照します。

```sh
cargo build --release --target wasm32-wasip3
mkdir -p dist && cp gasho-plugin.json dist/
cp target/wasm32-wasip3/release/requests.wasm dist/daemon.wasm
gasho-hub plugin add --link dist
```

コードを変更したときは、ビルドと `daemon.wasm` のコピーをもう一度実行すると、開いている画面に反映されます。`gasho-plugin.json` を変更したときは、このファイルもコピーし直してください。

## 画面に追加できる場所

`contributes` に指定できる項目は、次のとおりです。

| 項目 | 表示される場所 | `features` |
| --- | --- | --- |
| `conversationEnd`・`replyCardEnd` | 会話の末尾と、最新の回答の下 | `daemon` |
| `answerSelection` | 回答の中で選択した文の下 | `daemon` |
| `sessionHeader`・`sessionPanel` | セッションのヘッダーのボタンと、右のパネル | `daemon` |
| `worktreeTabs`・`worktreeView` | セッションと並ぶタブと、その内容 | `daemon` |
| `page`・`pagePanel` | サイドバーから開くページと、その右のパネル | `hub` |
| `homeTile` | ホームのタイル | `hub` |
| `sessionCategories` | サイドバーのセッションの一覧 | `hub` |
| `settings` | プラグインの設定画面 | `hub` |

`daemon` の処理はエージェントを実行するマシンで、`hub` の処理は Gasho サーバーで動作します。`hub` の場合は、コードの `DaemonPlugin` と `daemon_plugin!` を `HubPlugin` と `hub_plugin!` に置き換え、`gasho-plugin.json` の `daemon` を `"hub": "hub.wasm"` にします。

ボタン以外の部品と、各項目の書き方は、[Gasho.Plugins の開発の資料](https://github.com/4rtofl/Gasho.Plugins/blob/main/docs/development.md#rust-で書くプラグインの-api-2x)にまとめています。コードの例には、すべての部品を使った[見本](https://github.com/4rtofl/Gasho.Plugins/tree/main/sdk/gallery)と、[Session List Rewind](https://github.com/4rtofl/Gasho.Plugins/tree/main/session-list-rewind) があります。

## マシン側で使える API

`daemon` の処理では、コマンドの実行、GitHub の読み書き、Git リポジトリのファイルの読み取り、セッションの起動や会話の読み取りができます。それぞれに[権限](#プラグインの権限)が必要です。`process` の権限でコマンドを実行する場合は、コマンドの名前を `wasm` の中の `commands` に書きます。

権限なしで読み書きできるのは、プラグイン専用のフォルダーだけです。ネットワークには接続できません。

関数の一覧は、[開発の資料](https://github.com/4rtofl/Gasho.Plugins/blob/main/docs/development.md#rust-で書くプラグインの-api-2x)の「SDK」に記載しています。

## 設定画面とテーマ

設定画面は、`gasho-plugin.json` に記述するだけで追加できます。`settings` に、項目ごとの `type`（`boolean`・`number`・`string`・`select`）・`scope`・`default`・`label` を記述すると、設定画面に入力欄が表示されます。`scope` を `server` にすると、すべての端末で同じ値を使用します。

自作したテーマは、アプリの配色には反映されません。アプリの配色は、[「設定」の「表示」](usage.md#設定を変更する)にある 3 つのテーマから選択します。

## 作成したプラグインを使う・配布する

- **自分の Gasho で使う**：`gasho-hub plugin add dist` を実行すると、ビルドしたファイルをコピーしてインストールします。一覧は `gasho-hub plugin list`、アンインストールは `gasho-hub plugin remove <ID>` です
- **公開の一覧に追加する**：[Gasho.Epic の Issue](https://github.com/4rtofl/Gasho.Epic/issues/new/choose) の「変更の提案」からお知らせください。一覧のプラグインは [4rtofl/Gasho.Plugins](https://github.com/4rtofl/Gasho.Plugins) で管理していて、Issue と PR のルールは [`AGENTS.md`](https://github.com/4rtofl/Gasho.Plugins/blob/main/AGENTS.md) にあります
- **チーム独自の一覧を使う**：Gasho サーバーの `hub.env` に `GASHO_PLUGIN_REPO=<owner>/<リポジトリ>` を設定します。指定するリポジトリには、Gasho.Plugins と同じ形式のリリース（`catalog.json`）が必要です
