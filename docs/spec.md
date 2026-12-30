<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# 仕組み

Gasho はアプリ・Gasho サーバー・`gasho-daemon` の 3 つで構成されています。セッションはエージェントを実行するマシンで動き、アプリから状況の確認や指示の送信を行います。

指示・回答・コード・ログイン情報の経路と保存先は[仕組みとデータの流れ](https://gasho.app/how-it-works/)のページに図で載せています。指示と回答は自分で立てた Gasho サーバーを経由し、Gasho の開発元には送信されません。

## 各プログラムの役割

| 名前 | 実行場所 | 役割 |
| --- | --- | --- |
| アプリ | 手元のパソコン | 画面を表示し、操作と指示を Gasho サーバーに送る |
| `gasho-hub` | Gasho サーバーのマシン（ポート 7742） | アプリと `gasho-daemon` の通信を中継し、登録・通知・設定を保存する |
| `gasho-daemon` | エージェントを実行するマシン | セッションを起動し、会話・Git・ファイルの内容を読み取って送る |
| `gasho-terminal-host` | エージェントを実行するマシン | ターミナルの代わりに Claude Code を実行する。`gasho-daemon` とは独立して動くため、`gasho-daemon` を更新してもセッションは止まらない |
| `gasho-senju` | エージェントが操作するパソコン | エージェントの指示に従って画面を撮影し、マウスとキーボードを操作する（Beta） |

アプリと `gasho-daemon` はどちらも自分から Gasho サーバーに接続するため、外部からの接続を受け付けるのはサーバー側のマシンだけです。

## 指示の送信から回答の表示まで

1. アプリが指示を Gasho サーバーに送る
2. Gasho サーバーが対象のセッションがあるマシンの `gasho-daemon` に指示を渡す
3. `gasho-daemon` がエージェントに指示を送る。Claude Code にはターミナル入力と同じ方法で送り、Codex・Antigravity・Qwen Code には公式コマンドが外部プログラム向けに用意している仕組み（Codex は app-server、ほかの 2 つは ACP）を使う
4. エージェントが会話の記録に追記した内容を `gasho-daemon` が読み取って Gasho サーバーに送る
5. Gasho サーバーがその会話を開いている画面に内容を送る

Gasho は Claude Code や Codex の公式コマンドをそのまま実行します。使えるモデルと使用量の上限はターミナルで使う場合と同じです。Claude Code の設定を組織全体でそろえる場合は公式の[管理設定](https://code.claude.com/docs/ja/managed-settings)を使います。

## データの保存先と保存期間

| データ | 保存先 | 保存期間 |
| --- | --- | --- |
| コードと worktree | エージェントを実行するマシン | 自分で削除するまで |
| Claude Code の会話の記録 | 同じマシンの `~/.claude/projects/` | [Claude Code の設定](https://code.claude.com/docs/ja/data-usage)に従う。初期設定は 30 日。[手動で削除](https://code.claude.com/docs/ja/claude-directory#clear-local-data)もできる |
| 上記の記録（Remote Control の接続中の分） | [Anthropic のサーバー](iphone.md#anthropic-のサーバーに保存される記録) | Anthropic の規定に従う |
| 指示に添付したファイル | 同じマシンの `~/.local/share/gasho/attachments/` | セッションを終了するまで。休止しても残る |
| エージェントのログイン情報 | 同じマシン（各エージェントの公式コマンドが保存） | ログアウトするまで |
| 操作の記録（指示と回答は先頭 300 文字まで） | Gasho サーバーの `~/.local/share/gasho/hub.db` | 7 日 |
| 通知（回答は先頭 300 文字まで） | 同じ `hub.db` | 30 日 |
| 日ごとのトークンの使用量 | 同じ `hub.db` | 370 日 |
| 現在のセッションの一覧（名前、フォルダー、送信待ち・確認待ちの内容） | 同じ `hub.db` | 変更のたびに上書き |
| 登録情報、worktree に付けた名前 | 同じ `hub.db` | 自分で削除するまで。登録は取り消した時刻も残る |
| 更新前の `hub.db` のバックアップ | 同じフォルダーの `hub.db.before-<バージョン>` | 次に更新するまで |
| 文字の大きさや送信のキーなどの設定 | 手元のパソコン | 自分で削除するまで |

送信待ちの指示は 500 文字まで（日時を指定した指示は全文）、許可待ちの編集は 4,000 文字まで保存します。承認待ちの計画は回答するまで保持され、アプリで開いたファイルの内容は Gasho サーバーに保存しません。会話に表示される編集やコマンドの結果は 1 件 2,000 文字までアプリに送信します。

`gasho-daemon hooks install` を実行したマシンでは、ターミナルで起動した `claude` の操作の記録も同じように 7 日間保存されます。

## ポートと通信先

ファイアウォールの設定や社内での利用申請に使える一覧です。

| ポート | 用途 | 許可が必要な場合 |
| --- | --- | --- |
| 7742 | Gasho サーバーの `gasho-hub` | アプリ・`gasho-daemon`・Gasho Senju が別のマシンにある場合 |
| 7740 | Gasho サーバーの `gasho-hub` | 以前の URL（7740 番ポート）で登録したマシンやアプリに新しい URL を伝える場合 |
| 7741 | エージェントを実行するマシンの `gasho-daemon` | 不要（同じマシン内からのみ接続できる） |

外部との通信には HTTPS（443）を使い、インストーラーはインストール先のマシンに SSH（通常は 22）でも接続します。

プロキシを経由する場合、Claude Code の[プロキシの設定](https://code.claude.com/docs/ja/network-config#proxy-configuration)は `~/.claude/settings.json` の `env` に記述します。シェルで `export` した値は Gasho から起動したセッションに引き継がれません。

| 通信先 | 接続元 | 用途 |
| --- | --- | --- |
| `gasho.4rtofl.org` | アプリ・インストーラー・Gasho サーバー・`gasho-daemon` | 新しいバージョンの確認とダウンロード |
| `github.com`・`release-assets.githubusercontent.com` | 上と同じ 4 つ | 配布ファイルのダウンロード |
| `github.com` | エージェントを実行するマシンの `gh` と `git` | リポジトリの clone と push |
| `claude.ai` | エージェントを実行するマシン | インストーラーによる Claude Code のインストール |
| `api.github.com` | Gasho サーバーと実行先のマシンの `gh` | プラグインの一覧、Issue と PR のカード、自動処理 |
| `avatars.githubusercontent.com` | アプリ | Issue と PR のカードに表示する作成者のアイコン |
| 回答に含まれる画像の配信元 | アプリ | 画像の表示 |
| AI サービス（Qwen Code と API 接続では設定した接続先） | エージェントを実行するマシン | エージェントの動作と使用量の取得に必要。Claude Code の通信先は[公式の一覧](https://code.claude.com/docs/ja/network-config)を参照 |

開発元のサーバー（`gasho.4rtofl.org`）が止まっても Gasho は使えます。止まっている間は更新の確認とダウンロードだけができません。

インストールしたプラグインやエージェントが実行するコマンドは、上記以外にも接続することがあります。

## 外部に送信されるデータ

エージェントの動作に必要な通信のほか、次のデータが送信されます。リクエストには Web サイトを開くときと同じく IP アドレスが含まれます。

- **会話の見出しの作成**：回答が終わるたびに、指示の先頭 300 文字と回答の 6,000 文字までを Claude の Haiku モデルに送信します。Codex・Antigravity・Qwen Code の会話も対象です（API 接続のセッションではその接続先に送信し、Claude Code を使えないマシンでは送信しません）。回答の 1 行目を[見出しとして使う形式](usage.md#会話の表示)にするとこの送信は行われません
- **会話の記録**：Claude Code のセッションを開いている間、[Remote Control](iphone.md#anthropic-のサーバーに保存される記録) によって Anthropic のサーバーにも保存されます
- **画面のスクリーンショット**：[画面操作](screen.md)（Beta）を許可すると、エージェントが操作するパソコンの画面全体を撮影して AI サービスに送信します。[設定](screen.md#操作を許可する)を「使わせない」にすれば送信されません
- **画像の取得**：回答に含まれる画像や Issue・PR カードのアイコンを表示するとき、アプリが画像の配信元へ取得リクエストを送ります。無効にする設定はありません
- **プラグインの通信**：外部と通信するプラグインはプラグインごとに異なる相手へデータを送ります。そのプラグインを入れなければ送信されません
- **Gasho サーバーの更新の確認**：30 分ごとに現在のバージョンを `gasho.4rtofl.org` に送信します。`~/.config/gasho/hub.env` に `GASHO_LATEST_CHECK=off` を追記して Gasho サーバーを再起動すると止まります
- **アプリの更新の確認**：起動時と 1 時間ごとに最新バージョン番号を `gasho.4rtofl.org` から取得します。現在のバージョンやマシン情報は送信しません（対象は 1.127 以降のアプリ。無効にする設定はありません）
- **インストールと更新**：実行時に現在のバージョンとマシンの種類を `gasho.4rtofl.org` と GitHub に送信します
- **プラグインの一覧**：6 時間ごとに `gh` のログイン情報を使って GitHub から取得します。`gh` でログインしていないマシンでは取得しません

該当するソースコードは[Claude Code の起動](https://github.com/4rtofl/Gasho.Daemon/blob/main/daemon/src/launch.rs)・[見出しの作成](https://github.com/4rtofl/Gasho.Daemon/blob/main/daemon/src/turn_titles.rs)・[更新の確認](https://github.com/4rtofl/Gasho.Hub/blob/main/go/internal/latest/latest.go)・[プラグインの一覧](https://github.com/4rtofl/Gasho.Hub/blob/main/go/internal/catalog/catalog.go)・[ダウンロード](https://github.com/4rtofl/Gasho.Daemon/blob/main/daemon/src/release.rs)です。

## Gasho から起動したセッションに追加されるもの

Gasho から起動した Claude Code には次のものが追加されます。起動時に指定する仕組みのため `~/.claude/settings.json` は変わりません。

- **Remote Control**：[スマートフォンの Claude アプリから操作する](iphone.md)ための Claude Code 公式機能
- **スキル**：worktree を作成してセッションを起動する、自動処理を作成する、worktree を削除する、Chrome で動作を確認するの 4 つ
- **MCP のツール**：「作業工程」に工程を表示するツール、回答に[グラフや表](usage.md#会話の表示)を表示するツール、[画面操作](screen.md)のツール
- **ステータスライン**：コンテキストと使用量をアプリに送る。自分で設定したステータスラインもターミナルではこれまでどおり表示される
- **追加の指示**：worktree での作業方法と上記ツールの使い方
- **hook**：質問をアプリに表示する。Claude が別の worktree でサブエージェント（Claude Code 内で実行される別の Claude）を起動しようとしたときは、アプリの一覧に表示されるよう代わりに Gasho のセッションを起動させる

権限の確認と計画の承認をアプリに表示し通知を届ける hooks は、これとは別に [`gasho-daemon hooks install`](daemon-setup.md#確認と通知をアプリで受け取る) で `~/.claude/settings.json` に追加します。

Codex・Antigravity・Qwen Code にも同じツールを提供し（画面操作のツールは Qwen Code を除く）、worktree で作業する場合は Gasho のセッションを起動するよう指示します。

## セッションの休止

90 分間使用しなかったセッションはメモリを解放するために自動で休止します。会話は保存されているため、次に指示を送ると続きから再開します。作業中や確認待ちのセッションは休止しません。

## アプリの描画

アプリはブラウザーを内蔵しない Rust 製のネイティブアプリで、画面はエディターの Zed と同じ GPUI で描画します。

| 操作 | 描画にかかる時間 |
| --- | --- |
| 1,000 個のセッションから検索しているコマンドパレットで選択行を 1 つ移動する | 1.26 ms |
| 500 個の worktree があるサイドバーを再描画する | 3.8 ms |

Linux のリリースビルドで計測した中央値で、GPU の描画時間は含みません。60 Hz の画面では 1 フレームは 16.7 ms です。

## 関連資料

- [Gasho.Hub の docs](https://github.com/4rtofl/Gasho.Hub/tree/main/docs)：インストール、更新の流れ、アプリや `gasho-daemon` との通信メッセージ
- [Gasho.Daemon の docs](https://github.com/4rtofl/Gasho.Daemon/tree/main/docs)：インストール、アカウントの保護、エージェントごとの実行方法
- [Gasho.Legacy の docs](https://github.com/4rtofl/Gasho.Legacy/tree/main/docs)：現在の構成に分割する前の設計と調査の記録
