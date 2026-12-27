# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### What is in the app's window in the introduction of the top page (components/window/), screen by screen: the work of the
### one who uses it. What the app itself says is in app.ftl. When something shows is in scenes.ts there.

## The scenes

window-send = 指示を送る
window-change = 画面を変更する
window-automate = 自動処理を設定する
window-parallel = 並行して動かす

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
# { $word }: "undefined", which a plugin explains in the second scene, in the words of home-plugins-word.
window-login-cause = パスワードを間違えると、<code>LoginForm</code> が { $word } を参照してクラッシュしていました。
window-login-fix-shows = 入力欄の下にエラーメッセージを表示
window-login-fix-tests = パスワードを間違えた場合のテストを 2 件追加
window-login-reports = CI が終わったら結果を報告します。
window-login-waits = PR #42 の CI の終了
window-login-then = CI の結果を報告する

## The kinds of plugins (catalog.ts)

window-plugins-links = 連携
window-plugins-work = 作業の管理
window-plugins-watch = 監視
window-plugins-look = 見た目
window-plugins-tools = 開発ツール
window-plugins-themes = テーマ
window-plugins-others = その他

## A Reaction: what the conversation about it settles, and what comes of it

window-reaction-ask = レビューで修正を依頼されたら対応して返信して
window-reaction-sets = トリガーと送信する指示を設定しています。
window-reaction-answer = レビューで修正を依頼されたら、対応して返信します
window-reaction-answer-when = sample-app の PR に変更の要求のレビューが付くと、そのブランチの worktree でセッションを起動します。
window-reaction-answer-where = 対応した内容と返信は、ここに表示します。

# { $pull }: the title of the pull request.
window-reaction-event = 出来事：<u>レビュー #42 { $pull }（変更の要求）</u>
window-reaction-reads = レビューの指摘を読んでいます。
window-reaction-works = 2 件の指摘に対応しています。
window-reaction-done = 2 件の指摘に対応して返信しました
window-reaction-done-words = 「エラーメッセージがほかの画面と違う」<br>ほかの画面と同じ表現にそろえました。
window-reaction-done-twice = 「連打すると 2 回送信される」<br>送信中はボタンを無効にしました。
window-reaction-done-tests = テストを 2 件追加し、すべて成功しました。どちらの指摘にも対応内容を返信済みです。

## The home

# One more session, beside those of sample.ftl.
window-home-form = フォームの文言

## The session that the last scene starts

window-form-ask = 送信前に確認画面を表示して
window-form-reads = フォームのコードを読んでいます。
