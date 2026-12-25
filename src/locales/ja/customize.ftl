# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### カスタマイズ (/customize/): five ways to change Gasho, from the easiest, with the window beside them that shows each.

customize-about = 配色の変更から、プラグインの追加と自作、アプリ本体のコードの書き換えまで、Gasho をカスタマイズする 5 つの方法を、画面の見本を変えながら紹介します。
customize-heading = 配色からアプリ本体まで<br>自分で変えられる
customize-ways = 方法は 5 つあります。下に進むほど、変えられる範囲が広がります。

## The list of the five, under the window. The names are the headings of the sections, too.

customize-list-way = 方法
customize-list-code = 必要なコード
customize-list-where = 使える画面
customize-both = アプリとブラウザー

customize-color = 配色を変える
customize-color-code = JSON ファイル 1 つ
customize-parts = プラグインを追加する
customize-parts-code = なし
# { $inApp }: how many plugins the app shows.
# @until 4rtofl/Gasho.Epic#1678
customize-parts-where = ブラウザー（{ $inApp } 個はアプリも）
customize-rules = プラグインの動作を変える
customize-rules-code = Claude が書き換える短いコード
# @until 4rtofl/Gasho.Epic#1678
customize-rules-where = ブラウザー
customize-own = プラグインを作る
customize-own-code = TypeScript または Rust
# @until 4rtofl/Gasho.Epic#1678
customize-own-where = ブラウザー（Rust ならアプリの一部）
customize-code = 本体のコードを書き換える
customize-code-code = 公開リポジトリのソースコード
customize-code-where = 自分でビルドしたアプリ

## What each section says under its heading

customize-color-says = 配色を JSON ファイルに書くと、アプリとブラウザーの両方に反映されます。
# What the buttons with the names of the themes are for, for screen readers.
customize-color-choices = ベースにする配色
customize-color-how = <code>my-theme/gasho-plugin.json</code> に保存し、Gasho サーバーのマシンで次のコマンドを実行します。
# The names of the choice that is the page's own, and of the theme that the code makes of it.
customize-color-own = カスタム
customize-color-name = 自分の配色
# { $name }: the name of a color in the code, "surface-hover".
customize-color-of = { $name } の色
customize-color-copy-failed = コピーできません
customize-color-before = 使用中のテーマがある場合は、先にアプリの「プラグイン」で無効にします。

# { $count }: the plugins of the catalog.
customize-parts-says = カタログの { $count } 個から選んでインストールすると、再起動せずに画面に追加されます。
customize-parts-before = 先に、Gasho サーバーのマシンで <code>gh auth login</code> を実行しておきます。
# { $these }: customize-parts-all, or the names of those that the app does not show yet.
# @until 4rtofl/Gasho.Epic#1678
customize-parts-browser = { $these }は、今のところ<a href="/faq/#browser">ブラウザーで開いた Gasho</a> でだけ動きます。
customize-parts-all = 見本に出ている { $count } つ
# Over the switches, where the other ways have the name of a file and what is written in it (-note).
customize-parts-file = カタログ
customize-parts-note = コード不要
customize-parts-pulls = Issue と PR をセッションの隣のタブに表示
customize-parts-shell = 会話の横にターミナルを表示
customize-parts-next = 次に送る指示の候補を回答の下に表示
customize-parts-board = worktree と PR を、次に誰が動くかで列に分けて表示
customize-parts-link = プラグインの一覧を見る

customize-rules-says = カンバンのプラグインでは、カードをどの列に置くかを、Claude に指示して変えられます。
customize-rules-choices = Claude への指示
customize-rules-note = Claude が書き換え
# What the window shows by itself: the board before any request, and after each.
customize-rules-none = 変更前
customize-rules-failed = CI が失敗した PR
customize-rules-failed-answer = CI が失敗した PR を「自分の番」に置くようにしました。
customize-rules-draft = Draft の PR
customize-rules-draft-answer = Draft の PR を「自分の番」に置くようにしました。
# Why a card is in its column, on the card and in the code. The first is in the words of the plugin's own example.
customize-rules-failed-why = CI が落ちた
customize-rules-draft-why = PR が Draft
customize-rules-pull = PR を作成済み
customize-rules-link = カンバンのプラグインを見る

customize-own-says = React と TypeScript で書くと、保存するたびに表示が更新されます。
customize-own-note = 画面部分
# What is written on the button. The visitor can change it: up to 8 letters. The other two show in turn by themselves.
customize-own-label = 変更
customize-own-label-diff = 差分
customize-own-label-review = レビュー
customize-own-label-name = ボタンの名前
customize-own-link = プラグインの作り方を見る
# @until 4rtofl/Gasho.Epic#1678
customize-own-only = TypeScript はブラウザーのみ

customize-code-says = 作業中を示すオレンジ色など、プラグインでは変えられない部分も変えられます。
# Over the code, and what the input for the color is for.
customize-code-note = 作業中の色
customize-code-pink = ピンク
customize-code-blue = 青
customize-code-purple = 紫
customize-code-link = リポジトリの一覧を見る

customize-beta = Beta
customize-browser-only = ブラウザーのみ

## The window

customize-window = Gasho の画面の見本。最初は、元の画面と、配色を変えてタブ・ボタン・パネルを追加した画面を左右に半分ずつ表示する。その後は、読んでいる説明に合わせて、配色・プラグイン・カンバンの配置・ボタンの名前・作業中の色が変わる
customize-window-before = 元の画面
customize-window-after = カスタマイズ後の画面
customize-window-split = 元の画面とカスタマイズ後の画面の境界
# { $percent }: how much of the window is still as before.
customize-window-split-at = 元の画面が { $percent }%
# By itself, it shows halves of both, then the one, and then customize-window-before.
customize-window-halves = 半分ずつ比べる
customize-window-changed = カスタマイズ後

# The session in it. The board in it says what the board of the top page does (home.ftl and window.ftl).
customize-app-ask = パスワードを間違えるとクラッシュするのを修正して、PR を作って
customize-app-took = { $minutes } 分 { $seconds } 秒
customize-app-cause = パスワードを間違えると、LoginForm が undefined を参照してクラッシュしていました。
customize-app-fix-shows = undefined の場合はエラーメッセージを表示
customize-app-fix-tests = 同じ入力のテストを 2 件追加
customize-app-changes = 未コミットの変更

## The end

customize-back = いつでも元に戻せる
customize-back-says = 配色とプラグインは「プラグイン」の画面で無効にし、本体は配布版をインストールし直します。
