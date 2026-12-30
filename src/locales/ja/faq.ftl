# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### よくある質問 (/faq/): what one asks before using it. The first sentence of an answer is the answer itself, and is shown larger.

faq-about = 動作環境や料金、データの送信先、アンインストール方法など、Gasho に関するよくある質問と回答をまとめています。
# Under the last question.
faq-not-here = うまく動かないときは <a href="/docs/troubleshooting/">トラブルシューティング</a>をご覧ください。ほかの質問は <a href="https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a">GitHub の Q&amp;A</a> で受け付けています。

faq-terminal-question = ターミナルの Claude Code と何が違いますか？
faq-terminal-answer = 作業中のセッションも確認待ちのセッションも 1 つの一覧で分かります。別のマシンのセッションも同じ一覧に並び、ウィンドウを閉じても作業は続きます。確認の通知を受け取ってボタンで答えることもできます。
faq-terminal-more = <a href="/docs/terminal/#ターミナルとの違い">違いを表で見る</a>

faq-os-question = どの OS で使えますか？
# @until 4rtofl/Gasho.Epic#1565
faq-os-answer = アプリは Mac・Windows・Linux で使えます。Mac か Linux なら 1 台で完結します。Windows の場合はエージェントを実行する Mac か Linux が別に必要です。
# @until 4rtofl/Gasho.Epic#1565
faq-os-not = Intel の Mac・ARM の Linux・ブラウザーでは使えません。WSL での動作は確認していません。
faq-os-more = <a href="/docs/">1 台で使う手順を見る</a>

faq-agents-question = どのエージェントに対応していますか？
faq-agents-answer = Claude Code・Codex・Antigravity・Qwen Code に対応しています。自動処理とスマートフォンからの操作に対応しているのは Claude Code だけです。
faq-agents-without-claude = Codex だけでも使えますが、会話の見出しは自動では付きません。
faq-agents-more = <a href="/agents/">エージェントごとの違いを見る</a>

faq-phone-question = スマートフォンから使えますか？
# @until 4rtofl/Gasho.Epic#1660
faq-phone-answer = Claude Code のセッションはスマートフォンの Claude アプリから続けられます。利用には Claude の有料プランが必要です。Gasho の iOS アプリは試作中です。
faq-phone-more = <a href="/docs/iphone/">スマートフォンで続ける手順を見る</a>

# In another language, it asks of that one.
faq-language-question = 英語で使えますか？
# @until 4rtofl/Gasho.Epic#1290
faq-language-answer = アプリの表示は日本語だけです。指示はどの言語でも書けます。

faq-canary-question = Gasho Canary とは何ですか？
faq-canary-answer = { $editionAnswer }試験中の機能（Beta）も入っています。{ $editionLater }

faq-free-question = 無料で使えますか？
faq-free-answer = すべての機能を無料で使えます。業務利用でも見積もりや契約は不要です。エージェントのプランや API の料金は別途かかります。
faq-free-tokens = Gasho が工程・図・見出しを表示するため、エージェントの使用量が少し増えます。
faq-free-more = <a href="/pricing/">料金を見る</a>

faq-team-question = チームで 1 つの Gasho サーバーを共有できますか？
faq-team-answer = 共有できますが、ユーザーごとの権限は分けられません。登録した人はすべてのセッションの会話を読め、シェルコマンドも実行できます。push はエージェントを実行するマシンの GitHub アカウントで行われます。
faq-team-more = <a href="/docs/hub-setup/#アプリとマシンを登録する">登録した端末でできることを見る</a>

faq-privacy-question = コードや会話は Gasho の開発元に送信されますか？
faq-privacy-answer = 送信されません。開発元に届くのは更新の確認とダウンロードのリクエストだけです。ログイン情報はエージェントを実行するマシンに保存されます。
faq-privacy-agents = 会話は利用中の AI サービスに送信されます。見出し作成のため、Codex などの会話も Anthropic に送信されます。
faq-privacy-more = <a href="/how-it-works/#services">送信先の一覧と無効にする方法を見る</a>

faq-push-question = 確認なしに push や削除が実行されることはありますか？
faq-push-answer = 設定によっては確認なしで実行されます。Gasho は Claude Code の権限設定を変えないため、auto モードでは作業フォルダー内の変更と通常の push が確認なしで進みます。ただし force push や既存ファイルを元に戻せない形で消す操作は、指示しない限り止まります。Antigravity は作業フォルダー外への書き込み時だけ確認を出し、初期設定の Qwen Code は確認を出しません。
faq-push-more = <a href="/automations/#ask">push の前に確認する設定を見る</a>

faq-existing-question = これまでの Claude Code の設定や会話は引き継げますか？
faq-existing-answer = 引き継げます。設定・スキル・MCP サーバーはそのまま使え、同じマシンの会話も続けられます。ただし、ターミナルで付けたオプションと <code>export</code> した環境変数は引き継がれません。開いている会話はターミナルで終了してから Gasho で開き直してください。
faq-existing-more = <a href="/docs/terminal/#ターミナルの会話を引き継ぐ">ターミナルの会話を引き継ぐ手順を見る</a>

faq-install-question = インストールすると何が変わり、やめると何が残りますか？
faq-install-answer = ホームフォルダーにプログラムが追加され、やめてもリポジトリ・worktree・会話は残ります。プログラムはログイン時に起動し、シェル・Claude Code・Antigravity の設定ファイルに項目が追加されることがあります。
faq-install-more = <a href="/docs/uninstall/">追加される場所とアンインストールの手順を見る</a>
