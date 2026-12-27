# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### What the pictures of the plugins have in common (components/plugins/kit/): the app around a plugin, and the
### conversations that more than one of them shows.

## The home of the app

plugins-kit-home-servers = { $servers } 台の working server • { $sessions } セッション
plugins-kit-home-sessions = セッション
# Which sessions work, or rest: the name of one, and how many others there are.
plugins-kit-home-others = { $name } ほか { $count } 件
plugins-kit-home-none = なし

## 「設定」 of the app, with 「テーマ」. The introduction of the top page has it, too

plugins-kit-settings-find = 設定を探す
# The entries.
plugins-kit-settings-general = 一般
plugins-kit-settings-display = 表示
plugins-kit-settings-notices = 通知
# Over the entries of the agents.
plugins-kit-settings-agents = エージェント
# What a new session starts with.
plugins-kit-settings-defaults = 既定
plugins-kit-settings-sidebar = サイドバー
plugins-kit-settings-version = バージョン
# In 「一般」, a switch.
plugins-kit-settings-send = Ctrl+Enter で送信する
# In 「表示」.
plugins-kit-settings-theme = テーマ
# The colors that the app has by itself.
plugins-kit-settings-theme-own = Gasho（標準）
plugins-kit-settings-letters = 会話の文字の大きさ
plugins-kit-settings-letters-is = 14px（標準）
# A conversation in that size.
plugins-kit-settings-sample = 見本
plugins-kit-settings-sample-ask = ログインのボタンが押せないことがある。原因を調べて直して
plugins-kit-settings-sample-answer = 原因は、ボタンを押せなくする条件でした。メールアドレスの前後に空白が入っていると、形式が正しくないと判定されていました。

## A session

# When an answer was there, and how long it took.
plugins-kit-took-minutes = { $time } · { $count } 分
plugins-kit-took-seconds = { $time } · { $count } 秒
# app-prompt, as the small pictures of the cards have it.
plugins-kit-prompt = { $count } 件目・あなた・{ $time }

## The pages and panels of the plugins

plugins-kit-own-window = 別ウィンドウで開く
plugins-kit-runs-on = { $machine } で動きます
plugins-kit-runs-on-change = 設定で変える
plugins-kit-message = メッセージを入力…
plugins-kit-cancel = やめる
plugins-kit-today = 今日
plugins-kit-yesterday = 昨日
plugins-kit-day-before-yesterday = 一昨日
plugins-kit-days-ago = { $count } 日前

## The conversations, and what they are about

# Its space is one that no line breaks at.
plugins-kit-types-request = 注文 API の型定義を 1 か所にまとめて
plugins-kit-types-answer = 型定義を api/order.ts にまとめました
plugins-kit-types-removed = 3 つのファイルで重複していた型を削除しました。<code>npm run typecheck</code> も成功しています。
plugins-kit-types-open = コミットはまだしていません。
plugins-kit-types-pull = PR <u>#38</u> を作成しました。
# The same, in the small pictures of the cards.
plugins-kit-types-merged = 型定義を統合しました
plugins-kit-types-merged-says = 重複した型を削除しました。

plugins-kit-birthday-request = 登録画面で生年月日もチェックして
plugins-kit-birthday-answer = 生年月日のチェックを追加しました

plugins-kit-resend-request = 送信に失敗したら再送するようにして
plugins-kit-resend-answer = 失敗時は 2 回まで再送するようにしました
plugins-kit-resend-tests = テストを 3 件追加し、すべて成功しています。

plugins-kit-login-request = ログイン画面で、パスワードを間違えたときにエラーを表示して
plugins-kit-login-answer = 入力欄の下にエラーを表示するようにしました
# The Issue that it is about.
plugins-kit-login-issue = パスワードを間違えても何も表示されない

plugins-kit-readme-request = README を初心者向けに書き直して

plugins-kit-strength-request = 登録画面にパスワードの強度を表示して
plugins-kit-strength-doing = 入力欄の下に強度を表示しています

# The name of a session.
plugins-kit-tests = テストの追加
