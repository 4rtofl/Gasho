# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### 画面操作 (/screen/): the agent operates a computer to check an app. How to allow it, to stop it, and what it leaves.

screen-about = エージェントがパソコンの画面を見て操作し、開発中のアプリの動作を確認します。操作を許可する流れと停止キー、記録に残るものを、図で紹介します。
screen-heading = アプリの動作確認を<br>エージェントに任せる
# Gasho Senju is the program that takes the pictures and types.
screen-senju = エージェントが操作するパソコンに、画面操作用のプログラム「Gasho Senju」をインストールして使います。
screen-beta = Beta

## The first figure: an agent checks an app on test-pc, and what it may do there is asked about

# How far the agent may go, as in the app's settings, with what that means (-says).
screen-policy = test-pc の操作をどこまで許可するか
screen-policy-off = 使わせない
screen-policy-off-says = 見ることも操作もできません
screen-policy-ask = 毎回聞く
screen-policy-ask-says = 見るのも操作も、許可を求めます
screen-policy-view = 見るのは聞かない
screen-policy-view-says = 操作するときだけ、許可を求めます
screen-policy-operate = 聞かずに操作させる
screen-policy-operate-says = 許可を求めずに操作します
# What it says over the pictures, as it goes on: what has come of the last answer, and the end.
screen-asks-view = 画面を見る前に、許可を求めます。
screen-asks-operate = 操作する前に、許可を求めます。
screen-asks-again = 「今回だけ」を選んだので、もう一度許可を求めます。
screen-goes-free = 許可を求めずに進みます。
screen-goes-granted = 許可したので、進みます。
screen-through = { $asked ->
    [0] 許可を求めずに、終わりました。
   *[other] 許可を { $asked } 回求めて、終わりました。
}
screen-denied-view = 断りました。このセッションでは、もう許可を求めません。
screen-denied-operate = 断りました。このセッションでは、操作する許可をもう求めません。
screen-off = 画面を見ようとしても、拒否されます。
# The window of the app, with the question that it asks.
screen-check-request = test-pc で、パスワードを間違えてもクラッシュしないか確認して
screen-check-answered = Claude の回答 · { $time }
screen-check-answer = パスワードを間違えてもクラッシュせず、入力欄の下にエラーメッセージが表示されました。
screen-permission = 画面の許可
screen-wants-view = test-pc の画面を見る
screen-wants-operate = test-pc の画面を操作する
screen-permission-note = 操作するには、見るのも含みます。
screen-answer-once = 今回だけ
screen-answer-always = このセッションのあいだ
screen-answer-deny = 断る
# The computer that the agent operates: the same name wherever it is on this page, and in docs/. The second is for screen
# readers, and the last two are over its screen while nothing is done there.
screen-computer = エージェントが操作するパソコン
screen-computer-says = test-pc の画面。sample-app のログイン画面が開いている
screen-locked-asks = 許可を待っています
screen-locked-refused = 拒否されました
screen-login = ログイン
screen-login-mail = メールアドレス
screen-login-password = パスワード
screen-login-wrong = パスワードが違います。もう一度入力してください。
screen-login-wrong-short = パスワードが違います。

## How to stop it

screen-stop = 停止キーで操作を止める
screen-stop-says = エージェントが操作するパソコンで、4 つのキーを同時に押します。もう一度押すと再開します。
screen-stop-link = OS ごとの違いを見る

# For screen readers: what there is to choose.
screen-stop-choose = エージェントが操作するパソコンの OS
# Over the computer's screen, once the keys have been pressed.
screen-stopped = 止まっています
# What else stops it: on macOS and Windows, and on Linux.
screen-touch-stops = マウスに触れただけでも止まります。停止キーを押すと再開します。
screen-touch-linux = 使えるキーと止まり方は、デスクトップ環境によって異なります。

## What is left of it

screen-shots = 画像と文字がどこに残るかを確かめる
screen-shots-says = 撮影されるのは画面全体です。見せたくないものは閉じ、テスト用のパスワードを使ってください。
screen-shots-link = 記録を残さない方法を見る

# What each place keeps of a picture of the screen (-shot), and of a text that is typed (-typed).
screen-left-choose = 表示するデータ
screen-left-shot = スクリーンショット
screen-left-typed = 入力した文字
# In the words of the record that the Gasho server keeps.
screen-left-call = 打つ「wrong」
screen-left-nothing = 残らない
screen-left-whole = 全文が残る
screen-left-letters = { $typedLetters } 文字まで残る
screen-left-record = 会話の記録に残る
screen-left-sent = 送信される
screen-left-made = ここで生成される
screen-left-computer-shot = 撮影して送るだけです。
screen-left-computer-typed = <code>senju.jsonl</code> に記録されます。{ $recordMegabytes } MB を超えると、古いものから削除されます。
screen-left-server-shot = 中継するだけです。
screen-left-server-typed = 操作の記録に { $eventDays } 日間残ります。
screen-left-machine = エージェントを実行するマシン
screen-left-machine-program = Claude Code など
screen-left-machine-shot = Claude Code では <code>~/.claude/<wbr>projects/</code> に保存されます。
screen-left-machine-typed = 全文が残ります。
screen-left-provider = AI サービス
screen-left-provider-program = Anthropic・OpenAI など
screen-left-provider-shot = AI モデルが画面を読み取ります。
screen-left-provider-typed = 入力する文字は AI モデルが生成します。

## How to begin

screen-install = Gasho Senju をインストールする
screen-install-says = アプリの「端末」の「＋」で登録コードを発行し、エージェントが操作するパソコンで次のコマンドを実行します。
screen-install-link = OS ごとの手順を見る
screen-install-differs = Mac では、画面収録とアクセシビリティを許可してから、Gasho Senju を開き直します。<br>Windows では、コマンドの代わりに <a href="https://github.com/4rtofl/Gasho.Senju/releases">zip ファイル</a>を開き、Gasho サーバーの URL と登録コードを入力します。<br>操作できるのは、インストール後に起動した Claude Code・Codex・Antigravity のセッションです。
screen-download = Gasho をダウンロード
