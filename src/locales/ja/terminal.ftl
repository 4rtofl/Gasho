# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### ターミナルからの移行 (/terminal/). What is in the first figure is in src/components/terminal/Move.astro.

terminal-about = ターミナルで進めている Claude Code の会話を、Gasho で続けられます。引き継ぎの手順と、ターミナルとの違い、アプリでの操作方法、ターミナルが必要な操作をまとめました。
terminal-heading = <span class="phrase">ターミナルの会話を</span> <span class="phrase">Gasho に引き継ぐ</span>
terminal-says = <code>~/.claude</code> の設定とログインを、そのまま使えます。

## What to do before

terminal-before = 引き継ぐ前に準備する
terminal-before-settings = オプションと環境変数を設定に書く
terminal-before-settings-why = <code>claude</code> に付けたオプションと、<code>export</code> した環境変数は引き継がれません。
terminal-before-mcp = リポジトリの MCP サーバーを許可する
terminal-before-mcp-why = リポジトリのフォルダーで <code>claude</code> を起動し、表示された確認で許可します。許可していないサーバーは、Gasho でも使えません。
terminal-before-hooks = アプリから確認に答えられるようにする
terminal-before-hooks-why = <code>~/.claude/settings.json</code> に hooks を追加します。既存の hooks は残ります。

## What is different

terminal-changes = ターミナルとの違い
terminal-changes-added = 起動時に追加される設定を見る
terminal-changes-does = 操作
terminal-changes-terminal = ターミナル
terminal-changes-gasho = Gasho
terminal-sessions = 複数のセッションを動かす
terminal-sessions-terminal = タブを切り替えて、1 つずつ見る
terminal-sessions-gasho = 作業中か確認待ちかが、一覧で分かる
terminal-closing = 画面を閉じる
terminal-closing-terminal = 作業も終了する（tmux を使えば続く）
terminal-closing-gasho = 作業は続く
terminal-machines = 別のマシンで動かす
terminal-machines-terminal = SSH で接続する
terminal-machines-gasho = どのマシンのセッションも、同じ一覧に並ぶ
terminal-asked = 確認に答える
terminal-asked-terminal = そのターミナルを開いて選ぶ
terminal-asked-gasho = ボタンで選ぶ。通知も受け取れる
terminal-kept = 会話の記録の保存場所
terminal-kept-terminal = <code>~/.claude/projects/</code>
terminal-kept-gasho = 同じ場所。セッションを開いている間は、<a href="/how-it-works/#services">Anthropic のサーバー</a>にも保存される

## The same in the app: what is typed in the terminal is in src/components/terminal/Keys.astro

terminal-keys = ターミナルの操作をアプリで行う
terminal-keys-shortcuts = キーボードショートカットを見る
terminal-keys-stop = 同じように使える。「停止」を押しても止まる
terminal-keys-model = 入力欄の下で選ぶ
terminal-keys-resume = 「過去の会話」から開く
terminal-keys-usage = 画面の一番下に表示される
terminal-keys-commands = 入力欄に、同じように入力する
terminal-keys-files = 同じように使える。ファイル名の候補は出ない
terminal-keys-image = 画像の貼り付け
terminal-keys-start = タブの右の「＋」を押す
terminal-keys-folder = サイドバーで worktree を選ぶ

## What the app does not have

terminal-lacks = アプリでできない操作
terminal-lacks-says = エージェントを実行するマシンで <code>gasho-daemon attach &lt;名前&gt;</code> を実行すると、ターミナルで操作できます。<code>Ctrl+]</code> で閉じても、作業は続きます。
terminal-lacks-names = セッションの名前の調べ方を見る
terminal-lacks-commands = 送れないコマンドの一覧を見る
terminal-lacks-does = 操作
terminal-lacks-instead = 代わりの方法
terminal-diff = 変更の差分を見る
terminal-diff-instead = エディターか GitHub の PR で見る
terminal-mode = 権限モードを切り替える（Shift+Tab）
terminal-mode-instead = ターミナルに表示して操作する
terminal-panels = /rewind・/permissions・/hooks・/memory などの画面を開く
terminal-status = 独自のステータスラインを表示する
terminal-status-instead = コンテキストと使用量は、画面の一番下に表示される
terminal-agents = worktree を使うサブエージェントを動かす
terminal-agents-instead = Claude が別のセッションとして起動し、サイドバーに並ぶ
