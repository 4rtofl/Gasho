# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### Conversession, in its pictures (components/plugins/conversession/).

## The meetings that were held

plugins-conversession-held-notices = 通知をまとめて送る間隔
plugins-conversession-held-search = 検索機能を自作するか
plugins-conversession-held-pricing = 料金表に年払いを追加するか
# Who makes the AIs that take part.
plugins-conversession-companies = Anthropic・OpenAI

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
plugins-conversession-agreed = 結論
plugins-conversession-agreed-cookie = ログイン状態は、HttpOnly を付けた Cookie で保持する
plugins-conversession-agreed-days = 有効期限は 14 日で、使うたびに延長する
plugins-conversession-why = 理由
plugins-conversession-why-browser = 使うのは当面ブラウザーだけで、Cookie はスクリプトから読み取れない
plugins-conversession-unsolved = 残っていること
plugins-conversession-unsolved-token = アプリを作る場合のトークンの受け渡し方法
plugins-conversession-next = 次にすること
plugins-conversession-next-cookie = Cookie を発行する処理を実装し、CSRF のテストを追加する

## The card

plugins-conversession-card-token = 将来アプリを作るなら、トークンです。
plugins-conversession-card-cookie = Cookie なら、スクリプトから読み取れません。
plugins-conversession-card-where = 先に、どこで使うかを決めませんか？
plugins-conversession-card-you = アプリは作らない前提で決めて
