<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# 開発

Gasho のソースは、すべて GitHub の [4rtofl](https://github.com/4rtofl) で公開しています。ライセンスは、どのリポジトリも MPL-2.0 です。

## 不具合を知らせる、変更を提案する

どの部分のことでも、[4rtofl/Gasho.Epic の Issue](https://github.com/4rtofl/Gasho.Epic/issues/new/choose) に立てます。「不具合」か「変更の提案」のテンプレートを選んでください。どのリポジトリのことかが分からなくてもかまいません。このサイトと Docs のまちがいも、同じところで受け付けています。使い方の質問は、[Q&A](https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a) で受け付けています。

直すのは 4rtofl のメンバーです。main に入った変更は、15 分ごとに新しい版として出ます。版ごとの変更は、[Change log](https://gasho.app/changelog/) で見られます。

fork からの PR は受け付けていません。メンバーが守る決まりは、[CONTRIBUTING.md](https://github.com/4rtofl/Gasho.Epic/blob/main/CONTRIBUTING.md) にあります。

## リポジトリ

| リポジトリ | 中身 | 言語 |
| --- | --- | --- |
| [Gasho.GPUI](https://github.com/4rtofl/Gasho.GPUI) | アプリ | Rust |
| [Gasho.Daemon](https://github.com/4rtofl/Gasho.Daemon) | `gasho-daemon` と、アプリやサーバーとやり取りするメッセージの形 | Rust |
| [Gasho.Hub](https://github.com/4rtofl/Gasho.Hub) | Gasho サーバー（`gasho-hub`） | Go |
| [Gasho.Web](https://github.com/4rtofl/Gasho.Web) | ブラウザーで開く画面と、TypeScript のプラグインの SDK。画面には、新しい機能を足さない | TypeScript・Go |
| [Gasho.Plugins](https://github.com/4rtofl/Gasho.Plugins) | 公開しているプラグインと、Rust の SDK | TypeScript・Rust |
| [Gasho.Installer](https://github.com/4rtofl/Gasho.Installer) | インストーラー | Rust |
| [Gasho.Senju](https://github.com/4rtofl/Gasho.Senju) | 画面のあるパソコンに入れる `gasho-senju` | Rust |
| [Gasho.iOS](https://github.com/4rtofl/Gasho.iOS) | iOS のアプリ（試作中） | Rust・Swift |
| [Gasho.Mobile](https://github.com/4rtofl/Gasho.Mobile) | Kotlin で作ったアプリ（開発を止めている） | Kotlin |
| [Gasho.Epic](https://github.com/4rtofl/Gasho.Epic) | Issue と、上のリポジトリをまとめたもの。貢献の決まりもここにある | |
| [Gasho](https://github.com/4rtofl/Gasho) | このサイトと Docs | Astro |

## 手元で動かす

ビルドとテストのコマンドは、それぞれのリポジトリの `CONTRIBUTING.md` の「手元で確かめる」にあります。

プラグインだけを作るなら、リポジトリは要りません。「[作ってみる](plugins.md#作ってみる)」の手順で始められます。
