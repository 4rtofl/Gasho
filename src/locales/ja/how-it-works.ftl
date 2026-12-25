# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### 仕組みとデータの流れ (/how-it-works/): what goes where for one machine or more, what of it leaves the own machines, and
### what goes on when one of them stops.

how-it-works-about = 指示・回答・読み込んだコードは、自分のマシンと AI サービスの間でやり取りされます。データの経路と保存場所を、マシンの台数ごとの図で説明します。外部に送信されるデータと、マシンが止まったときの動作も確認できます。
how-it-works-heading = <span class="phrase">仕組みと</span><span class="phrase">データの流れ</span>
how-it-works-says = 指示・回答・コードは、Gasho の開発元には送信されません。

## The figure: the parts of Gasho on the own machines, the services outside, and the way of what is chosen

# What there is to choose, and for screen readers what the two lists are called.
how-it-works-choose-data = 表示するデータ
how-it-works-choices-data = データ
how-it-works-choose-machines = マシンの数
how-it-works-choices-machines = マシン
how-it-works-one = 1 台
how-it-works-two = 2 台
how-it-works-many = 3 台以上
# For screen readers.
how-it-works-figure = アプリ・Gasho サーバー・gasho-daemon・エージェントは自分のマシンにあり、AI サービス・GitHub・Gasho の配布サーバーは外部にあることを示す図
how-it-works-inside = 自分のマシン
how-it-works-outside = 外部サービス
how-it-works-way = 選択したデータの経路
# The boxes. On a phone, there is only room for what is -short.
how-it-works-app-does = 画面を表示
how-it-works-server-does = 通信を中継
how-it-works-daemon-does = セッションを管理
how-it-works-agents = エージェント
how-it-works-agents-first = Claude Code など
how-it-works-agents-second = Codex など
how-it-works-ai = AI サービス
how-it-works-ai-names = Anthropic・OpenAI など
how-it-works-ai-names-short = Anthropic など
how-it-works-github-has = コード・PR・カタログ
how-it-works-github-has-short = コード・PR など
how-it-works-gasho = Gasho の配布
how-it-works-never = 送信なし
# Whose the machines around the boxes are.
how-it-works-one-machine = 1 台の Mac か Linux
how-it-works-always-on = 常時稼働のマシン（Mac か Linux）
how-it-works-always-on-short = 常時稼働の 1 台
# On the boxes that keep something.
how-it-works-keeps-all = 保存：全文
how-it-works-keeps-first = 保存：先頭 { $keptLetters } 文字
how-it-works-keeps-record = 保存：会話の記録
how-it-works-keeps-repository = 保存：リポジトリ
how-it-works-keeps-login = 保存：ログイン情報

# Under the figure, for what is chosen: the way that it goes, where it is kept, and who gets it outside. A way is broken
# only after its arrows.
how-it-works-goes = 経路
how-it-works-kept = 保存場所
how-it-works-sent = 外部の送信先
how-it-works-prompt = 指示
how-it-works-prompt-goes = アプリ → Gasho サーバー → gasho-daemon → エージェント
how-it-works-prompt-kept = 全文はエージェントを実行するマシン
how-it-works-prompt-kept-more = 先頭の { $keptLetters } 文字は、Gasho サーバーに { $eventDays } 日間残ります。日時を指定した指示は、送信するまで全文を保存します。
how-it-works-prompt-to = エージェントの提供元
how-it-works-answer = 回答
how-it-works-answer-goes = エージェント → gasho-daemon → Gasho サーバー → アプリ
how-it-works-answer-kept = 全文はエージェントを実行するマシン
how-it-works-answer-kept-more = 先頭の { $keptLetters } 文字は、Gasho サーバーの通知に { $notificationDays } 日間残ります。
how-it-works-answer-to = エージェントの提供元と Anthropic
how-it-works-files = コード
how-it-works-files-goes = アプリに表示した部分だけ
how-it-works-files-kept = エージェントを実行するマシン
how-it-works-files-to = エージェントの提供元と、push 先の GitHub
how-it-works-login = ログイン
how-it-works-login-goes = ログイン後の認証情報は送信しない
how-it-works-login-goes-more = アプリで入力したログインコードと API キーは、Gasho サーバーを経由します。
how-it-works-login-kept = エージェントを実行するマシン
how-it-works-login-to = ログインした AI サービス
how-it-works-updates = 更新の確認
how-it-works-updates-goes = アプリと Gasho サーバーから外部サービスへ
how-it-works-updates-kept = 保存なし
how-it-works-updates-to = Gasho の配布サーバーと GitHub

# At the bottom of the figure, for the number of machines that is chosen: what it means for the work, and how to get there.
how-it-works-one-says = パソコンを閉じると、作業も止まります。
how-it-works-one-link = 1 台にインストールする手順を見る
how-it-works-two-says = パソコンを閉じても、作業は続きます。
how-it-works-two-link = 別のマシンにインストールする手順を見る
how-it-works-many-says = ビルドや GPU の作業を、向いたマシンで実行できます。
how-it-works-many-link = マシンを追加する手順を見る

## What leaves the own machines. The first of -to is also said before each service on a phone.

how-it-works-services = 外部に送信されるデータ
how-it-works-services-says = Gasho の開発元に送信されるのは、更新の確認とダウンロードのリクエストだけです。
how-it-works-services-more = 送信される内容の詳細を見る
how-it-works-data = データとタイミング
how-it-works-to = 送信先
how-it-works-stop = 無効にする方法
how-it-works-agent = エージェントの提供元
how-it-works-anthropic = Anthropic
how-it-works-work = 指示・回答・読み込んだファイル
how-it-works-work-when = 作業中
how-it-works-work-stop = なし（動作に必要）
how-it-works-record = 会話の記録
how-it-works-record-when = Claude Code のセッションを開いている間
how-it-works-record-stop = <a href="/docs/iphone/#会話の記録の保存先">Claude Code の設定で無効にする</a>
how-it-works-title = 会話の見出しを作るための指示と回答
how-it-works-title-when = どのエージェントでも、回答が終わるたび
how-it-works-title-stop = <a href="/docs/usage/#会話の表示">回答の 1 行目を見出しに使う</a>
how-it-works-screen = 画面全体のスクリーンショット
how-it-works-screen-when = 画面操作（Beta）を許可したとき
how-it-works-screen-stop = 確認が表示されたときに断る
how-it-works-image = 画像の取得リクエスト
how-it-works-image-when = 回答に画像か、Issue・PR のカードがあるとき
how-it-works-image-to = 画像の配信元
how-it-works-image-stop = 無効にする設定はなし
how-it-works-plugin = プラグインが送信するデータ
how-it-works-plugin-when = 外部と通信するプラグインを使うとき
how-it-works-plugin-to = プラグインごとに異なる
how-it-works-plugin-stop = そのプラグインをインストールしない
# What goes to who makes Gasho, all in one: the app, the page in the browser, the Gasho server and what installs them ask
# at different times, and only the Gasho server can be told not to. Each of them is in docs/spec.md.
how-it-works-release = 更新の確認とダウンロード
how-it-works-release-when = Gasho の起動中と、インストール時・更新時
how-it-works-release-to = 開発元（<code>gasho.4rtofl.org</code>）と GitHub
how-it-works-release-stop = <a href="/docs/spec/#外部に送信されるデータ">Gasho サーバーの確認だけ無効にできる</a>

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
how-it-works-stops-claude = Claude Code
how-it-works-stops-others = ほかのエージェント

how-it-works-stops-computer = 操作しているパソコンを閉じる
how-it-works-stops-computer-short = 作業は続きます
how-it-works-stops-computer-while = ほかのパソコンで開ける
how-it-works-stops-computer-after = 閉じている間の回答を読める
how-it-works-stops-sleep = エージェントを実行するマシンがスリープする
how-it-works-stops-sleep-short = そのマシンの作業だけが止まります
how-it-works-stops-sleep-while = 指示を送れない
how-it-works-stops-sleep-after = 自動で再接続する
how-it-works-stops-restart = エージェントを実行するマシンを再起動する
how-it-works-stops-restart-short = 実行中の作業は中断されます
how-it-works-stops-restart-claude-while = 送信待ちの指示は消える
how-it-works-stops-restart-claude-after = 「過去の会話を開き直す」から再開する
how-it-works-stops-restart-others-while = 送信待ちの指示は残る
how-it-works-stops-restart-others-after = 送信待ちの指示を自動で送る
