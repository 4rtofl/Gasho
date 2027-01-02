<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# 開発

Gasho のソースコードはすべて GitHub の [4rtofl](https://github.com/4rtofl) で公開しており、ライセンスはどのリポジトリも MPL-2.0 です。変更したものを配布する場合は変更ファイルのソースコードを受け取る人が入手できるようにする必要がありますが、自分で使うだけなら不要です。

<!-- description: Gasho のソースコードはすべて MPL-2.0 ライセンスで GitHub の 4rtofl に公開しています。不具合の報告や変更の提案方法、各リポジトリの内容をまとめています。 -->

Gasho は 4rtofl の 3 人で開発しており、有償サポートはありません。

## 不具合の報告と変更の提案

不具合の報告と変更の提案はどのリポジトリに関するものでも [4rtofl/Gasho.Epic の Issue](https://github.com/4rtofl/Gasho.Epic/issues/new/choose) で受け付けています。「不具合」または「変更の提案」のテンプレートを選んでください。このサイトと Docs の誤りも同じ場所でお知らせください。使い方の質問は [Q&A](https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a) で受け付けています。

修正は 4rtofl のメンバーが行い、main に取り込まれた変更は 15 分ごとに新しいバージョンとしてリリースされます。バージョンごとの変更点は [Change log](https://gasho.app/changelog/) をご覧ください。

fork からの PR は受け付けていません。メンバー向けのルールは [CONTRIBUTING.md](https://github.com/4rtofl/Gasho.Epic/blob/main/CONTRIBUTING.md) に記載しています。

## リポジトリ

| リポジトリ | 内容 | 言語 |
| --- | --- | --- |
| [Gasho.GPUI](https://github.com/4rtofl/Gasho.GPUI) | アプリ | Rust |
| [Gasho.Daemon](https://github.com/4rtofl/Gasho.Daemon) | `gasho-daemon` とアプリやサーバーとの通信メッセージ定義 | Rust |
| [Gasho.Hub](https://github.com/4rtofl/Gasho.Hub) | Gasho サーバー（`gasho-hub`） | Go |
| [Gasho.Web](https://github.com/4rtofl/Gasho.Web) | 以前のブラウザー版（提供を終了） | TypeScript・Go |
| [Gasho.Plugins](https://github.com/4rtofl/Gasho.Plugins) | 公開しているプラグインと Rust の SDK | TypeScript・Rust |
| [Gasho.Installer](https://github.com/4rtofl/Gasho.Installer) | 以前のインストーラー（アプリの中のセットアップに移行） | Rust |
| [Gasho.Senju](https://github.com/4rtofl/Gasho.Senju) | エージェントがパソコンの画面を操作するためのプログラム（`gasho-senju`） | Rust |
| [Gasho.iOS](https://github.com/4rtofl/Gasho.iOS) | iOS アプリ（試作中） | Rust・Swift |
| [Gasho.Mobile](https://github.com/4rtofl/Gasho.Mobile) | Kotlin 製アプリ（開発休止中） | Kotlin |
| [Gasho.Epic](https://github.com/4rtofl/Gasho.Epic) | すべてのリポジトリの Issue とメンバー向けルール。上記リポジトリを submodule としてまとめている | |
| [Gasho](https://github.com/4rtofl/Gasho) | このサイトと Docs | Astro |

## ローカルでの開発

ビルドとテストのコマンドは各リポジトリの `CONTRIBUTING.md` の「手元で確かめる」に記載しています。

プラグインを作るだけならリポジトリの clone は不要で、「[プラグインを作る](plugins.md#プラグインを作る)」の手順から始められます。
