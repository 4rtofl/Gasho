<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# 最初のセッションを動かすまで

1 台の Mac か Linux に Gasho を入れて、アプリから最初の指示を送るまでの手順です。

<!-- picture: ways -->

- [このパソコンに全部入れる](#用意するもの)

  このページの 1 から 5 までを、順に進めます。Mac か Linux で使えます

- [別のマシンで動かす](https://gasho.app/download/#installer)

  手元のパソコンでインストーラーを開き、SSH でつながるマシンに入れます

- [入れる前に、触ってみる](https://gasho.app/start/)

  指示を送る・許可する・並べた作業の質問に答えるまでを、ブラウザーで試せます

アプリがもうつながっているなら、[4 のリポジトリの登録](#4-リポジトリを登録する)から始めます。

## 用意するもの

- macOS（Apple シリコン）か、Linux（x86_64）のマシン
- [Claude Code](https://code.claude.com/docs/ja/overview)。先にターミナルで `claude` を起動し、ログインしておきます。VS Code の拡張だけでは `claude` コマンドが入らないので、別に入れます。Codex・Antigravity・Qwen Code を使うときは、それぞれのコマンドも入れてログインします。Claude Code が無くても、Codex のセッションは動きます（会話の見出しが付きません）
- `git` と `curl`。`git --version` で版が出れば、入っています。Mac では、無ければ、入れるかをその場で聞かれます。Ubuntu では、`sudo apt install git curl` で入ります
- [GitHub CLI](https://cli.github.com/)（`gh`）。先に `gh auth login` でログインしておきます。エージェントに PR を作らせるときと、GitHub からの clone・[自動処理](automations.md)・[プラグイン](plugins.md)の一覧に使うもので、どれも使わなければ要りません

## 入れるもの

| 名前 | すること | 入れるマシン |
| --- | --- | --- |
| アプリ | worktree とセッションを見て、指示を送る | 手元のパソコン |
| Gasho サーバー（`gasho-hub`） | 各マシンのセッションをまとめて、アプリに渡す | いつも動いているマシンのうち 1 台 |
| `gasho-daemon` | Claude Code や Codex のセッションを動かす | エージェントを動かすマシン。何台でもよい |

3 つとも、同じ 1 台に入れられます。この手順でもそうします。Gasho サーバーと `gasho-daemon` はホームフォルダーに入るので、`sudo` は要りません。

- エージェントを動かすマシンがスリープすると、[作業も止まります](https://gasho.app/machines/#stops)
- Windows のパソコンから使うときは、手順 1 と 2 を Mac か Linux のマシンで流し、手順 3 を Windows で行います
- `gasho-daemon` を入れたマシンを、アプリの画面では「working server」と呼びます

## 1. Gasho サーバーを入れる

ターミナルで流します。

```sh
curl -fsSL https://gasho.4rtofl.org/hub/install.sh | sh
```

入れ終わると、裏で動き始めます。続けて、マシンを登録するためのコードを出します。

```sh
gasho-hub pair
```

登録コードは 10 分のあいだ、1 回だけ使えます。`gasho-hub` が見つからないと出たら、ターミナルを開き直してから流します。

## 2. gasho-daemon を入れる

`<登録コード>` を、手順 1 で出したコードに替えて流します。

```sh
curl -fsSL https://gasho.4rtofl.org/daemon/install.sh |
  sh -s -- --server http://127.0.0.1:7742 --code <登録コード>
```

最後に、足りないものの一覧が出ます。`✗` の付いた行は、そこに書いてあるとおりに直します。Codex だけを使うなら、Claude Code の行はそのままにします。`!` の行は、書いてある機能を使わなければ、そのままでかまいません。

続けて、Claude Code の hooks を入れます。権限の確認と計画の承認にアプリから答えたり、回答が終わったことを通知で受け取ったりするのに使います。`~/.claude/settings.json` に行を足し、前の中身は同じフォルダーに写しを残します。Codex などだけを使うときは、要りません。

```sh
gasho-daemon hooks install
```

## 3. アプリを開いて、つなぐ

[ダウンロードのページの「すべてのファイル」](https://gasho.app/download/#files)から、OS に合うアプリを取り、展開します。いま配っているのは、新しい機能を先に入れた Gasho Canary です。

- Mac：`Gasho Canary.app` を「アプリケーション」フォルダーに移して、開きます
- Windows：`gasho-gpui.exe` を開きます。SmartScreen の確認が出たら、「詳細情報」の「実行」を押します
- Linux（Ubuntu 22.04 か、それより新しいもの）：次を流します。1 行めは、画面に要るライブラリーです。一度開くと、アプリの一覧にも並びます

```sh
sudo apt install libxkbcommon-x11-0 mesa-vulkan-drivers
mkdir -p ~/gasho
tar -xzf ~/Downloads/gasho-gpui-linux-x64.tar.gz -C ~/gasho
~/gasho/gasho-gpui
```

アプリを開くと、「この端末を登録する」が出ます。もう一度 `gasho-hub pair` を流して、出た新しいコードを「登録コード」に入れ、「登録する」を押します。

| 欄 | 入れるもの |
| --- | --- |
| 登録コード | いま出したコード。手順 2 で使ったものは、もう使えない |
| この端末の名前 | パソコンの名前が入っている。そのままでよい |
| 接続先サーバー | `http://localhost:7742` が入っている。手順 2 の `127.0.0.1` と同じ場所。Gasho サーバーも同じマシンなら、そのままでよい |

つながると、ホームが開きます。Gasho サーバーが別のマシンにあるときは、「接続先サーバー」の「変更」を押して、[そのマシンの URL](hub-setup.md#外からもつなぐ)を入れます。そのマシンのファイアウォールで、7742 も通しておきます。

## 4. リポジトリを登録する

1. サイドバーの「worktree」の右の「リポジトリを追加」を押す
2. 一覧からリポジトリを選ぶ。一覧に無ければ、`/` から始まるフォルダーのパスを入れる。まだ手元に無いリポジトリは、「GitHub から clone…」で取る
3. 登録したリポジトリの worktree が、サイドバーに並ぶ

一覧には、Claude Code で一度開いて、信頼したフォルダーのリポジトリが出ます。Codex だけを使っているときは空なので、パスを入れます。

## 5. セッションを起動して、指示を送る

1. サイドバーで worktree を押し、タブの右の「＋」を押す。その worktree で Claude Code が起動する。Codex などは、「＋」を右クリックして選ぶ。いつも Codex を使うなら、「設定」の「Codex」で「既定のエージェントにする」をオンにする
2. Claude Code で「このフォルダーは、まだ Claude Code に信頼されていません」と出たら、中身を確かめて「信頼して起動する」を押す
3. 入力欄に指示を書いて、Enter で送る。迷ったら、「このリポジトリが何をするものか、読んでまとめて。ファイルは変えないで」のような、読むだけの指示で試す

作業の途中で確認が要ると、入力欄のところに「許可」「拒否」のボタンが出ます。終わると、最後の回答がそのまま画面に出ます。

## 次に読むもの

途中で止まったときは、「[うまく動かないとき](troubleshooting.md)」で、出た文から直し方を探します。

- [使い方の例](https://gasho.app/examples/)：2 つの Issue を同時に進める、レビューの指摘を直す、などの場面で、送る文を見る
- [使い方](usage.md)：worktree に分けて並行に進める、質問に答える、過去の会話を開く
- [Gasho サーバー](hub-setup.md)：ほかのマシンやノート PC を、外からもつなぐ
- [gasho-daemon](daemon-setup.md)：エージェントを動かすマシンを足す
- [自動処理](automations.md)：レビューが付いたときや毎朝決まった時刻に、セッションを起動する
- [プラグイン](plugins.md)：足りない画面を自分で作る
- [llms.txt](https://gasho.app/llms.txt)：Docs の Markdown の一覧。エージェントに Gasho のことを聞くとき、この URL を渡す
