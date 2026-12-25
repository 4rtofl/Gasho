# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### よくある質問 (/faq/). The first sentence of an answer is the answer itself, and is shown larger.

faq-about = 動作環境や料金、データの送信先、アンインストール方法など、Gasho に関するよくある質問と回答をまとめています。
# What the list of the groups is of, for screen readers.
faq-groups = 質問の種類
# Under the last question.
faq-not-here = うまく動かないときは、<a href="/docs/troubleshooting/">トラブルシューティング</a>をご覧ください。ほかの質問は、<a href="https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a">GitHub の Q&amp;A</a> で受け付けています。

faq-group-before = 使い始める前に

faq-one-machine-question = 1 台のパソコンだけで使えますか？
# @until 4rtofl/Gasho.Epic#1565
faq-one-machine-answer = Mac か Linux なら使えます。マシンは後から追加できます。
faq-one-machine-more = <a href="/docs/">1 台で使う手順を見る</a>

faq-windows-question = Windows で使えますか？
# @until 4rtofl/Gasho.Epic#1565
faq-windows-answer = アプリは使えます。エージェントを実行するマシンとして、Mac か Linux が別に必要です。WSL での動作は確認していません。

faq-intel-mac-question = Intel の Mac や ARM の Linux で使えますか？
faq-intel-mac-answer = 使えません。Mac は Apple シリコン、Linux は x86_64 にだけ対応しています。

faq-agents-question = どのエージェントに対応していますか？
faq-agents-answer = Claude Code・Codex・Antigravity・Qwen Code に対応しています。自動処理とスマートフォンからの操作に対応しているのは、Claude Code だけです。
faq-agents-more = <a href="/agents/">エージェントごとの違いを見る</a>

faq-changes-question = インストールすると、マシンの何が変わりますか？
faq-changes-answer = ホームフォルダーにプログラムが追加され、ログイン時に起動します。シェル・Claude Code・Antigravity の設定ファイルに、項目が追加されることがあります。
faq-changes-more = <a href="/docs/uninstall/">追加される場所とアンインストールの手順を見る</a>

faq-without-claude-question = Claude Code をインストールせずに、Codex だけで使えますか？
faq-without-claude-answer = 使えます。ただし、会話の見出し・自動処理・計画の承認・スマートフォンからの操作は使えません。環境を確認する <code>gasho-daemon doctor</code> の Claude Code の行は、<code>✗</code> のままで問題ありません。

faq-browser-question = ブラウザーでも使えますか？
faq-browser-answer = 使えます。<code>http://&lt;Gasho サーバー&gt;:{ $webPort }</code> を開き、初回だけ登録コードを入力します。
# { $browserOnly }: how many plugins the app does not show yet.
# @until 4rtofl/Gasho.Epic#1678
faq-browser-app-first = Gasho 本体の新機能は、アプリにだけ追加しています。{ $browserOnly ->
        [0] { "" }
       *[other] プラグインの多くは、まだブラウザーでだけ使えます。
    }

faq-language-question = 英語で使えますか？
# @until 4rtofl/Gasho.Epic#1290
faq-language-answer = アプリの表示は日本語だけです。指示は、どの言語でも書けます。

faq-canary-question = Gasho Canary とは何ですか？
faq-canary-answer = { $editionAnswer }試験中の機能（Beta）も入っています。{ $editionLater }

faq-group-money = 料金と契約

faq-free-question = 無料で使えますか？
faq-free-answer = すべての機能を無料で使えます。エージェントのプランか API の料金は、別にかかります。
faq-free-more = <a href="/pricing/">料金を見る</a>

faq-tokens-question = Gasho を使うと、エージェントの使用量は増えますか？
faq-tokens-answer = 少し増えます。工程や図を表示させるための指示文と、回答のたびに Claude の Haiku モデルで見出しを作る分です。
faq-tokens-more = <a href="/docs/usage/#会話の表示">Haiku を使わずに見出しを付ける方法を見る</a>

faq-work-question = 業務で使えますか？
faq-work-answer = 使えます。見積もりや契約は不要です。有償サポートはありません。
faq-work-more = <a href="/docs/development/">ライセンスと開発体制を見る</a>・<a href="/docs/spec/#ポートと通信先">外部の通信先を見る</a>

faq-team-question = チームで 1 つの Gasho サーバーを共有できますか？
faq-team-answer = 共有できますが、ユーザーごとの権限は設定できません。登録した人は、すべてのセッションの会話を読み、シェルのコマンドも実行できます。push は、そのマシンの GitHub のアカウントで行われます。
faq-team-more = <a href="/docs/hub-setup/#アプリとマシンを登録する">登録した端末でできることを見る</a>

faq-group-data = コードと会話の扱い

faq-privacy-question = コードや会話は、Gasho の開発元に送信されますか？
faq-privacy-answer = 送信されません。開発元に送信されるのは、更新の確認とダウンロードのリクエストだけです。会話は、使っている AI サービスに送信され、見出しを作るために、Codex などの会話も Anthropic に送信されます。
faq-privacy-more = <a href="/how-it-works/#services">送信先の一覧と無効にする方法を見る</a>

faq-login-question = エージェントのログイン情報は、どこに保存されますか？
faq-login-answer = エージェントを実行するマシンに保存されます。保存するのは公式の CLI で、Gasho は内容を読み取りません。
faq-login-more = <a href="/docs/daemon-setup/#アカウントを追加する">アプリで入力した API キーの扱いを見る</a>

faq-existing-question = これまでの Claude Code の設定や会話は引き継げますか？
faq-existing-answer = 引き継げます。設定・スキル・MCP サーバーはそのまま使われ、同じマシンの会話も続けられます。

faq-group-using = 使っているとき

faq-push-question = 確認なしに push や削除が実行されることはありますか？
faq-push-answer = 設定によっては、あります。Claude Code の auto モードでは、通常の push が確認なしで実行されます。Antigravity と、初期設定の Qwen Code は、実行してよいかを自動で判断し、確認を表示しません。
faq-push-more = <a href="/automations/#ask">push の前に確認する設定を見る</a>

faq-closing-question = アプリを閉じると、エージェントは止まりますか？
faq-closing-answer = 止まりません。ただし、エージェントを実行するマシンがスリープすると止まります。
faq-closing-more = <a href="/machines/#stops">マシンが止まったときの影響を見る</a>

faq-terminal-question = ターミナルで起動した Claude Code も操作できますか？
faq-terminal-answer = 操作できるのは、Gasho から起動したセッションだけです。ターミナルの会話は、いったん終了すると Gasho で続けられます。
faq-terminal-more = <a href="/docs/terminal/#ターミナルの会話を引き継ぐ">引き継ぐ手順を見る</a>

faq-phone-question = スマートフォンから使えますか？
# @until 4rtofl/Gasho.Epic#1660
faq-phone-answer = Claude Code のセッションは、スマートフォンの Claude アプリで続けられます。Claude の有料プランが必要です。Gasho の iOS アプリは試作中です。
faq-phone-more = <a href="/docs/iphone/">スマートフォンで続ける手順を見る</a>

faq-updates-question = 自動で更新されますか？
# @until 4rtofl/Gasho.Epic#1752
faq-updates-answer = 自動では更新されません。新しいバージョンはアプリに表示され、ボタンで更新できます。更新しても Claude Code の作業は続きますが、ほかのエージェントの作業は止まることがあります。
# @until 4rtofl/Gasho.Epic#1752
faq-updates-older = 1.127 より前のアプリは、<a href="/download/">ダウンロードページ</a>から再インストールしてください。
faq-updates-more = <a href="/docs/usage/#アプリを更新する">更新の手順を見る</a>

faq-group-leaving = 使うのをやめるとき

faq-their-server-question = 開発元のサーバーが止まっても使えますか？
faq-their-server-answer = 使えます。止まっている間は、更新の確認とダウンロードだけができません。

faq-after-question = 使うのをやめると、何が残りますか？
faq-after-answer = リポジトリ・worktree・会話が残ります。会話は、ターミナルの <code>claude --resume</code> で続けられます。

faq-uninstall-question = どうすればアンインストールできますか？
faq-uninstall-answer = プログラムを止めて、フォルダーを削除します。まとめて行うコマンドは、まだありません。
faq-uninstall-more = <a href="/docs/uninstall/">アンインストールの手順を見る</a>
