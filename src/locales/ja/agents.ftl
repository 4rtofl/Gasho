# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### エージェントとアカウント (/agents/): the four agents in one window, what they differ in, their accounts and limits.

agents-about = Claude Code・Codex・Antigravity・Qwen Code を、同じ画面で使えます。エージェントごとに使える機能の違いと、仕事用と個人用のアカウントを使い分ける方法を、図で紹介します。
agents-heading = 複数のエージェントを<br>同じ画面で使う
agents-official = インストールしてログインした公式 CLI を、Gasho が動かします。使えるモデルと料金は、今の契約のままです。

## The window, with a session of each agent in one worktree

# What the list of the agents is called, for screen readers.
agents-choose = エージェント
agents-login-request = パスワードを間違えるとクラッシュするのを修正して
agents-codex-session = レビュー
agents-codex-request = main との差分をレビューして
agents-antigravity-session = PR の作成
agents-antigravity-request = 変更をまとめて PR を作って
agents-qwen-session = テストの追加
agents-qwen-request = ログイン画面のテストを追加して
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

agents-limits = 使用量の上限に達したら続きの指示を予約する
agents-limits-says = 予約した指示は、アプリを閉じていても、選んだ時刻に送られます。
agents-limits-link = 予約の使い方を見る

# The picture of it, step by step: a limit that is nearly reached, the app's dialog for the time of a message, and the
# message at that time.
agents-later-near = 上限に近い
agents-later-pick = リセット後の時刻を選んで予約する
agents-later-goes-on = 選んだ時刻に送られて作業が続く
# For those who do not see it. { $used }: how much of the limit, in percent. { $sent }: the time that was picked.
agents-later-picture = 5 時間の上限を { $used }% 使い、リセット後の { $sent } を選んで続きの指示を予約した画面。{ $sent } に指示が送られ、作業が続いている
agents-later-reset = { $time } にリセット
agents-later-request = 続きを進めて
agents-later-dialog = メッセージを予約
agents-later-time = 時刻
# The time is that of the picture, 17:15.
agents-later-sends = 12月26日 17時15分に送信（3時間10分後）
agents-later-sends-closed = 12月26日 17時15分に送信（3時間10分後）。画面を閉じていても送られます。
agents-later-dismiss = やめる
agents-later-confirm = 確定
agents-later-change = 変更
agents-later-take-back = 取り消し
agents-later-now = 残りのテストを書いています。
