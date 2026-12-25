<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# 仕組み

Gasho は、アプリ・Gasho サーバー・`gasho-daemon` の 3 つで構成されています。セッションはエージェントを実行するマシンで動作し、アプリで状況を見たり、指示を送ったりします。

指示・回答・コード・ログイン情報の経路と保存先は、[仕組みとデータの流れ](https://gasho.app/how-it-works/)のページに図で掲載しています。指示と回答は、自分でインストールした Gasho サーバーを経由し、Gasho の開発元には送信されません。

## 各プログラムの役割

| 名前 | 実行場所 | 役割 |
| --- | --- | --- |
| アプリ | 手元のパソコン | 画面を表示し、操作と指示を Gasho サーバーに送る |
| `gasho-hub` | Gasho サーバー（ポート 7742） | アプリと `gasho-daemon` の通信を中継し、登録・通知・設定を保存する |
| `gasho-web` | Gasho サーバー（ポート 7740） | ブラウザーで開く画面を配信する |
| `gasho-daemon` | エージェントを実行するマシン | セッションを起動し、会話・Git・ファイルの内容を読み取って送る |
| `gasho-terminal-host` | エージェントを実行するマシン | ターミナルの代わりに Claude Code を実行する。`gasho-daemon` とは独立して動作するため、`gasho-daemon` を更新してもセッションは停止しない |
| `gasho-senju` | 操作対象のパソコン | エージェントの指示に従って画面を撮影し、マウスとキーボードを操作する（Beta） |

アプリと `gasho-daemon` は、どちらも自分から Gasho サーバーに接続します。外部からの接続を受け付けるのは、Gasho サーバーのマシンだけです。

## 指示の送信から回答の表示まで

1. アプリが、指示を Gasho サーバーに送る
2. Gasho サーバーが、対象のセッションがあるマシンの `gasho-daemon` に指示を渡す
3. `gasho-daemon` が、エージェントに指示を送る。Claude Code には、ターミナルでの入力と同じ方法で送る。Codex・Antigravity・Qwen Code には、公式コマンドが外部プログラム向けに提供している方法（Codex は app-server、ほかの 2 つは ACP）を使用する
4. エージェントが会話の記録に追記した内容を `gasho-daemon` が読み取り、Gasho サーバーに送る
5. Gasho サーバーが、その会話を開いている画面に内容を送る

Gasho は、Claude Code や Codex の公式コマンドをそのまま実行します。使用できるモデルと使用量の上限は、ターミナルで使う場合と同じです。

## データの保存先と保存期間

| データ | 保存先 | 保存期間 |
| --- | --- | --- |
| コードと worktree | エージェントを実行するマシン | 自分で削除するまで |
| Claude Code の会話の記録 | 同じマシンの `~/.claude/projects/` | [Claude Code の設定](https://code.claude.com/docs/ja/data-usage)に従う。初期設定は 30 日 |
| 上記の記録（Remote Control の接続中の分） | [Anthropic のサーバー](iphone.md#会話の記録の保存先) | Anthropic の規定に従う |
| 指示に添付したファイル | 同じマシンの `~/.local/share/gasho/attachments/` | セッションを終了するまで。休止しても残る |
| エージェントのログイン情報 | 同じマシン（各エージェントの公式コマンドが保存） | ログアウトするまで |
| 操作の記録（指示と回答は先頭 300 文字まで） | Gasho サーバーの `~/.local/share/gasho/hub.db` | 7 日 |
| 通知（回答は先頭 300 文字まで） | 同じ `hub.db` | 30 日 |
| 日ごとのトークンの使用量 | 同じ `hub.db` | 370 日 |
| 現在のセッションの一覧（名前、フォルダー、送信待ち・確認待ちの内容） | 同じ `hub.db` | 変更のたびに上書き |
| 登録情報、worktree に付けた名前 | 同じ `hub.db` | 自分で削除するまで。登録は、取り消した時刻も残る |
| 更新前の `hub.db` のバックアップ | 同じフォルダーの `hub.db.before-<バージョン>` | 次に更新するまで |
| 文字の大きさや送信のキーなどの設定 | アプリを使うパソコン | 自分で削除するまで |

`gasho-daemon hooks install` を実行したマシンでは、ターミナルで起動した `claude` の操作の記録も、同じように 7 日間保存されます。

## ポートと通信先

ファイアウォールの設定や、社内での利用申請に使える一覧です。

| ポート | 用途 | 許可が必要な場合 |
| --- | --- | --- |
| 7742 | Gasho サーバーの `gasho-hub` | アプリ・ブラウザー・`gasho-daemon`・Gasho Senju が別のマシンにある場合 |
| 7740 | Gasho サーバーの `gasho-web` | 別のパソコンのブラウザーで開く場合 |
| 7741 | エージェントを実行するマシンの `gasho-daemon` | 不要（同じマシン内からのみ接続できる） |

外部との通信には HTTPS（443）を使用します。インストーラーは、インストール先のマシンに SSH（通常は 22）でも接続します。

| 通信先 | 接続元 | 用途 |
| --- | --- | --- |
| `gasho.4rtofl.org` | アプリ・インストーラー・Gasho サーバー・`gasho-daemon` | 新しいバージョンの確認とダウンロード |
| `github.com`・`release-assets.githubusercontent.com` | 上と同じ 4 つ | 配布ファイルのダウンロード |
| `github.com` | エージェントを実行するマシンの `gh` と `git` | リポジトリの clone と push |
| `claude.ai` | エージェントを実行するマシン | インストーラーによる Claude Code のインストール |
| `api.github.com` | Gasho サーバーと、エージェントを実行するマシンの `gh` | プラグインの一覧、Issue と PR のカード、自動処理 |
| `avatars.githubusercontent.com` | アプリ | Issue と PR のカードに表示する作成者のアイコン |
| 回答に含まれる画像の配信元 | アプリ | 画像の表示 |
| エージェントの提供元のサービス（Qwen Code と API 接続では、設定した接続先） | エージェントを実行するマシン | エージェントの動作に必要。Claude Code の通信先は、[公式の一覧](https://code.claude.com/docs/ja/network-config)を参照 |

インストールしたプラグインや、エージェントが実行するコマンドは、上記以外にも接続することがあります。ブラウザーで開いた Gasho の通知をオンにすると、Gasho サーバーは、ブラウザーの提供元の通知サービスにも接続します。

## Gasho から起動したセッションに追加されるもの

Gasho から起動した Claude Code には、次のものが追加されます。Gasho が起動時に指定するため、`~/.claude/settings.json` は変更されません。

- **Remote Control**：[スマートフォンの Claude アプリから操作する](iphone.md)ための、Claude Code の公式機能
- **スキル**：worktree を作成してセッションを起動する、自動処理を作成する、worktree を削除する、Chrome で動作を確認する、の 4 つ
- **MCP のツール**：「作業工程」に工程を表示するツール、回答に図を表示するツール、Gasho Senju をインストールしたパソコンの画面を操作するツール
- **ステータスライン**：コンテキストと使用量をアプリに送る。自分で設定したステータスラインも、ターミナルではこれまでどおり表示される
- **追加の指示**：worktree での作業方法と、上記のツールの使い方
- **hook**：質問をアプリに表示する。Claude が別の worktree でサブエージェント（Claude Code の内部で実行される別の Claude）を起動しようとしたときは、その作業もアプリの一覧に表示されるように、代わりに Gasho のセッションを起動させる

権限の確認と計画の承認をアプリに表示し、通知を届ける hooks は、これとは別に [`gasho-daemon hooks install`](daemon-setup.md#確認と通知をアプリで受け取る) で `~/.claude/settings.json` に追加します。

Codex・Antigravity・Qwen Code にも同じツールを提供し（画面操作のツールは Qwen Code を除く）、worktree で作業する場合は Gasho のセッションを起動するように指示します。

## セッションの休止

90 分間使用しなかったセッションは、メモリを解放するために自動で休止します。会話は保存されているため、次に指示を送ると続きから再開します。作業中と確認待ちのセッションは休止しません。

## アプリの描画

アプリは、ブラウザーを内蔵しない Rust 製のネイティブアプリです。画面は、エディターの Zed と同じ GPUI で描画します。

| 操作 | 描画にかかる時間 |
| --- | --- |
| 1,000 個のセッションから検索しているコマンドパレットで、選択行を 1 つ移動する | 1.26 ms |
| 500 個の worktree があるサイドバーを再描画する | 3.8 ms |

Linux のリリースビルドで計測した中央値で、GPU の描画時間は含みません。60 Hz の画面では、1 フレームは 16.7 ms です。

## 関連資料

- [Gasho.Hub の docs](https://github.com/4rtofl/Gasho.Hub/tree/main/docs)：インストール、更新の流れ、アプリや `gasho-daemon` との通信メッセージ
- [Gasho.Daemon の docs](https://github.com/4rtofl/Gasho.Daemon/tree/main/docs)：インストール、アカウントの保護、エージェントごとの実行方法
- [Gasho.Legacy の docs](https://github.com/4rtofl/Gasho.Legacy/tree/main/docs)：現在の構成に分割する前の設計と調査の記録
