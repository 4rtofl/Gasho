# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### 自動処理 (/automations/): what starts Claude Code by itself, how to ask for it, and how to be asked before a push.

automations-about = レビュー・CI・コメント・時刻をトリガーに、Claude Code のセッションを自動で起動できます。1 日の動作例と作り方、push の前に確認を求める設定を紹介します。
automations-heading = レビューや CI を<br>トリガーに<br>Claude&nbsp;Code を起動する
automations-starts = GitHub のイベントや時刻をきっかけに、決めておいた指示を送ります。

automations-make = 会話で作る
# "Reaction" is the app's word for it.
automations-make-says = アプリの「新しい Reaction」を押して、トリガーと、してほしいことを送ります。
automations-make-link = トリガーと条件の一覧を見る
automations-make-before = GitHub のイベントを使うには、先にエージェントを実行するマシンで <code>gh auth login</code> を実行しておきます。公開リポジトリでは、投稿者を条件に指定してください。指定しないと、誰のコメントでも起動します。

automations-ask = push の前に確認を求める
automations-ask-says = Claude Code の auto モードでは、push や PR の作成が確認なしで実行されます。次の設定を追加すると、その前に止まります。
automations-ask-link = 設定の手順を見る
automations-ask-hooks = アプリで答えるには、先に <code>gasho-daemon hooks install</code> を実行しておきます。<code>git -C . push</code> のような書き方では止まりません。
