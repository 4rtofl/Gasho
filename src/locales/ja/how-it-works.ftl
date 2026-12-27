# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### 仕組みとデータの流れ (/how-it-works/): what goes where, what of it leaves the own machines, how many machines to use, and
### what goes on when one of them stops.

how-it-works-about = 指示・回答・コードは、自分のマシンと AI サービスの間でやり取りされ、Gasho の開発元には送信されません。データの経路と保存場所、マシンの台数の選び方を、図で紹介します。
how-it-works-heading = <span class="phrase">仕組みと</span><span class="phrase">データの流れ</span>
how-it-works-says = 指示・回答・コードは、Gasho の開発元には送信されません。

## The figure: a frame around the own machines (its name is home-server-own), the services outside of it (one of them is
## home-server-maker), and the way of what is chosen

# For screen readers: what there is to choose, and what the figure is of.
how-it-works-choose-data = 表示するデータ
how-it-works-figure = アプリ・Gasho サーバー・gasho-daemon・エージェントは、すべて自分で用意するマシンの中にあり、AI サービス・GitHub・Gasho の開発元は外部にあることを示す図
how-it-works-outside = 外部サービス
# The boxes, each with what it does or has.
how-it-works-app-does = 画面を表示
how-it-works-server-does = 通信を中継
how-it-works-daemon-does = セッションを管理
how-it-works-agents = エージェント
how-it-works-agents-names = Claude Code など
how-it-works-ai = AI サービス
how-it-works-ai-names = Anthropic・OpenAI など
how-it-works-github-has = コード・PR・プラグイン
how-it-works-maker-has = 更新の確認とダウンロード
# On the broken line to who makes Gasho.
how-it-works-never = 送信なし
# The machine around the boxes. It can be the one that the app is on. On a phone, what is in the brackets has a line of its own.
how-it-works-always-on-too = 常時稼働のマシン（手元の Mac か Linux でもよい）
# On the boxes that keep something.
how-it-works-keeps-all = 保存：全文
how-it-works-keeps-first = 保存：先頭 { $keptLetters } 文字
how-it-works-keeps-repository = 保存：リポジトリ
how-it-works-keeps-login = 保存：ログイン情報

# Under the figure, for what is chosen: where it is kept, and who gets it outside. The way that it goes is for screen
# readers and for the page without scripts. It is broken only after its arrows.
how-it-works-goes = 経路
how-it-works-kept = 保存場所
how-it-works-sent = 外部の送信先
how-it-works-record-kept = Claude Code の会話の記録は、Anthropic にも保存されます。
how-it-works-prompt = 指示
how-it-works-prompt-goes = アプリ → Gasho サーバー → gasho-daemon → エージェント → AI サービス
how-it-works-prompt-kept = 全文はエージェントを実行するマシン
how-it-works-prompt-kept-more = 指示の先頭 { $keptLetters } 文字は、Gasho サーバーに { $eventDays } 日間残ります。日時指定の指示は、送信まで全文が残ります。
how-it-works-prompt-to = AI サービスと、見出しを作る Anthropic
how-it-works-answer = 回答
how-it-works-answer-goes = AI サービス → エージェント → gasho-daemon → Gasho サーバー → アプリ
how-it-works-answer-kept = 全文はエージェントを実行するマシン
how-it-works-answer-kept-more = 回答の先頭 { $keptLetters } 文字は、Gasho サーバーの通知に { $notificationDays } 日間残ります。
how-it-works-answer-to = AI サービスと、見出しを作る Anthropic
how-it-works-files = コード
how-it-works-files-goes = エージェント → AI サービスと GitHub
how-it-works-files-kept = エージェントを実行するマシン
how-it-works-files-kept-more = アプリに表示する部分だけが、Gasho サーバーを経由します。
how-it-works-files-to = AI サービスと GitHub（push したとき）
how-it-works-login = ログイン
how-it-works-login-goes = エージェント → AI サービス
how-it-works-login-kept = エージェントを実行するマシン
how-it-works-login-kept-more = Gasho は、ログイン後の認証情報を送信しません。アプリで入力したログインコードと API キーは、Gasho サーバーを経由します。
how-it-works-login-to = ログインした AI サービス
how-it-works-updates = 更新の確認
how-it-works-updates-goes = アプリと Gasho サーバー → Gasho の開発元と GitHub
how-it-works-updates-kept = 保存なし
how-it-works-updates-to = Gasho の開発元と GitHub

## What leaves the own machines. On a phone, how-it-works-to is before each service, too.

how-it-works-services = 外部に送信されるデータ
how-it-works-services-says = Gasho の開発元に届くのは、更新の確認とダウンロードの通信だけです。
how-it-works-data = データとタイミング
how-it-works-to = 送信先
how-it-works-stop = 止められるか
# The answers to that. Under each is how, or why not (-stop).
how-it-works-can = 止められる
how-it-works-can-partly = 一部だけ止められる
how-it-works-cannot = 止められない
how-it-works-anthropic = Anthropic
how-it-works-work = 指示・回答・読み込んだファイル
how-it-works-work-when = 作業中
how-it-works-work-stop = 動作に必要
how-it-works-record = 会話の記録
how-it-works-record-when = Claude Code のセッションを開いている間
how-it-works-record-stop = <a href="/docs/iphone/#anthropic-のサーバーに保存される記録">Claude Code の設定で無効にする</a>
how-it-works-title = 指示と回答（会話の見出しを作るため）
how-it-works-title-when = 回答のたび（Codex などの会話も）
how-it-works-title-stop = <a href="/docs/usage/#会話の表示">回答の 1 行目を見出しに使う</a>
# What goes to who makes Gasho, all in one: the app, the Gasho server and what installs them ask at
# different times, and only the Gasho server can be told not to. Each of them is in docs/spec.md.
how-it-works-release = 更新の確認とダウンロード
how-it-works-release-when = Gasho の起動中と、インストール時・更新時
how-it-works-release-to = Gasho の開発元と GitHub
how-it-works-release-stop = <a href="/docs/spec/#外部に送信されるデータ">Gasho サーバーの確認を無効にする</a>
# All the others, which docs/spec.md has one by one.
how-it-works-others = 画面のスクリーンショット・画像の取得・プラグインの通信
how-it-works-others-when = それぞれの機能が動いたとき
how-it-works-others-to = AI サービスや画像の配信元など
how-it-works-others-stop = <a href="/docs/spec/#外部に送信されるデータ">送信先と止め方をすべて見る</a>

## How many machines to use: a card for each, with its machines and what is on them. What is said begins with how many.

how-it-works-machines = マシンの台数を選ぶ
how-it-works-always-on = 常時稼働のマシン（Mac か Linux）
how-it-works-one = 1 台なら、パソコンを閉じると作業も止まる
how-it-works-one-machine = 手元のパソコン（Mac か Linux）
how-it-works-one-link = 1 台にインストールする手順を見る
how-it-works-two = 2 台なら、パソコンを閉じても作業が続く
how-it-works-two-link = 別のマシンにインストールする手順を見る
how-it-works-many = 3 台以上なら、作業に合うマシンを選べる
how-it-works-many-link = マシンを追加する手順を見る

## What goes on when a machine stops: a line for the work and one for the app, before, while and after

how-it-works-stops = マシンが止まったときの動作
how-it-works-stops-more = 止まったときの動作をすべて見る
how-it-works-stops-before = 停止前
how-it-works-stops-while = 停止中
how-it-works-stops-after = 復帰後
# For screen readers, where a line has no words
how-it-works-stops-goes-on = 動作を継続
how-it-works-stops-stopped = 停止
how-it-works-stops-work = 作業

# Where it depends on how many machines there are, what is said begins with that.
how-it-works-stops-computer = 手元のパソコンを閉じる
how-it-works-stops-computer-short = 2 台以上なら、作業は続きます
how-it-works-stops-computer-while = ほかのパソコンで開ける
how-it-works-stops-computer-after = 閉じている間の回答を読める
how-it-works-stops-sleep = エージェントを実行するマシンがスリープする
how-it-works-stops-sleep-short = 1 台なら、パソコンを閉じたときも作業が止まります
# When it restarts, too.
how-it-works-stops-away-while = 指示を送れない
how-it-works-stops-away-after = 自動で再接続する
how-it-works-stops-restart = エージェントを実行するマシンを再起動する
how-it-works-stops-restart-short = 実行中の作業は中断されます
how-it-works-stops-restart-after = 会話を開いて再開する
