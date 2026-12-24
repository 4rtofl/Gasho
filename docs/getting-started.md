<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# 最初のセッションを動かすまで

1 台の Mac か Linux に Gasho を入れて、アプリから最初の指示を送るまでの手順です。

<!-- picture: ways -->

- [このパソコンに全部入れる](#用意するもの)

  このページの 1 から 5 までを、順に進めます。Mac か Linux で使えます

- [別のマシンで動かす](https://gasho.app/download/)

  インストーラーが、SSH で 1 から 3 までを進めます。終わったら 4 に戻ります

- [入れる前に、触ってみる](https://gasho.app/start/)

  指示を送る・許可する・2 つを並べて進めるまでを、ブラウザーで試せます

## 用意するもの

- macOS（Apple シリコン）か、Linux（x86_64）のマシン
- [Claude Code](https://code.claude.com/docs/ja/overview)。先にターミナルで `claude` を起動し、ログインしておきます。Codex・Antigravity・Qwen Code を使うときは、それぞれのコマンドも入れてログインします
- `git`
- [GitHub CLI](https://cli.github.com/)（`gh`）。先に `gh auth login` でログインしておきます。GitHub からの clone・[自動処理](automations.md)・[プラグイン](plugins.md)の一覧に使うもので、どれも使わなければ要りません

## 入れるもの

| 名前 | すること | 入れるマシン |
| --- | --- | --- |
| アプリ | worktree とセッションを見て、指示を送る | 手元のパソコン |
| Gasho サーバー（`gasho-hub`） | 各マシンのセッションをまとめて、アプリに渡す | いつも動いているマシンのうち 1 台 |
| `gasho-daemon` | Claude Code や Codex のセッションを動かす | エージェントを動かすマシン。何台でもよい |

3 つとも、同じ 1 台に入れられます。この手順でもそうします。`gasho-daemon` を入れたマシンを、アプリの画面では「working server」と呼びます。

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

`<登録コード>` を、1 で出したコードに替えて流します。

```sh
curl -fsSL https://gasho.4rtofl.org/daemon/install.sh |
  sh -s -- --server http://127.0.0.1:7742 --code <登録コード>
```

最後に、足りないものの一覧が出ます。`✗` の付いた行は、そこに書いてあるとおりに直します。`!` の行は、書いてある機能を使わなければ、そのままでかまいません。

続けて、Claude Code の hooks を入れます。権限の確認にアプリから答えたり、回答が終わったことを通知で受け取ったりするのに使います。

```sh
gasho-daemon hooks install
```

## 3. アプリを開いて、つなぐ

[ダウンロードのページ](https://gasho.app/download/#command)の「アプリを開いて、つなぐ」から、OS に合うアプリを取り、展開します。いま配っているのは、新しい機能を先に入れた Gasho Canary です。

- Mac：`Gasho Canary.app` を「アプリケーション」フォルダーに移して、開きます
- Linux：`gasho-gpui` を開きます。Ubuntu 22.04 と、それより新しいもので動きます
- Windows：`gasho-gpui.exe` を開きます

アプリを開くと、「この端末を登録する」が出ます。次の 3 つを入れます。

| 欄 | 入れるもの |
| --- | --- |
| サーバー URL | `http://127.0.0.1:7742` |
| 登録コード | もう一度 `gasho-hub pair` を流して出した、新しいコード |
| この端末の名前 | 見分けられる名前（「自宅の Mac」など） |

つながると、ホームが開きます。

## 4. リポジトリを登録する

1. サイドバーの「worktree」の右の「リポジトリを追加」を押す
2. 一覧からリポジトリを選ぶ。一覧に無ければ、`/` から始まるフォルダーのパスを入れる。まだ手元に無いリポジトリは、「GitHub から clone…」で取る
3. 登録したリポジトリの worktree が、サイドバーに並ぶ

一覧には、Claude Code で一度開いて、信頼したフォルダーのリポジトリが出ます。

## 5. セッションを起動して、指示を送る

1. サイドバーで worktree を押し、タブの右の「＋」を押す。その worktree で Claude Code が起動する
2. 「このフォルダーは、まだ Claude Code に信頼されていません」と出たら、中身を確かめて「信頼して起動する」を押す
3. 入力欄に指示を書いて、Enter で送る

作業の途中で確認が要ると、入力欄のところに「許可」「拒否」のボタンが出ます。終わると、最後の回答がそのまま画面に出ます。

## 次に読むもの

途中で止まったときは、「[うまく動かないとき](troubleshooting.md)」で、出た文から直し方を探します。

- [使い方](usage.md)：worktree に分けて並行に進める、質問に答える、過去の会話を開く
- [Gasho サーバー](hub-setup.md)：ほかのマシンやノート PC を、外からもつなぐ
- [gasho-daemon](daemon-setup.md)：エージェントを動かすマシンを足す
- [自動処理](automations.md)：レビューが付いたときや毎朝決まった時刻に、セッションを起動する
- [プラグイン](plugins.md)：足りない画面を自分で作る
