# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### エージェントとアカウント (/agents/): the four agents in one window, what they differ in, their accounts and limits.

agents-about = Claude Code・Codex・Antigravity・Qwen Code を、同じ画面で使えます。エージェントごとに使える機能の違いと、仕事用と個人用のアカウントを使い分ける方法を、図で紹介します。
agents-heading = 複数のエージェントを<br>同じ画面で使う
agents-official = インストールしてログインした公式 CLI を、Gasho が動かします。使えるモデルと料金は、今の契約のままです。

## The window, with a session of each agent

# What the list of the agents is called, for screen readers.
agents-choose = エージェント
agents-login-request = パスワードを間違えるとクラッシュするのを修正して
agents-codex-session = README の手順
agents-codex-request = README の手順を最新のコマンドに合わせて
agents-antigravity-request = 登録画面に入力エラーを表示して
agents-qwen-request = 依存関係を更新してテストを通して
# The button that allows a command for good. Each agent has its own words for how long.
agents-claude-always = 今後も許可（Bash(npm test:*)）
agents-codex-always = 今後も許可（このセッションの間、同じコマンド）
# What is measured at the bottom of the window, and the two limits of an account.
agents-context = コンテキスト
agents-five-hours = 5時間
agents-week = 週

## Under the window, for the agent that is open in it

agents-claude-differs = Claude Code では、下の表の機能をすべて使えます。
agents-codex-differs = Codex では、作業中に送った指示が、実行中の作業が終わってから届きます。
agents-antigravity-differs = Antigravity は auto モードで起動するため、編集やコマンドのたびに確認が表示されることはありません。
agents-qwen-differs = Qwen Code の初期設定では確認は表示されず、コマンドを実行してよいかを Qwen Code が自動で判断します。

## The table

agents-differences = エージェントごとに使える機能を比べる
agents-differences-says = 指示の送信・確認への回答・ファイルの添付は、どのエージェントでもできます。
agents-differences-link = すべての違いを見る
agents-ready-link = ログインの手順を見る
agents-can = 対応
agents-cannot = 非対応
agents-can-plan = 計画を承認する
agents-can-fork = 会話をフォークする
agents-can-usage = 使用量と上限を見る
agents-can-accounts = 複数のアカウントを使い分ける
agents-can-screen = <a href="/screen/">パソコンの画面を操作する</a>（Beta）
agents-can-start = <a href="/automations/">自動処理で起動する</a>
agents-can-phone = <a href="/docs/iphone/">スマートフォンの Claude アプリで会話を続ける</a>

## Accounts and limits

agents-accounts = 仕事用と個人用のアカウントを使い分ける
agents-accounts-says = Claude Code では、作業が終わっていれば、同じ会話を別のアカウントで続けられます。
agents-accounts-link = アカウントの使い方を見る

# The dialog of the app that moves a session to another account: before, and after.
agents-switch = アカウントを切り替える
agents-switch-about = Claude Code の会話の例です。
agents-switch-before = このセッションを休止し、選んだアカウントで同じ会話を再開します。プロンプトのキャッシュが切れるため、次の返答は時間がかかり、使用量も多めになります。
agents-switch-from = 今のアカウント：{ $account }
agents-switching = 切り替え中…
agents-switched = 同じ会話を続ける
agents-switched-about = 個人用のアカウントで同じ会話を続けています。
agents-switched-request = エラーメッセージのテストも追加して
agents-switched-now = 追加するテストを選んでいます。

agents-limits = 上限に達する前に使用量を確かめる
agents-limits-says = 会話の下の使用量を押すと開きます。白い線は、1 週間のうちどこまで過ぎたかを表します。
agents-limits-link = 使用量の見方を読む

# The app's bar for the weekly limit, for three weeks, and what it says of each.
agents-pace-under = ペースを下回っている
agents-pace-over = ペースを上回っている
agents-pace-near = 上限に近い
agents-pace-under-says = バーが線の手前にあるので、1 週間均等に使うペースを下回っています。
agents-pace-over-says = バーが線を超えているので、1 週間均等に使うペースを上回っています。このまま使い続けると、リセット前に上限に達します。
agents-pace-used = 使用量
agents-pace-passed = 経過日数
agents-week-limit = 週の上限（すべてのモデル）
agents-week-reset = 12月26日（土）23:00 にリセット
agents-week-day = 現在：7日中<span data-day>{ $day }</span>日目
