# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### Change log (/changelog/) and its feed (/changelog/rss.xml). What has changed in each version is in
### src/data/changelog.yaml.

changelog-about = Gasho のすべてのバージョンの変更を、1 バージョン 1 行でまとめました。変更ごとの作成者と、関連する Issue・PR も見られます。
changelog-lead = 行を押すと、すべての変更が表示されます。

changelog-search = 変更を検索
# Beside the field. { $count }: how many versions have what is typed.
changelog-found = { $count } 個のバージョンで見つかりました
changelog-not-found = 見つかりませんでした。別のキーワードで検索してください。
changelog-major = 主な変更だけを表示

## The words of the list

changelog-words = 用語の説明
changelog-word-app = アプリ
changelog-word-app-is = macOS・Linux・Windows のデスクトップアプリ
changelog-word-web = Web 版
changelog-word-web-is = 以前のブラウザー版（提供を終了）
changelog-word-server = サーバー
changelog-word-server-is = アプリや Web 版と、各マシンの daemon の間の通信を中継するプログラム（gasho-hub）
changelog-word-daemon-is = エージェントを実行するマシンにインストールするプログラム（gasho-daemon）
changelog-word-senju-is = エージェントがパソコンの画面を操作するためのプログラム
changelog-word-plugin = プラグイン
changelog-word-installer = インストーラー
changelog-word-terminals = 端末
changelog-word-terminals-is = Gasho に登録したパソコンやマシン。「端末」の画面に一覧が表示されます
changelog-word-reactions-is = GitHub のイベントが起きたときや指定した時刻に、セッションを自動で起動する機能
changelog-word-chat-is = フォルダーを選ばずに AI とチャットするプラグイン

## The list

# The names above the list, for screen readers.
changelog-authors = 作成者
changelog-day = { $year } 年 { $month } 月 { $day } 日
# Beside the first change of a version: how many more there are.
changelog-more = ほか { $count } 件
changelog-added = 追加・改善
changelog-fixed = 修正
# Changes that only those who develop Gasho notice. The second one follows other changes of the version.
changelog-internal = 開発環境の変更 { $count } 件（{ $names }）
changelog-internal-more = ほかに開発環境の変更 { $count } 件（{ $names }）

# The versions from before the server and the daemon had one number.
changelog-hub = 1.0 より前のサーバーと Web 版
changelog-hub-note = 1.0 より前は、サーバーと daemon で別々のバージョン番号を使っていました。Web 版は、サーバーに含まれていました。daemon の 0.x は、1.0 を公開したあとの 12 月 5 日（0.42）まで続きます。
changelog-daemon = 1.0 より前の daemon

## The feed

changelog-feed = Gasho の新しいバージョンの変更
changelog-feed-title = { $version }：{ $summary }
