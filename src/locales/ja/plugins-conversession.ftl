# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### Conversession, in its pictures (components/plugins/conversession/).

## The page: the meetings on the left, and a new one

plugins-conversession-new = 新しい会議
plugins-conversession-before = それより前
plugins-conversession-held-notices = 通知をまとめて送る間隔
plugins-conversession-held-search = 検索機能を自作するか
plugins-conversession-held-pricing = 料金表に年払いを追加するか

plugins-conversession-topic = 議題
plugins-conversession-topic-hint = 議論したいテーマや迷っている判断を書いてください…
plugins-conversession-minutes-limit = 制限時間（分）
plugins-conversession-turns-limit = 発言数の上限（AI の合計）
plugins-conversession-members = 参加 AI（3 / 5 体）
plugins-conversession-add = AI を追加
plugins-conversession-lead-by = 進行役（ルーター・議事録担当）
plugins-conversession-router = ルーター
plugins-conversession-writer = 議事録担当
plugins-conversession-start = 会議を始める

## A meeting

# How far it is.
plugins-conversession-phase-round = 最初の一巡
plugins-conversession-phase-first = 序盤・残り { $time }
plugins-conversession-phase-writing = 議事録を作成中…
plugins-conversession-phase-over = 終了
plugins-conversession-spoken = 発言 { $count } / 80

plugins-conversession-pause = 一時停止
plugins-conversession-resume = 再開
plugins-conversession-wrap = まとめに入る
plugins-conversession-wrap-sure = 議論を終えてまとめに進みますか？
plugins-conversession-wrap-go = まとめに進む
plugins-conversession-raised = 挙手中（生成中の発言が終わると会議とタイマーが止まります…）
plugins-conversession-held = 入力による自動挙手で停止しています。発言を送るか、入力欄を空にすると再開します。
plugins-conversession-hand = 挙手
plugins-conversession-writes = 入力中…
plugins-conversession-you = あなた
# What the AI thinks and does not say.
plugins-conversession-aside = 独り言
# On what is said in the last round, and the line before it.
plugins-conversession-sums-up = まとめ
plugins-conversession-last-round = まとめに入ります（ラスト1周）。
plugins-conversession-copy = Markdown をコピー
plugins-conversession-writing = 議事録を作成しています…

## What the meeting is about, and what is said there

plugins-conversession-login = ログイン状態の保持は Cookie とトークンのどちらがよいか
plugins-conversession-says-token = トークンがよいと思います。将来アプリを作る場合も、同じ API をそのまま使えます。
plugins-conversession-says-cookie = HttpOnly の Cookie を推します。スクリプトから読み取れないので、盗まれにくいです。
plugins-conversession-says-where = 先に、どこで使うかを決めませんか。それで結論が変わります。
plugins-conversession-says-both = 確かに。ブラウザーだけなら Cookie、アプリもあるならトークンを追加する形ですね。
plugins-conversession-thinks-csrf = CSRF 対策の必要性には、まだ誰も触れていない。
plugins-conversession-says-plans = アプリの予定次第ですね。時期が分かれば決められます。
plugins-conversession-you-say = アプリは来年以降で、今はブラウザーだけ
plugins-conversession-says-enough = それなら Cookie だけで十分です。残る論点は有効期限です。
plugins-conversession-says-days = 有効期限は 14 日で、使うたびに延長する形でどうでしょうか。
plugins-conversession-last-fine = Cookie で異論ありません。
plugins-conversession-last-csrf = CSRF 対策だけ確認したいです。
plugins-conversession-last-days = 有効期限は 14 日。これでまとめます。

# The minutes.
plugins-conversession-agreed = 合意点
plugins-conversession-agreed-cookie = ログイン状態は、HttpOnly を付けた Cookie で保持する
plugins-conversession-agreed-days = 有効期限は 14 日で、使うたびに延長する
plugins-conversession-worries = 対立点・懸念点
plugins-conversession-worries-csrf = CSRF 対策の実装方法
plugins-conversession-unsolved = 未解決の論点
plugins-conversession-unsolved-token = アプリを作る場合のトークンの受け渡し方法
plugins-conversession-next = ネクストアクション
plugins-conversession-next-cookie = Cookie を発行する処理を実装し、CSRF のテストを追加する

## The card

plugins-conversession-card-token = 将来アプリを作るなら、トークンです。
plugins-conversession-card-cookie = Cookie なら、スクリプトから読み取れません。
plugins-conversession-card-where = 先に、どこで使うかを決めませんか？
plugins-conversession-card-you = アプリは作らない前提で決めて
