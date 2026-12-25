# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### プラグイン (/plugins/), and the page of each plugin (/plugins/kanban/). What stands on every one of them comes first.
### Of the plugins, the names are in components/plugins/catalog.ts.

plugins-about = Gasho に機能を追加したり、サイドバーの一覧を変えたりするプラグインの一覧です。TypeScript か Rust で自作することもできます。
plugins-lead = Gasho に画面や機能を追加できます。

plugins-group-pulls = Issue と PR を扱う
plugins-group-beside = 会話しながら使う
plugins-group-ask = AI に相談する
plugins-group-looks = サイドバーと配色を変える

# The marks at those that also work in the app, until all of them do, and at what does not yet: a plugin, and on other pages
# a section, too.
# @until 4rtofl/Gasho.Epic#1678
plugins-in-app = アプリ対応
# @until 4rtofl/Gasho.Epic#1678
plugins-not-in-app = アプリ未対応

plugins-own = プラグインを自作する
# { $lines }: how long its code is.
plugins-own-says = { $lines } 行のコードで、よく使う指示のボタンを会話の下に追加できます。
plugins-own-how = 作り方を見る

## The page of a plugin

plugins-title = { $name } — Gasho のプラグイン
plugins-back = プラグインの一覧
# The link to the section below, and its heading.
plugins-install = インストールする
plugins-works-in-both = アプリとブラウザーで使えます。
plugins-details = 使い方と設定を見る
plugins-source = ソースコードを見る
# @until 4rtofl/Gasho.Epic#1678
plugins-app-soon = アプリへの対応状況を見る
plugins-needs = 必要なもの
plugins-need-gasho = <a href="/docs/">Gasho のインストール</a>（マシン 1 台でも使えます）
plugins-need-gh = <a href="https://cli.github.com/">GitHub CLI</a> のログイン（Gasho サーバーのマシン。プラグインの取得に使います）
plugins-need-gh-everywhere = <a href="https://cli.github.com/">GitHub CLI</a> のログイン（Gasho サーバーと、エージェントを実行するマシン）
plugins-steps = 手順
# @until 4rtofl/Gasho.Epic#1678
plugins-step-browser = <a href="/docs/hub-setup/#アプリとマシンを登録する">ブラウザーで Gasho を開く</a>
plugins-step-add = サイドバーの「{ $appPlugins }」の「{ $appBrowse }」で「{ $name }」を選び、「{ $appPutIn }」を押す
plugins-permissions = 権限
plugins-no-permissions = ありません。
plugins-agents = 対応するエージェント

# Of the themes that the app has, too: there, one picks it in 「設定」. Gasho in the browser needs the plugin.
plugins-theme-wear = この配色にする
plugins-theme-app-says = アプリでは、「{ $appSettings }」で選ぶだけです。
plugins-theme-browser-says = ブラウザーでは、プラグインをインストールします。
plugins-theme-app = アプリ
plugins-theme-app-open = サイドバーの「{ $appSettings }」を開き、「{ $pluginsKitSettingsDisplay }」を選ぶ
plugins-theme-app-pick = 「{ $pluginsKitSettingsTheme }」で「{ $name }」を選ぶ
plugins-theme-app-device = 選んだ端末だけが変わります。
plugins-theme-browser = ブラウザーで開いた Gasho

plugins-neighbors = 前後のプラグイン

# The names on the frames in the first picture of a film, around what the plugin adds to the app or changes. A frame is
# as narrow as a panel: keep them short.
plugins-mark-panel = 追加されるパネル
plugins-mark-screen = 追加される画面
plugins-mark-tab = 追加されるタブ
plugins-mark-buttons = 追加されるボタン
plugins-mark-meaning = 追加される説明
plugins-mark-list = 入れ替わる一覧
plugins-mark-colors = 変わる配色

## What a plugin may ask for, as the app says it (`npm run compare`)

plugins-may-input = セッションに発言を送る
plugins-may-launch = セッションを起動する
plugins-may-remove-session = セッションを削除する
plugins-may-remove-worktree = worktree を削除する
plugins-may-notification = セッションの通知を受け取る
plugins-may-terminal = ターミナルを開く
plugins-may-process = コマンドを動かす
plugins-may-github-read = GitHub を読む
plugins-may-github-write = GitHub に書き込む
plugins-may-files-read = リポジトリのファイルを読む
plugins-may-session-read = セッションの会話を読む
plugins-may-session-ask = セッションの写しに質問する

## カンバン. -use is what it gets used for, on its card. -lead is what it does. -does is what the app
## says it does, in the published catalog (`npm run compare`).

plugins-kanban-use = 自分の対応が必要な worktree を見分ける
plugins-kanban-lead = worktree と PR を、次に動くのが自分か、エージェントか、GitHub かで列に分けます。
plugins-kanban-does = worktree と自分の Pull request を、列のボードに並べる
plugins-kanban-film = カンバン。readme のエージェントが確認待ちになると、カードが「自分の番」に戻る。og-image のカードから「Issue を実装する」を送ると「エージェント作業中」の列に移動し、PR が作成されると「GitHub 待ち」に移動する
plugins-kanban-film-waits = 確認待ちのカードは「自分の番」に移る
plugins-kanban-film-send = カードから指示を送る
plugins-kanban-notice = ルールを選ぶまで、カードはすべて「自分の番」に入ります。
plugins-kanban-rules = 列のルールを書き換える
plugins-kanban-rules-says = カードを入れる列は、短いコードで決まります。書き換えて保存すると、開いているボードに反映されます。
# @until 4rtofl/Gasho.Epic#1678
plugins-kanban-rules-ask = Claude に書いてもらう（Beta）
plugins-kanban-rules-where = ルールの場所と選び方を見る
plugins-kanban-step-repositories = サイドバーの「{ $appBoard }」を開き、「{ $appBoardRepositories }」で追加する（選べるのは、Claude Code で一度開いた GitHub のリポジトリ）
plugins-kanban-step-rules = リポジトリごとのルールを、見本の「example」に変える
plugins-kanban-may-send = カードのメニューで選んだ指示を送ります。
plugins-kanban-may-launch = セッションのない worktree に指示を送るときと、列のルールを会話で作るときに使います。
plugins-kanban-may-run = 列のルールに書かれたコマンド（git・gasho-daemon・ps・lsof）を実行します。

## GitHub Implement

plugins-github-implement-use = 自分の PR を Gasho の中でマージまで進める
plugins-github-implement-lead = PR の指摘の確認からマージ、不要になった worktree の削除まで、会話の隣のタブでできます。
plugins-github-implement-does = worktree の Issue と Pull request を読み、操作する
plugins-github-implement-film = セッションの隣のタブ #42 で PR を開くと、mio がコードの行に付けたコメントが差分と一緒に表示される。会話に戻って修正を指示すると、mio の承認が届いてタブに 1 と表示される。マージすると「worktree とセッションを削除」が表示され、削除するとサイドバーから login-error がなくなる
plugins-github-implement-film-fix = 指摘を読んで、隣の会話で修正を指示する
plugins-github-implement-film-merge = 承認されたら、そのままマージする
plugins-github-implement-film-remove = 不要になった worktree を削除する
plugins-github-implement-step-tab = サイドバーで worktree を選び、上に並ぶ PR のタブを開く
plugins-github-implement-may-remove = マージ後の「worktree とセッションを削除」と、自動の削除（初期設定ではオフ）に使います。
plugins-github-implement-may-read = Issue と PR の内容、コメント、チェックの結果を読み込みます。
plugins-github-implement-may-write = コメントの投稿やマージなど、画面で行った操作を GitHub に反映します。
plugins-github-implement-may-run = git を実行し、worktree のブランチとコミットを調べます。

## GitHub Review

plugins-github-review-use = 頼まれた PR のレビューをエージェントに任せる
plugins-github-review-lead = PR を選ぶとエージェントがレビューし、結果を PR にコメントします。
plugins-github-review-does = レビューする Pull request の worktree とセッションを作る
plugins-github-review-film = 複数の PR のレビューをまとめて始めると、worktree とセッションが 1 件ずつ作成される。完了すると判定と理由を確認でき、差し戻しを依頼すると、その PR は一覧から外れ、worktree も削除される
plugins-github-review-film-start = 複数の PR のレビューをまとめて始める
plugins-github-review-film-read = 判定と、その理由を読む
plugins-github-review-film-return = 差し戻しもその場で頼む
plugins-github-review-notice = コメントは、自分の GitHub アカウントで投稿されます。
plugins-github-review-prompts = レビューの指示を登録する
plugins-github-review-prompts-says = Gasho の設定画面で登録し、worktree を作るときに選びます。
plugins-github-review-prompts-saved = 登録する指示
plugins-github-review-prompts-sent = セッションに送られる指示
plugins-github-review-prompts-default = 初期設定
plugins-github-review-step-start = サイドバーの「{ $pluginsGithubReviewName }」を開き、PR の「{ $pluginsGithubReviewMake }」から「{ $pluginsGithubReviewTemplate }」を選ぶ
plugins-github-review-may-sessions = レビュー用のセッションを起動して指示を送り、結果を PR に投稿し終えたら削除します。完了の通知には判定を加えます。
plugins-github-review-may-worktrees = レビュー用の worktree を git で作り、「終わったら worktree を片付ける」を選んだときは削除します。
plugins-github-review-may-read = PR の一覧と内容、レビューの結果を読み込みます。

## GitHub

plugins-github-use = CI が失敗した原因をログで調べる
plugins-github-lead = GitHub Actions で失敗したジョブのログを、会話の横で読めます。
plugins-github-does = リポジトリの Actions・Projects・Packages を読む
plugins-github-film = 会話の横に GitHub Actions の実行を表示し、失敗したジョブのログの末尾で原因を確認する。その場で修正を指示すると、次の実行が成功に変わる
plugins-github-film-log = 失敗した原因をログの末尾で見つける
plugins-github-film-fix = 修正を指示して、成功するまで見届ける
plugins-github-more = Projects と Packages も見られる
plugins-github-more-says = GitHub CLI の権限が足りないときは、追加するためのコマンドがパネルに表示されます。
plugins-github-projects = Projects のボード。Todo・In Progress・Done の列に、Issue と PR のカードが表示されている
plugins-github-packages = Packages のパッケージ。インストールのコマンドとバージョンの一覧が表示されている
plugins-github-step-open = セッションを開き、タイトルの下の「Actions」を押す

## Git

plugins-git-use = Issue と PR をコメントまで読む
plugins-git-lead = 会話を開いたまま、右のパネルで GitHub の Issue と PR をコメントまで読めます。
plugins-git-does = リポジトリの開いている Issue と Pull request を読む
plugins-git-film = 会話の横に Issue の一覧を開き、#31 の本文とコメントを確認して「sora の案も含めて #31 に対応して」と指示する。作成された PR も、同じパネルでチェックとレビューまで確認できる
plugins-git-film-issue = Issue を読みながら指示を書く
plugins-git-film-pull = 作成された PR も同じパネルで読む
plugins-git-which = GitHub を扱う 4 つのプラグインの違い
plugins-git-which-says = 4 つを一緒にインストールしても使えます。
plugins-git-which-want = やりたいこと
plugins-git-which-git = Issue と PR を一覧から選んで読む
plugins-git-which-github = CI の結果・Projects・Packages を見る
plugins-git-which-implement = 自分の PR にコメントして、マージする
plugins-git-which-review = 頼まれた PR のレビューをエージェントに任せる
plugins-git-step-open = セッションを開き、タイトルの下の「Issues」か「Pull requests」を押す

## KAIMAMI

plugins-kaimami-use = 作業を止めずに途中の状況を聞く
plugins-kaimami-lead = 作業中のセッションを止めず、会話にも残さずに、途中の状況を聞けます。
plugins-kaimami-does = 作業中のセッションをフォークして、いまの様子を、会話に何も残さずに右のパネルに出す
plugins-kaimami-film = 作業中のセッションで「覗く」を押すと、会話の横のパネルに、いま・済んだこと・次と残りが表示される。テストが失敗した理由を質問すると、回答が上に追加される。会話には何も追加されない
plugins-kaimami-film-now = 今の作業と残りの作業を聞く
plugins-kaimami-film-ask = 気になることを質問する
plugins-kaimami-fork = 会話を複製したセッションが答える
plugins-kaimami-fork-says = 複製したセッション（フォーク）は、ファイルを変更しません。
plugins-kaimami-fork-figure = 元の会話は作業を続け、途中で作成したフォークだけが質問に回答して終了する
plugins-kaimami-fork-original = 元の会話
plugins-kaimami-fork-copy = フォーク
plugins-kaimami-fork-gone = 削除
plugins-kaimami-step-open = 作業中のセッションを開き、タイトルの下の「{ $pluginsKaimamiPeek }」を押す
plugins-kaimami-step-ask = 右に開いたパネルの「{ $pluginsKaimamiPeek }」を押す（質問は入力しなくてもよい）
plugins-kaimami-agents = Claude Code・Codex・Antigravity
plugins-kaimami-may-ask = 会話を複製し、複製したセッションに途中の状況を聞きます。
plugins-kaimami-notice = 覗くたびに、会話全体を読み込む分だけ AI の使用量が増えます。

## OK

plugins-ok-use = 候補のボタンを押して次の指示を送る
plugins-ok-lead = 回答が終わると、次に送りそうな指示がボタンで表示され、押すと送信されます。
plugins-ok-does = 次に送りそうな指示をボタンで出し、押すだけで送る
plugins-ok-film = 回答が終わると、次に送りそうな指示が 3 つ表示される。1 つ押すとそのまま送信され、次の作業が始まる。数字キーの長押しでも送信できる。PR が作成されると、次の候補がまた 3 つ表示される
plugins-ok-film-press = 候補から選んで送る
plugins-ok-film-hold = 数字キーの長押しで送る
plugins-ok-learn = 送った指示を手本にする
plugins-ok-learn-says = 送った指示を、エージェントを実行するマシンに記録し、次の候補に使います。設定でオフにできます。
plugins-ok-learn-first = 使い始めの候補
plugins-ok-learn-sent = 自分で入力して送った指示
plugins-ok-learn-later = その後の候補
plugins-ok-step-send = Claude Code のセッションに、いつもどおり指示を送る
plugins-ok-agents = Claude Code（Gasho から起動したセッションのみ）
plugins-ok-notice = 回答のたびに、Claude Code を 1 回実行します（モデルは Haiku）。
plugins-ok-may-send = 押した候補を、そのセッションに送ります。
plugins-ok-may-read = 候補を作るために、最近の指示と回答を読みます。
plugins-ok-may-run = 候補を作るために claude を実行します。

## Word Meaning

plugins-word-meaning-use = 回答に出てきた言葉の意味を調べる
plugins-word-meaning-lead = 回答に出てきた言葉の意味を、前後の文に合わせてその場で調べられます。
plugins-word-meaning-does = 回答で選んだ語の意味を、前後の文に合わせて一言で出す
plugins-word-meaning-film = 回答の中の「冪等」を選択して「意味を調べる」を押すと、すぐ下に文脈に合った意味が表示される。続けて「衝突」を選択すると、同じ行が別々に変更されたことだと表示される
plugins-word-meaning-film-ask = 語の意味を調べる
plugins-word-meaning-film-another = ほかの語も調べる
plugins-word-meaning-fits = 同じ「トークン」でも、回答によって説明が変わる
plugins-word-meaning-fits-says = 選んだ語と前後の文を、合わせて 600 文字まで Claude Code に送ります。
plugins-word-meaning-step-select = 回答の中の語を選び、すぐ下に出る「{ $pluginsWordMeaningAsk }」を押す
plugins-word-meaning-need-claude = Claude Code のログイン（エージェントを実行するマシン）
plugins-word-meaning-notice = 調べるたびに、Claude Code を 1 回実行します（モデルは Haiku）。
plugins-word-meaning-may-run = 意味を調べるために claude を実行します。

## Remote Control Shell

plugins-remote-control-shell-use = 会話の横でターミナルを使う
plugins-remote-control-shell-lead = セッションのフォルダーのターミナルを、会話の横のパネルで開けます。
plugins-remote-control-shell-does = セッションのフォルダーのターミナルを、パネルで開く
plugins-remote-control-shell-film = 作業中の会話の横にあるシェルで開発サーバーを起動すると、エージェントがファイルを修正するたびにログが 1 行増える。パネルを閉じても動作は続き、開き直すと、閉じていた間の行も表示されている
plugins-remote-control-shell-film-serve = 会話の横で開発サーバーを動かす
plugins-remote-control-shell-film-close = パネルを閉じても動き続ける
plugins-remote-control-shell-step-open = セッションを開き、タイトルの下の「{ $appShell }」を押す
plugins-remote-control-shell-may-open = セッションと同じマシンの同じフォルダーで、ふだんのログインシェルを起動します。

## Conversession

plugins-conversession-use = 複数の AI に議論させて議事録を読む
plugins-conversession-lead = 2〜5 体の AI が会議のように議論し、結論を議事録にまとめます。
plugins-conversession-does = 複数の AI と人間が、制限時間つきで会議のように議論し、議事録まで作る
plugins-conversession-film = 議題を入力すると、3 体の AI がそれぞれ異なる意見から議論を始める。人が入力を始めると自動で挙手されて会議が一時停止し、最後に結論が議事録にまとめられる
plugins-conversession-film-start = 議題を入力して議論を始める
plugins-conversession-film-speak = 会議の途中で発言する
plugins-conversession-film-read = 結論を議事録で読む
plugins-conversession-time = 15 分の会議の流れ
plugins-conversession-time-says = 制限時間は変更できます。画面を閉じても、会議は最後まで続きます。
plugins-conversession-first = 序盤
plugins-conversession-first-does = 全員が別々に答えてから、論点と案を出し合う
plugins-conversession-middle = 中盤
plugins-conversession-middle-does = 意見が分かれた点を掘り下げる
plugins-conversession-late = 終盤
plugins-conversession-late-does = 合意できる点を整理する
plugins-conversession-round = ラスト1周
plugins-conversession-round-does = 1 回ずつまとめを述べる
plugins-conversession-minutes = 議事録
plugins-conversession-minutes-does = 合意点と、残った論点を書き出す
plugins-conversession-after = 時間終了後
plugins-conversession-step-start = サイドバーの「Conversession」を開き、議題を入力して「{ $pluginsConversessionStart }」を押す
plugins-conversession-need-login = 会議に参加させる Claude Code か Codex のログイン（エージェントを実行するマシン）
plugins-conversession-notice = AI の発言 1 回につき、Claude Code か Codex を 2 回実行します。
plugins-conversession-may-run = 発言と議事録の作成のために、選んだ AI のコマンド（claude・codex・agy）を実行します。

## Just Chat

plugins-just-chat-use = フォルダーを選ばずに AI とチャットする
plugins-just-chat-lead = フォルダーを選ばずに、Claude・GPT・Gemini とのチャットを始められます。
plugins-just-chat-does = フォルダーを選ばずに、Claude・GPT・Gemini とチャットする
plugins-just-chat-film = Claude に日付の書き方を質問され、「Chat」を開いて「Claude でチャットを始める」を押して質問する。回答を読んで元の会話に戻り、決めたことだけを送る
plugins-just-chat-film-ask = 作業の会話とは別に質問する
plugins-just-chat-film-send = 決めたことだけを作業の会話に送る
plugins-just-chat-which = コードを読ませる必要のない質問に使う
plugins-just-chat-which-says = 使えるのは Web の検索とページの取得だけで、フォルダーの中は読めません。
plugins-just-chat-which-asked = 質問の例
plugins-just-chat-which-session = セッション
plugins-just-chat-which-regex = この正規表現は何に一致する？
plugins-just-chat-which-cookie = Cookie とトークンの違いは？
plugins-just-chat-which-login = ログインエラーを修正して
plugins-just-chat-which-test = テストが失敗する原因を調べて
plugins-just-chat-step-start = サイドバーの「Chat」を開き、「{ $appChat }」など、使う AI のボタンを押す
plugins-just-chat-need-login = 使う AI のログイン（Claude は Claude Code、GPT は Codex、Gemini は Antigravity）
plugins-just-chat-may-launch = チャットごとに、専用のセッションを 1 つ起動します。
plugins-just-chat-may-send = 入力した文を、そのセッションに送ります。
plugins-just-chat-may-end = チャットを削除したときに、そのセッションも削除します。

## Session List Rewind

plugins-session-list-rewind-use = サイドバーにセッションの一覧を表示する
plugins-session-list-rewind-lead = サイドバーの一覧が worktree からセッションに変わり、選ぶとその会話が開きます。
plugins-session-list-rewind-does = サイドバーにセッションを、リポジトリごとに分けて並べる
plugins-session-list-rewind-film = worktree とタブを順に選択して開いていた会話が、サイドバーにリポジトリごとに表示され、1 回で開けるようになる。確認待ちのセッションには「確認」と表示され、開いて許可すると消える
plugins-session-list-rewind-film-open = 会話をサイドバーから直接開く
plugins-session-list-rewind-film-waits = 確認待ちのセッションを一覧で見つける
plugins-session-list-rewind-which = 標準の一覧との使い分け
plugins-session-list-rewind-which-says = セッションの上に並ぶタブは表示されなくなります。アンインストールすると、元に戻ります。
plugins-session-list-rewind-which-spread = worktree が多いときは標準の一覧
plugins-session-list-rewind-which-gathered = 1 つの worktree に会話が多いときは Session List Rewind

## ayu Dark

plugins-ayu-dark-use = 画面を ayu の配色にする
plugins-ayu-dark-lead = Gasho の画面全体を、紺色の背景に黄色いボタンの ayu Dark の配色に変えます。
plugins-ayu-dark-does = 画面を ayu の暗い配色にする
plugins-ayu-dark-film = 「設定」の「テーマ」で ayu Dark を選ぶと、黒い画面が紺色に変わる。左に標準の配色、右に ayu Dark を並べると、許可と送信のボタンが白から黄色に変わっている
plugins-ayu-dark-film-change = 「設定」で選ぶと、画面全体の配色が変わる
plugins-ayu-dark-film-compare = 標準の配色と見比べる

## VS Code Dark 2026

plugins-vscode-dark-2026-use = 画面を VS Code の配色にする
plugins-vscode-dark-2026-lead = Gasho の画面全体を、VS Code の Dark 2026 の配色に変えます。
plugins-vscode-dark-2026-does = 画面を VS Code の Dark 2026 の配色にする
plugins-vscode-dark-2026-film = 左に VS Code、右に Gasho を並べる。Gasho の「設定」の「テーマ」で VS Code Dark 2026 を選ぶと、背景の色と、コミットや送信のボタンの青色が VS Code と同じになる
plugins-vscode-dark-2026-film-pick = 「設定」で選ぶと、VS Code と同じ配色になる
plugins-vscode-dark-2026-film-same = ボタンも背景も VS Code と同じ色になる
plugins-vscode-dark-2026-json = プラグインの中身は JSON ファイル 1 つ
plugins-vscode-dark-2026-json-says = ブラウザーで開いた Gasho では、値を書き換えて自分の配色も作れます。
plugins-vscode-dark-2026-json-make = テーマの作り方を見る
plugins-vscode-dark-2026-json-sidebar = サイドバー
plugins-vscode-dark-2026-json-background = 会話の背景
plugins-vscode-dark-2026-json-card = カード
plugins-vscode-dark-2026-json-foreground = 文字
plugins-vscode-dark-2026-json-primary = ボタン
