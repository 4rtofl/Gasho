# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### よくある質問 (/faq/): what one asks before using it. The first sentence of an answer is the answer itself, and is shown larger.

faq-about = 動作環境や料金、データの送信先、アンインストール方法など、Gasho に関するよくある質問と回答をまとめています。
# Under the last question.
faq-not-here = うまく動かないときは、<a href="/docs/troubleshooting/">トラブルシューティング</a>をご覧ください。ほかの質問は、<a href="https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a">GitHub の Q&amp;A</a> で受け付けています。

faq-os-question = どの OS で使えますか？
# @until 4rtofl/Gasho.Epic#1565
faq-os-answer = アプリは Mac・Windows・Linux で使えます。Mac か Linux なら 1 台で足ります。Windows では、エージェントを実行する Mac か Linux が別に必要です。
# @until 4rtofl/Gasho.Epic#1565
faq-os-not = Intel の Mac と ARM の Linux では使えません。WSL での動作は確認していません。
faq-os-more = <a href="/docs/">1 台で使う手順を見る</a>

faq-agents-question = どのエージェントに対応していますか？
faq-agents-answer = Claude Code・Codex・Antigravity・Qwen Code に対応しています。自動処理とスマートフォンからの操作に対応しているのは、Claude Code だけです。
faq-agents-without-claude = Codex だけでも使えますが、会話の見出しは付きません。
faq-agents-more = <a href="/agents/">エージェントごとの違いを見る</a>

faq-browser-question = ブラウザーでも使えますか？
faq-browser-answer = 使えます。<code>http://&lt;Gasho サーバー&gt;:{ $webPort }</code> を開き、初回だけ登録コードを入力します。
# { $browserOnly }: how many plugins the app does not show yet.
# @until 4rtofl/Gasho.Epic#1678
faq-browser-app-first = Gasho 本体の新機能は、アプリにだけ追加しています。{ $browserOnly ->
        [0] { "" }
       *[other] プラグインの多くは、まだブラウザーでだけ使えます。
    }

faq-phone-question = スマートフォンから使えますか？
# @until 4rtofl/Gasho.Epic#1660
faq-phone-answer = Claude Code のセッションは、スマートフォンの Claude アプリで続けられます。Claude の有料プランが必要です。Gasho の iOS アプリは試作中です。
faq-phone-more = <a href="/docs/iphone/">スマートフォンで続ける手順を見る</a>

# In another language, it asks of that one.
faq-language-question = 英語で使えますか？
# @until 4rtofl/Gasho.Epic#1290
faq-language-answer = アプリの表示は日本語だけです。指示は、どの言語でも書けます。

faq-canary-question = Gasho Canary とは何ですか？
faq-canary-answer = { $editionAnswer }試験中の機能（Beta）も入っています。{ $editionLater }

faq-free-question = 無料で使えますか？
faq-free-answer = すべての機能を無料で使えます。業務で使う場合も、見積もりや契約は不要です。エージェントのプランか API の料金は、別にかかります。
faq-free-tokens = 工程や図を表示する指示文と、Claude の Haiku モデルで会話の見出しを作る分だけ、エージェントの使用量が少し増えます。
faq-free-more = <a href="/pricing/">料金を見る</a>・<a href="/docs/usage/#会話の表示">Haiku を使わずに見出しを付ける方法を見る</a>

faq-team-question = チームで 1 つの Gasho サーバーを共有できますか？
faq-team-answer = 共有できますが、ユーザーごとの権限は設定できません。登録した人は、すべてのセッションの会話を読み、シェルのコマンドも実行できます。push は、そのマシンの GitHub のアカウントで行われます。
faq-team-more = <a href="/docs/hub-setup/#アプリとマシンを登録する">登録した端末でできることを見る</a>

faq-privacy-question = コードや会話は、Gasho の開発元に送信されますか？
faq-privacy-answer = 送信されません。開発元に送信されるのは、更新の確認とダウンロードのリクエストだけです。ログイン情報も、エージェントを実行するマシンに保存されます。
faq-privacy-agents = 会話は、使っている AI サービスに送信されます。見出しを作るために、Codex などの会話も Anthropic に送信されます。
faq-privacy-more = <a href="/how-it-works/#services">送信先の一覧と無効にする方法を見る</a>

faq-push-question = 確認なしに push や削除が実行されることはありますか？
faq-push-answer = 設定によっては、あります。Claude Code の auto モードでは、通常の push が確認なしで実行されます。Antigravity と、初期設定の Qwen Code は、実行してよいかを自動で判断し、確認を表示しません。
faq-push-more = <a href="/automations/#ask">push の前に確認する設定を見る</a>

faq-existing-question = これまでの Claude Code の設定や会話は引き継げますか？
faq-existing-answer = 引き継げます。設定・スキル・MCP サーバーはそのまま使われ、同じマシンの会話も続けられます。ターミナルで開いている会話は操作できないため、いったん終了してから Gasho で開きます。
faq-existing-more = <a href="/docs/terminal/#ターミナルの会話を引き継ぐ">ターミナルの会話を引き継ぐ手順を見る</a>

faq-install-question = インストールすると何が変わり、やめると何が残りますか？
faq-install-answer = ホームフォルダーにプログラムが追加され、やめてもリポジトリ・worktree・会話は残ります。プログラムは、ログイン時に起動します。シェル・Claude Code・Antigravity の設定ファイルに、項目が追加されることがあります。
faq-install-more = <a href="/docs/uninstall/">追加される場所とアンインストールの手順を見る</a>
