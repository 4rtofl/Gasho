# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### 仕組みとデータの流れ (/how-it-works/): what goes where, what of it stays there, and what leaves the own machines.

how-it-works-about = 指示・回答・読み込んだコードは、自分のマシンと AI サービスの間でやり取りされます。データの経路と保存場所、外部のサービスや開発元に送信される内容を図で説明します。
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

## The heads of both tables. The first of -to is also said before each service on a phone.

how-it-works-data = データとタイミング
how-it-works-to = 送信先
how-it-works-stop = 無効にする方法
how-it-works-cannot = 無効にする設定はなし

## What goes to the services of others

how-it-works-services = <span class="phrase">AI サービスなどに</span><span class="phrase">送信されるデータ</span>
how-it-works-services-says = Claude Code の会話の記録と、会話の見出しを作るためのデータは、Anthropic に送信されます。
how-it-works-services-more = 送信される内容の詳細を見る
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
how-it-works-plugin = プラグインが送信するデータ
how-it-works-plugin-when = 外部と通信するプラグインを使うとき
how-it-works-plugin-to = プラグインごとに異なる
how-it-works-plugin-stop = そのプラグインをインストールしない

## What goes to who makes Gasho

how-it-works-developers = <span class="phrase">開発元に</span><span class="phrase">送信されるデータ</span>
how-it-works-developers-says = 更新の確認と、ダウンロードのリクエストだけです。
how-it-works-developers-more = 該当するソースコードを見る
how-it-works-releases = <code>gasho.4rtofl.org</code>
how-it-works-server = Gasho サーバーのバージョン
how-it-works-server-when = { $serverUpdateMinutes } 分ごと
how-it-works-server-stop = <a href="/docs/spec/#外部に送信されるデータ">Gasho サーバーの設定で無効にする</a>
how-it-works-app = アプリの最新バージョンの確認
how-it-works-app-when = アプリの起動時と { $appUpdateHours } 時間ごと
how-it-works-web = ブラウザー用の画面のバージョン
how-it-works-web-when = ブラウザーで「端末」の画面を開いたとき
how-it-works-install = 現在のバージョンとマシンの種類
how-it-works-install-when = インストール時・更新時
how-it-works-install-to = <code>gasho.4rtofl.org</code> と GitHub
how-it-works-install-stop = 更新しなければ送信されない

## The connections between the machines

how-it-works-connections = マシン同士の接続
how-it-works-connections-outside = 外出先から接続する手順を見る
how-it-works-connections-ports = 使用するポートを見る
how-it-works-connections-item = 項目
how-it-works-connections-text = 内容
how-it-works-listens = 接続を受け付けるマシン
how-it-works-listens-text = Gasho サーバーの 1 台だけ
how-it-works-near = LAN の中での接続
how-it-works-near-text = 設定なしで接続できる（<code>http://</code> の通信は暗号化されません）
how-it-works-far = LAN の外からの接続
how-it-works-far-text = Tailscale か HTTPS の設定が必要
how-it-works-code = 接続に必要なもの
how-it-works-code-text = Gasho サーバーで発行する登録コード
how-it-works-can = 登録した端末でできること
how-it-works-can-text = すべてのセッションの操作と、シェルのコマンドの実行（登録は後から取り消せます）

how-it-works-stops = マシンが止まったときの影響を見る
how-it-works-spec = 各プログラムの役割を見る
