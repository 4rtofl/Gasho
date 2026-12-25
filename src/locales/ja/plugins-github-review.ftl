# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### GitHub Review, in its pictures (components/plugins/github-review/).

## Its page

# Also the item of the menu.
plugins-github-review-name = レビュー
plugins-github-review-about = レビューを頼まれた Pull request と自分の Pull request、対象リポジトリの Pull request。worktree を作ると、その中でセッションを起動します（画面はこのページのまま）。
plugins-github-review-repositories = 対象リポジトリ
plugins-github-review-refresh = 更新
plugins-github-review-mine = レビューを頼まれた Pull request と自分の Pull request
plugins-github-review-count = { $count } 件

# A pull request there.
plugins-github-review-opened-hours-ago = #{ $number } · { $by } が { $count } 時間前に開いた · レビューが必要
plugins-github-review-opened-yesterday = #{ $number } · { $by } が 昨日開いた · レビューが必要
plugins-github-review-opened-before = #{ $number } · { $by } が 一昨日開いた · レビューが必要
plugins-github-review-make = worktree を作る
plugins-github-review-open = 開く
plugins-github-review-clear = 片付ける
plugins-github-review-clears = 終わったら片付けます

# How its review stands, and what can be asked for then.
plugins-github-review-reviewing = レビュー中
plugins-github-review-good = マージ可能
plugins-github-review-bad = 要修正
plugins-github-review-merge = マージしてもらう
plugins-github-review-return = 差し戻す
plugins-github-review-returning = 差し戻してもらっています

## The pull requests

plugins-github-review-pull-invite = 招待メールの再送に対応
plugins-github-review-pull-search = 検索結果を 20 件ずつ表示
plugins-github-review-pull-pricing = 料金表をスマートフォン表示に対応
plugins-github-review-pull-images = 使用していない画像を削除

## Several reviews at once

plugins-github-review-batch = まとめてレビューさせる
plugins-github-review-batch-send = 開いていて worktree の無い 4 件に送る指示
# The instruction that is sent, by its name.
plugins-github-review-template = レビューする
plugins-github-review-batch-sure = まとめてレビューさせますか
plugins-github-review-batch-sure-says = 選んだ Pull request ごとに、レビュー用の worktree を作ってセッションを起動し、「レビューする」を送ります。セッションは開かずに、1 件ずつ進めます。
plugins-github-review-batch-going = まとめてレビューさせています
plugins-github-review-batch-going-says = 1 件ずつ、worktree を作ってセッションを起動し、指示を送っています。閉じても、ほかの画面に移っても続けます。フォルダーを信頼するかは、このページで聞きます。ほかの画面にいるあいだは、このページに戻るまで待ちます。
plugins-github-review-batch-done = まとめてレビューさせました
plugins-github-review-batch-done-says = 終わりました。始めたセッションは、ここかサイドバーから開けます。
plugins-github-review-batch-start = 4 件のレビューを始める

## What the review found, in the panel

plugins-github-review-invite-state = Open · sora が 3 時間前に開いた
plugins-github-review-bad-why = 今の head をレビューして、マージの前に直すところがあると判定しました
plugins-github-review-result = レビューの結果
plugins-github-review-by-agent = 🤖 Agent によるレビュー
plugins-github-review-finding-expired = 期限切れの招待も再送できてしまいます。届いたリンクは無効で、招待された人は登録できません。
plugins-github-review-finding-twice = 連続して押すと、同じメールが複数回送信されます。
# Of the lowest level there is nothing.
plugins-github-review-finding-none = なし

## The pull request goes back

plugins-github-review-return-sure = Agent に差し戻しを頼みますか
plugins-github-review-return-says = #49「招待メールの再送に対応」の worktree のセッションに指示を送ります。セッションが作業中なら、終わってから入力されます。
plugins-github-review-return-comment = レビュー結果のコメントを元に、request changes のレビューを付けます
plugins-github-review-return-only = 自分では直さず、push もしません
plugins-github-review-return-clear = 終わったら worktree を片付ける
plugins-github-review-return-ask = 差し戻しを頼む
plugins-github-review-return-sent = 「差し戻す」をセッションに送りました。

## The instructions of the setting. Their values are first shown by their names, and then as they are sent

plugins-github-review-template-says = { $url } の Pull request #{ $number }「{ $title }」をレビューしてください。ブランチは { $branch } です。
plugins-github-review-template-tests = テストを確認する
plugins-github-review-template-tests-says = #{ $number } のテストを読んで、不足しているケースを挙げてください。
