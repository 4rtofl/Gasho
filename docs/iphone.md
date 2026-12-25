<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# スマートフォンから操作する

Gasho から起動した Claude Code のセッションは、スマートフォンの Claude アプリからも操作できます。

Claude Code の公式機能である [Remote Control](https://code.claude.com/docs/ja/remote-control) を利用します。Gasho はこの機能を有効にしてセッションを起動するため、セッションごとの設定は不要です。スマートフォン用の Gasho のアプリは、iOS 版を [4rtofl/Gasho.iOS](https://github.com/4rtofl/Gasho.iOS) で試作しています。

## 事前準備

- Claude アプリ（[iOS](https://apps.apple.com/us/app/claude-by-anthropic/id6473753684)・[Android](https://play.google.com/store/apps/details?id=com.anthropic.claude)）
- Claude の有料プラン。Team と Enterprise では、管理者が Remote Control を有効にしている必要があります
- エージェントを実行するマシンの Claude Code に、有料プランのアカウントでログインしていること。API キーや「API 接続」で実行しているセッションは表示されません

## 会話を続ける

1. スマートフォンの Claude アプリに、マシンの Claude Code と同じアカウントでログインする
2. 「Code」タブを開き、Gasho に表示されているものと同じ名前のセッションを選択する
3. 続きの指示を送る。確認が表示されている場合は回答する

Claude アプリで送った指示と回答は、Gasho の同じセッションにも表示されます。パソコンに戻ったら、そのまま Gasho で続けられます。

- セッションはエージェントを実行するマシンで動作しています。電源を入れたままにし、スリープしないように設定してください
- 90 分間使用しなかったセッションは休止し、Claude アプリに表示されなくなります。Gasho から指示を送って再開すると、再び表示されます

## 確認待ちの通知を受け取る

Claude Code には、確認待ちになったことを Claude アプリに通知する設定があります。

1. スマートフォンで、Claude アプリの通知を許可する
2. エージェントを実行するマシンのターミナルで `claude` を起動し、`/config` を入力する
3. 「Push when actions required」をオンにする。作業の完了なども通知する場合は、「Push when Claude decides」もオンにする

Gasho から起動したセッションで通知が届く条件は、確認できていません。通知が届かない場合は、「Code」タブを開いて確認に回答してください。通知の設定については、[公式ドキュメント](https://code.claude.com/docs/ja/remote-control)の「モバイルプッシュ通知」をご覧ください。

## 会話の記録の保存先

Remote Control の接続中は、指示・回答・ツールの実行の記録が、エージェントを実行するマシンに加えて Anthropic のサーバーにも保存されます。保存期間と削除方法は、[Claude Code の公式ドキュメント](https://code.claude.com/docs/ja/data-usage#data-retention)をご覧ください。

Remote Control は、Claude Code の設定 `disableRemoteControl` で無効にできます。無効にすると、スマートフォンからは操作できなくなります。無効にしたマシンで Gasho からセッションを起動できるかどうかは、確認できていません。

## Claude アプリに表示されないもの

worktree の一覧、作業工程、Codex・Antigravity・Qwen Code のセッションは、Claude アプリには表示されません。Gasho のアプリで確認してください。
