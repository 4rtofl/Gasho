# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### プラグインを作る (/plugins/make/). The code of the steps is in components/plugins/make/sample.ts.

plugins-make-title = プラグインを作る
plugins-make-about = よく使う指示のボタンを会話の下に表示するプラグインを、作るところからインストールするところまで順に説明します。必要なファイルは 2 つ、コードは { $lines } 行です。Claude に作ってもらうときの指示も載せています。
plugins-make-lead = よく使う指示のボタンを会話の下に表示するプラグインを、{ $lines } 行のコードで作ります。
plugins-make-needs = <a href="/docs/hub-setup/">Gasho サーバーをインストールした</a>マシンで進めます。Node.js 24 以上と GitHub のアカウントが必要です。
plugins-make-by-hand = 自分で作る
# The link to the section below the steps, and its heading.
plugins-make-ask = Claude に作ってもらう

# What is to be seen in the film, for those who do not see it.
plugins-make-film = 左側でプラグインのコードを書いてビルドし、コマンドを 1 つ実行すると、右側の Gasho の会話の下に、指示のボタンが 2 つ表示される。ボタンを押すと、指示がそのまま送信される。コードに 1 つ追加して保存すると、ボタンが 3 つに増える
plugins-make-film-write = よく使う指示を配列に書く
plugins-make-film-install = ビルドして Gasho にインストールする
plugins-make-film-save = 保存するとすぐに反映される

## The steps

plugins-make-sdk = SDK をインストールする
plugins-make-sdk-token = SDK の取得には、GitHub のトークンが必要です。<code>read:packages</code> の権限だけを付けた <a href="https://docs.github.com/ja/packages/working-with-a-github-packages-registry/working-with-the-npm-registry" target="_blank" rel="noopener">personal access token（classic）</a>を作り、<code>&lt;トークン&gt;</code> を置き換えて実行します。
plugins-make-sdk-saved = トークンは <code>~/.npmrc</code> に保存され、設定済みの GitHub Packages のトークンは上書きされます。<a href="/docs/plugins/#1-sdk-をインストールする">GitHub CLI のトークンを使う方法と、エラーの対処を見る</a>
plugins-make-sdk-folder = フォルダーを作り、SDK をインストールします。
plugins-make-manifest = 名前と使う権限を書く
plugins-make-manifest-permission = ボタンから指示を送るので、<code>permissions</code> に <code>session.input</code> を書きます。<a href="/docs/plugins/#2-gasho-pluginjson-を作成する">ほかの項目の意味を見る</a>
plugins-make-button = ボタンのコードを書く
plugins-make-button-when = <code>conversationEnd</code> に渡したコンポーネントが、会話の一番下に表示されます。<code>when</code> で、エージェントの待機中だけ表示するようにしています。
plugins-make-install = ビルドして Gasho にインストールする
plugins-make-install-done = <code>built</code> と <code>linked</code> が表示されれば完了です。
plugins-make-install-see = Gasho でセッションを開くと、会話の下にボタンが表示されます。エージェントの作業中と回答待ちの間は表示されません。
plugins-make-install-see-in-browser = ブラウザーで <code>http://127.0.0.1:{ $webPort }</code> を開き、セッションを選ぶと、会話の下にボタンが表示されます。登録コードを求められたら、<a href="/docs/hub-setup/#アプリとマシンを登録する">発行して入力します</a>。エージェントの作業中と回答待ちの間は表示されません。アプリには、まだ表示されません。
plugins-make-more = ボタンを増やす
plugins-make-more-watch = 次のコマンドを実行したままにすると、保存するたびに自動でビルドされます。
plugins-make-more-save = 指示を 1 つ追加して保存すると、開いている画面のボタンが 3 つに増えます。
plugins-make-after = アンインストールするには、<code>gasho-hub plugin remove requests</code> を実行します。
plugins-make-next = マシンのファイルやコマンドも使うプラグインを作る

# The screen beside the steps, as it is before them and after some of them.
plugins-make-screen = Gasho の会話の下に、ボタンが { $count } つ表示されている
plugins-make-screen-none = ボタンはここに表示されます
plugins-make-screen-two = 手順 4 のあと
plugins-make-screen-three = 手順 5 のあと

## Claude に作ってもらう

plugins-make-ask-says = 手順 1 のフォルダーで Claude Code のセッションを始め、下の指示を作りたいものに合わせて書き換えて送ります。
plugins-make-ask-code = 公開中のプラグインのコードを見る

## The plugin itself (components/plugins/make/sample.ts): what is Japanese in the code that the steps show

plugins-make-plugin = いつもの指示
plugins-make-plugin-does = よく使う指示のボタンを会話の下に表示する
# Its buttons. The last one is added in the end.
plugins-make-request-test = テストを実行して
plugins-make-request-changes = 変更点を説明して
plugins-make-request-commit = コミットして
# What stands in the command where the token goes.
plugins-make-token = トークン

## What Claude is asked to make, line by line

plugins-make-wish = Gasho のプラグインを、このフォルダーに作ってください。
plugins-make-wish-does = 作るもの：よく使う指示のボタンを会話の下に表示する。押すと、開いているセッションに指示を送る。エージェントの作業中は表示しない。
plugins-make-wish-buttons = ボタンにする指示：「{ $first }」「{ $second }」「{ $third }」
plugins-make-wish-read = 最初に読む資料：
plugins-make-wish-read-types = node_modules/@gasho/plugin-sdk/lib/index.d.ts （画面に追加できる場所と、使える関数の型定義）
plugins-make-wish-read-docs = https://gasho.app/docs/plugins/ （作り方と、gasho-plugin.json の書き方）
plugins-make-wish-read-code = https://github.com/4rtofl/Gasho.Plugins/tree/main/ok （似た機能を持つプラグインのコード）
plugins-make-wish-manifest = gasho-plugin.json の api には、使った場所と関数に必要なバージョンのうち、最も新しいものを書いてください。permissions には、使う権限だけを書いてください。
plugins-make-wish-install = npx gasho-plugin build が成功したら、gasho-hub plugin add --link dist でインストールしてください。

## The conversation that the buttons are below, in the film and beside the steps

plugins-make-birthday-says = 未来の日付では登録できないようにしました。
# When the answer was there, and how long it took.
plugins-make-done = 完了 { $time } · { $count } 分
plugins-make-testing = テストを実行しています。
plugins-make-tested = 148 件すべて成功しました
plugins-make-tested-says = 追加したのは、未来の日付を拒否するテスト 1 件です。
