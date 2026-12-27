# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### 自動処理 (/automations/): what starts Claude Code by itself, how to ask for it, and how to be asked before a push.

automations-about = レビュー・CI・コメント・時刻をトリガーに、Claude Code のセッションを自動で起動できます。動作例と作り方、push の前に確認を求める設定を紹介します。
automations-heading = レビューや CI をトリガーに<br>Claude&nbsp;Code を起動する
# "Reactions" is what the app calls them.
automations-starts = GitHub のイベントや時刻をトリガーに、決めておいた指示を送ります。自動処理は、アプリでは「Reactions」と表示されます。

## Three examples: what happens, the instruction that is sent then, and what comes of it

# Over the instruction of each.
automations-runs-asked = 決めておいた指示
# What happens, what is sent to Claude Code (-asked), and what it answers (-result).
automations-runs-failed = CI が失敗した
automations-runs-failed-asked = 原因を調べて修正して
automations-runs-failed-result = 失敗したテストの原因を修正して push しました
automations-runs-review = レビューで修正を依頼された
automations-runs-review-asked = 指摘に対応して返信して
automations-runs-review-result = 2 件の指摘に対応して返信しました
automations-runs-morning = 朝 9 時になった
automations-runs-morning-on = 平日
automations-runs-morning-asked = PR の状況をまとめて
automations-runs-morning-result = 返信が必要な PR は 2 件です

## How to make one

automations-make = 自動処理を会話で作る
automations-make-says = アプリの「Reactions」で「{ $appReactionNew }」に名前を付けて作成し、次のような文を送ります。
automations-make-link = トリガー・条件・止め方を見る
automations-make-before = GitHub のイベントを使うには、先にエージェントを実行するマシンで <code>gh auth login</code> を実行しておきます。<br>レビューやコメントの投稿者を指定しないと、第三者の投稿や自分の返信でも起動します。

# The names of the two lists of the figure, for screen readers.
automations-make-kinds = トリガー
automations-make-choices = 条件
# Opens the command that makes the same one. One of the two ways is enough.
automations-make-command = 会話の代わりに、コマンドで作る

# For every trigger: its conditions, what to send to have a Reaction for each (-text), and in the command the name of the
# Reaction (-title) and what it sends (-prompt). A -text and its -prompt ask for the same.
automations-review = PR へのレビュー
automations-review-changes = 変更の要求（Request changes）
automations-review-changes-text = { $repository } の PR に { $author } が Request changes のレビューを付けたら、<br>その PR の worktree で、指摘を読んで、必要なものを修正して返信して
automations-review-approved = 承認
automations-review-approved-text = { $repository } の PR を { $author } が承認したら、<br>その PR の worktree で、コメントを読んで、提案があれば修正して
automations-review-approved-prompt = PR #{ $number } を承認したレビューのコメントを読んで、提案があれば修正して
automations-review-any = どの判定でも
automations-review-any-text = { $repository } の PR に { $author } がレビューを付けたら、<br>その PR の worktree で、指摘を読んで、必要なものを修正して返信して
automations-review-prompt = PR #{ $number } に付いたレビューを読んで、必要なものを修正して返信して
automations-asked = レビューの依頼
automations-asked-me = 自分への依頼
automations-asked-me-text = { $repository } で自分がレビューを依頼されたら、<br>~/my-app で、差分を読んで、確認する点をまとめて
automations-asked-anyone = 誰かへの依頼
automations-asked-anyone-text = { $repository } で誰かがレビューを依頼されたら、<br>~/my-app で、差分を読んで、確認する点をまとめて
automations-asked-prompt = PR #{ $number } の差分を読んで、確認する点をまとめて
automations-checks = PR の CI の終了
automations-checks-failure = 失敗
automations-checks-failure-text = { $repository } の PR の CI が失敗したら、<br>その PR の worktree で、原因を調べて修正して
automations-checks-success = 成功
automations-checks-success-text = { $repository } の PR の CI が成功したら、<br>その PR の worktree で、変更をまとめて、レビューを頼む文を書いて
automations-checks-success-prompt = PR #{ $number } の変更をまとめて、レビューを頼む文を書いて
automations-checks-title = CI の結果
automations-checks-prompt = PR #{ $number } の CI が失敗した原因を調べて修正して
automations-comment = コメントの投稿
automations-comment-issue-text = { $repository } の Issue に { $author } がコメントしたら、<br>~/my-app で、コメントを読んで、返信の案を書いて
automations-comment-pull-text = { $repository } の PR に { $author } がコメントしたら、<br>~/my-app で、コメントを読んで、返信の案を書いて
automations-comment-title = コメントへの返信
automations-comment-prompt = #{ $number } に付いた { $author } のコメントを読んで、返信の案を書いて：{ $url }
automations-time = 時刻
automations-time-weekdays = 平日 9:00
automations-time-weekdays-text = 平日の朝 9 時に、<br>~/my-app で、オープン中の Issue と PR の状況をまとめて
automations-time-daily = 毎日 18:00
automations-time-daily-text = 毎日 18 時に、<br>~/my-app で、オープン中の Issue と PR の状況をまとめて
automations-time-friday = 金曜 17:00
automations-time-friday-text = 金曜の 17 時に、<br>~/my-app で、オープン中の Issue と PR の状況をまとめて
automations-time-title = PR のまとめ
automations-time-prompt = オープン中の Issue と PR の状況をまとめて
automations-session = セッションからの質問
automations-session-question = 質問で停止
automations-session-question-text = ~/my-app-worktrees のセッションが質問で停止したら、<br>同じフォルダーで、質問を読んで、回答を決めて送信して
automations-session-title = 質問への回答
automations-session-prompt = セッション { $session } が質問で停止しました。gasho-daemon session answer { $session } で質問を読み、回答を決めて送信して

## To be asked before a push

automations-ask = push の前に確認を求める
automations-ask-says = Claude Code を auto モードで使うと、push と PR の作成が確認なしで実行されます。この設定で、<code>git push</code> と <code>gh pr create</code> の前に止まります。
automations-ask-link = 設定の手順を見る
automations-ask-hooks = アプリで答えるには、先に <code>gasho-daemon hooks install</code> を実行しておきます。
