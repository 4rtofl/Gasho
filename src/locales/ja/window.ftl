# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### The app's window in the introduction of the top page (components/window/), screen by screen. When each of them says
### something is in scenes.ts there. Other pictures of the same screens have some of this, too.

## The scenes

window-send = 指示を送る
window-change = 画面を変更する
window-automate = 自動処理を設定する
window-parallel = 並行して動かす

## What several of the screens have

window-online = 接続中
window-done = 完了 { $time } · { $minutes } 分
window-working-since = 作業中 · { $time } から
window-errors = エラー { $count } 件
# The steps of the agent's work, while it works on them.
window-steps = 作業の工程
window-steps-done = { $all } 件中 { $done } 件完了
window-steps-tools = ツール { $count } 件
# { $count }: the how manieth it is.
window-steps-tool = ツール { $count } 件 · { $tool }
# The same beside its answer, while it waits to go on.
window-steps-beside = 作業工程
window-steps-waits = 待っているもの
window-steps-then = 終わったら

## The dialog that starts a session

window-launcher = 新しいセッションを起動する
window-launcher-agent = エージェント
window-launcher-folder = フォルダー
window-launcher-launch = 起動する

## The session of the login error: what was there before, and the request that is typed

window-login-check = ログイン画面の動作を確認して
window-login-found = パスワードを間違えると画面がクラッシュします
window-login-tried = ログイン画面で 3 つのケースを試しました。
window-login-case = 操作
window-login-result = 結果
window-login-right = 正しいパスワードを入力
window-login-right-result = ログイン成功
window-login-empty = 未入力のまま送信
window-login-empty-result = 入力欄の下にエラーを表示
window-login-wrong = 誤ったパスワードを入力
window-login-wrong-result = 画面がクラッシュ

window-login-ask = クラッシュを修正して PR を作って
window-login-step-cause = クラッシュの原因を調べる
window-login-step-fix = エラーを修正する
window-login-step-tests = テストを追加する
window-login-step-pull = PR を作成する
window-login-step-ci = CI を待つ
window-login-cause = パスワードを間違えると、<code>LoginForm</code> が <code>undefined</code> を参照してクラッシュしていました。
window-login-fix-shows = 入力欄の下にエラーメッセージを表示
window-login-fix-tests = パスワードを間違えた場合のテストを 2 件追加
window-login-reports = CI が終わったら結果を報告します。
window-login-waits = PR #42 の CI の終了
window-login-then = CI の結果を報告する

## The page of the plugins

window-plugins-search = 名前・できることで探す
window-plugins-installed = 入れているもの
window-plugins-updates = 更新
window-plugins-links = 連携
window-plugins-work = 作業の管理
window-plugins-watch = 監視
window-plugins-look = 見た目
window-plugins-tools = 開発ツール
window-plugins-themes = テーマ
window-plugins-others = その他
# { $count }: what the plugin may do.
window-plugins-permissions = 操作 { $count }

## The Kanban board, and the panel on its right, where Claude writes its rule

window-board-counts = { $repositories } 個の repo・{ $cards } 枚のカード
window-board-reloaded = <b>my-board</b> を読み込み直しました。{ $count } 枚のカードの列が変わりました。
window-board-none = なし
# Why a card is in its column.
window-board-ci = CI 実行中
window-board-merged = マージ済み

# The button and the title of the panel.
window-board-make = プラグインを作る
window-board-talk = 新しい会話
window-board-new = 新しく作る
# { $repositories }: their names.
window-board-used = 使っている repo：{ $repositories }
window-board-plugin = 新しいプラグイン
window-board-name = 名前
window-board-use = 使う repo
window-board-no-plugins = プラグインなし
window-board-sample = 見本（example）を写して始める
window-board-first = はじめに頼むこと
window-board-idea-failed = CI が落ちている PR のカードを「自分の番」に置く
window-board-idea-draft = Draft の PR のカードを「自分の番」に置く
window-board-idea-labels = PR のラベルで、カードを置く列を決める
window-board-placeholder = どのカードを、どの列に置くかを書く
window-board-sends = 送ると my-board を作り、{ $repositories } で使います

window-board-ask = 全部「自分の番」に入っているので、進捗ごとに列を分けて
window-board-reads = カードの情報を調べています。
window-board-writes = 列を決めるルールを書いています。
window-board-answer = 進捗に応じてカードを列に分けるようにしました

## A Reaction: what the conversation about it settles, and what comes of it

window-reaction-new = 新しい Reaction
window-reaction-log = 記録
window-reaction-draft = 作りかけ
window-reaction-on = 有効
window-reaction-open = いつ何をするかは、まだ決まっていません。下の会話で決めます。
window-reaction-when = sample-app の PR にレビューが付いたとき
window-reaction-if = 条件：判定が変更の要求
window-reaction-where = フォルダー：PR のブランチの worktree
window-reaction-says = 送る文：指摘に対応して返信して
window-reaction-about = この会話で、いつ何をするかを決めます。<span class="phrase">たとえば</span>「CI が失敗したら、原因を調べて修正して」と書いてください。
window-reaction-placeholder = いつ何をするかを書く

window-reaction-ask = レビューで修正を依頼されたら対応して返信して
window-reaction-sets = トリガーと送信する指示を設定しています。
window-reaction-answer = レビューで修正を依頼されたら、対応して返信します
window-reaction-answer-when = sample-app の PR に変更の要求のレビューが付くと、そのブランチの worktree でセッションを起動します。
window-reaction-answer-where = 対応した内容と返信は、ここに表示します。

# Instead of app-prompt, over a turn that the Reaction has started.
window-reaction-ran = { $count } 件目 · { $name } が動いた · { $time }
# { $pull }: the title of the pull request.
window-reaction-event = 出来事：<u>レビュー #42 { $pull }（変更の要求）</u>
window-reaction-reads = レビューの指摘を読んでいます。
window-reaction-works = 2 件の指摘に対応しています。
window-reaction-done = 2 件の指摘に対応して返信しました
window-reaction-done-words = 「エラーメッセージがほかの画面と違う」<br>ほかの画面と同じ表現にそろえました。
window-reaction-done-twice = 「連打すると 2 回送信される」<br>送信中はボタンを無効にしました。
window-reaction-done-tests = テストを 2 件追加し、すべて成功しました。どちらの指摘にも対応内容を返信済みです。

## The home

window-home-counts = { $machines } 台の working server • { $sessions } セッション
# The sessions in a state: the names of two of them, and how many more there are.
window-home-names = { $first }、{ $second } ほか { $count } 件
window-home-none = なし
window-home-sessions = セッション
# One more session, beside those of sample.ftl.
window-home-form = フォームの文言
window-home-waits = 質問への回答を待っています
window-home-machine = { $system } • 接続中 • セッション { $sessions }

## The session that the last scene starts

window-form-placeholder = Agent への指示を入力…
window-form-ask = 送信前に確認画面を表示して
window-form-reads = フォームのコードを読んでいます。
