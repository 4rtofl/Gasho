# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### 操作を体験する (/start/): a sample of the app's screen, with a step for each button to press.

start-about = Gasho をインストールせずに、操作を体験できます。不具合の修正を指示し、2 つの作業を並行して進め、エージェントの質問に答えるまでの流れを試せます。
start-says = 見本の画面のボタンを順に押すと、指示を送ってから PR ができるまでを体験できます。
# Only where scripts do not run.
start-no-script = この見本を動かすには JavaScript が必要です。

## The steps: what to press (-press), what it says instead while the agent works (-wait), and what is good to know (-more)

start-send = 指示を送る
start-send-press = 右下の送信ボタンを押します。
start-send-wait = Claude Code が作業を始めました。
start-allow = 確認に答える
start-allow-press = 「許可」を押します。
start-allow-wait = テストを実行しています。
start-both = 2 つの作業をまとめて指示する
start-both-press = もう一度、送信ボタンを押します。
start-both-wait = 2 つの作業が別々に始まりました。
start-open = 確認待ちの作業を開く
start-open-press = サイドバーの「確認」を押します。
start-answer = 質問に答える
start-answer-press = 1 つ選んで「回答する」を押します。
start-answer-wait = 回答を受けて、作業を続けています。
start-answer-more = 待っている間も、もう 1 つの作業は進んでいます。
start-home = ホームに戻る
start-home-press = 左上の「ホーム」を押します。
start-done = 3 つの PR ができました
start-done-more = 会話は残っているので、続けて指示を送れます。
start-again = 最初から体験する
# For screen readers, a step and what to press in it.
start-now = { $title }。{ $press }
# At the button to press next, and at the two options of the question.
start-press-here = ここを押します
start-pick-here = どちらかを押します

## The screens of the app

start-no-reaction = Reaction はまだありません

# The first work.
start-login-request = パスワードを間違えるとクラッシュするのを修正して、PR を作って
start-login-looking = クラッシュの原因を調べています。
start-login-testing = 修正したので、テストを実行しています。
start-login-took = 2 分 14 秒
start-login-why = パスワードを間違えると、LoginForm が undefined を参照してクラッシュしていました。
start-login-shows = undefined の場合はエラーメッセージを表示
start-login-tests = 同じ入力のテストを 2 件追加

# Two at once.
start-both-request = README の書き直しと会員登録画面の作成を、worktree を分けて別々のセッションで進めて。終わったら PR を作って
start-both-took = 41 秒
start-both-done = 2 つの worktree を作成し、それぞれで作業を開始しました
start-both-readme = docs/readme：README の書き直し
start-both-sign-up = feat/sign-up：会員登録画面の作成
start-readme-done = README を書き直し、PR #41 を作成しました

# The one that asks how long a password has to be. The "eight" is there with one answer, and the "twelve" with the other.
start-sign-up = 会員登録画面
start-sign-up-request = 会員登録画面を追加して、PR を作って
start-question-about = パスワード
start-question = パスワードは何文字以上にしますか？
start-eight = 8 文字以上（推奨）
start-eight-about = 入力しやすい長さです。
start-twelve = 12 文字以上
start-twelve-about = 推測されにくくなります。
start-question-stop = 答えずに止める
start-answered = { $count } / 1 問に答えました
start-sign-up-now = <span class="eight">8</span><span class="twelve">12</span> 文字未満では登録できないようにしています。
start-sign-up-took = 4 分 37 秒
start-sign-up-done = 会員登録画面を追加し、PR #46 を作成しました
start-sign-up-does = メールアドレスとパスワードで登録すると、ログインした状態でホームに移動します。
start-sign-up-length = パスワードは <span class="eight">8</span><span class="twelve">12</span> 文字以上。短い場合は入力欄の下にエラーを表示
start-sign-up-tests = 短いパスワードと登録済みのアドレスのテストを追加

# The home of the app, at the end.
start-home-count = 1 台の working server・3 セッション
start-none = なし
start-idle-ones = 会員登録画面 ほか 2 件
start-home-sessions = セッション
start-home-notices = 通知（1）

## Where to go from here

start-own = 自分のマシンで始める
start-own-machines = マシン構成の選び方を見る
start-own-examples = 指示の例を見る
