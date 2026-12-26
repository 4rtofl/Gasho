# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### カスタマイズ (/customize/): four ways to change Gasho, from the easiest, with the window beside them that shows each.

customize-about = 配色の変更から、プラグインの追加と自作、アプリ本体のコードの書き換えまで、Gasho をカスタマイズする 4 つの方法を、画面の見本を変えながら紹介します。
customize-heading = 配色からアプリ本体まで<br>自分で変えられる
# Over the list of the four, each with its number.
customize-ways = 4 つの方法を、簡単な順に紹介します。

## The four: their names in the list and over the sections, and what each section says under it.

customize-color = 配色を変える
customize-color-says = 「{ $appSettings }」でテーマを選ぶと、画面全体の色がすぐに変わります。
customize-parts = プラグインを追加する
# { $count }: the plugins of the catalog.
customize-parts-says = カタログの { $count } 個から選んでインストールすると、再起動せずに画面に追加されます。
customize-parts-link = プラグインの一覧を見る
customize-own = プラグインを作る
customize-own-says = React と TypeScript で書くと、保存するたびに表示が更新されます。
customize-own-link = プラグインの作り方を見る
customize-code = 本体のコードを書き換える
customize-code-says = 作業中を示すオレンジ色など、プラグインでは変えられない部分も変えられます。
customize-code-link = リポジトリの一覧を見る

# A mark, next to those for "works in the app" and "not in the app yet": some of the plugins work in the app.
# @until 4rtofl/Gasho.Epic#1678
customize-parts-some = 一部アプリ対応

## What changes the window, under it: at the top of each box, where that is in the app, and on the right, what it takes.

customize-no-code = コード不要

# Where the app has its themes: the names of the screen, of the page in it and of the card.
customize-color-place = 設定 › 表示 › テーマ
# The three buttons with a picture of a theme, for screen readers.
customize-color-choices = テーマ
# The app's own theme, as the app calls it.
customize-color-standard = Gasho（標準）

customize-parts-file = カタログ
customize-parts-pulls = Issue と PR をセッションの隣のタブに表示
customize-parts-shell = 会話の横にターミナルを表示
customize-parts-board = worktree と PR を、次に誰が動くかで列に分けて表示

# What is written on the button. The visitor can change it: up to 8 letters. The other two show in turn by themselves.
customize-own-label = 変更
customize-own-label-diff = 差分
customize-own-label-review = レビュー
customize-own-label-name = ボタンの名前

# What the input for the color is for, and the three that show in turn by themselves.
customize-code-color = 作業中の色
customize-code-pink = ピンク
customize-code-blue = 青
customize-code-purple = 紫

## The window

customize-window = Gasho の画面の見本。最初は、元の画面とカスタマイズ後の画面を、左右に半分ずつ表示する。変わった場所には、4 つの方法の番号が付いている。その後は、読んでいる説明に合わせて、配色・プラグイン・ボタンの名前・作業中の色が変わる
customize-window-before = 元の画面
customize-window-split = 元の画面とカスタマイズ後の画面の境界
# { $percent }: how much of the window is still as before.
customize-window-split-at = 元の画面が { $percent }%
# By itself, it shows halves of both, then the one, and then customize-window-before.
customize-window-halves = 半分ずつ比べる
customize-window-changed = カスタマイズ後

# The session in it. Its answer is the one on the top page (home.ftl).
customize-app-ask = パスワードを間違えるとクラッシュするのを修正して、PR を作って
customize-app-took = { $minutes } 分 { $seconds } 秒
customize-app-changes = 未コミットの変更

## The end

customize-back = いつでも元に戻せます。
customize-back-says = 配色は「{ $appSettings }」で選び直し、プラグインは「{ $appPlugins }」で無効にします。本体は配布版をインストールし直します。
