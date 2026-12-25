# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### 画面操作 (/screen/): the agent operates a computer to check an app. How to allow it, to stop it, and what it leaves.

screen-about = エージェントがパソコンの画面を見て操作し、開発中のアプリの動作を確認します。操作を許可する流れと停止キー、記録に残るものを、図で紹介します。
screen-heading = アプリの動作確認を<br>エージェントに任せる
# Gasho Senju is the program that takes the pictures and types.
screen-senju = 操作対象のパソコンに、画面操作用のプログラム「Gasho Senju」を入れると、エージェントがその画面を見て操作できます。
screen-beta = Beta

## The first figure: an agent checks an app on test-pc, and what it may do there is asked about

# How far the agent may go, as in the app's settings, with what that means (-says).
screen-policy = test-pc の操作をどこまで許可するか
screen-policy-off = 使わせない
screen-policy-off-says = 確認も表示されません
screen-policy-ask = 毎回聞く
screen-policy-ask-says = 見るときも操作するときも、確認が表示されます
screen-policy-view = 見るのは聞かない
screen-policy-view-says = 操作するときだけ、確認が表示されます
screen-policy-operate = 聞かずに操作させる
screen-policy-operate-says = 見るときも操作するときも、確認は表示されません
# What it says over the pictures, as it goes on: what has come of the last answer, and the end.
screen-checked = Claude が { $calls } 回の操作で動作を確認しました。
screen-asks-view = 見る前に確認が表示されます。
screen-asks-operate = 操作する前に確認が表示されます。
screen-asks-answer = 下のボタンで答えてください。
screen-asks-again = 「今回だけ」を選んだので、もう一度確認が表示されます。
screen-goes-free = 設定で許可しているので、確認なしで実行されます。
screen-goes-granted = 許可したので、実行されます。
screen-through = { $calls } 回の操作のうち、確認が表示されたのは { $asked } 回です。
screen-denied-view = 断りました。このセッションでは、このあと、見る許可も操作する許可も求められません。
screen-denied-operate = 断りました。このセッションでは、このあと、操作する許可は求められません。見る許可は、もう一度求められることがあります。
screen-off = 「使わせない」に設定しているので、確認なしで拒否されます。
screen-stopped = 停止しました。それまでの許可も、すべて取り消されます。
screen-try-again = 最初から試す
# The window of the app, with the question that it asks.
screen-own-gasho = 手元の Gasho
screen-check-request = test-pc で、パスワードを間違えてもクラッシュしないか確認して
screen-check-answered = Claude の回答 · { $time }
screen-check-answer = パスワードを間違えてもクラッシュせず、入力欄の下にエラーメッセージが表示されました。
screen-permission = 画面の許可
screen-wants-view = test-pc の画面を見る
screen-wants-operate = test-pc の画面を操作する
screen-permission-note = 操作を許可すると、画面を見ることも許可されます。
screen-answer-once = 今回だけ
screen-answer-always = このセッションのあいだ
screen-answer-deny = 断る
# The other computer, with the app that is checked on it. The first is over it, and the second for screen readers.
screen-computer = test-pc の画面
screen-computer-says = test-pc の画面。sample-app のログイン画面が開いている
screen-login = ログイン
screen-login-mail = メールアドレス
screen-login-password = パスワード
screen-login-wrong = パスワードが違います。もう一度入力してください。
screen-login-wrong-short = パスワードが違います。
# The table of what the agent has done, in the words of Gasho's record of it, with what that is for (-says). Places are
# in the picture's pixels.
screen-calls-does = エージェントの操作
screen-calls-about = 内容
screen-calls-needs = 必要な許可
screen-calls-result = 結果
screen-call-look = 撮る
screen-call-look-says = 現在の画面を見る
screen-call-field = 押す (440, 273)
screen-call-field-says = パスワードの欄を選ぶ
screen-call-type = 打つ「wrong」
screen-call-type-says = 間違ったパスワードを入力する
screen-call-press = 押す (440, 375)
screen-call-press-says = 「ログイン」を押す
screen-call-zoom = 拡大 (240, 300) 400x30
screen-call-zoom-says = 表示されたメッセージを読む
screen-level-view = 見る
screen-level-operate = 操作する
screen-waits = 回答待ち
screen-refused = 拒否
screen-refused-stopped = 拒否（停止中）
screen-refused-off = 拒否（使わせない設定）

## How to stop it

screen-stop = 停止キーで操作を止める
screen-stop-says = 操作対象のパソコンで押すと、すぐに止まります。もう一度押すと再開します。
screen-stop-link = OS ごとの違いを見る

# For every system: what it takes (-needs), what the key takes there (-note), and where one sees that it goes on (-mark).
screen-stop-choose = 操作対象のパソコン
screen-stop-touch = マウスやキーボードに触れたとき
screen-stop-mark = 動作中の表示
screen-stop-needs = 対応環境
screen-touch-stops = 止まります
screen-touch-goes-on = 止まりません
screen-macos-needs = macOS 14 以降・Apple シリコン
screen-macos-mark = メニューバーに表示されます
screen-windows-needs = Windows 10（1703 以降）・11・x64
screen-windows-touch = 止まらないように設定することもできます。
screen-windows-mark = 通知領域に表示されます
screen-gnome-needs = GNOME 45 以降の Wayland
screen-gnome-note = 停止キーを使えるのは GNOME 48 以降で、初めて使うときに、このキーを許可するかを聞かれます。47 以前では、トップバーの共有アイコンから止めます。アイコンから止めた場合は、Gasho Senju を再起動するまで操作できません。
screen-gnome-mark = トップバーに共有アイコンが表示されます
screen-kde-needs = KDE Plasma 6.1 以降の Wayland
screen-kde-note = 初めて使うときに、このキーを許可するかを聞かれます。共有アイコンから止めた場合は、Gasho Senju を再起動するまで操作できません。
screen-kde-mark = 共有アイコンと通知が表示されます
screen-hyprland-note = 先に、Hyprland の設定でこのキーを割り当てておきます。割り当てていない場合は、Gasho のアプリから止めるか、<code>gasho-senju</code> を終了します。
screen-hyprland-mark = 表示されません
screen-x11-mark = 画面の右上に表示されます
screen-linux-needs = x86_64・glibc { $glibc } 以降

## What is left of it

screen-shots = 画像と文字がどこに残るかを確かめる
screen-shots-says = 撮影されるのは画面全体です。見せたくないものは閉じ、テスト用のパスワードを使ってください。
screen-shots-link = 記録を残さない方法を見る

# What each place keeps of a picture of the screen (-shot), and of a text that is typed (-typed).
screen-left-choose = 表示するデータ
screen-left-shot = スクリーンショット
screen-left-typed = 入力した文字
screen-left-nothing = 残らない
screen-left-whole = 全文が残る
screen-left-letters = { $typedLetters } 文字まで残る
screen-left-record = 会話の記録に残る
screen-left-sent = 送信される
screen-left-made = ここで生成される
screen-left-computer = 操作対象のパソコン
screen-left-computer-shot = 撮影して送るだけです。
screen-left-computer-typed = <code>senju.jsonl</code> に記録されます。{ $recordMegabytes } MB を超えると、古いものから削除されます。
screen-left-server = Gasho サーバー
screen-left-server-shot = エージェントのマシンに中継するだけです。
screen-left-server-typed = 操作の記録に { $eventDays } 日間残ります。
screen-left-machine = エージェントのマシン
screen-left-machine-program = Claude Code など
screen-left-machine-shot = Claude Code では <code>~/.claude/<wbr>projects/</code> に保存されます。
screen-left-machine-typed = 全文が残ります。
screen-left-provider = エージェントの提供元
screen-left-provider-program = Anthropic・OpenAI など
screen-left-provider-shot = AI モデルが画面を読み取ります。
screen-left-provider-typed = 入力する文字は AI モデルが生成します。

## How to begin

screen-install = Gasho Senju をインストールする
screen-install-says = アプリの「端末」の「＋」で登録コードを発行し、操作対象のパソコンで次のコマンドを実行します。
screen-install-link = OS ごとの手順を見る
screen-install-differs = Mac では、画面収録とアクセシビリティを許可してから、Gasho Senju を開き直します。<br>Windows では、コマンドの代わりに <a href="https://github.com/4rtofl/Gasho.Senju/releases">zip ファイル</a>を開き、Gasho サーバーの URL と登録コードを入力します。<br>操作できるのは、インストール後に起動した Claude Code・Codex・Antigravity のセッションです。
screen-download = Gasho をダウンロード
