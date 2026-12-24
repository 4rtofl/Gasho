<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# スマートフォンから続ける

Gasho から起動した Claude Code のセッションは、スマートフォンの Claude アプリでも続けられます。

Claude Code の公式の機能（[Remote Control](https://code.claude.com/docs/ja/remote-control)）を使います。Gasho は、セッションを初めからこの機能つきで起動するので、セッションごとの準備は要りません。

## 用意するもの

- Claude アプリ（[iOS](https://apps.apple.com/us/app/claude-by-anthropic/id6473753684)・[Android](https://play.google.com/store/apps/details?id=com.anthropic.claude)）
- Claude の有料のプラン。Team と Enterprise では、管理者が Remote Control を有効にしている必要があります
- エージェントを動かすマシンの Claude Code が、そのプランのアカウントでログインしていること。API キーや「API 接続」で動かしているセッションは出ません

## 続ける

1. スマートフォンの Claude アプリに、そのマシンの Claude Code と同じアカウントでログインする
2. 「Code」のタブを開き、Gasho と同じ名前のセッションを選ぶ
3. 会話の続きから、指示を送ったり、確認に答えたりする

Claude アプリで送った指示も、返ってきた回答も、Gasho の同じセッションに出ます。パソコンに戻ったら、そのまま Gasho で続けられます。

- セッションはエージェントを動かすマシンで動いているので、そのマシンの電源は入れたままにし、スリープもさせません
- 90 分使わずに休止しているセッションは、Gasho で指示を送って起こすと、また出ます

## 確認を通知で受け取る

Claude Code に、確認で止まったことを Claude アプリへ知らせる設定があります。

1. スマートフォンで、Claude アプリの通知を許可する
2. エージェントを動かすマシンのターミナルで `claude` を起動し、`/config` を打つ
3. 「Push when actions required」をオンにする。作業が終わったときなどにも知らせてほしければ、「Push when Claude decides」もオンにする

Gasho から起動したセッションで、どのときに届くかは、まだ確かめていません。届かなくても、「Code」のタブを開けば、確認に答えられます。くわしくは、[公式の説明](https://code.claude.com/docs/ja/remote-control)の「モバイルプッシュ通知」にあります。

## 会話の記録が残る場所

Remote Control でつながっているあいだ、指示・回答・ツールの実行の記録は、エージェントを動かすマシンのほかに、Anthropic のサーバーにも保存されます。残る期間と消し方は、[Claude Code の公式の説明](https://code.claude.com/docs/ja/data-usage#data-retention)にあります。

Remote Control を止めるのは、Claude Code の設定 `disableRemoteControl` です。止めると、スマートフォンからは続けられません。この設定にしたマシンで、Gasho からセッションを起動できるかは、まだ確かめていません。

## Claude アプリに出ないもの

worktree の一覧と作業工程は、Gasho のアプリで見ます。Codex・Antigravity・Qwen Code のセッションも、Claude アプリには出ません。

スマートフォン用の Gasho のアプリは、iOS 向けを [4rtofl/Gasho.iOS](https://github.com/4rtofl/Gasho.iOS) で試作しています。
