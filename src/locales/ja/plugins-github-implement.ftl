# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### GitHub Implement, in its pictures (components/plugins/github-implement/).

## The screen of a pull request

plugins-github-implement-made = you が { $count } 分前に作成
plugins-github-implement-updated = 更新 { $ago }
plugins-github-implement-to-draft = Draft に戻す
plugins-github-implement-close = Pull request を閉じる
plugins-github-implement-branch = ブランチ
plugins-github-implement-changes-requested = 修正の依頼あり
plugins-github-implement-approved = 承認済み

plugins-github-implement-tab-talk = 会話
plugins-github-implement-tab-commits = コミット
plugins-github-implement-tab-checks = チェック
plugins-github-implement-tab-files = ファイル

plugins-github-implement-reviewers = レビュアー
plugins-github-implement-assignees = 担当
plugins-github-implement-labels = ラベル
plugins-github-implement-milestone = マイルストーン
plugins-github-implement-no-milestone = なし
plugins-github-implement-closes = 閉じる Issue

## Whether it can be merged, and the merge

plugins-github-implement-cannot = マージできません
plugins-github-implement-cannot-why = 修正の依頼が出ています
plugins-github-implement-auto = 自動マージを入れる
plugins-github-implement-can = マージできます
plugins-github-implement-can-how = Squash・ブランチは残す
plugins-github-implement-merge = マージする…
plugins-github-implement-sure = Squash でマージしますか？
plugins-github-implement-sure-why = ここでは元に戻せません
plugins-github-implement-sure-merge = マージする
plugins-github-implement-merging = マージしています…
plugins-github-implement-merged = マージ済み
plugins-github-implement-merged-says = この Pull request はマージされました。<code>fix/login-error</code> の worktree が要らなければ、中のセッションと一緒に削除できます。

## The dialog that removes the worktree

# The button that opens it, and its heading.
plugins-github-implement-remove = worktree とセッションを削除…
plugins-github-implement-remove-heading = worktree とセッションを削除
plugins-github-implement-remove-folder = フォルダー
plugins-github-implement-remove-sessions = 一緒に終わるセッション（{ $count }）
plugins-github-implement-remove-branch = ローカルのブランチ <code>fix/login-error</code> も消す
plugins-github-implement-remove-sure = 削除する
plugins-github-implement-removing = 削除しています…

## The conversation of the pull request

plugins-github-implement-made-by = <b>you</b> が作成
plugins-github-implement-reviewed-by = <b>mio</b> がレビュー
plugins-github-implement-approval = 承認
plugins-github-implement-request-changes = 修正を依頼
plugins-github-implement-comment = コメントを書く（Markdown。⌘ + Enter で送る）
plugins-github-implement-comment-send = コメントする
plugins-github-implement-on-lines = コードの行に { $count } 件
plugins-github-implement-on-github = GitHub で読む
plugins-github-implement-line = <code>src/login.tsx</code> 39 行目

plugins-github-implement-body = パスワードを間違えたときに、入力欄の下にエラーを表示する。
# What the changed line of the code shows.
plugins-github-implement-wrong-password = パスワードが違います
plugins-github-implement-review = 1 か所だけお願いします。
plugins-github-implement-review-line = 通信エラーのときも同じメッセージが表示されます。分けられますか？
plugins-github-implement-thanks = 分かりやすくなりました。ありがとうございます。
# The same, shorter, on the card.
plugins-github-implement-card-review = 通信エラーのときも同じ表示になります。分けられますか？
plugins-github-implement-card-thanks = 分かりやすくなりました。

## The conversation of the session

plugins-github-implement-first-says = パスワードを間違えると、入力欄の下に赤い文字で表示されます。テストも追加しました。
plugins-github-implement-first-pull = PR #42 を作成し、レビューを依頼しました。
plugins-github-implement-request = mio の指摘を修正して
plugins-github-implement-answer = 通信エラーのメッセージを分けました
plugins-github-implement-answer-says = 通信エラーのときは「通信できませんでした」と表示します。
plugins-github-implement-answer-review = mio に再度レビューを依頼しました。

## The worktree that is removed by itself: the setting, and what happens when

plugins-github-implement-sweep-time = マージされた worktree を自動で削除するまでの時間（分）
plugins-github-implement-sweep-merged = PR #42 をマージ
plugins-github-implement-sweep-used = この worktree を最後に使った時刻
plugins-github-implement-sweep-removed = worktree を削除
plugins-github-implement-sweep-wait = { $count } 分
