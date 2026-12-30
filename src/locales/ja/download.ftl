# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### ダウンロード (/download/). The page shows what is for the system and the place that are chosen. The commands are in
### src/install.ts. In a sentence, { $app } is the name of the app, and { $href } the file that is downloaded.

download-about = macOS・Windows・Linux 版の Gasho をダウンロードできます。手元のパソコンとエージェントを実行する場所を選ぶと、必要なものと手順が表示されます。
download-says = 使う環境を選び、{ $count } つの手順を順に進めてください。

## The choice, all the steps, and what is where after them

download-system = 手元のパソコン
download-place = エージェントを実行する場所
# @until 4rtofl/Gasho.Epic#1565
download-place-here = このパソコン
download-place-there = SSH で接続できる別のマシン
download-here-macos = この Mac
download-here-windows = この Windows パソコン
download-here-linux = この Linux マシン
download-other = 別のマシン
# Beside its name.
# @until 4rtofl/Gasho.Epic#1565
download-other-needs = <span class="phrase">Apple シリコンの Mac か</span> <span class="phrase">x86_64 の Linux</span>
download-sleep = スリープするとエージェントの作業も止まります。
# Over the first step, and over the last ones. Those between are under download-command or download-remote.
download-get = このページでダウンロードする
download-use = アプリで使い始める
download-together = この { $count } つがそろうと使えます
download-program-app = アプリ
download-program-app-does = 指示を送る
download-program-server = Gasho サーバー
download-program-server-does = 通信を中継する
download-program-daemon-does = セッションを管理する
download-program-agent = Claude Code など
download-program-agent-does = 指示を受けて作業する
download-needs-macos = Apple シリコンの Mac 用
# @until 4rtofl/Gasho.Epic#1565
download-needs-windows = x64 の Windows 用
download-needs-linux = x86_64・glibc { $glibc } 以降の Linux 用（Ubuntu { $ubuntu } 以降、Debian 12 以降）
download-app = アプリをダウンロード
# @until 4rtofl/Gasho.Epic#1190
download-installer = インストーラーをダウンロード
# Next to the button: the kind of the file, and its size.
download-file = { $kind }・{ $megabytes } MB
download-later = 開くのは手順 { $step } です。
download-phone = スマートフォンとタブレットには対応していません。パソコンでこのページを開いてください。

## With commands, on this computer

download-command = <span class="phrase">ターミナルで</span><span class="phrase">インストールする</span>
download-ready = git と Claude Code を用意する
download-ready-claude = <a href="https://code.claude.com/docs/ja/overview">Claude Code</a> をインストールし、<code>claude</code> を起動してログインしておきます。<a href="/docs/#codex-だけで使う場合">Codex だけで使う場合</a>
download-ready-macos = <code>git --version</code> でバージョンが表示されれば git は用意できています。
download-ready-linux = Ubuntu では <code>sudo apt install git curl</code> で git と curl をインストールします。
download-hub = Gasho サーバーをインストールする
download-hub-from = スクリプトは Gasho の開発元（4rtofl）が配布しています。
download-hub-done = <code>it answers on port { $hubPort }</code> と表示されれば完了です。
download-daemon = gasho-daemon をインストールして登録する
download-pair-first = Gasho サーバー（gasho-hub）のコマンドで gasho-daemon 用の登録コードを発行します。
download-pair-text = <code>registration code:</code> の右のコードは { $codeMinutes } 分以内に 1 回だけ使えます。<code>gasho-hub</code> が見つからないときはターミナルを開き直してください。
download-pair-paste = コードを貼り付けると次のコマンドに反映されます
download-pair-wrong = 登録コードは英数字 8 文字です。もう一度コピーしてください。
download-daemon-text = 最後の一覧に <code>✗</code> がなければ完了です。<code>✗</code> があれば <code>→</code> の案内のとおりに直してください。
download-hooks = アプリから許可できるようにする
download-hooks-text = <code>installed Gasho hooks into</code> で始まる行が出れば完了です。<code>~/.claude/settings.json</code> に設定を追加しますが、ターミナルで動かす <code>claude</code> の確認は今までどおりです。
download-connect = アプリを開いて登録する
download-open-macos = <a href="{ $href }">アプリ</a>を展開し、<code>{ $app }.app</code> を「アプリケーション」フォルダーに移して開きます。
download-open-linux = 次のコマンドで<a href="{ $href }">アプリ</a>を起動します。1 行目は画面表示に必要なライブラリのインストールです。
download-connect-again = ターミナルでアプリ用の登録コードも発行します。
download-connect-code = アプリの「{ $appCode }」に入力し、「{ $appRegister }」を押します。「{ $appHome }」が開けば完了です。

## With the installer, on a machine that SSH goes to

# @until 4rtofl/Gasho.Epic#1190
download-remote = <span class="phrase">インストーラーで</span><span class="phrase">インストールする</span>
download-other-ready = 別のマシンを準備する
download-other-ready-sleep = スリープすると作業が止まるので、<a href="/docs/daemon-setup/#マシンやプログラムが停止したとき">スリープしない設定</a>にします。
download-other-ready-claude = git・curl・<a href="https://code.claude.com/docs/ja/overview">Claude Code</a> をインストールし、<code>claude</code> を起動してログインしておきます。<a href="/docs/#codex-だけで使う場合">Codex だけで使う場合</a>
download-other-ready-more = コマンドでインストールした Gasho を使っている場合は、<a href="/docs/daemon-setup/#マシンを追加する">2 台目もコマンドで追加します</a>。
download-other-ready-vps = VPS など LAN の外にあるマシンでは、<a href="/docs/hub-setup/#vps-にインストールする">先に Tailscale を設定します</a>。
download-ssh = このパソコンから SSH で接続する
# In a command: whom to connect as, and where.
download-ssh-who = <ユーザー名>@<アドレス>
download-ssh-text = パスワードやパスフレーズを聞かれずに接続できれば準備完了です。できない場合は <a href="/docs/daemon-setup/#ssh-の鍵で接続できるようにする">SSH の鍵を設定します</a>。
download-run = インストーラーを開いて進める
download-run-macos = <a href="{ $href }">インストーラー</a>を展開して <code>Gasho Installer</code> を開き、次の 4 つの画面を順に進めます。
download-run-windows = <a href="{ $href }">インストーラー</a>を展開して <code>gasho-installer.exe</code> を開き、次の 4 つの画面を順に進めます。SmartScreen の警告が出たら、「詳細情報」の「実行」を押します。
download-run-linux = <a href="{ $href }">インストーラー</a>を展開して <code>gasho-installer</code> を開き、次の 4 つの画面を順に進めます。
download-run-daemon = 「＋」から手順 { $step } と同じ <code class="one-word">ユーザー名@アドレス</code> を追加し、その行の「{ $appConnect }」「{ $appInstall }」を順に押します。
download-run-server = 同じマシンにインストールします。マシンが複数ある場合は常時稼働の 1 台を選びます。
download-run-app = このパソコンにアプリをインストールします。Gasho サーバーへの登録も自動で行われます。
download-run-screen = エージェントに<a href="/screen/">画面を操作</a>させない場合は、そのまま「{ $appDone }」を押します。
download-other-hooks = 別のマシンに <code>ssh</code> で接続して、次のコマンドを実行します。
download-put = アプリを開く
download-put-macos = 「アプリケーション」フォルダーの <code>{ $app }</code> を開きます。
download-put-windows = エクスプローラーのアドレスバーに <code>%LOCALAPPDATA%\Programs\gasho-gpui</code> と入力し、<code>gasho-gpui.exe</code> を開きます。スタートメニューには表示されません。
download-put-linux = アプリの一覧から <code>Gasho</code> を開きます。
download-put-connected = 「{ $appHome }」にマシン名と「{ $appOnline }」が表示されれば接続完了です。

## Under both ways

download-first = 最初のセッションを起動する
# { $icon } is the button as it is in the app, where it has no name on it.
download-first-repository = サイドバーの「worktree」の右にある「{ $appAddRepository }」{ $icon }を押し、一覧から選びます。ここに出るのはエージェントを実行するマシンのリポジトリです。見当たらなければフォルダーのパスを入力するか、「{ $appClone }」で取得します（<a href="/docs/daemon-setup/#セットアップを確認する">GitHub CLI</a> が必要）。
download-first-session = リポジトリ名の下の worktree を選び、タブの右の「＋」を押します。確認が出たらフォルダーの内容を確かめて「{ $appTrust }」を押します。
download-first-send = 入力欄に指示を書いて送信します。
download-next-trouble = うまくいかないとき
download-next-terminal = ターミナルの会話を引き継ぐ
download-next-away = 外出先からも接続する
download-only-app = アプリだけをダウンロード
download-old-app = アプリの過去のバージョン
download-old-installer = インストーラーの過去のバージョン
