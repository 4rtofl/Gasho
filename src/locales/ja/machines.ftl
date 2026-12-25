# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### マシン構成 (/machines/): the machines that the agents run on, which to choose, and what goes on when one stops.

machines-about = エージェントを実行するマシンと、操作に使うパソコンは別々に選べます。マシン構成の選び方と、マシンが止まったときに作業がどうなるかを、図で紹介します。
machines-heading = パソコンを閉じても<br>作業は続く
machines-apart = エージェントを常時稼働のマシンで動かせば、手元のパソコンに必要なのはアプリだけです。

## The first figure: machines that can be put to sleep, and computers with the app that can be closed

machines-case-closed = 自分の MacBook を閉じる
machines-case-open = 2 台のパソコンで開く
machines-case-gpu = gpu-server がスリープする
machines-case-server = mac-mini がスリープする
machines-awake = 稼働中
machines-asleep = スリープ
machines-server-on = { $machine } で稼働
machines-open = 使用中
machines-closed = 閉じている
machines-reconnecting = 再接続中…
machines-offline = オフライン
# For screen readers, what the switches do.
machines-wake = { $name } を稼働させる
machines-use = { $name }を開く
# What goes on: one of -work, and then one of the others. With more than one name, -names puts them together.
machines-tell-all-work = { $sessions } 個のセッションが { $machines } 台のマシンで動いています。
machines-tell-some-work = { $asleep } の作業は止まり、{ $awake } の作業は続いています。
machines-tell-none-work = すべてのマシンの作業が止まっています。
machines-tell-both-open = どちらのパソコンにも同じ一覧が表示されます。片方で確認に答えると、もう片方の画面からも消えます。
machines-tell-one-closed = { $closed } を閉じても、{ $open } から同じ一覧を開いて指示を送れます。
machines-tell-all-closed = アプリを閉じている間も作業は続き、次に開いたときに回答と確認が表示されます。
machines-tell-offline = 一覧に「オフライン」と表示され、{ $asleep } には指示を送れません。
machines-tell-no-server = Gasho サーバーが { $server } で動いているため、アプリからは様子を見られません。
machines-tell-names = { $these } と { $last }

## Which machines

machines-choose = 1 台から始めて、後からマシンを追加する
machines-choose-says = Gasho サーバーはアプリとマシンをつなぎ、gasho-daemon はエージェントを動かします。
machines-choose-link = Gasho サーバーを別のマシンに移す

# What is on a machine, in the pictures
machines-app = アプリ
machines-server = Gasho サーバー
machines-daemon = gasho-daemon
machines-at-hand = 手元のパソコン
machines-always = 常時稼働のマシン
machines-more = 追加するマシン

machines-one = 1 台で使う
machines-one-says = Mac か Linux なら、すぐに始められます。パソコンを閉じると、作業も止まります。
machines-one-link = インストール手順を見る
machines-apart-name = 常時稼働のマシンで実行する
machines-apart-says = パソコンを閉じても作業は続きます。マシンは、スリープしない設定にしておきます。
machines-apart-link = 常時稼働のマシンにインストールする手順を見る
machines-many = 複数のマシンを使う
machines-many-says = ビルドや GPU の作業を、向いたマシンで実行します。リポジトリとログインは、マシンごとに用意します。
machines-many-link = マシンを追加する手順を見る

# @until 4rtofl/Gasho.Epic#1565
machines-choose-limits = エージェントを実行できるのは、Apple シリコンの Mac と、x86_64 の Linux です。<br>外出先からは、<a href="/docs/hub-setup/#接続に使用する-url">Tailscale か HTTPS</a> で接続します。<br>進行中の会話は、別のマシンに移せません。

## What goes on when one of them stops: a line for the work and one for the app, before, while and after

machines-stops = 止まったときに作業がどうなるかを確かめる
machines-stops-says = 手元のパソコンを閉じても、Gasho サーバーのプログラムが止まっても、作業は続きます。
machines-stops-link = 止まったときの動作をすべて見る
machines-before = 停止前
machines-while = 停止中
machines-after = 復帰後
# For screen readers, where a line has no words
machines-goes-on = 動作を継続
machines-stopped = 停止
machines-work = 作業
machines-claude = Claude Code
machines-others = ほかのエージェント

machines-computer = 操作しているパソコンを閉じる
machines-computer-short = 作業は続きます
machines-computer-while = ほかのパソコンで開ける
machines-computer-after = 閉じている間の回答を読める
machines-hub = Gasho サーバーが止まる
machines-hub-short = 作業は続きます
machines-hub-while = 指示を送れない
machines-hub-after = 自動で再接続する
machines-update = gasho-daemon を更新する
machines-update-short = Claude Code は続きます
machines-update-while = 作業中なら止まることがある
machines-update-after = 次の指示で再開する
machines-sleep = エージェントを実行するマシンがスリープする
machines-sleep-short = そのマシンの作業だけが止まります
machines-sleep-while = 指示を送れない
machines-sleep-after = 自動で再接続する
machines-restart = エージェントを実行するマシンを再起動する
machines-restart-short = 実行中の作業は中断されます
machines-restart-claude-while = 送信待ちの指示は消える
machines-restart-claude-after = 「過去の会話を開き直す」から再開する
machines-restart-others-while = 送信待ちの指示は残る
machines-restart-others-after = 送信待ちの指示を自動で送る
