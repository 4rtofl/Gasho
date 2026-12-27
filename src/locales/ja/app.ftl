# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### What the app itself says, in every picture of it.

app-home = ホーム
app-terminals = 端末
app-plugins = プラグイン
app-settings = 設定
app-account = アカウント
app-files = ファイル
app-shell = シェル
app-list = 一覧
app-copy = コピー
app-close = 閉じる
app-cancel = キャンセル
app-send = 送信
app-brief = 簡潔
app-working = 作業中
app-waiting = 確認待ち
app-idle = 待機中
app-running = 実行中
app-done = 完了
app-starting = 起動しています…
app-happening = いまの様子
app-sent = 送った指示
app-past-day = 過去24時間
app-default = 既定
app-confirm = 確認
app-permission = 権限の確認
app-allow = 許可
app-deny = 拒否
# What the tool is given that waits for a permission.
app-permission-input = 入力
app-question = Claude からの質問
app-question-other = その他（自分の言葉で答える）
app-plan = 計画の承認
app-screen-permission = 画面の許可
app-answer = 回答する
app-continue = 続けて指示する
app-interrupt = 割り込んで指示する
app-no-talk = まだ会話がありません
app-open-session = セッションを開く
app-new-session = 新しいセッション
app-switch-account = アカウントを切り替え
app-switch = 切り替える
app-just-now = たった今
app-minutes-ago = { $count } 分前
app-hours-ago = { $count } 時間前
app-yesterday = 昨日
# The line over a prompt: the how manieth it is, and when it was sent.
app-prompt = { $count } 件目 · あなた · { $time }
app-board = カンバン
app-board-mine = 自分の番
app-board-agent = エージェント作業中
app-board-github = GitHub 待ち
app-board-review = レビュー待ち
app-board-repositories = 表示するリポジトリ
app-board-make = プラグインを作る
app-board-refresh = 今すぐ見直す
# Why a card is in its column.
app-board-why-no-pull = PR がまだない
app-board-why-working = Claude が作業している
app-board-why-asks = Claude が答えを待っている
app-board-why-ci = CI が動いている
app-board-why-ci-failed = CI が落ちた
app-board-why-review = PR がレビュー待ち
app-board-why-merged = マージ済み
app-board-count = { $repositories } 個の repo・{ $cards } 枚のカード
app-board-updated = { $time } 更新
# The menu of a card.
app-board-menu-implement = Issue を実装する
app-board-menu-open = { $session } を開く
app-board-menu-block = Blocked にする

## A turn, and the steps of the agent's work in it

app-online = 接続中
app-done-in = 完了 { $time } · { $minutes } 分
app-working-since = 作業中 · { $time } から
app-errors = エラー { $count } 件
# The steps, while it works on them.
app-steps = 作業の工程
app-steps-done = { $all } 件中 { $done } 件完了
app-steps-tools = ツール { $count } 件
# { $count }: the how manieth it is.
app-steps-tool = ツール { $count } 件 · { $tool }
# The same beside its answer, while it waits to go on.
app-steps-beside = 作業工程
app-steps-waits = 待っているもの
app-steps-then = 終わったら
app-agent-placeholder = Agent への指示を入力…

## The dialog that starts a session

app-launcher = 新しいセッションを起動する
app-launcher-agent = エージェント
app-launcher-folder = フォルダー
app-launcher-launch = 起動する

## The Reactions

app-reaction-new = 新しい Reaction
app-reaction-log = 記録
app-reaction-draft = 作りかけ
app-reaction-on = 有効
app-reaction-about = この会話で、いつ何をするかを決めます。<span class="phrase">たとえば</span>「PR にレビューが付いたら、その worktree で指摘を直して」と書いてください。
app-reaction-placeholder = いつ何をするかを書く
# Instead of app-prompt, over a turn that the Reaction has started.
app-reaction-ran = { $count } 件目 · { $name } が動いた · { $time }

## The home

app-home-counts = { $machines } 台の working server・{ $sessions } セッション
# The sessions in a state: the names of two of them, and how many more there are.
app-home-names = { $first }、{ $second } ほか { $count } 件
app-home-none = なし
app-home-sessions = セッション
app-home-machine = 接続中・セッション { $sessions }

## Pressed or looked for in a step. A text has each of them as a value, { $appRegister } (src/texts.ts)

app-code = 登録コード
app-register = 登録する
app-connect = 接続する
app-install = インストール
app-add-repository = リポジトリを追加
app-clone = GitHub から clone…
app-trust = 信頼して起動する
app-browse = 探す
app-put-in = 入れる
app-chat = Claude でチャットを始める
app-orchestration = オーケストレーション
# One of the themes in its settings: a light one.
app-theme-light = ライト
