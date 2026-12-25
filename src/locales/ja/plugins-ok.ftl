# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### OK, in its pictures (components/plugins/ok/).

plugins-ok-predicting = 次の指示を予測しています…
plugins-ok-queue = 送った指示 { $count } 件
plugins-ok-sending = 送っています…

## The conversation: each answer with the three requests that the plugin offers after it

plugins-ok-update = 依存関係を更新して
plugins-ok-update-doing = 更新後のテストを実行しています
plugins-ok-update-answer = 6 つの依存関係を更新しました
plugins-ok-update-says = 型エラーが 2 件発生したため、修正しました。テストはすべて成功しています。コミットしますか？
# Also what the plugin offers in the beginning, under the film.
plugins-ok-offer-commit = はい、コミットして
plugins-ok-offer-changes = 差分を見せて
plugins-ok-offer-tests-too = テストも追加して

plugins-ok-commit-doing = 変更をコミットしています
plugins-ok-commit-answer = コミットしました
plugins-ok-commit-says = 4 ファイルを <code>chore/update-deps</code> にコミットしました。
plugins-ok-offer-pull = PR を作って
plugins-ok-offer-others = ほかの依存関係も更新して
plugins-ok-offer-summary = 変更の一覧をまとめて

plugins-ok-pull-doing = PR の本文を作成しています
plugins-ok-pull-answer = PR を作成しました
plugins-ok-pull-says = #44「依存関係を更新」です。CI を実行中です。
plugins-ok-offer-ci = CI が終わったら教えて
plugins-ok-offer-review = mio にレビューを依頼して
plugins-ok-offer-list = 更新内容を一覧にして

## What it learns from: the requests that were sent

plugins-ok-learn-answer = 修正しました。テストも成功しています。
plugins-ok-offer-tests = テストを追加して
plugins-ok-sent-commit = コミットして、PR は Draft で作って
plugins-ok-sent-tests = 失敗するケースのテストも追加して
plugins-ok-sent-summary = 変更点を 3 行で教えて

## The card

plugins-ok-card-answer = 入力チェックを修正しました
plugins-ok-card-says = 前後の空白を除いてから判定します。テストを 1 件追加し、PR #42 を更新しました。
plugins-ok-card-ci = CI の結果を教えて
plugins-ok-card-merge = マージして
plugins-ok-card-others = ほかの画面も修正して
