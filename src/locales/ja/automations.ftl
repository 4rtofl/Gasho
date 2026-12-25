# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### 自動処理 (/automations/): what starts Claude Code by itself, how to ask for it, and how to be asked before a push.

automations-about = レビュー・CI・コメント・時刻をトリガーに、Claude Code のセッションを自動で起動できます。1 日の動作例と作り方、push の前に確認を求める設定を紹介します。
automations-heading = レビューや CI をトリガーに<br>Claude&nbsp;Code を起動する
automations-starts = GitHub のイベントや時刻をトリガーに、決めておいた指示を送ります。

## A day of a repository: what happens in it, and what the Reactions do of that

# The parts of the day, and all of it at its end.
automations-day-morning = 午前
automations-day-afternoon = 午後
automations-day-evening = 夕方
automations-day-whole = 1 日の結果
# For screen readers, what is moved to another time of the day.
automations-day-time = 時刻
automations-day-count = 起動したセッション <b data-count>{ $count }</b><span>（1 日 { $reactionSessions } まで）</span>
# The first line, which has everything that happens on it.
automations-day-line = GitHub と時刻
automations-day-line-says = GitHub は { $reactionMinutes } 分ごとに確認
# When each Reaction starts, and what it does then, on a line each.
automations-day-morning-says = <span>平日の 9:00、</span><span>オープン中の PR の状況をまとめる</span>
automations-day-review-says = <span>Request changes が付いたとき、</span><span>指摘に対応して返信する</span>
automations-day-checks-says = <span>PR の CI が失敗したとき、</span><span>原因を調べて修正し、push する</span>
automations-day-asked-says = <span>レビューを依頼されたとき、</span><span>確認する点をまとめる</span>
automations-day-switch = { $name }を有効にする
# What happens, and what comes of it.
automations-day-weekday = 平日の朝
automations-day-weekday-result = 返信が必要な PR は 2 件
automations-day-changes = #42 に Request changes
automations-day-changes-result = 2 件の指摘に対応して返信
automations-day-failed = #44 の CI が失敗
automations-day-failed-result = 型の不一致を修正して push
automations-day-asked = #47 のレビュー依頼
automations-day-asked-result = 確認する点を 3 つに整理
automations-day-approved = #42 が承認された
automations-day-changes-later = #36 に Request changes
automations-day-changes-later-result = worktree がないため起動せず
automations-day-failed-later = #41 の CI が失敗
automations-day-failed-later-result = リンク切れを修正

## How to make one

automations-make = 自動処理を会話で作る
# "Reaction" is the app's word for it.
automations-make-says = アプリの「Reactions」で「新しい Reaction」を押し、いつ、何をするかを書いて送ります。
automations-make-link = トリガー・条件・止め方を見る
automations-make-before = GitHub のイベントを使うには、先にエージェントを実行するマシンで <code>gh auth login</code> を実行しておきます。<br>コメントやレビューをトリガーにする場合は、投稿者を条件に指定してください。指定しないと、第三者のコメントや自分の返信でも起動します。

# The names of the two lists of the figure, for screen readers, and the headings over what it puts together.
automations-make-kinds = トリガー
automations-make-choices = 条件
automations-make-asking = 会話で送る指示
automations-make-command = 同じ内容で作成するコマンド

# For every trigger: its conditions, what to send to have a Reaction for each (-text), and in the command the name of the
# Reaction (-title) and what it sends (-prompt).
automations-review = PR へのレビュー
automations-review-changes = 変更の要求（Request changes）
automations-review-changes-text = { $repository } の PR に Request changes のレビューが付いたら、<br>その PR の worktree で、指摘を読んで、必要なものを修正して返信して
automations-review-approved = 承認
automations-review-approved-text = { $repository } の PR が承認されたら、<br>その PR の worktree で、指摘を読んで、必要なものを修正して返信して
automations-review-author = mio のレビュー
automations-review-author-text = { $repository } の PR に mio のレビューが付いたら、<br>その PR の worktree で、指摘を読んで、必要なものを修正して返信して
automations-review-prompt = PR #{ $number } に付いたレビューを読んで、必要なものを修正して返信して
automations-asked = レビューの依頼
automations-asked-me = 自分への依頼
automations-asked-me-text = { $repository } で自分がレビューを依頼されたら、<br>~/my-app で、差分を読んで、確認する点をまとめて
automations-asked-anyone = 全員への依頼
automations-asked-anyone-text = { $repository } で誰かがレビューを依頼されたら、<br>~/my-app で、差分を読んで、確認する点をまとめて
automations-asked-prompt = PR #{ $number } の差分を読んで、確認する点をまとめて
automations-checks = PR の CI の終了
automations-checks-failure = 失敗
automations-checks-failure-text = { $repository } の PR の CI が失敗したら、<br>その PR の worktree で、結果を確認して、問題があれば修正して
automations-checks-success = 成功
automations-checks-success-text = { $repository } の PR の CI が成功したら、<br>その PR の worktree で、結果を確認して、問題があれば修正して
automations-checks-title = CI の結果
automations-checks-prompt = PR #{ $number } の CI の結果を確認して、問題があれば修正して
automations-comment = コメントの投稿
automations-comment-issue-text = { $repository } の Issue にコメントが付いたら、<br>~/my-app で、コメントを読んで、返信の案を書いて
automations-comment-pull-text = { $repository } の PR にコメントが付いたら、<br>~/my-app で、コメントを読んで、返信の案を書いて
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
automations-ask-says = Claude Code を auto モードで使っている場合、push や PR の作成は確認なしで実行されます。次の設定を追加すると、その前に止まります。
automations-ask-link = 設定の手順を見る
automations-ask-hooks = アプリで答えるには、先に同じマシンで <code>gasho-daemon hooks install</code> を実行しておきます。<br><code>git -C . push</code> のような書き方では止まりません。
