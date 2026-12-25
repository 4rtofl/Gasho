# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### 活用例 (/examples/): what others have the agents do, with what is sent to them and what comes of it.

examples-about = 2 つの Issue を同時に進める、レビューの指摘をまとめて修正する、夜間に失敗した CI を自動で修正するといった活用例を、実際に送る指示とその結果で紹介します。
examples-heading = <span class="phrase">Gasho の</span><span class="phrase">活用例</span>

## Two Issues at once

examples-parallel = 2 つの Issue を同時に進める
examples-parallel-says = 片方が回答を待っている間も、もう片方の作業は進みます。
examples-parallel-ready = PR の作成に必要な準備を見る
examples-parallel-push = push の前に確認を求める設定を見る

# What is sent, and to which session.
examples-parallel-to = sample-app のセッションに送る指示
examples-parallel-text = Issue #40 と #35 を、それぞれ worktree を作って別のセッションで進めて。終わったら PR を作って
# How far each of the two is, and the names of the two scenes.
examples-parallel-waits = 回答待ち
examples-parallel-done = PR 作成済み
# The Issues and the commits of the two.
examples-parallel-login-error = #40 パスワードを間違えるとクラッシュする
examples-parallel-crash = クラッシュを修正
examples-parallel-error = 入力欄の下にエラーを表示
examples-parallel-tests = テストを 2 件追加
examples-parallel-sign-up = #35 会員登録画面がない
# The question, its two answers, and the commit that each of them leads to (-so).
examples-parallel-question = 登録したユーザーに確認メールを送信しますか？
examples-parallel-mail = 送る（推奨）
examples-parallel-mail-so = 確認メールを送信する
examples-parallel-no-mail = 送らない
examples-parallel-no-mail-so = 登録後すぐに使えるようにする
examples-parallel-back = 答える前に戻す
examples-parallel-next = 質問に答えると、続きを進めて PR を作成します。
# The card of a pull request.
examples-pull-by = <strong>{ $name }</strong>が開きました
examples-pull-files = { $count } ファイル

## The comments of a review

examples-review = レビューの指摘をまとめて修正する
examples-review-says = 指摘への返信は、エージェントを実行するマシンの GitHub CLI のアカウントから投稿されます。

examples-review-to = login-error のセッションに送る指示
examples-review-text = PR #42 のレビューの指摘をすべて読んで、まとめて修正して。push したら、指摘ごとに修正内容を返信して
examples-review-answered = 完了 · 14:09
examples-review-answer = 2 件の指摘を修正して返信しました
examples-review-answer-message = エラーメッセージをほかの画面と統一
examples-review-answer-twice = 送信中はボタンを無効化
examples-review-answer-pushed = PR <u>#42</u> に push しました。
# The lines of the pull request, with the comments and the replies to them.
examples-review-choose = 表示する時点
examples-review-before = 指摘されたとき
examples-review-after = 返信したあと
examples-review-message = エラーメッセージをほかの画面とそろえてください。
examples-review-message-reply = messages.ts に「メールアドレスかパスワードが違います」を追加し、それを使うようにしました。
examples-review-twice = 送信中にもう一度押せてしまいます。
examples-review-twice-reply = 送信が終わるまでボタンを無効にしました。テストも 1 件追加しました。
# In the code: what the button of the form says.
examples-review-button = ログイン

## The CI that fails at night

examples-night = 夜間に失敗した CI を自動で修正する
examples-night-says = 先に PR のブランチの worktree を作り、エージェントを実行するマシンをスリープしない設定にしておきます。
examples-night-make = 自動処理の作り方を見る
examples-night-starts = 起動する条件を見る

# How it is set up.
examples-night-first = 1. サイドバーの「Reactions」で「新しい Reaction」を押し、名前を付ける
examples-night-second = 2. 開いた会話で指示を送る
examples-night-text = sample-app の PR の CI が失敗したら、その PR の worktree で原因を調べて修正し、push して
# What happens at night.
examples-night-failed = PR #44 の CI が失敗
examples-night-failed-more = 依存関係を更新 · typecheck
examples-night-started = 「{ $name }」が起動
examples-night-started-more = update-deps の worktree
examples-night-pushed = 修正の commit を push
examples-night-pushed-more = 新しい型に合わせて呼び出しを修正
examples-night-passed = CI が成功
# What is there in the morning: the line over the post, what has started it, and the answer.
examples-night-morning = 翌朝、アプリで結果を見る
examples-night-post = { $count } 件目 · { $name } が動いた · { $time }
examples-night-event = 出来事：CI の終了 #44 依存関係を更新（失敗）
examples-night-answered = 完了 23:58 · 9 分
examples-night-answer = 型の不一致を修正して push しました
examples-night-answer-why = ライブラリの更新で、<code>parse()</code> の戻り値の型が変わっていました。
examples-night-answer-does = 呼び出している 3 か所を新しい型に合わせて修正
examples-night-answer-tests = ほかのテストはローカルで成功

## Others: what for, what is sent (-text), and what it takes (-link)

examples-more = ほかの活用例
examples-morning = 返信が必要な PR を毎朝まとめる
examples-morning-text = 平日の朝 9 時に、オープン中の PR のうち、私の返信が必要なものをまとめて
examples-morning-link = 先に自動処理を作る
examples-screen = 作った画面の動作を確認する
examples-screen-text = アプリを起動して、登録画面を未入力のまま送信したときの表示を確認して
examples-screen-link = 先に画面操作用の Gasho Senju をインストールする
examples-second = 別のエージェントにレビューを依頼する
examples-second-text = main との差分を読んで、修正すべき点を重要な順に挙げて。ファイルは変更しないで
examples-second-link = Codex などの起動方法を見る
examples-fork = 作業を止めずに別の質問をする
examples-fork-text = ここまでの変更で、ほかの画面に影響する箇所はある？ ファイルは変更しないで
examples-fork-link = 先に会話をフォークする
examples-usage = アプリの基本操作
