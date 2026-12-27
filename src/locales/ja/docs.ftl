# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### Docs (/docs/): what is around the pages, and the figures in them. The pages themselves are in docs/.

## Around a page

# The list of the pages, that is for screen readers called docs-pages, and its groups.
docs-pages = Docs のページ
docs-group-begin = はじめる
docs-group-use = 使い方
docs-group-manage = セットアップと管理
docs-group-develop = 仕組みと開発
# The headings of the page. Where a page has some to read first, apart from what is there to look up, those are docs-parts-first.
docs-parts = このページの内容
docs-parts-first = はじめに読む
docs-previous = 前のページ
docs-next = 次のページ
docs-footer = 誤りや不足している情報に気付いた場合は、<a href="https://github.com/4rtofl/Gasho.Epic/issues/new/choose">Issue</a> でお知らせください。質問は <a href="https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a">Q&amp;A</a> で受け付けています。<a href="{ $href }">このページの Markdown</a>
# In the Markdown of a page, in the place of a figure.
docs-picture = （ここには図があります：{ $href }）

## The search

docs-search = Docs を検索
docs-search-examples = アカウント、通知、Tailscale…
docs-search-none = 見つかりませんでした。別のキーワードで検索するか、<a href="/faq/">よくある質問</a>をご覧ください。
# For screen readers.
docs-search-words = 検索キーワード
docs-search-close = 閉じる
docs-search-list = 検索結果
docs-search-found = { $count } 件
docs-search-found-none = 見つかりませんでした

## ターミナルからの移行 (/docs/terminal/): a conversation of the terminal, that goes on in the app

# The conversation, and the names of others.
docs-move-talk = ログインエラーの修正
docs-move-talk-answer = クラッシュの原因は、LoginForm が undefined を参照していたことでした。エラーメッセージを表示するように修正し、テストも成功しています。
docs-move-talk-next = テストも追加して PR を作って
docs-move-talk-now = 追加したテストを実行しています。
docs-move-talk-other = ログイン画面の調査
docs-move-talk-older = エラーメッセージの一覧化
# What the app says around it.
docs-move-banner = Gasho の外で 1 件の会話が開いています
docs-move-banner-move = Gasho に移す
docs-move-banner-ended = 1 件の会話の Claude Code を終了しました。タブの左の過去の会話から、Gasho で開き直せます。
docs-move-dialog = この worktree の会話を Gasho に移しますか？
docs-move-dialog-ends = Gasho の外で開いている次の会話の Claude Code を終了します。
docs-move-dialog-stays = 会話の記録は mac-mini に残ります。タブの左の過去の会話から、続けたい会話を Gasho で開き直せます。
docs-move-dialog-end = 終了する
docs-move-past = 過去の会話
docs-move-no-session = この worktree にセッションはありません。
docs-move-prompt = 1 件目 · あなた

## 使い方 (/docs/usage/): the window of the app, with a number on each part

docs-screen-memory = mac-mini メモリ
docs-screen-request = テストも追加して、PR を作成して
docs-screen-now = 追加したテストを実行しています。

## 使い方 (/docs/usage/): what an agent waits for, with what comes of each answer (-says)

docs-answers-choose = 確認の種類
docs-answers-says = ボタンを押すと、その後の動作がここに表示されます。
# A command that has to be allowed.
docs-answers-allow-says = コマンドを実行し、作業を続けます。
docs-answers-always-says = コマンドを実行します。npm test で始まるコマンドは、次回から確認されません。
docs-answers-deny-says = コマンドを実行せずに作業を中断し、次の指示を待ちます。
# A question, with what each of its options is like (-about).
docs-answers-question = 質問
docs-answers-error = エラー
docs-answers-asks = エラーメッセージはどこに表示しますか？
docs-answers-under = 入力欄の下に表示（推奨）
docs-answers-under-about = ほかの入力エラーと同じ表示方法です。
docs-answers-over = 画面上部に表示
docs-answers-over-about = 画面を閉じるまで表示されます。
# The number is put in by the page: 1 once an option is chosen.
docs-answers-count = <span data-count>0</span> / 1 問に答えました
docs-answers-stop = 答えずに止める
docs-answers-stop-says = 質問に回答せずに作業を中断し、次の指示を待ちます。
docs-answers-send-says = 回答を受け取り、作業を続けます。
# A plan that has to be approved.
docs-answers-plan-asks = Claude が計画を立てました。この計画で進めますか？
docs-answers-plan-name = ログインエラーの修正
docs-answers-plan-first = クラッシュの原因を修正
docs-answers-plan-second = 入力欄の下にエラーメッセージを表示
docs-answers-plan-third = 同じ入力のテストを追加
docs-answers-auto = はい、auto モードで進める
docs-answers-auto-says = Claude Code を auto モードに切り替えて、作業を始めます。
docs-answers-each = はい、編集はその都度承認する
docs-answers-each-says = 作業を始めます。ファイルを編集する前に、毎回確認が表示されます。
docs-answers-change = 直してほしいところを伝える
docs-answers-change-says = 入力欄が開きます。修正してほしい点を送ると、計画を立て直します。
docs-answers-end = 止める
docs-answers-end-says = 作業を中断し、次の指示を待ちます。

## 使い方 (/docs/usage/): a reply with a chart, and what the app says around it

docs-chart-request = テストにかかる時間を、変更の前と後で比べて
docs-chart-answer = テストが 3 分 21 秒から 1 分 5 秒になりました
docs-chart-most = 一番短くなったのは、ログインのテストです。
# The chart, for screen readers.
docs-chart-picture = テストごとの秒数を、変更前と変更後で並べた棒グラフ
docs-chart-name = テストにかかる時間
docs-chart-unit = 単位：秒
# What is tested. There is room for four letters of Japanese under a bar.
docs-chart-login = ログイン
docs-chart-sign-up = 登録
docs-chart-search = 検索
docs-chart-before = 変更前
docs-chart-after = 変更後
# Before the command that the numbers are from.
docs-chart-source = 出どころ：
docs-chart-show = 表で見る
docs-chart-hide = 表を閉じる
docs-chart-copy = JSON をコピー
# The table: over the names of the tests, and in its cells.
docs-chart-item = 項目
docs-chart-seconds = { $count } 秒

## トラブルシューティング (/docs/troubleshooting/): the field for a message

docs-messages = エラーメッセージで検索
docs-messages-example = 例：この端末は登録されていません。
docs-messages-none = 一致するメッセージが見つかりませんでした。下の図で症状を選択するか、メッセージを添えて <a href="https://github.com/4rtofl/Gasho.Epic/issues/new/choose">Issue</a> で報告してください。
docs-messages-all = メッセージと症状の一覧（{ $count }）

## トラブルシューティング (/docs/troubleshooting/): what Gasho goes through, and where it is cut

# For screen readers.
docs-trouble-choose = 症状
docs-trouble-stops-here = （ここで停止しています）
docs-trouble-cut-here = （この先の接続が切れています）
# Under the names of the stops, where they are.
docs-trouble-always-on = 常時稼働のマシン
docs-trouble-runs = エージェントを実行
docs-trouble-same = gasho-daemon と同じマシン
# For every trouble: what to do first (-first), what to open or what it says there (-run), and then what one may see
# with what to do about it (-so). What is seen is as the app and gasho-daemon doctor say it.
docs-trouble-shows = 表示
docs-trouble-do = 対処法
docs-trouble-more = 詳しい対処法
docs-trouble-doctor = gasho-daemon をインストールしたマシンで実行する
docs-trouble-app = アプリが接続できない
docs-trouble-app-first = 手元のパソコンのブラウザーで開く
docs-trouble-app-run = http://<Gasho サーバー>:{ $hubPort }/api/health
docs-trouble-app-ok = 接続できる状態。アプリで「再接続」を押す
docs-trouble-app-forbidden = このパソコンのネットワークを許可する
docs-trouble-app-none = 接続できない
docs-trouble-app-none-so = アドレスとサーバーの状態を確認する
docs-trouble-machine = マシンがオフラインのまま
docs-trouble-machine-unknown = ✗ 登録
docs-trouble-machine-unknown-so = 新しい登録コードで登録し直す
docs-trouble-machine-server = ✗ Gasho サーバー
docs-trouble-machine-server-so = アドレスと許可したネットワークを確認する
docs-trouble-machine-daemon = gasho-daemon service install で起動する
docs-trouble-session = セッションが起動しない
docs-trouble-session-claude = インストールしてログインする
docs-trouble-session-terminals = ! 端末
docs-trouble-session-terminals-so = 起動できない状態。→ の対処法を確認する
docs-trouble-session-none = ✗ も ! もない
docs-trouble-session-none-so = もう一度起動し、メッセージを上の欄で検索する
docs-trouble-notice = 確認や通知が届かない
docs-trouble-notice-hooks = gasho-daemon hooks install を実行する
docs-trouble-notice-again = 同じコマンドで設定し直す
docs-trouble-notice-settings = アプリの設定の「通知」を確認する
docs-trouble-update = 更新できない
docs-trouble-update-first = アプリの「端末」画面で、理由を確認する
docs-trouble-update-run = … への更新に失敗しました（…）。何も変えていません。
docs-trouble-update-left = 残っているので
docs-trouble-update-left-so = 指示の送信が終わってから、再度更新する
docs-trouble-update-unread = 読めませんでした
docs-trouble-update-unread-so = マシンのネットワークを確認する
docs-trouble-update-back = 自動で戻しました
docs-trouble-update-back-so = 以前のバージョンで動作中。ログを確認する
