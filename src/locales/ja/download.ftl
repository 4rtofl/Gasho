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
download-place-here = このパソコン
download-place-there = SSH で接続できる別のマシン
download-here-macos = この Mac
download-here-windows = この Windows パソコン
download-here-linux = この Linux マシン
download-other = 別のマシン
# Beside its name: what the app can put Gasho on over SSH.
download-other-needs = <span class="phrase">Apple シリコンの Mac か</span> <span class="phrase">x86_64 の Linux</span>
download-sleep = スリープするとエージェントの作業も止まります。
# Over the first step, and over the last ones. Those between are under download-setup.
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
download-needs-windows = x64 の Windows 用
download-needs-linux = x86_64・glibc { $glibc } 以降の Linux 用（Ubuntu { $ubuntu } 以降、Debian 12 以降）
download-app = アプリをダウンロード
# Under the button, for Linux: the files that are on the page of the release alone.
download-packages = <a href="{ $href }">GitHub のリリース</a>から deb と rpm もダウンロードできます。
# Next to the button: the kind of the file, and its size.
download-file = { $kind }・{ $megabytes } MB
download-phone = スマートフォンとタブレットには対応していません。パソコンでこのページを開いてください。

## With the setup in the app. Its words are those of locales/ja/setup.ftl in Gasho.GPUI, { $appSetup… } (src/texts.ts)

download-setup = <span class="phrase">アプリの中で</span><span class="phrase">セットアップする</span>
download-open = アプリをインストールする
download-open-macos = <a href="{ $href }">ダウンロードしたファイル</a>を開き、<code>{ $app }.app</code> を「アプリケーション」フォルダーに移して開きます。
download-open-windows = <a href="{ $href }">ダウンロードしたファイル</a>を開くとインストールされるので、スタートメニューから <code>{ $app }</code> を開きます。まだ署名がないため、SmartScreen の警告が出ることがあります。その場合は「詳細情報」の「実行」を押します。
download-open-linux = 次のコマンドで<a href="{ $href }">ダウンロードしたファイル</a>に実行の許可を付けて開きます。
download-open-packages = deb は <code>sudo apt install ~/Downloads/gasho-canary_*_amd64.deb</code>、rpm は <code>sudo dnf install ~/Downloads/gasho-canary-*.x86_64.rpm</code> でインストールし、アプリの一覧から <code>{ $app }</code> を開きます。
download-quick = クイックセットアップを進める
download-quick-choose = 「{ $appSetupStart }」を押し、「{ $appSetupQuick }」を選びます。gasho-daemon は自動でインストールされます。
download-quick-agent = Claude Code など使うエージェントの「{ $appSetupInstall }」を押し、終わったらログインします。すでにインストールしてあるものはそのまま使えます。Git と GitHub CLI も同じ画面で用意できます。
download-quick-open = 「{ $appSetupOpen }」を押します。「{ $appHome }」が開けば完了です。
download-quick-more = プラグインや画面操作を使う場合と、ほかの端末からも使う場合は Gasho サーバーが必要です。あとから「{ $appSetupServers }」で追加できます。
download-other-ready = 別のマシンを準備する
download-other-ready-ssh = このパソコンから <code>ssh</code> で接続できるようにします。パスワードと<a href="/docs/daemon-setup/#ssh-の鍵で接続できるようにする">SSH の鍵</a>のどちらでも接続できます。Linux では curl も必要です。
download-other-ready-sleep = スリープすると作業が止まるので、<a href="/docs/daemon-setup/#マシンやプログラムが停止したとき">スリープしない設定</a>にします。
download-other-ready-vps = VPS など LAN の外にあるマシンでは、<a href="/docs/hub-setup/#vps-にインストールする">先に Tailscale を設定します</a>。
download-servers = サーバーセットアップを進める
download-servers-choose = 「{ $appSetupStart }」を押し、「{ $appSetupServers }」を選びます。次の 3 つの画面を順に進めます。
download-servers-machines = マシン
download-servers-machines-does = 「{ $appSetupAdd }」を押し、表示名と、ホスト名に <code class="one-word">ユーザー名@アドレス</code> を入力します。初めて接続するマシンではフィンガープリントを確かめます。接続できたら「{ $appSetupNext }」を押します。
download-servers-relay = 中継サーバー
download-servers-relay-does = Gasho サーバーをインストールするマシンを選び、「{ $appSetupInstall }」を押します。マシンが複数ある場合は常時稼働の 1 台を選びます。
download-servers-software = 周辺ソフトウェア
download-servers-software-does = Claude Code など使うエージェントをインストールし、ログインします。Git と GitHub CLI も同じ画面で用意できます。終わったら「{ $appSetupOpen }」を押します。
download-servers-connected = 「{ $appHome }」にマシン名と「{ $appOnline }」が表示されれば完了です。
download-servers-have = Gasho サーバーがすでにある場合は、「{ $appSetupHaveServer }」からアドレスと登録コードを入力します。
download-hooks = アプリから許可できるようにする
download-hooks-text = <code>installed Gasho hooks into</code> で始まる行が出れば完了です。<code>~/.claude/settings.json</code> に設定を追加しますが、ターミナルで動かす <code>claude</code> の確認は今までどおりです。
download-hooks-open = ターミナル（Windows では PowerShell）を開き、次のコマンドを実行します。<a href="/docs/#codex-だけで使う場合">Codex だけで使う場合</a>は不要です。
download-other-hooks = 別のマシンに <code>ssh</code> で接続して、次のコマンドを実行します。<a href="/docs/#codex-だけで使う場合">Codex だけで使う場合</a>は不要です。

## Under both ways

download-first = 最初のセッションを起動する
# { $icon } is the button as it is in the app, where it has no name on it.
download-first-repository = サイドバーの「worktree」の右にある「{ $appAddRepository }」{ $icon }を押し、一覧から選びます。ここに出るのはエージェントを実行するマシンのリポジトリです。見当たらなければフォルダーのパスを入力するか、「{ $appClone }」で取得します（<a href="/docs/daemon-setup/#セットアップを確認する">GitHub CLI</a> が必要）。
download-first-session = リポジトリ名の下の worktree を選び、タブの右の「＋」を押します。確認が出たらフォルダーの内容を確かめて「{ $appTrust }」を押します。
download-first-send = 入力欄に指示を書いて送信します。
download-next-trouble = うまくいかないとき
download-next-terminal = ターミナルの会話を引き継ぐ
download-next-away = 外出先からも接続する
download-by-command = コマンドでインストールする
download-old-app = アプリの過去のバージョン
