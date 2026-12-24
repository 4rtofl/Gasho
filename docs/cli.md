<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# コマンド

ターミナルからも、セッションを起動し、指示を送り、worktree を片付けられます。エージェントやスクリプトから Gasho を動かすときにも使います。

`gasho-daemon` は、エージェントを動かすマシンで流します。`gasho-hub` は、Gasho サーバーのマシンで流します。

## セッション

### 起動する

```sh
gasho-daemon session launch --cwd ../my-app-issue-40 \
  --name issue-40 --prompt 'Issue #40 を実装して'
```

| 付けるもの | 決めること |
| --- | --- |
| `--cwd <フォルダー>` | 起動するフォルダー（必ず要る） |
| `--name <名前>` | セッションの名前。付けないと、最初の指示から Gasho が付ける |
| `--prompt <文>` | 起動したあとに送る指示。長い文は `--prompt-file <ファイル>` か、標準入力から読む `--prompt -` |
| `--agent <名前>` | `claude`（付けないときの値）・`codex`・`antigravity`・`qwen` |
| `--effort <段階>` | 考える深さ。Claude Code は `low`・`medium`・`high`・`xhigh`・`max` |
| `--model <モデル>` | モデル（Claude Code だけ） |
| `--account <ID>` | 使うアカウント（Claude Code だけ）。ID は `gasho-daemon account list` で見る |
| `--trust` | 「このフォルダーを信頼するか」に「はい」で答える。中身を確かめたフォルダーにだけ使う |
| `--chrome` | ブラウザーを操作できる Claude in Chrome を付ける |

起動が済むと、セッションの ID と名前が JSON で出ます。

### 指示を送る

```sh
gasho-daemon session send issue-40 --text 'テストも足して'
gasho-daemon session send issue-40 --file 指示.md
gasho-daemon session send issue-40 --text '続きを進めて' \
  --at 2027-01-12T09:00+09:00
```

セッションは、名前か ID で指します。`--at` を付けると、その時刻に送ります。これから先の日時を書きます。待っているものは `gasho-daemon session scheduled` で見て、`gasho-daemon session unschedule <ID>` で取り消します。

### 見る・フォークする・終わらせる

| コマンド | すること |
| --- | --- |
| `gasho-daemon session list` | 起動しているセッションの一覧。名前・状態・フォルダー・ID・エージェントが 1 行ずつ出る |
| `gasho-daemon session answer <名前>` | Claude Code の質問と選択肢を JSON で出す。`--answer <答え>` を付けると答える。質問がいくつもあるときは、`--answer` を質問の数だけ、出た順に並べる。権限の確認と計画の承認には使えない |
| `gasho-daemon attach <ターミナルの名前>` | 動いている Claude Code の画面を開く。`gasho-` で始まる名前は、何も付けずに `gasho-daemon attach` を流すと並ぶ。Ctrl+] で抜けても、セッションは動き続ける |
| `gasho-daemon session fork <名前>` | ここまでの会話を引き継いだ、新しいセッションを作る |
| `gasho-daemon session remove <名前>` | セッションを終わらせて、Gasho の一覧から外す。会話の記録は残る |

### 終わったかを調べる

`session list` の状態を見ます。`--json` を付けると、JSON で出ます。

| 状態 | 意味 |
| --- | --- |
| `busy` | 作業中 |
| `waiting` | 確認か質問で止まっている |
| `idle` | 次の指示を待っている。休止しているときも含む |
| `unknown` | 状態を読めない |

回答の文を出すコマンドはありません。スクリプトで結果を使うときは、「結果を result.md に書いて」のように、指示の中でファイルに書かせます。

## worktree

| コマンド | すること |
| --- | --- |
| `gasho-daemon worktree name <フォルダー> <名前>` | サイドバーに出す名前を付ける。`--clear` で外す |
| `gasho-daemon worktree remove <フォルダー>` | 中のセッションを終わらせてから、フォルダーを消す。ブランチは残る |

`worktree remove` は、commit していない変更や、push していない commit があると、何も消さずに終わります。それでも消すときは `--force` を付けます。

## 自動処理

`gasho-daemon automation` で、GitHub の出来事や時刻をきっかけにセッションを起動します。書き方は「[自動処理](automations.md#コマンドで作る)」にあります。

## アカウント

Claude Code のアカウントの一覧を見て、Anthropic と同じ形の API を持つサーバーを足したり消したりします。

```sh
gasho-daemon account list
gasho-daemon account add-api --name <名前> \
  --url <URL> --model <モデル> --key-file <ファイル>
gasho-daemon account remove <ID>
```

API のキーは、ファイルか、標準入力（`--key-stdin`）から読みます。`remove` で消せるのは、`add-api` で足したものだけです。

## gasho-daemon を管理する

| コマンド | すること |
| --- | --- |
| `gasho-daemon doctor` | 要るものがそろっているかを見る |
| `gasho-daemon update [版]` | 最新の版か、書いた版にする |
| `gasho-daemon register --server <URL> --code <登録コード>` | Gasho サーバーに登録する。登録し直すときも同じ |
| `gasho-daemon hooks install` | [通知・権限の確認・計画の承認に使う hooks](daemon-setup.md#確認と通知をアプリで受ける) を入れる |
| `gasho-daemon service install` | 設定を読み直して、起動し直す |

ほかのコマンドと付けられるものは、`gasho-daemon --help` で見られます。

## gasho-hub を管理する

| コマンド | すること |
| --- | --- |
| `gasho-hub pair` | 登録コードを出す。10 分のあいだ、1 回だけ使える |
| `gasho-hub devices` | 登録したアプリとマシンの一覧 |
| `gasho-hub revoke <ID>` | 登録を取り消す |
| `gasho-hub plugin list` | 入れているプラグインの一覧 |
| `gasho-hub plugin add <フォルダー>` | ビルドしたプラグインを入れる。`--link` を付けると、[そのフォルダーのまま使う](plugins.md#5-ビルドしてgasho-に入れる) |
| `gasho-hub plugin remove <ID>` | プラグインと、その設定を消す |
| `gasho-hub service install` | 設定を読み直して、起動し直す |
| `gasho-hub service use <版>` | 入っている別の版に切り替える |
