<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Gasho

Gasho の公式サイト（ https://gasho.app ）のリポジトリです。

- アプリやサーバーのコードと Issue は、[Gasho.Epic](https://github.com/4rtofl/Gasho.Epic) にあります
- リポジトリを分割する前（2026 年 11 月から 12 月）の Issue と PR は、[Gasho.Legacy](https://github.com/4rtofl/Gasho.Legacy) にあります。`4rtofl/Gasho#123` のように書かれた古い番号は、Gasho.Legacy の番号です

## ローカルでの開発

Node.js 24 以上が必要です。

```sh
npm install
npm run dev           # http://localhost:4321 で開く。保存すると表示が更新される
npm run build         # dist/ に出力する
npm run check         # 書式（Biome）と型を検査する
npm run compare       # サイトの値・ボタンの名前・メッセージを、公開中の Gasho のコードやファイルと比べ、Issue が閉じた文を表示する
npm run steps         # クイックスタートのコマンドと、CI が確かめる表示の一覧を出す。コマンドは実行しない
npm run translations  # 訳のない文・Docs・Change log と、日本語が変わった訳の数を、言語ごとに表示する
npm run widths        # dist/ のページを Chrome で開き、枠からはみ出した文を表示する
```

ビルド時に、フッターに表示する作者のアイコンと、日本語のフォント（Noto Sans JP）を GitHub から取得します。フォントは `node_modules/.cache/` に保存し、次回以降のビルドで再利用します。

## 編集するファイル

[Astro](https://astro.build/) で静的な HTML を生成しています。

| 編集する内容                              | ファイル                                                                                                                                                                                                           |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| トップページ                              | `src/pages/[...lang]/index.astro` と、図の `src/components/home/`                                                                                                                                                  |
| Gasho 本体から来る値                      | `src/facts.ts`。有効期限・上限・ポート・ファイルサイズなどと、その参照元。ページと図はここから読む                                                                                                                 |
| インストールのコマンド                    | `src/install.ts`                                                                                                                                                                                                   |
| トップページの 6 つの項目                 | 名前は `home.ftl` の `home-dial-`、線の順番は `src/components/home/topics.ts`。同じ名前をセクションの見出しにも入れる（ないとビルドが失敗する）。並べ替える場合は、`index.astro` のセクションの順番も合わせる      |
| トップページの動画に表示するアプリの画面  | `src/components/window/`。動作の順番と時間は `scenes.ts`                                                                                                                                                           |
| 図に表示するアプリのサイドバーと入力欄    | `src/components/window/` の `Sidebar.astro`・`List.astro`・`Prompt.astro`・`Asks.astro`。サイドバーの項目は `menu.ts`。すべての図で共通                                                                            |
| その他のページ                            | `src/pages/[...lang]/<ページ名>.astro` と、図の `src/components/<ページ名>/`（`how-it-works` の図は `how/`）。文は `src/locales/ja/<ページ名>.ftl`                                                                 |
| 図に表示する架空の worktree・PR・マシン   | `src/components/home/sample.ts`。すべての図で共通                                                                                                                                                                  |
| よくある質問                              | `src/locales/ja/faq.ftl`。書き方は「[サイトの文を編集する](#サイトの文を編集する)」を参照。質問の順番は `src/components/faq/questions.ts`                                                                          |
| Docs                                      | `docs/`（日本語）と `docs/en/`（英語）。書き方は「[Docs を編集する](#docs-を編集する)」を参照                                                                                                                      |
| エージェント向けの一覧                    | `src/pages/[...lang]/llms.txt.ts`。Docs の一覧は `docs/` から生成し、Markdown も `/docs/<ファイル名>.md` と `/en/docs/<ファイル名>.md` で配信する                                                                  |
| 検索で見つからない語                      | `src/components/docs/search.ts` の `also` に言い換えを追加する                                                                                                                                                     |
| Change log                                | `src/data/changelog.yaml`、英語の文は `src/locales/en/changelog.yaml`。書き方は「[Change log にバージョンを追加する](#change-log-にバージョンを追加する)」を参照                                                   |
| プラグインの一覧と個別ページ              | 文は `src/locales/ja/plugins.ftl` と `plugins-<ID>.ftl`、許可と対応状況は `src/components/plugins/catalog.ts`、図は同じフォルダーにあるプラグインごとのフォルダー。使い方と設定は `docs/published-plugins.md`      |
| アプリに対応したプラグイン                | `catalog.ts` の `inApp`。「[対応状況が変わったら](#対応状況が変わったら)」を参照                                                                                                                                   |
| プラグインを作る手順のコード              | `samples/requests/`。`/plugins/make/` と `docs/plugins.md` は、このファイルを読んで表示する。変更すると、CI がビルドして確かめる。日本語の文は `plugins-make.ftl` と同じにする（違うとビルドが失敗する）           |
| ヘッダーとフッターのメニューの名前        | `src/locales/ja/pages.ftl`。ページを追加した場合は、`src/components/site.ts`・`SiteMenu.astro`・`SiteFooter.astro` と、`src/data/published.txt` にも追加する                                                       |
| 言語の一覧と訳                            | `src/locales/languages.json` と `src/locales/<言語>/`。書き方は「[訳を足す・直す](#訳を足す直す)」を参照                                                                                                           |
| 配色（Dark と Light）・文字サイズ・ボタン | `src/styles/global.css`                                                                                                                                                                                            |
| 図に表示するアプリの画面の配色            | `src/styles/app.css`。名前と値はアプリのテーマに合わせる。ほかのテーマの色は `src/components/window/themes.ts`                                                                                                     |
| リンクを共有したときの画像                | `src/og/pages.ts`。ページのタイトルを変更したら、このファイルのタイトルも変更する。プラグインを追加した場合は `plugins.ts` にも絵を追加する（ないとビルドが失敗する）。Docs の画像は、タイトルと見出しから生成する |
| サイトのアイコン                          | `public/icon.svg`。左手と右手を別のグループに分けている。iPhone のホーム画面用の PNG は、ビルド時に `src/pages/apple-touch-icon.png.ts` がこのファイルから生成する                                                 |
| 作者の名前とアイコン                      | `src/authors.ts`。フッターと Change log に表示する                                                                                                                                                                 |
| 🙏 Gasho のページ                         | `src/pages/gasho.astro`・`src/gasho/`。以前の公開先から書式を変えずに移行したため、Biome の対象外にしている                                                                                                        |

アプリの画面は、スクリーンショットではなく HTML で描いています。Gasho の画面が変わった場合は、サイトの図も更新してください。

### 動く図を作るとき

動く図は、場面を順に見せて、最後まで進んだら最初に戻ります。どの図にも `src/components/film/Controls.astro` を付けて、今の場面・進み具合・「停止」と「再生」のボタンを表示します。

- 場面の切り替えは `src/components/film/loop.ts` の `loop()` に任せる。CSS のアニメーションだけで動く図は、`src/components/home/Timeline.astro` で囲む
- 選択肢がある図は、`<Controls>` の中に選択肢を入れる。選択肢の 1 つずつに進み具合の線が付き、「停止」が同じ段に並ぶ。ラジオボタンは `src/components/film/Choice.astro` を使う
- 読む人がボタンを押して進める図（`/start/`）は、`<Controls quiet>` を使う。「自動で進むのを止める」の小さいボタンだけになるので、場面ごとの線（`data-film-scene`）は図の中に置く
- 選択肢がある図は、押された場面から続ける（`pick()`）。文字や数を入力する図は、入力している間は自動で切り替えない（`hold()`）
- プラグインの詳細ページの図は、変わる所に `src/components/plugins/kit/Mark.astro` で名前と枠を付ける。付けた図は、始めに結果の画面を 3 秒表示してから、最初の場面に進む
- 場面が替わっても図の高さを変えない。文の長さが違う場合は `src/components/film/reserve.ts` で一番高い場面にそろえる
- JavaScript が動作しない環境でも、静止した状態で内容が伝わるようにする
- アニメーションの CSS は、`prefers-reduced-motion` ではなく `[data-on]` を条件にする。図は「視差効果を減らす」を設定していても自動で動く。「停止」を押すと、すべてのページの図が止まり、次に開いたときも止まったままになる（`src/components/film/motion.ts`）

画面に図が 2 つ以上ある場合は、一番よく見えている 1 つだけが動きます（`src/components/film/turn.ts`）。

### 文が枠に収まるかを確かめるとき

`npm run widths` は、公開しているすべての言語とページを、幅 320 px から 1920 px までの 10 の幅で開き、次の問題を、言語・ページ・幅・場所とともに表示します。CI でも、書き出しのあとに実行します。1 件でもあると失敗します。

- 枠（ボタン・札・表のマス・図の中の部品）より広い文と高い文、途中で切れて読めない文、ほかの文と重なった文
- ページ全体の横へのはみ出し、JavaScript のエラー、400 以上の応答

先に `npm run build` を実行します。`npm run widths en /customize/ 390` のように、言語・ページ・幅で絞れます。Chrome がいつもの場所にない場合は、環境変数 `CHROME` に実行ファイルのパスを設定します。

- 図は、どの場面も終わりの状態で調べる。幅は 320・390・861・1280 px の 4 つで、幅を指定した場合は、その幅になる
- わざと切って見せている部品には、切っている要素（`overflow` を付けた要素）に、切る側と理由を `data-cut="end below: the board goes on"` のように書く。側は `start`・`end`・`above`・`below` と、4 つすべての `all`。理由は英語で書く

### インストールの手順を確かめるとき

GitHub Actions の「Steps」は、クイックスタート（`docs/getting-started.md`）のコマンドを公開中のインストーラーで上から順に実行し、手順の文のとおりに表示されるかを、Linux と Mac で見ます。実行するのは、手順か検査を変えた PR、毎週月曜、手動の 3 つです。手順 6 は、Mac のアプリが開くことだけを見ます。

失敗したら、ログの最後のコマンドと、その下の表示を見ます。

- **`✗` の付いた文がある**：Gasho の表示が変わっている。`docs/getting-started.md` を直し、`npm run build` が表示する英語の Docs とダウンロードのページの文も直す
- **コマンドが途中で止まっている**：インストーラーの不具合か、ダウンロードの失敗。もう一度実行しても止まる場合は、[Gasho.Epic](https://github.com/4rtofl/Gasho.Epic) に Issue を立てる
- **「読み取れません」と表示される**：手順の文の書き方が変わっている。`src/steps.ts` の `sayings` に、その書き方を足す

### ビルド時の処理

`astro.config.ts` から次の処理を呼び出し、生成した HTML を加工しています。文章を編集するときに、改行位置やフォントを意識する必要はありません。

- `src/locales.ts`：`src/locales/` の識別子が、ない・使われていない・重なっている場合に、直すファイルと行を表示し、ビルドを失敗させる。公開している言語では、訳のない文と、日本語が変わったあとに直していない訳も調べる
- `src/docs.ts`：Docs の見出しへのリンクを、その言語の Docs の見出しに変える。訳した Docs の見出しの数と順番は、`src/locales.ts` が日本語と比べる
- `src/sentences.ts`：日本語の Docs の文が `src/facts.ts`・`src/install.ts`・`catalog.ts` の値と違う場合に、直すファイルと行を表示し、ビルドを失敗させる
- `src/phrases.ts`：日本語のページで、見出しと `data-phrases` を付けた要素を、文節で改行する。数字と単位の間では改行しない
- `src/cloudflare.ts`：`public/_redirects` の転送と、見つからないページ（404）を、ほかの言語にも用意する
- `src/links.ts`：リンク切れと、転送先のない `public/_redirects` を検出し、ビルドを失敗させる。公開したことのあるページは `src/data/published.txt` に残し、なくなったページの転送が `public/_redirects` にない場合も失敗させる。検索結果に表示する説明文（`<meta name="description">`）が、日本語で 120 字、ほかの言語で 160 文字を超えた場合も、ページと文字数を表示して失敗させる
- `src/parts.ts`：エラーが表示されないまま図や見た目が壊れる、次の書き方を検出し、直すファイルを表示して、ビルドを失敗させる
  - ほかのコンポーネントの要素に当たる CSS と、どの要素にも当たらない CSS（`src/selectors.ts` が、生成した HTML と照らし合わせる）
  - 動く図の場面（`press` と `look`）が指す `data-spot` が、図の中にない
  - 同じページに、中身の違う `@keyframes` や、同じ `id`・選択肢の `name` が 2 つある
- `src/sections.ts`：各ページのセクションを、その言語の Docs の検索対象に追加する
- `src/finds.ts`：Docs とトラブルシューティングの検索で、よく使われる日本語と英語の語の結果が 2 件目までに出ない場合に、語と結果を表示し、ビルドを失敗させる
- `src/fonts.ts`：使用する文字だけを含むフォントを生成し、ページごとに埋め込む。日本語のフォントは、日本語のページにだけ入れる。太さは 400 から 700 まで使える。`npm run dev` では、npm のフォントをそのまま使う

### コンポーネントを使うとき

- 1 つのテーマを紹介するページは、`<div class="wrap sections">` の中に、`src/components/PageHead.astro`（見出しと 1 文）・`<section>`・`src/components/PageEnd.astro`（最後のボタン）の順に置く。余白と文字の大きさは、`src/styles/global.css` の `.sections` とこの 2 つで決まり、ページには書かない
- セクションの見出し・説明の 1 文・リンクには `src/components/SectionHead.astro` を使う。説明は、見出しと図を見ても分からないことだけを書く
- 文の中のリンクには、リンクを囲む要素に `class="text-links"` を付けて、下線を引く。読み上げソフトだけに伝える文には `class="visually-hidden"` を付ける
- コマンドを載せるページには `src/components/Copy.astro` を置く。すべての `pre` にコピーボタンが付く
- ほかのコンポーネントの要素を `:global()` で選ぶときは、`.card :global(b)` のように、自分のクラスから書く。どのコンポーネントにも当てる CSS は、`<style is:global>` か `src/styles/global.css` に書く
- 画面に固定する要素（`position: sticky`）は、`top` に `var(--over, 0px)` を加える。上にスクロールしたときに表示されるヘッダー（`src/components/header.ts`）と重ならなくなる

## Gasho の新しいバージョンが公開されたら

1. `src/data/changelog.yaml` に変更内容を追加する
2. `npm run compare` を実行する。各リポジトリの公開中の最新バージョンとプラグインのカタログを読み、サイトと違う値を参照元と一緒に、Gasho のコードにないボタンの名前とメッセージを書いてある場所と一緒に表示する
   - 「違う値」は、`src/facts.ts` か `src/components/plugins/catalog.ts` を直す
   - 「読めなかった値」は、参照元の定数の名前や場所が変わっている。`src/facts.ts` の `@from` を直して、もう一度実行する
   - 「本体にない言葉とメッセージ」は、アプリの表示が変わっている。`src/locales/ja/app.ftl` か `docs/` を、今の表示に合わせて直す。macOS の画面の名前や指示の例のように、Gasho の表示ではない言葉は、`src/wording.ts` の `others` に、理由ごとに分けて追加する
   - 「Issue が閉じたので、見直す文」は、`src/locales/ja/` の文を今の Gasho に合わせて直し、上の行の `@until` を消す。準備中のプラグインの Issue の場合は、「[対応状況が変わったら](#対応状況が変わったら)」を参照
3. `npm run build` を実行する。Docs に前の値が残っていると、直すファイルと行が表示される
4. 画面の文言や動作が変わった場合は、「[手動で更新する数値](#手動で更新する数値)」の表と、Docs の「アプリの基本操作」「トラブルシューティング」を見直す
5. 日本語を直した文と Docs は、英語も直す。直していない訳は `npm run check` が表示する

GitHub への問い合わせの回数が上限に達した場合は、`GH_TOKEN=$(gh auth token) npm run compare` で実行します。

`npm run compare` が Gasho のコードから探すのは、次の言葉です。文の途中の `…` と `<…>` には、どんな文字が入っていても構いません。

- `src/locales/ja/app.ftl` の文。図に出るアプリの表示は、すべてここに書く
- `docs/` の日本語のページで「」に入れた、ボタン・画面・設定の名前
- `docs/troubleshooting.md` で「」に入れたメッセージと、表の左の列か「と表示」の前に `` ` `` で囲んで書いた表示、「理由」の列の文

GitHub Actions の「Compare」は、`npm run compare` と `npm run unlisted` を、毎週月曜に実行します。手動でも実行できます。違いがあると失敗し、違う箇所の一覧を実行結果のページ（Summary）に表示します。Gasho が公開されるたびに関係のない PR が失敗しないように、PR では実行しません。

### 対応状況が変わったら

次の 3 つは、1 か所を変更すると、ページの文が切り替わるか、直す箇所を `npm run check` と `npm run build` が表示します。

| 変わること                                                                                                                         | 変更する箇所                                                                | 残りの箇所                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 準備中のプラグインがアプリで使えるようになる                                                                                       | `src/components/plugins/catalog.ts` の `issue` を消し、`inApp: true` を書く | ページの文は自動で切り替わる。`docs/plugins.md` と `docs/published-plugins.md` はビルドが表示する |
| インストーラーを開いたパソコンにもインストールできる（[4rtofl/Gasho.Epic#1190](https://github.com/4rtofl/Gasho.Epic/issues/1190)） | `src/install.ts` の `alone` から、不要になったコマンドを外す                | `download.astro` は型の検査、`docs/getting-started.md` はビルドが表示する                         |
| 正式版の Gasho が配布される（[4rtofl/Gasho.Epic#1022](https://github.com/4rtofl/Gasho.Epic/issues/1022)）                          | `src/facts.ts` の `editionName` と `downloads`、`edition.ftl` の文          | ページの文は自動で切り替わる。`docs/` はビルドが表示する                                          |

## サイトの文を編集する

サイトの文は、`src/locales/ja/` の `.ftl` ファイル（[Fluent](https://projectfluent.org/)）に、ページごとに分け、識別子を付けて記述します。コードに日本語の文を直接書くと、`npm run check` と `npm run build` が、そのファイルと行を表示して止まります。

```ftl
# @until 4rtofl/Gasho.Epic#1565
faq-os-answer = アプリは Mac・Windows・Linux で使えます。…
download-hub-done = <code>it answers on port { $hubPort }</code> と表示されれば完了です。
```

- **直す**：`=` の右側を書き換えます。文の途中では改行しません
- **足す**：`識別子 = 文` の行を追加し、コードから `text("識別子")` で読みます。リンクなどのタグがある文は `html("識別子")` で読み、`set:html` に渡します
- **読む場所**：`text()` と `html()` は、表示しているページの言語の文を返します。`.ts` ファイルでは、一番外側ではなく関数の中で呼びます。一番外側で呼ぶと、ビルドが失敗します
- **識別子**：ファイルの名前で始め、文の中身が分かる名前にします。コードには省略せずに書きます。`faq-${id}` のように組み立てると、使われていない文として扱われます
- **値**：`{ $hubPort }` のように書くと、`src/facts.ts` の値が入ります。`edition.ftl` の文は `{ $editionLater }` のように書きます。アプリで押すボタンや画面の名前は `{ $appRegister }` のように書き（`src/texts.ts` の `pressed`）、日本語のほかのページでは「Register (登録する)」のように、画面に出ている日本語も付きます。ほかの値は、`text("識別子", { count: 3 })` のように渡し、`{ $count }` と書きます
- **変わる予定の文**：すぐ上の行に `# @until 4rtofl/Gasho.Epic#1565` のように Issue の番号を書きます。その Issue が閉じると、`npm run compare` が識別子・今の文・Issue のタイトルを表示します

`html()` で読んだ文の中のタグには、コンポーネントの `<style>` が当たりません。リンクの下線は、文を囲む要素に `class="text-links"` を付けると引かれます。ほかの見た目は、`.question :global(strong)` のように書きます。

### 訳を足す・直す

日本語のページは `/customize/`、英語のページは `/en/customize/` のように、`src/pages/[...lang]/` の 1 つのファイルから、公開している言語の数だけページを生成します。`/gasho/` は日本語だけです。ほかの言語のページから日本語だけのページへリンクすると、リンクに「(Japanese)」のように言語の名前が付きます。Docs と Change log の訳は、`.ftl` とは別のファイルに書きます（「[Docs の訳](#docs-の訳)」と「[Change log の訳](#change-log-の訳)」を参照）。

1. [用語集](src/locales/glossary.md)と、その言語の `src/locales/<言語>/glossary.md` があれば、両方を読みます
2. `src/locales/<言語>/` に、`src/locales/ja/` と同じファイル名・同じ識別子で訳を書きます。フォルダーの名前は `src/locales/languages.json` の `id` です。`npm run translations en` で、英語の訳のない文がすべて表示されます
3. `npm run translations` を実行します。どの日本語から訳したかを `src/locales/<言語>/translated-from.txt` に書き込むので、一緒にコミットします
4. `LANGUAGES=en npm run dev` か `LANGUAGES=en npm run build` で、公開していない言語のページを表示します。訳のない文は日本語で表示されます。`LANGUAGES=all` にすると、訳のあるすべての言語を表示します
5. すべての文を訳したら、`languages.json` の `published` を `true` にします。ヘッダーの言語の一覧（`src/components/LanguageMenu.astro`）と、ほかの言語のページを開いた人への案内（`LanguageOffer.astro`。文は `language.ftl`）に、その言語が表示されます

- **日本語の文を変えたとき**：公開しているすべての言語の訳も直します。直すまで、`npm run check` と `npm run build` が、言語・識別子・日本語の文を表示して止まります。誤字の修正のように、訳がそのまま合う場合は、`npm run translations -- --still-fits 識別子` を実行します
- **リンク**：サイトの中のページへのリンクは、日本語と同じ `/customize/` のまま書きます。その言語のページのアドレスに、自動で変わります。ほかのサイトへのリンクは、その言語のページがあれば、そのアドレスに変えます
- **言語を足す**：`languages.json` に、`id`・その言語での名前・日本語と英語の名前・文字の向きを追加します。Geist に文字がない言語は、使う OS のフォントを `fonts` に順番に書きます。その言語では、リンクを共有したときの画像が英語になります

## Docs を編集する

`docs/` の Markdown を編集します。GitHub 上でも、リンクと表をそのまま利用できます。

- 1 行目の `#` の見出しがページのタイトル、その次の段落が、一覧と検索結果に表示する説明になります。段落が 120 字（英語は 160 文字）を超える場合は、検索結果に表示する説明を、段落の下に `<!-- description: 短い説明文 -->` と書きます
- ほかのページへのリンクは `[アプリの基本操作](usage.md#見出し)` のように書きます。リンク切れがあると、ビルドが失敗します
- ページを追加したら、`src/components/docs/pages.ts` にも追加します
- 「アプリの基本操作」では、最初に読む節を `##`、必要になったときに調べる節を最後の `##` の中の `###` に書きます。ページの目次も、この 2 つに分かれます
- `<!-- picture: screen -->` のように書いた箇所に、`src/components/docs/` の図（`Screen.astro`・`Answers.astro`・`Trouble.astro` など）が表示されます。GitHub では表示されないため、図がなくても読める文章にします
- 文の中にアプリのボタンのアイコンを出す箇所には、`<!-- icon: folder-plus -->` と書きます。使えるアイコンは `src/components/docs/Html.astro` に追加します。これも、アイコンがなくても読める文章にします
- `<!-- sample: src/lib.rs -->` と書いた箇所に、`samples/requests/` のファイルの中身が表示されます。GitHub では表示されないため、ファイルへのリンクも書きます
- クイックスタートの手順の番号と名前は、ダウンロードのページと同じにします。違う場合は、ビルドが失敗します（`src/sentences.ts`）
- コードは 1 行 70 文字以内にします。コマンドの説明は、行の右側ではなく上の行に `#` で書きます。スマートフォンの幅では、右側の説明が次の行に折り返されるためです

### Docs の訳

英語の Docs は `docs/en/` に、日本語と同じファイル名で書きます。言語を足すときも、`docs/<言語>/` を作ります。

- **訳を足す**：見出しの数・深さ・順番を、日本語と同じにします。ページや `.ftl` にある `/docs/usage/#更新する` のようなリンクが、同じ順番の見出しに自動でつながるためです。書いたら `npm run translations` を実行し、`translated-from.txt` も一緒にコミットします
- **訳のないページ**：ほかの言語のページからは、「(Japanese)」の印を付けて日本語のページにリンクします。公開は止まらないので、訳は後から追加できます
- **日本語の Docs を変えたとき**：訳のあるページは、訳も同じ PR で直します。直すまで、`npm run check` と `npm run build` が、ファイルと節の名前を表示して止まります。訳がそのまま合う場合は、`npm run translations -- --still-fits 'docs/usage.md#更新する'` を実行します
- **リンク**：訳した Docs の中では、`[Using the app](usage.md#update)` のように、その言語の見出しを書きます。訳のないページへのリンクは `../usage.md#更新する` と書きます。サイトのページへのリンクは `https://gasho.app/en/plugins/` のように、言語を入れて書きます
- **アプリの画面の名前**：アプリの画面は日本語なので、`“Register (登録する)”` のように、英語の後に画面の文字を添えます。エラーのメッセージの見出しは、`「…」 (英語の意味)` と書きます

## Change log にバージョンを追加する

`src/data/changelog.yaml` に、系列（x.y）ごとに記述します。x.y.1 以降のリリースに含まれる変更も、同じ系列にまとめます。表示する順番は、バージョン番号から自動で決まります。

公開済みのリリースのうち、Change log にない変更は、次のコマンドで一覧にします。GitHub CLI（`gh`）でログインしておくか、`GH_TOKEN` にトークンを設定してください。

```sh
npm run unlisted        # 1.129 以降のリリースを調べる
npm run unlisted 1.120  # 調べ始めるバージョンを指定する
```

```yaml
v1.122:
  date: 2026-12-22 # 系列の最初のリリース日（日本時間）
  summary: Gasho サーバーで動くプラグインに対応 # 一覧に表示する文。34 文字まで
  major: true # 対応するエージェントや環境が増えたバージョンだけに付ける。一覧で大きく表示される
  added:
    - text: アプリの会話やサイドバーを、Tab キーと Enter キーで操作できるようになりました。
      in: [アプリ] # 変更の対象
      by: [yu1sh] # PR の作成者
      refs: [1236] # Gasho.Epic の Issue 番号。PR は GPUI#25 のように書く（Gasho.GPUI の #25）
  fixed:
    - text: 応答を待つ間に接続が切れると、入力した文が消える問題を修正しました。
      in: [アプリ]
      by: [yu1sh]
      refs: [1235]
  internal: # 開発環境の変更。件数と作成者だけを表示する
    by: [4rna-y]
    refs: [1211]
```

- `summary` は、「〜できるように」「〜を追加」「〜を修正」のように、何が変わったかを普段の言葉で書きます
- 追加と改善は `added`、修正は `fixed` に書きます
- Gasho Canary だけに含まれる変更は、`in` を `Gasho Canary` にします
- `npm run unlisted` は、そのバージョン以降の `refs` に親の Issue か PR の番号がある変更を、記載済みとして扱います。利用者に見える変化がない変更は、`internal` の `refs` に番号を書くと、次から表示されません
- 使用できる値と文字数は `src/content.config.ts` で定義しています。合わない場合は、ビルドが失敗します

### Change log の訳

バージョン・日付・作成者・Issue の番号は `src/data/changelog.yaml` だけに書き、英語の文は `src/locales/en/changelog.yaml` に書きます。日本語の文をそのまま左に、訳を右に書きます。

```yaml
summaries: # 一覧に表示する文。64 文字まで
  アプリ内で更新できるように: Update from inside the app
changes: # added と fixed の text
  応答を待つ間に接続が切れると、入力した文が消える問題を修正しました。: Fixed your text being lost when the connection dropped while waiting for a response.
```

訳のない文は、英語のページに「(Japanese)」の印を付けて日本語で表示します。公開は止まりません。`npm run translations en` で、訳のない文と、日本語が変わって使われなくなった訳を表示します。

### Change log の自動更新

GitHub Actions の「Changelog」（`.github/workflows/changelog.yml`）が、毎時と手動実行（`workflow_dispatch`）で `npm run unlisted` を確認し、未記載の変更があるときだけ `npm run changelog:update` で `src/data/changelog.yaml` と `src/locales/en/changelog.yaml` を更新します。生成後に `reuse lint`・`npm run check`・`npm run build`・`npm run unlisted` がすべて通った場合のみ、`main` に commit して push します。

手元で確認する場合は `npm run changelog:update -- --dry-run`（ファイルを書き換えずに生成結果を表示）や `--from <version>` を指定できます。

リポジトリの Settings で次の Secret・Variable を設定します。

| 種類     | 名前                           | 説明                                                                     |
| -------- | ------------------------------ | ------------------------------------------------------------------------ |
| Secret   | `CHANGELOG_ANTHROPIC_API_KEY`  | Claude Messages API のキー。未設定時は `CHUSAI_ANTHROPIC_API_KEY` を使用 |
| Variable | `CHANGELOG_ANTHROPIC_BASE_URL` | API の接続先。既定は `https://si.sigw.4rtofl.org/anthropic`              |
| Variable | `CHANGELOG_MODEL`              | 使用するモデル。既定は `claude-sonnet-5-6`                               |

`CHANGELOG_ANTHROPIC_API_KEY` と `CHUSAI_ANTHROPIC_API_KEY` がどちらも未設定の場合、定期実行では notice を出して終了し、手動実行ではエラーで停止します。

## デプロイ

[Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) で公開しています。設定は `wrangler.jsonc`・`public/_headers`・`public/_redirects` にあります。

- main にマージすると、Cloudflare がビルドとデプロイを行います（[Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)）
- ページをなくした場合や URL を変えた場合は、前の URL からの転送を `public/_redirects` に追加します
- PR ごとに、ブランチの確認用 URL が発行されます。URL は、Cloudflare が PR にコメントします
- `gasho.app` への割り当ては、`wrangler.jsonc` の `routes` で設定しています。DNS のレコードと証明書は、デプロイ時に Cloudflare が作成します

### 初回のセットアップ

`gasho.app` を管理している Cloudflare のアカウントで行います。

1. [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages) で「Create application」→「GitHub」と進み、`4rtofl/Gasho` を選択する。一覧に表示されない場合は、組織 4rtofl の owner が、GitHub App「[Cloudflare Workers and Pages](https://github.com/apps/cloudflare-workers-and-pages)」にこのリポジトリへのアクセスを許可する
2. 名前を `gasho-site`、Build command を `npm run build` に設定する。Deploy command（`npx wrangler deploy`）と Preview command（`npx wrangler preview`）は、初期値のままにする
3. 「Save and Deploy」を押す
4. 「Settings」→「Build」→「Branch control」で、「Enable Preview Builds」が有効になっていることを確認する。無効の場合、PR ごとの確認用 URL は発行されない

## 手動で更新する数値

次の数値と説明は、`npm run compare` では比べられません。参照元が変わったときに手動で更新します。

| 数値・説明                                                  | 記載箇所                                                     | 参照元                                                                                 |
| ----------------------------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| サイドバーの再描画の時間 3.8 ms・選択行の移動の時間 1.26 ms | `docs/spec.md`                                               | [4rtofl/Gasho.GPUI#329](https://github.com/4rtofl/Gasho.GPUI/pull/329) の計測結果      |
| 対応 OS の条件（glibc と Ubuntu のバージョンを除く）        | `download.astro`・`docs/getting-started.md`                  | Gasho.GPUI の README の「リリース」と、Gasho.Senju の README                           |
| 画面操作の対応 OS                                           | `docs/screen.md`                                             | Gasho.Senju の README                                                                  |
| エージェントを実行できる OS                                 | `src/locales/ja/how-it-works.ftl`・`docs/getting-started.md` | Gasho.Daemon の README                                                                 |
| インストールのコマンド                                      | `src/install.ts`                                             | 各リポジトリの `scripts/install.sh`                                                    |
| 登録コードの使用回数 1 回                                   | `download.astro`・`docs/`                                    | Gasho.Hub の `go/internal/auth/auth.go`                                                |
| コマンドが成功したときの表示                                | `download.ftl`・`docs/getting-started.md`                    | Gasho.Hub の `install.sh`・`pair.go` と、Gasho.Daemon の `main.rs`・`setup.rs`         |
| 外部の通信先                                                | `docs/spec.md`・`how-it-works.astro`                         | Gasho.GPUI・Gasho.Hub・Gasho.Daemon が接続する URL                                     |
| Claude Code の会話の記録の保存期間 30 日                    | `docs/spec.md`                                               | [Claude Code の設定](https://code.claude.com/docs/ja/settings)の `cleanupPeriodDays`   |
| LAN の外にあるマシンへのインストール手順                    | `docs/hub-setup.md`・`docs/troubleshooting.md`               | Gasho.Hub の `GASHO_ALLOW_NETS` の初期値と、Gasho.Installer がアプリを登録するアドレス |
| 画面操作の記録が 2 つのファイルに分かれること               | `docs/screen.md`・`screen/Left.astro`・`docs/uninstall.md`   | Gasho.Senju の `core/src/record.rs`                                                    |
| エージェントごとの対応表（1.138）                           | `docs/agents.md`・`agents/Differences.astro`                 | Gasho.Daemon と Gasho.GPUI のコード                                                    |
| 見本をビルドする Rust のバージョン                          | `.github/workflows/ci.yml`                                   | Gasho.Plugins の `rust-toolchain.toml`                                                 |
| アプリを更新する手順（1.130）                               | `docs/usage.md`・`docs/troubleshooting.md`                   | Gasho.GPUI の「端末」の画面（`src/ui/app_update.rs`・`src/ui/devices.rs`）             |
| メッセージの原因と対処法（1.137）                           | `docs/troubleshooting.md`・`docs/Trouble.astro`              | Gasho.GPUI・Gasho.Daemon・Gasho.Hub のコード。メッセージは、`npm run compare` が比べる |
| 最初の映像で配色を変える操作（1.138）                       | `window/scenes.ts`・`plugins/kit/Settings.astro`             | Gasho.GPUI の「設定」の「表示」の画面                                                  |
| テーマの名前・順番・色と、作業中の色のコード（1.138）       | `customize/`・`plugins/kit/themes.ts`・`docs/usage.md`       | Gasho.GPUI の `src/ui/theme/builtin.rs`・`src/ui/theme.rs`                             |

「記載箇所」の `agents/`・`screen/` などは、`src/components/` の中のフォルダーです。

## ライセンス

[MPL-2.0](LICENSE) です。サイトで使用しているフォントとアイコンのライセンスは、`/licenses.txt` に掲載しています。
