# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### Just Chat, in its pictures (components/plugins/just-chat/).

## Its page

plugins-just-chat-new = 新しいチャット
plugins-just-chat-none = チャットはまだありません。
plugins-just-chat-start = { $agent } でチャットを始める
plugins-just-chat-tools = ツール { $count } 回

## The chat, and the names of others

plugins-just-chat-question = 登録済みのメールを拒否するときは、409 と 422 のどちら？
# The name that the chat gets.
plugins-just-chat-title = 409 と 422 の使い分け
plugins-just-chat-answer-409 = <b>409</b> です。リクエストの内容は正しく、登録済みのデータと競合しているためです。
plugins-just-chat-answer-422 = <b>422</b> は、内容に問題があり処理できない場合に使います。

plugins-just-chat-card-question = 409 と 422 はどう使い分ける？
plugins-just-chat-card-answer = 現在の状態と競合する場合は 409、内容に不備がある場合は 422 です。
plugins-just-chat-card-example = 登録済みのメールなら 409、形式が不正なら 422 を返します。
plugins-just-chat-card-label = ボタンの英語表記
plugins-just-chat-card-cron = cron の書き方
plugins-just-chat-card-colors = 色の命名規則

## The conversation of the session

plugins-just-chat-request = 登録済みのメールアドレスは登録できないようにして
plugins-just-chat-asks = 409 と 422 のどちらを返しますか？
plugins-just-chat-asks-says = 登録済みのメールアドレスを拒否する処理は実装済みです。
plugins-just-chat-order = 409 を返して
plugins-just-chat-doing = 409 を返すように修正しています
