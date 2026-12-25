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
