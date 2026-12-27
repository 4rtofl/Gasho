<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# コマンドリファレンス

セッションの起動、指示の送信、worktree の削除などは、ターミナルのコマンドでも実行できます。エージェントやスクリプトから Gasho を操作する場合も、同じコマンドを使います。

`gasho-daemon` はエージェントを実行するマシンで、`gasho-hub` は Gasho サーバーのマシンで実行してください。

## セッション

### 起動する

```sh
gasho-daemon session launch --cwd ../my-app-issue-40 \
  --name issue-40 --prompt 'Issue #40 を実装して'
```

| オプション | 内容 |
| --- | --- |
| `--cwd <フォルダー>` | 起動するフォルダー（必須） |
| `--name <名前>` | セッションの名前。省略すると、最初の指示をもとに Gasho が付ける |
| `--prompt <指示>` | 起動後に送信する指示。長い場合は、`--prompt-file <ファイル>` や、標準入力から読み込む `--prompt -` を使用する |
| `--agent <名前>` | `claude`（省略時）・`codex`・`antigravity`・`qwen` |
| `--effort <レベル>` | 推論の深さ。Claude Code では `low`・`medium`・`high`・`xhigh`・`max` |
| `--model <モデル>` | モデル。Claude Code では `sonnet` のような別名も使用できる。ほかのエージェントでは、そのエージェントで使用できるモデルの ID を指定する。使用できないモデルを指定すると、起動せずに理由を表示する |
| `--account <ID>` | 使用するアカウント（Claude Code のみ）。ID は `gasho-daemon account list` で確認する |
| `--trust` | フォルダーを信頼するかどうかの確認に「はい」で回答する。内容を確認したフォルダーでのみ使用する |
| `--chrome` | ブラウザーを操作できる Claude in Chrome を有効にする |

起動が完了すると、セッションの ID と名前が JSON で出力されます。

### 指示を送る

```sh
gasho-daemon session send issue-40 --text 'テストも追加して'
gasho-daemon session send issue-40 --file 指示.md
gasho-daemon session send issue-40 --text '続きを進めて' \
  --at 2027-01-12T09:00+09:00
```

セッションは、名前または ID で指定します。`--at` で日時を指定すると、その時刻に送信されます。予約した指示は `gasho-daemon session scheduled` で確認し、`gasho-daemon session unschedule <ID>` で取り消せます。

### セッションを操作する

| コマンド | 内容 |
| --- | --- |
| `gasho-daemon session list` | 起動中のセッションの一覧。名前・状態・フォルダー・ID・エージェントを 1 行ずつ表示する |
| `gasho-daemon session answer <名前>` | Claude Code の質問と選択肢を JSON で出力する。`--answer <回答>` を付けると回答する。質問が複数ある場合は、表示された順に `--answer` を質問の数だけ指定する。`--id <質問の ID>` も付けると、質問が替わっていた場合は回答しない。権限の確認と計画の承認には使用できない |
| `gasho-daemon attach <ターミナルの名前>` | 実行中の Claude Code の画面を開く。`gasho-` で始まるターミナルの名前は、引数なしで `gasho-daemon attach` を実行すると一覧で確認できる。Ctrl+] で抜けても、セッションは動作を続ける |
| `gasho-daemon session fork <名前>` | それまでの会話を引き継いだ、新しいセッションを作成する |
| `gasho-daemon session remove <名前>` | セッションを終了し、Gasho の一覧から削除する。会話の記録は残る |

### 作業の状態を確認する

`gasho-daemon session list` の出力に含まれる状態で確認できます。`--json` を付けると、JSON で出力されます。

| 状態 | 意味 |
| --- | --- |
| `busy` | 作業中 |
| `waiting` | 確認待ち（質問への回答を待つ場合を含む） |
| `idle` | 次の指示待ち（休止中を含む） |
| `unknown` | 状態を取得できない |

回答の本文を出力するコマンドはありません。スクリプトで結果を利用する場合は、「結果を result.md に書いて」のように、ファイルへの書き出しを指示してください。

## worktree

| コマンド | 内容 |
| --- | --- |
| `gasho-daemon worktree name <フォルダー> <名前>` | サイドバーに表示する名前を設定する。`--clear` で解除する |
| `gasho-daemon worktree remove <フォルダー>` | セッションを終了してから、フォルダーを削除する。ブランチは残る |

`worktree remove` は、未コミットの変更や未 push のコミットがある場合、何も削除せずに終了します。それでも削除する場合は `--force` を付けます。

## 自動処理

`gasho-daemon automation` で、GitHub のイベントや時刻をトリガーにセッションを起動します。使い方は、「[自動処理](automations.md#コマンドで作成する)」をご覧ください。

## アカウント

Claude Code のアカウントの一覧表示と、Anthropic 互換の API を提供するサーバーの追加・削除ができます。

```sh
gasho-daemon account list
gasho-daemon account add-api --name <名前> \
  --url <URL> --model <モデル> --key-file <ファイル>
gasho-daemon account remove <ID>
```

API キーは、ファイルまたは標準入力（`--key-stdin`）から読み込みます。`remove` で削除できるのは、`add-api` で追加したものだけです。

## gasho-daemon の管理

| コマンド | 内容 |
| --- | --- |
| `gasho-daemon doctor` | 必要なものがそろっているかを確認する |
| `gasho-daemon update [バージョン]` | 最新バージョンに更新する。バージョンを指定することもできる |
| `gasho-daemon register --server <URL> --code <登録コード>` | Gasho サーバーに登録する。登録し直す場合も同じ |
| `gasho-daemon hooks install` | [通知・権限の確認・計画の承認に使用する hooks](daemon-setup.md#確認と通知をアプリで受け取る) を設定する |
| `gasho-daemon service install` | 設定を読み込み直して再起動する |

ほかのコマンドとオプションは、`gasho-daemon --help` で確認できます。

## gasho-hub の管理

| コマンド | 内容 |
| --- | --- |
| `gasho-hub pair` | 登録コードを発行する。10 分間有効で、1 回だけ使用できる |
| `gasho-hub devices` | 登録済みのアプリとマシンの一覧 |
| `gasho-hub revoke <ID>` | 登録を取り消す |
| `gasho-hub plugin list` | インストール済みのプラグインの一覧 |
| `gasho-hub plugin add <フォルダー>` | ビルドしたプラグインをインストールする。`--link` を付けると、[フォルダーを直接参照する](plugins.md#4-ビルドして-gasho-にインストールする) |
| `gasho-hub plugin remove <ID>` | プラグインとその設定を削除する |
| `gasho-hub service install` | 設定を読み込み直して再起動する |
| `gasho-hub service use <バージョン>` | インストール済みの別のバージョンに切り替える |
