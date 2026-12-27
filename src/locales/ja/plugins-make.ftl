# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### プラグインを作る (/plugins/make/). The code of the steps is in samples/requests/, and the commands in
### components/plugins/make/sample.ts.

plugins-make-title = プラグインを作る
plugins-make-about = よく使う指示のボタンを会話の下に表示するプラグインを、Rust のコードを書くところからインストールするところまで順に説明します。必要なファイルは 3 つ、コードは { $lines } 行です。Claude に作ってもらうときの指示も載せています。
plugins-make-lead = よく使う指示のボタンを会話の下に表示するプラグインを、{ $lines } 行の Rust のコードで作ります。
plugins-make-needs = <a href="/docs/hub-setup/">Gasho サーバーをインストールした</a>マシンで進めます。<a href="https://rust-lang.org/ja/tools/install/">Rust</a> { $rust } 以上が必要です。
plugins-make-by-hand = 自分で作る
# The link to the section below the steps, and its heading.
plugins-make-ask = Claude に作ってもらう

# What is to be seen in the film, for those who do not see it.
plugins-make-film = 左側でプラグインのコードを書いてビルドし、インストールすると、右側の Gasho の会話の下に、指示のボタンが 2 つ表示される。ボタンを押すと、指示がそのまま送信される。コードに 1 つ追加してもう一度ビルドすると、ボタンが 3 つに増える
plugins-make-film-write = よく使う指示をコードに書く
plugins-make-film-install = ビルドして Gasho にインストールする
plugins-make-film-again = もう一度ビルドすると、すぐに反映される

## The steps

plugins-make-sdk = フォルダーを作り、SDK を追加する
plugins-make-sdk-folder = Rust のコードをプラグインの形式（WebAssembly）にビルドできるようにし、フォルダーを作ります。
plugins-make-sdk-add = <code>Cargo.toml</code> を次の内容に書き換えます。SDK は、最初にビルドするときにダウンロードされます。
plugins-make-manifest = 名前と使う権限を書く
plugins-make-manifest-permission = <code>Cargo.toml</code> と同じフォルダーに作ります。ボタンから指示を送るので、<code>permissions</code> に <code>session.input</code> を書きます。<a href="/docs/plugins/#2-gasho-pluginjson-を作成する">ほかの項目の意味を見る</a>
plugins-make-button = ボタンのコードを書く
plugins-make-button-when = <code>src/lib.rs</code> を次の内容に書き換えます。<code>render</code> が会話の一番下に表示するボタンを作り、ボタンを押すと <code>handle</code> が指示を送ります。
plugins-make-install = ビルドして Gasho にインストールする
plugins-make-install-done = <code>linked</code> が表示されれば完了です。初回は SDK もビルドするため、時間がかかります。
plugins-make-more = ボタンを増やす
plugins-make-more-line = <code>REQUESTS</code> に指示を 1 行追加します。
plugins-make-more-again = もう一度ビルドしてコピーすると、開いている画面のボタンが 3 つに増えます。
plugins-make-after = アンインストールするには、<code>gasho-hub plugin remove requests</code> を実行します。
plugins-make-next = ほかの場所に表示する方法と、使える機能を見る

# The screen beside the steps, as it is before them and after some of them.
plugins-make-screen = Gasho の会話の下に、ボタンが { $count } つ表示されている
plugins-make-screen-none = ボタンはここに表示されます
plugins-make-screen-two = 手順 4 のあと
plugins-make-screen-three = 手順 5 のあと

## Claude に作ってもらう

plugins-make-ask-says = 手順 1 のフォルダーで Claude Code のセッションを始め、下の指示を作りたいものに合わせて書き換えて送ります。
plugins-make-ask-code = 公開中のプラグインのコードを見る

## The plugin itself: what is Japanese in the files of samples/requests/. They have to say the same

plugins-make-plugin = いつもの指示
plugins-make-plugin-does = よく使う指示のボタンを会話の下に表示する
# Its buttons. The last one is added in the end.
plugins-make-request-test = テストを実行して
plugins-make-request-changes = 変更点を説明して
plugins-make-request-commit = コミットして

## What Claude is asked to make, line by line

plugins-make-wish = Gasho のプラグインを、このフォルダーに作ってください。
plugins-make-wish-does = 作るもの：よく使う指示のボタンを会話の下に表示する。押すと、開いているセッションに指示を送る。
plugins-make-wish-buttons = ボタンにする指示：「{ $first }」「{ $second }」「{ $third }」
plugins-make-wish-read = 最初に読む資料：
plugins-make-wish-read-docs = https://gasho.app/docs/plugins.md （小さいプラグインの完成したコードと、インストールまでの手順）
plugins-make-wish-read-guide = https://github.com/4rtofl/Gasho.Plugins/blob/main/docs/development.md （「Rust で書く」に、SDK の関数・画面の部品・表示できる場所）
plugins-make-wish-read-parts = https://github.com/4rtofl/Gasho.Plugins/tree/main/sdk/gallery （部品をすべて使った見本）
plugins-make-wish-read-code = https://github.com/4rtofl/Gasho.Plugins/tree/main/session-list-rewind （公開中のプラグインの、短いコード）
plugins-make-wish-manifest = gasho-plugin.json の permissions には、使う権限だけを書いてください。
plugins-make-wish-install = ビルドに成功したら、gasho-plugin.json と daemon.wasm を dist/ にコピーし、gasho-hub plugin add --link dist でインストールしてください。

## The conversation that the buttons are below, in the film and beside the steps

plugins-make-birthday-says = 未来の日付では登録できないようにしました。
# When the answer was there, and how long it took.
plugins-make-done = 完了 { $time } · { $count } 分
plugins-make-testing = テストを実行しています。
plugins-make-tested = 148 件すべて成功しました
plugins-make-tested-says = 追加したのは、未来の日付を拒否するテスト 1 件です。
