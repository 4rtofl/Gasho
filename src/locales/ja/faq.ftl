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
faq-one-machine-answer = Mac か Linux なら使えます。アプリ・gasho-daemon・Gasho サーバーの 3 つを、同じパソコンにインストールします。セッションを管理しているのは gasho-daemon なので、アプリを閉じても作業は続きます。後からマシンを追加しても、セッションは同じ一覧に並びます。
faq-one-machine-more = <a href="/docs/">1 台で使う場合の手順</a>

faq-windows-question = Windows で使えますか？
# @until 4rtofl/Gasho.Epic#1565
faq-windows-answer = アプリは Windows でも使えます。ただし、エージェントを実行する gasho-daemon は Windows に対応していないので、Mac か Linux のマシンが別に必要です。WSL で動くかどうかは、まだ確認していません。

faq-intel-mac-question = Intel の Mac や ARM の Linux で使えますか？
faq-intel-mac-answer = 使えません。配布しているのは、Mac の Apple シリコン用と、Linux の x86_64 用だけです。

faq-agents-question = どのエージェントに対応していますか？
faq-agents-answer = Claude Code・Codex・Antigravity・Qwen Code に対応しています。いずれも公式の CLI をそのまま起動します。自動処理と、スマートフォンから会話を続ける機能は、Claude Code だけで使えます。
faq-agents-more = <a href="/agents/">エージェントごとの違い</a>

faq-changes-question = インストールすると、マシンの何が変わりますか？
faq-changes-answer = プログラムはホームフォルダーにインストールされ、ログイン時にバックグラウンドで起動します。Mac のアプリは「アプリケーション」フォルダーに入れます。シェルの設定に、コマンドのパスが追加されることがあります。<code>gasho-daemon hooks install</code> を実行すると Claude Code の設定に、Antigravity のセッションを起動すると Antigravity の設定に、それぞれ項目が追加されます。
faq-changes-more = <a href="/docs/uninstall/">インストール先とアンインストールの手順</a>

faq-without-claude-question = Claude Code をインストールせずに、Codex だけで使えますか？
faq-without-claude-answer = 使えます。Codex のセッションを起動して、指示を送れます。ただし、会話の見出しは Claude Code が作るため、表示されません。自動処理・計画の承認・スマートフォンから会話を続ける機能も、Claude Code だけで使えます。環境を確認する <code>gasho-daemon doctor</code> では、Claude Code の行に <code>✗</code> が表示されたままになります。

faq-browser-question = ブラウザーでも使えますか？
faq-browser-answer = 使えます。Gasho サーバーと一緒にブラウザー用の画面もインストールされ、<code>http://&lt;Gasho サーバー&gt;:{ $webPort }</code> で開けます。初回は登録コードの入力が必要です。
# { $browserOnly }: how many plugins the app does not show yet.
# @until 4rtofl/Gasho.Epic#1678
faq-browser-app-first = ふだんは、アプリを使うことをおすすめします。Gasho 本体の新機能は、アプリにだけ追加しています。{ $browserOnly ->
        [0] { "" }
       *[other] プラグインの多くはまだアプリに対応していないので、使うときはブラウザーで開きます。
    }どちらで開いても、表示されるセッションは同じです。

faq-language-question = 英語で使えますか？
# @until 4rtofl/Gasho.Epic#1290
faq-language-answer = アプリの表示は日本語だけです。エージェントへの指示は、どの言語でも書けます。

faq-canary-question = Gasho Canary とは何ですか？
faq-canary-answer = { $editionAnswer }試験中の機能（Beta）も入っています。更新したバージョンが起動しないときは、自動で前のバージョンに戻ります。{ $editionLater }

faq-group-money = 料金と契約

faq-free-question = 無料で使えますか？
faq-free-answer = Gasho は、すべての機能を無料で使えます。エージェントを使うための、Claude や ChatGPT などのプランまたは API の料金は別にかかります。
faq-free-more = <a href="/pricing/">料金</a>

faq-tokens-question = Gasho を使うと、エージェントの使用量は増えますか？
faq-tokens-answer = 増えます。増えるのは、次の 2 つの分です。セッションの開始時に、工程や図をアプリに表示させるための指示文をエージェントに渡します。回答が終わるたびに、指示の先頭 { $titlePromptLetters } 文字と回答の { $titleAnswerLetters } 文字までを Claude の Haiku モデルに渡し、見出しを作ります。Codex などのセッションの見出しも、同じマシンの Claude Code で作ります。見出しを作らない設定は、まだありません。
faq-tokens-more = <a href="/docs/usage/#会話の表示">回答の 1 行目を見出しとして使う方法</a>

faq-work-question = 業務で使えますか？
faq-work-answer = 使えます。ソースコードは MPL-2.0 で公開しており、見積もりや契約は不要です。改変した Gasho を配布する場合は、改変したファイルのソースコードも受け取る人が入手できるようにする必要があります。
faq-work-support = Gasho は 4rtofl の 3 人で開発しています。不具合は <a href="https://github.com/4rtofl/Gasho.Epic/issues/new/choose">GitHub の Issue</a>、質問は <a href="https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a">Discussions の Q&amp;A</a> で受け付けています。有償サポートはありません。
faq-work-managed-settings = push の前の確認など、Claude Code の設定を組織全体でそろえる場合は、公式の<a href="https://code.claude.com/docs/ja/managed-settings">管理設定</a>を使います。Gasho は、そのマシンの Claude Code をそのまま起動します。
faq-work-more = <a href="/docs/spec/#ポートと通信先">使うポートと外部の通信先</a>・<a href="/docs/spec/#データの保存先と保存期間">データの保存場所と期間</a>

faq-team-question = チームで 1 つの Gasho サーバーを共有できますか？
faq-team-answer = 共有できますが、ユーザーごとの権限の設定はありません。登録した端末からは、どのセッションでも会話を読み、指示やシェルのコマンドを送り、確認に答え、ファイルを編集できます。push と PR の作成は、そのマシンで GitHub にログインしているアカウントで行われます。分けて使いたい場合は、Gasho サーバーとエージェントを実行するマシンを、1 人ずつ用意してください。

faq-group-data = コードと会話の扱い

faq-privacy-question = コードや会話は、Gasho の開発元に送信されますか？
faq-privacy-answer = 送信されません。開発元のサーバーに送信されるのは、更新の確認とファイルのダウンロードのリクエストだけです。ただし、会話はエージェントの提供元に送信され、見出しを作るために Anthropic にも送信されます。Claude Code の会話の記録は、セッションを開いている間、Anthropic のサーバーにも保存されます。
faq-privacy-more = <a href="/how-it-works/">送信先の一覧と無効にする方法</a>

faq-login-question = エージェントのログイン情報は、どこに保存されますか？
faq-login-answer = 公式の CLI が、エージェントを実行するマシンに保存します。Gasho がその内容を読み取ることはありません。アプリで入力したログインコードと API キーは、Gasho サーバーを通ってそのマシンに送られますが、Gasho サーバーには保存されません。API キーは、ほかのユーザーが読み取れないファイルに gasho-daemon が保存します。

faq-existing-question = これまでの Claude Code の設定や会話は引き継げますか？
faq-existing-answer = 引き継げます。設定・スキル・MCP サーバーは、ターミナルで使っていたものがそのまま使われます。過去の会話も、worktree ごとの「過去の会話」から続けられます。Codex の会話や、VS Code の拡張機能で行った Claude Code の会話も表示されます。対象は、同じマシンで行った会話です。

faq-group-using = 使っているとき

faq-push-question = 確認なしに push や削除が実行されることはありますか？
faq-push-answer = 設定によっては、あります。Claude Code と Codex は、現在の設定を変えずに起動するので、確認が必要な設定なら、答えるまで実行されません。Claude Code の auto モードでは、作業中のリポジトリへの通常の push は確認なしで実行されます。Antigravity は Gasho が auto モードで起動し、Qwen Code も初期設定では実行してよいかを自動で判断するため、編集やコマンドごとの確認は表示されません。
faq-push-more = <a href="/automations/#ask">push の前に確認を求める設定</a>

faq-closing-question = アプリを閉じると、エージェントは止まりますか？
faq-closing-answer = 止まりません。エージェントを実行するマシンが動いていれば、作業は続きます。1 台だけで使っている場合は、そのパソコンがスリープすると作業も止まります。マシンを再起動すると実行中の作業は中断されますが、会話は「過去の会話」から続けられます。

faq-terminal-question = ターミナルで起動した Claude Code も操作できますか？
faq-terminal-answer = そのままでは操作できません。操作できるのは、Gasho から起動したセッションだけです。ターミナルで開いている会話は、アプリに表示される「Gasho に移す」で終了し、「過去の会話」から続けられます。Codex の会話は、ターミナルで終了してから開いてください。
faq-terminal-more = <a href="/terminal/">引き継ぎの手順と準備</a>

faq-phone-question = スマートフォンから使えますか？
# @until 4rtofl/Gasho.Epic#1660
faq-phone-answer = Claude Code のセッションは、スマートフォンの Claude アプリで続けられます（Claude の有料プランが必要です）。スマートフォン用の Gasho アプリは、iOS 版を試作中です。
faq-phone-more = <a href="/docs/iphone/">スマートフォンから会話を続ける</a>

faq-updates-question = 自動で更新されますか？
# @until 4rtofl/Gasho.Epic#1752
faq-updates-answer = 自動では更新されません。新しいバージョンが公開されるとアプリに表示されるので、都合のよいときに更新します。アプリは画面上部のバナーの「更新して開き直す」で、Gasho サーバーと gasho-daemon は「端末」の「すべて更新」で更新します。更新中も Claude Code の作業は続きますが、ほかのエージェントの作業は止まることがあります。
# @until 4rtofl/Gasho.Epic#1752
faq-updates-older = バナーが表示されるのは 1.127 以降のアプリです。それより前のバージョンは、<a href="/download/">ダウンロードページ</a>から再インストールしてください。
faq-updates-more = <a href="/machines/#stops">更新すると作業はどうなるか</a>

faq-group-leaving = 使うのをやめるとき

faq-their-server-question = 開発元のサーバーが止まっても使えますか？
faq-their-server-answer = 使えます。開発元のサーバーを使うのは、更新の確認とダウンロードだけです。ソースコードは MPL-2.0 で公開しているので、自分で修正してビルドすることもできます。
faq-their-server-more = <a href="/docs/development/">リポジトリの構成とビルド方法</a>

faq-after-question = 使うのをやめると、何が残りますか？
faq-after-answer = リポジトリ・worktree・エージェントとの会話はそのまま残ります。会話はターミナルの <code>claude --resume</code> で続けられます。

faq-uninstall-question = どうすればアンインストールできますか？
faq-uninstall-answer = バックグラウンドで動いているプログラムを止め、フォルダーを削除します。まとめてアンインストールするコマンドは、まだありません。
faq-uninstall-more = <a href="/docs/uninstall/">アンインストールの手順</a>
