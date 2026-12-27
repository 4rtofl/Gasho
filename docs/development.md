<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# 開発

Gasho のソースコードは、すべて GitHub の [4rtofl](https://github.com/4rtofl) で公開しています。ライセンスは、どのリポジトリも MPL-2.0 です。変更したものを配布する場合は、変更したファイルのソースコードを、受け取る人が入手できるようにする必要があります。自分で使うだけであれば、その必要はありません。

<!-- description: Gasho のソースコードは、すべて MPL-2.0 ライセンスで、GitHub の 4rtofl に公開しています。不具合の報告と変更の提案の方法、各リポジトリの内容をまとめています。 -->

Gasho は 4rtofl の 3 人で開発しており、有償サポートはありません。

## 不具合の報告と変更の提案

不具合の報告と変更の提案は、どのリポジトリに関するものでも、[4rtofl/Gasho.Epic の Issue](https://github.com/4rtofl/Gasho.Epic/issues/new/choose) で受け付けています。「不具合」または「変更の提案」のテンプレートを選択してください。このサイトと Docs の誤りも、同じ場所でお知らせください。使い方に関する質問は、[Q&A](https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a) で受け付けています。

修正は 4rtofl のメンバーが行います。main に取り込まれた変更は、15 分ごとに新しいバージョンとしてリリースされます。バージョンごとの変更点は、[Change log](https://gasho.app/changelog/) をご覧ください。

fork からの PR は受け付けていません。メンバー向けのルールは、[CONTRIBUTING.md](https://github.com/4rtofl/Gasho.Epic/blob/main/CONTRIBUTING.md) に記載しています。

## リポジトリ

| リポジトリ | 内容 | 言語 |
| --- | --- | --- |
| [Gasho.GPUI](https://github.com/4rtofl/Gasho.GPUI) | アプリ | Rust |
| [Gasho.Daemon](https://github.com/4rtofl/Gasho.Daemon) | `gasho-daemon` と、アプリやサーバーとの通信メッセージの定義 | Rust |
| [Gasho.Hub](https://github.com/4rtofl/Gasho.Hub) | Gasho サーバー（`gasho-hub`） | Go |
| [Gasho.Web](https://github.com/4rtofl/Gasho.Web) | 以前のブラウザー版（提供を終了） | TypeScript・Go |
| [Gasho.Plugins](https://github.com/4rtofl/Gasho.Plugins) | 公開しているプラグインと、Rust の SDK | TypeScript・Rust |
| [Gasho.Installer](https://github.com/4rtofl/Gasho.Installer) | インストーラー | Rust |
| [Gasho.Senju](https://github.com/4rtofl/Gasho.Senju) | エージェントがパソコンの画面を操作するためのプログラム（`gasho-senju`） | Rust |
| [Gasho.iOS](https://github.com/4rtofl/Gasho.iOS) | iOS のアプリ（試作中） | Rust・Swift |
| [Gasho.Mobile](https://github.com/4rtofl/Gasho.Mobile) | Kotlin で作成したアプリ（開発を休止中） | Kotlin |
| [Gasho.Epic](https://github.com/4rtofl/Gasho.Epic) | すべてのリポジトリの Issue と、メンバー向けのルール。上記のリポジトリを submodule としてまとめている | |
| [Gasho](https://github.com/4rtofl/Gasho) | このサイトと Docs | Astro |

## ローカルでの開発

ビルドとテストのコマンドは、各リポジトリの `CONTRIBUTING.md` の「手元で確かめる」に記載しています。

プラグインの作成だけであれば、リポジトリの clone は不要です。「[プラグインを作る](plugins.md#プラグインを作る)」の手順で始められます。
