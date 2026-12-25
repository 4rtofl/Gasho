# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### ダウンロード (/download/). The page shows what is for the system and the place that are chosen. The commands are in
### src/install.ts. In a sentence, { $app } is the name of the app, and { $href } the file of the app.

download-about = macOS・Windows・Linux 版の Gasho をダウンロードできます。使うパソコンと、エージェントを実行する場所を選ぶと、必要なものと手順が表示されます。
download-says = 使うパソコンと、エージェントを実行する場所を選んでください。

## The choice, and what is where

download-system = 使うパソコン
download-place = エージェントを実行する場所
# @until 4rtofl/Gasho.Epic#1565
download-place-here = このパソコン
download-place-there = SSH で接続できる別のマシン
download-here-macos = この Mac
download-here-windows = この Windows パソコン
download-here-linux = この Linux マシン
# @until 4rtofl/Gasho.Epic#1565
download-other = 別のマシン（Mac か Linux）
download-program-app = アプリ
download-program-app-does = 指示を送る
download-program-server = Gasho サーバー
download-program-server-does = 通信を中継する
download-program-daemon-does = セッションを管理する
download-program-agent = Claude Code など
download-program-agent-does = 先にインストールしておく
download-program-step = 手順 { $step }
download-needs-macos = Apple シリコンの Mac に対応しています。
# @until 4rtofl/Gasho.Epic#1565
download-needs-windows = x64 の Windows に対応しています。
download-needs-linux = x86_64・glibc { $glibc } 以降（Ubuntu { $ubuntu } 以降、Debian 12 以降）に対応しています。
download-app = アプリをダウンロード
# Under the button: the system and the file, that is of a kind and a size.
download-app-file = { $name }・{ $file }
download-file = { $kind }・{ $megabytes } MB
download-app-later = アプリを開くのは最後です。先に<a href="#command">下の手順</a>を実行してください。
# @until 4rtofl/Gasho.Epic#1190
download-installer = インストーラーをダウンロード
download-run-macos = 展開して Gasho Installer を開きます。
download-run-windows = 展開して gasho-installer.exe を開きます。SmartScreen の警告が出たら、「詳細情報」の「実行」を押します。
download-run-linux = 展開して gasho-installer を開きます。
download-phone = スマートフォンとタブレットには対応していません。パソコンでこのページを開いてください。

## What has to be on the machine of the agents before

download-git = <code>git --version</code> で確認できます。Mac に無い場合は、インストールするかを聞かれます。Ubuntu では <code>sudo apt install git curl</code> でインストールします。
download-claude = <code>claude</code> で起動し、ログインしておきます。VS Code の拡張機能だけでは動きません。<a href="/faq/#without-claude">Codex だけで使う場合</a>
download-gh = PR の作成も任せる場合は、インストールして <code>gh auth login</code> でログインしておきます。
download-ssh-name = SSH の鍵
download-ssh = インストーラーは、パスワード認証に対応していません。このパソコンから鍵で接続できるようにし、一度 <code>ssh</code> で接続しておきます。パスフレーズ付きの鍵は、ssh-agent に登録します。
download-away-name = VPS を使う場合
download-away = LAN の外にあるマシンでは、先に Tailscale を設定します。手順は、下の「VPS など」を開くと表示されます。

## With commands, on this computer

download-command = <span class="phrase">ターミナルで</span><span class="phrase">インストールする</span>
download-command-says = 先に git と Claude Code を用意し、上から順に実行します。パソコンがスリープすると、作業も止まります。
download-command-stops = マシンが止まったときの影響を見る
download-hub = Gasho サーバーをインストールする
download-pair = 登録コードを発行する
download-pair-text = マシンとアプリの登録に使うコードです。{ $codeMinutes } 分間有効で、1 回だけ使えます。<code>gasho-hub</code> が見つからないと表示されたら、ターミナルを開き直してください。
download-pair-paste = コードを貼り付けると、次のコマンドに反映されます
download-daemon = gasho-daemon をインストールする
download-daemon-text = 最後に、必要なものがそろっているかが表示されます。<code>✗</code> の行は、案内のとおりに直してください。Codex だけを使う場合、Claude Code の行は <code>✗</code> のままで構いません。
download-daemon-linux = ログアウト中も動かすには、<code>loginctl enable-linger</code> も実行します。
download-hooks = アプリから許可できるようにする（Claude Code）
download-hooks-text = 許可や承認にアプリから答えられるようになり、作業が終わると通知も届きます。<code>~/.claude/settings.json</code> に設定を追加し、変更前の内容はバックアップします。
download-connect = アプリを開いて接続する
download-open-macos = <a href="{ $href }">アプリ</a>を展開し、<code>{ $app }.app</code> を「アプリケーション」フォルダーに移して開きます。
download-open-windows = <a href="{ $href }">アプリ</a>を展開し、<code>gasho-gpui.exe</code> を開きます。
download-open-linux = <a href="{ $href }">アプリ</a>をダウンロードし、次のコマンドで起動します。1 行目は、画面の表示に必要なライブラリのインストールです。
download-connect-code = もう一度 <code>gasho-hub pair</code> を実行し、新しいコードを「登録コード」に入力して「登録する」を押します。ほかの欄は入力済みなので、変更は不要です。

## With the installer, on machines that SSH goes to

# @until 4rtofl/Gasho.Epic#1190
download-installer-heading = <span class="phrase">インストーラーで</span><span class="phrase">インストールする</span>
download-installer-says = 先に、エージェントを実行するマシンをスリープしない設定にし、次のものを用意します。
download-installer-without = SSH を使わずにインストールする
download-key = SSH をパスワード認証で使っている場合
# In a command: whom to connect as, and where.
download-key-who = <ユーザー名>@<アドレス>
download-key-text = このパソコンのターミナル（Windows では PowerShell）で実行します。すでに鍵がある場合、1 行目は不要です。
download-vps = VPS など、LAN の外にあるマシンにインストールする場合
download-vps-first = そのマシンとこのパソコンに <a href="https://tailscale.com/download">Tailscale</a> をインストールし、同じアカウントでログインします。
download-vps-second = そのマシンで次のコマンドを実行します。最後に、接続用のアドレスが表示されます。
download-vps-third = このパソコンから、<code>ssh ユーザー名@アドレス</code> で一度接続します。インストーラーでは、「＋」から同じ <code>ユーザー名@アドレス</code> を追加します。
download-screen = インストーラーの画面
# The picture of the installer. The first is for screen readers.
download-board = インストーラーのダッシュボード。マシンを行、プログラムを列にした表に、インストール済みのバージョンと「インストール」のボタンが並ぶ
download-board-name = Gasho インストーラー
download-board-channel = { $version } · Beta チャネル
download-board-look = 更新を調べる
download-board-machines = マシン
download-board-count = { $count } 台
download-board-add = マシンを足す
download-board-newer = { $version } が出ています
download-board-update = 1 つを更新する
download-board-app = Desktop アプリ
download-board-here = このコンピューター
download-board-install = インストール
download-board-logged-in = ログイン済み
download-board-login = ログインする
download-board-none = —：そのマシンには入れられません。Hub は 1 台にだけ入ります。
download-on = 対応 OS

download-step-daemon = エージェントを実行するマシン
download-step-daemon-text = マシンを選び（複数可）、「接続する」「インストール」の順に押します。一覧にないマシンは、「＋」から <code class="one-word">ユーザー名@アドレス</code> で追加します。
download-step-server = Gasho サーバー
download-step-server-text = 上で選んだマシンのうち、いつも起動している 1 台にインストールします。
download-step-server-on = macOS（Apple シリコン）・Linux（x86_64）
download-step-app = 手元のパソコン
download-step-app-text = アプリをインストールします。Gasho サーバーへの登録も、自動で行われます。
download-step-app-on = macOS（Apple シリコン）・Windows・Linux（x86_64・glibc { $glibc } 以降）
download-step-screen = 操作対象のパソコン
download-step-screen-text = エージェントに<a href="/screen/">画面を操作</a>させる場合だけインストールします。Mac では、あとで<a href="/screen/#install">画面収録とアクセシビリティの許可</a>が必要です。使わない場合は、そのまま「完了」を押します。
download-step-screen-on = macOS 14 以降（Apple シリコン）・Windows 10 と 11（x64）・Linux（x86_64 の X11、GNOME 45 以降、KDE Plasma 6.1 以降、Hyprland）

download-after = <span class="phrase">インストールした</span><span class="phrase">あとにすること</span>
download-after-hooks = エージェントを実行するマシンごとに、<code>ssh</code> で接続して実行します。許可や承認にアプリから答えられるようになり、作業が終わると通知も届きます。<code>~/.claude/settings.json</code> に設定を追加し、変更前の内容はバックアップします。
download-after-open = アプリを開く
download-put-macos = 「アプリケーション」フォルダーの <code>{ $app }</code> を開きます。
download-put-windows = エクスプローラーのアドレスバーに <code>%LOCALAPPDATA%\Programs\gasho-gpui</code> と入力し、<code>gasho-gpui.exe</code> を開きます。スタートメニューには表示されません。
download-put-linux = アプリの一覧から <code>Gasho</code> を開きます。
download-after-connected = 「ホーム」にマシンの名前と「接続中」が表示されれば、完了です。
download-after-outside = 外出先からも使う場合
download-after-outside-text = 初期設定では、同じ LAN からだけ接続できます。<a href="/docs/hub-setup/#tailscale-で接続する">Tailscale を設定し、アプリの「サーバー URL」を変更します</a>。

# @until 4rtofl/Gasho.Epic#1190
download-updates = <span class="phrase">インストーラーで</span><span class="phrase">まとめて更新する</span>
download-updates-says = インストーラーをもう一度開くと、足りないものを追加し、まとめて更新できます。

## Under both ways

download-next-repository = リポジトリを登録して始める
download-next-terminal = ターミナルの会話を引き継ぐ
download-next-trouble = うまくいかないとき

## The files

download-files = ダウンロードできるファイル
# @until 4rtofl/Gasho.Epic#1017
download-files-says = { $editionNow }
download-files-app = アプリ
download-files-installer = インストーラー（別のマシン用）
download-files-get = ダウンロード
download-files-old-app = アプリの過去のバージョンを見る
download-files-old-installer = インストーラーの過去のバージョンを見る
