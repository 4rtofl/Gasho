# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### トップページ (/): the opening with the dial, the introduction (what its window says is in window.ftl), and a section for
### each line of the dial.

home-title = Gasho — 自分で作り変えられる、次世代の ADE
home-about = Gasho は、Claude Code や Codex などの AI エージェントを並行して動かせるデスクトップアプリです。実行するマシンや自動処理、画面の構成を、自分の開発に合わせて変えられます。macOS・Windows・Linux に対応した、無料のオープンソースソフトウェアです。
home-heading = 自分で作り変えられる、<br>次世代の ADE
home-says = Claude Code や Codex などの AI エージェントを、<span class="phrase">1 つのアプリで並行して動かせます。</span>
# A button. Only the visitor's own system shows, or none of them.
home-download = <span data-for="macos">macOS 版を</span><span data-for="windows">Windows 版を</span><span data-for="linux">Linux 版を</span>ダウンロード
home-free = 無料のオープンソースソフトウェアです。
# What follows it, by the visitor's system.
home-free-default = macOS・Windows・Linux に対応しています。
home-free-macos = Windows 版と Linux 版もあります。
# @until 4rtofl/Gasho.Epic#1565
home-free-windows = エージェントの実行には、Mac か Linux のマシンが必要です。
home-free-linux = macOS 版と Windows 版もあります。

## The dial. The heading of the section that a line leads to has the same words as its name here, or the build stops.

home-dial = カスタマイズできる項目
home-dial-server = サーバーの置き場所
home-dial-machines = 実行するマシン
home-dial-board = カンバンの列
home-dial-plugins = プラグイン
home-dial-agents = エージェント
home-dial-triggers = 自動処理のトリガー

## The introduction

# What is to be seen in it, for those who do not see it.
home-introduction = Gasho のホーム画面。3 台のマシンに 10 個のセッションがあり、5 個が作業中、1 個が確認待ち。確認待ちの「登録画面」が一覧の先頭に表示されている
home-introduction-later = PR #42 のレビューで修正を依頼された
home-introduction-beta = カンバンの列の変更は Beta 機能です。

## 自動処理のトリガー

home-triggers = 自動処理のトリガーを選ぶ
home-triggers-says = レビューの依頼、CI の失敗、時刻をきっかけに、Claude&nbsp;Code が作業を始めます。
home-triggers-link = トリガーの一覧を見る
home-triggers-ask = push の前に確認する

# The figure: what was asked for once, in two lines, and what came of it at that time of the day.
home-day = 自動処理の 1 日。9 時に PR の状況をまとめ、CI が失敗すると修正し、レビューを依頼されると差分の要点をまとめている
home-day-morning = 毎朝 9 時
home-day-morning-asked = <span>「毎朝 9 時に</span><span>オープン中の PR の状況をまとめて」</span>
home-day-morning-result = オープン中の PR 4 件の状況をまとめました
home-day-ci = CI の失敗
home-day-ci-asked = <span>「CI が失敗したら</span><span>原因を調べて修正して」</span>
home-day-ci-result = 失敗したテストの原因を修正して push しました
home-day-review = レビューの依頼
home-day-review-asked = <span>「レビューを依頼されたら</span><span>差分を読んで要点をまとめて」</span>
home-day-review-result = 差分を読み、気になる点を 1 つ見つけました
home-day-took = { $minutes } 分で完了

## エージェント

home-agents = エージェントを使い分ける
home-agents-says = Claude&nbsp;Code の利用上限に近づいたら、会話の途中で別のアカウントに切り替えられます。
home-agents-link = エージェントの違いを見る

home-agents-pick = エージェントを選ぶ
home-agents-switch = アカウントを変える
# The two pictures, for those who do not see them. { $agents }: their names.
home-agents-pick-picture = 新しいセッションの起動画面。エージェントを { $agents } から選択する
home-agents-switch-picture = 会話の途中でアカウントを切り替える画面。5 時間の上限を { $before }% 使った{ $from }から、{ $after }% の{ $to }に切り替えて、同じ会話を続けている
home-agents-limit = 5時間の上限
home-agents-work = 仕事用
home-agents-own = 個人用

## プラグイン

home-plugins = プラグインを追加する
home-plugins-link = プラグインの一覧を見る
home-plugins-make = 自作の手順を見る
# { $inApp }: how many plugins the app shows, of { $all }.
# @until 4rtofl/Gasho.Epic#1678
home-plugins-some = アプリでは今のところ { $inApp } 個、<a href="/faq/#browser">ブラウザーで開いた Gasho</a> では { $all } 個すべてを使えます。
home-plugins-all = カタログに { $all } 個あります。
# Of a single plugin.
# @until 4rtofl/Gasho.Epic#1678
home-plugins-away = 今のところ、<a href="/faq/#browser">ブラウザーで開いた Gasho</a> でだけ使えます。
# @until 4rtofl/Gasho.Epic#1678
home-browser-only = ブラウザーのみ

# The switches of the figure: what a plugin does, and that in short.
home-plugins-switch = { $short }：{ $does }（{ $name }）
home-plugins-meaning = 語の意味を表示
home-plugins-meaning-does = 回答で選んだ語の意味を表示
home-plugins-theme = 画面の配色
home-plugins-theme-does = 画面全体を ayu の配色に変更
home-plugins-pulls = Issue と PR
home-plugins-pulls-does = Issue と PR をタブで表示
home-plugins-peek = 作業中の状況
home-plugins-peek-does = 作業を止めずに状況を確認
home-plugins-next = 次の指示の候補
home-plugins-next-does = 次に送る指示の候補を表示
home-plugins-sessions = セッション一覧
home-plugins-sessions-does = サイドバーにセッションを表示

# The screen of a session that they put their parts in.
home-plugins-picture = Gasho のセッション画面の図。インストールしたプラグインの部品を枠で囲んでいる
home-plugins-answer = ログインエラーを修正し、PR&nbsp;#42 を作成しました
# { $word } is the word that the figure explains.
home-plugins-cause = パスワードを間違えると、LoginForm が { $word } を参照してクラッシュしていました。
home-plugins-word = 値がまだ代入されていない状態。
home-plugins-fix-shows = 入力欄の下にエラーを表示
home-plugins-fix-tests = テストを 2 件追加
home-plugins-suggests-ci = CI の結果を教えて
home-plugins-suggests-merge = PR をマージして
# The button of KAIMAMI and the title of its panel, and what is in the panel.
home-plugins-look = 覗く
home-plugins-look-question = 質問（任意）
home-plugins-looked-question = 質問: あとどれくらい？
home-plugins-looked-at = { $time } に覗いた
home-plugins-looked = テストを 2 件追加し、PR の本文を書いています。

## カンバンの列

home-board = カンバンの列の分け方を変える
home-board-says = 指示を送ると、worktree と PR をどの列に置くかのルールを、Claude が書き換えます。
home-board-link = プラグインを見る

home-board-choices = Claude への指示
home-board-failed = CI が失敗した PR
home-board-failed-ask = CI が失敗した PR は「自分の番」に入れて
home-board-failed-answer = CI が失敗した PR を「自分の番」に入れるようにしました
home-board-failed-why = CI 失敗
home-board-draft = Draft の PR
home-board-draft-ask = Draft の PR も「自分の番」に入れて
home-board-draft-answer = Draft の PR も「自分の番」に入れるようにしました
home-board-still = 更新のない PR
home-board-still-ask = 1 日以上更新のない PR も「自分の番」に入れて
home-board-still-answer = 1 日以上更新のない PR も「自分の番」に入れるようにしました
home-board-still-why = 昨日から
# In the place that a card has left. { $column }: the name of its new column.
home-board-to = { $column }へ移動
# For screen readers, after a request. { $count }: how many cards have gone to another column.
home-board-moved = { $count } 枚のカードの列が変わりました。
# The lines over the requests in the conversation.
home-board-turn = { $count } 件目 · あなた
home-board-next-turn = 続き · あなた
home-board-rewrites = 列を決めるルールを書き換えています。

# Why a card is in its column, as it says itself. The board in the window (window.ftl) has most of these, too.
home-board-no-pull = PR がまだない
home-board-agent-works = Claude が作業している
home-board-ci-runs = CI が動いている
home-board-waits = PR がレビュー待ち
home-board-from = { $column }から
# The other pull requests on it.
home-board-form = フォームの文言を修正
home-board-steps = 手順に図を追加
home-board-no-worktree = worktree なし

## 実行するマシン

home-machines = 実行するマシンを選ぶ
home-machines-says = 別のマシンで動かせば、手元のパソコンを閉じても作業は続きます。
home-machines-link = マシン構成の選び方を見る

home-machines-open = MacBook で開く
home-machines-close = MacBook を閉じる
home-machines-reopen = Windows で開く
# { $machines }: their names.
home-machines-picture = { $machines } で動く { $sessions } 個のセッションが、自分の Gasho サーバーを経由してアプリの一覧に表示される図。自分の MacBook を閉じている間も作業は続き、会社の Windows でアプリを開くと完了した回答を読める
home-machines-server = 自宅か VPS
home-machines-meanwhile = 閉じている間も作業は続く
home-machines-closed-at = { $time } に閉じた
home-machines-opened-at = { $time } に開いた
home-machines-ask = 登録画面を仕上げて PR を作って
home-machines-step-fields = 入力欄を配置する
home-machines-step-sending = 送信処理を実装する
home-machines-step-pull = PR を作成する
home-machines-answer = <span class="phrase">登録画面を完成させ、</span><wbr><span class="phrase">PR&nbsp;#46 を作成しました</span>
home-machines-answer-more = 登録済みのメールアドレスを入力した場合は、ログインを案内します。

## サーバーの置き場所

home-server = サーバーの置き場所を決める
home-server-says = アプリとエージェントの通信は自分のサーバーが中継し、Gasho の開発元には送信されません。
home-server-link = データの流れを見る

home-server-sends = 指示を送る
home-server-gets = 回答を受け取る
home-server-picture = 指示と回答は、自分で用意するマシンで動くアプリ・Gasho サーバー・エージェントを経由して、Claude などの AI サービスとやり取りされる。Gasho の開発元に送信されるのは、更新の確認とダウンロードのリクエストだけ
home-server-own = 自分で用意するマシン
home-server-app = アプリ
# In the figure of the machines, too.
home-server-hub = Gasho サーバー
home-server-hub-where = 自宅の Mac か VPS
home-server-agents = エージェント
home-server-service = AI サービス
home-server-what = 指示と回答
home-server-maker = Gasho の開発元
home-server-maker-gets = <span class="phrase">更新の確認と</span><span class="phrase">ダウンロードのみ</span>

## What waits for an answer

home-waiting = 返事が必要なセッションがすぐに分かる
home-waiting-says = パソコンへの通知もオンにできます。
home-waiting-link = 答え方を見る

home-waiting-stops = 質問で止まる
home-waiting-first = 先頭に表示
home-waiting-answers = 選んで回答
home-waiting-picture = ホームの図。質問で止まった「登録画面」が確認待ちになり、一覧の先頭に表示される。開くと、Claude からの質問に選択肢で回答できる
home-waiting-doing = 入力チェックを追加しています。
home-waiting-question = 入力エラーはどこに表示しますか？
home-waiting-below = 入力欄の下（推奨）
home-waiting-top = 画面の上部

## The three steps to begin

home-begin = 3 つの手順で始める
home-begin-link = インストール手順を見る

# @until 4rtofl/Gasho.Epic#1565
home-begin-commands = Mac か Linux でコマンドを実行する
# What each command does.
home-begin-hub = Gasho サーバーをインストール
home-begin-pair = 登録コードを発行
home-begin-daemon = エージェントを起動する gasho-daemon をインストール
home-begin-hooks = 確認と通知をアプリで受け取る hooks を追加
home-begin-copy-failed = コピーできなかったため、コマンドを選択しました

home-begin-app = アプリをダウンロードして接続する
home-begin-again = 登録コードをもう一度発行して、アプリに入力
# In the app's own screen.
home-begin-register-title = この端末を登録する
home-begin-register-name = この端末の名前
home-begin-register = 登録する

home-begin-request = リポジトリを選んで指示を送る
