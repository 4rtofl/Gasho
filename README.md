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
npm run dev      # http://localhost:4321 で開く。保存すると表示が更新される
npm run build    # dist/ に出力する
npm run check    # 書式（Biome）と型を検査する
```

ビルド時に、フッターに表示する作者のアイコンと、日本語のフォント（Noto Sans JP）を GitHub から取得します。フォントは `node_modules/.cache/` に保存し、次回以降のビルドで再利用します。

## 編集するファイル

[Astro](https://astro.build/) で静的な HTML を生成しています。

| 編集する内容                              | ファイル                                                                                                                                                                                                                    |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| トップページ                              | `src/pages/index.astro` と、図の `src/components/home/`                                                                                                                                                                     |
| トップページの 6 つの項目                 | `src/components/home/topics.ts`。円の図の名前と線の順番にも使われる。並べ替える場合は、`index.astro` のセクションの順番も合わせる                                                                                           |
| トップページの動画に表示するアプリの画面  | `src/components/window/`。動作の順番と時間は `scenes.ts`                                                                                                                                                                    |
| その他のページ                            | `src/pages/<ページ名>.astro` と、図の `src/components/<ページ名>/`（`how-it-works` の図は `how/`）                                                                                                                          |
| 図に表示する架空の worktree・PR・マシン   | `src/components/home/sample.ts`・`board.ts`。すべての図で共通                                                                                                                                                               |
| よくある質問                              | `src/components/faq/questions.ts`                                                                                                                                                                                           |
| Docs                                      | `docs/`。書き方は「[Docs を編集する](#docs-を編集する)」を参照                                                                                                                                                              |
| エージェント向けの一覧                    | `src/pages/llms.txt.ts`。Docs の一覧は `docs/` から生成し、Markdown も `/docs/<ファイル名>.md` で配信する                                                                                                                   |
| 検索で見つからない語                      | `src/components/docs/search.ts` の `also` に言い換えを追加する                                                                                                                                                              |
| Change log                                | `src/data/changelog.yaml`。書き方は「[Change log にバージョンを追加する](#change-log-にバージョンを追加する)」を参照                                                                                                        |
| プラグインの一覧と個別ページ              | `src/components/plugins/catalog.ts` と、同じフォルダーにあるプラグインごとのフォルダー                                                                                                                                      |
| アプリに対応したプラグイン                | `catalog.ts` の `inApp`。TypeScript で作ったプラグインの画面がアプリに対応したら、`typescriptInApp` を変更する。プラグインのページの「今のところ、ブラウザーで開いた Gasho でだけ使えます」という説明も、この値で切り替わる |
| ヘッダーとフッターのメニューの名前        | `src/components/site.ts`。ページを追加した場合は、`SiteMenu.astro` と `SiteFooter.astro` にも追加する                                                                                                                       |
| 配色（Dark と Light）・文字サイズ・ボタン | `src/styles/global.css`                                                                                                                                                                                                     |
| リンクを共有したときの画像                | `src/og/pages.ts`。ページのタイトルを変更したら、このファイルのタイトルも変更する。プラグインを追加した場合は `plugins.ts` にも絵を追加する（ないとビルドが失敗する）。Docs の画像は、タイトルと見出しから生成する          |
| 作者の名前とアイコン                      | `src/authors.ts`。フッターと Change log に表示する                                                                                                                                                                          |
| 🙏 Gasho のページ                         | `src/pages/gasho.astro`・`src/gasho/`。以前の公開先から書式を変えずに移行したため、Biome の対象外にしている                                                                                                                 |

アプリの画面は、スクリーンショットではなく HTML で描いています。Gasho の画面が変わった場合は、サイトの図も更新してください。

動く図は、次の 2 つを満たすように作ります。

- JavaScript が動作しない環境でも、静止した状態で内容が伝わる
- 「視差効果を減らす」を設定している人には自動再生せず、「再生」を押したときだけ動く（`src/components/film/motion.ts`）

### ビルド時の処理

`astro.config.ts` から次の処理を呼び出し、生成した HTML を加工しています。文章を編集するときに、改行位置やフォントを意識する必要はありません。

- `src/phrases.ts`：見出しと `data-phrases` を付けた要素を、文節で改行する。数字と単位の間では改行しない
- `src/links.ts`：リンク切れを検出し、ビルドを失敗させる
- `src/sections.ts`：各ページのセクションを Docs の検索対象に追加する
- `src/fonts.ts`：使用する文字だけを含むフォントを生成し、ページごとに埋め込む。太さは 400 から 700 まで使える。`npm run dev` では、npm のフォントをそのまま使う

### コンポーネントを使うとき

- 横に長い表には `src/components/Table.astro` を使う。狭い画面では、1 行ごとに分けて表示される
- コマンドを載せるページには `src/components/Copy.astro` を置く。すべての `pre` にコピーボタンが付く
- 画面に固定する要素（`position: sticky`）は、`top` に `var(--over, 0px)` を加える。上にスクロールしたときに表示されるヘッダー（`src/components/header.ts`）と重ならなくなる

## Gasho の新しいバージョンが公開されたら

1. `src/data/changelog.yaml` に変更内容を追加する
2. `src/pages/download.astro` のファイルサイズを更新する。図の中のバージョンは、Change log の最新のバージョンから自動で設定される
3. 画面の文言や動作が変わった場合は、「[手動で更新する数値](#手動で更新する数値)」の表と、Docs の「アプリの基本操作」「トラブルシューティング」を見直す

## Docs を編集する

`docs/` の Markdown を編集します。GitHub 上でも、リンクと表をそのまま利用できます。

- 1 行目の `#` の見出しがページのタイトル、その次の段落が一覧に表示する説明になります
- ほかのページへのリンクは `[アプリの基本操作](usage.md#見出し)` のように書きます。リンク切れがあると、ビルドが失敗します
- ページを追加したら、`src/components/docs/pages.ts` にも追加します
- `<!-- picture: screen -->` のように書いた箇所に、`src/components/docs/` の図（`Screen.astro`・`Answers.astro`・`Trouble.astro` など）が表示されます。GitHub では表示されないため、図がなくても読める文章にします
- コードは 1 行 70 文字以内にします。コマンドの説明は、行の右側ではなく上の行に `#` で書きます。スマートフォンの幅では、右側の説明が次の行に折り返されるためです

## Change log にバージョンを追加する

`src/data/changelog.yaml` に、系列（x.y）ごとに記述します。x.y.1 以降のリリースに含まれる変更も、同じ系列にまとめます。表示する順番は、バージョン番号から自動で決まります。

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
- 使用できる値と文字数は `src/content.config.ts` で定義しています。合わない場合は、ビルドが失敗します

## デプロイ

[Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) で公開しています。設定は `wrangler.jsonc` と `public/_headers` にあります。

- main にマージすると、Cloudflare がビルドとデプロイを行います（[Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)）
- PR ごとに、ブランチの確認用 URL が発行されます。URL は、Cloudflare が PR にコメントします
- `gasho.app` への割り当ては、`wrangler.jsonc` の `routes` で設定しています。DNS のレコードと証明書は、デプロイ時に Cloudflare が作成します

### 初回のセットアップ

`gasho.app` を管理している Cloudflare のアカウントで行います。

1. [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages) で「Create application」→「GitHub」と進み、`4rtofl/Gasho` を選択する。一覧に表示されない場合は、組織 4rtofl の owner が、GitHub App「[Cloudflare Workers and Pages](https://github.com/apps/cloudflare-workers-and-pages)」にこのリポジトリへのアクセスを許可する
2. 名前を `gasho-site`、Build command を `npm run build` に設定する。Deploy command（`npx wrangler deploy`）と Preview command（`npx wrangler preview`）は、初期値のままにする
3. 「Save and Deploy」を押す
4. 「Settings」→「Build」→「Branch control」で、「Enable Preview Builds」が有効になっていることを確認する。無効の場合、PR ごとの確認用 URL は発行されない

## 手動で更新する数値

次の数値と説明は、参照元が変わったときに手動で更新します。定数の名前は、参照元のリポジトリで検索できます。

| 数値・説明                                                                          | 記載箇所                                                                     | 参照元                                                                                                                                                                                                                |
| ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| サイドバーの再描画の時間 3.8 ms・選択行の移動の時間 1.26 ms                         | `home/Palette.astro`                                                         | [4rtofl/Gasho.GPUI#329](https://github.com/4rtofl/Gasho.GPUI/pull/329) の計測結果                                                                                                                                     |
| アプリのファイルサイズ                                                              | `index.astro`・`download.astro`                                              | [Gasho.GPUI の Releases](https://github.com/4rtofl/Gasho.GPUI/releases) の表示。1 MB を 1024 KB で計算した値のため、Finder の表示より小さくなる                                                                       |
| インストーラーのファイルサイズ                                                      | `download.astro`                                                             | [Gasho.Installer の Releases](https://github.com/4rtofl/Gasho.Installer/releases)                                                                                                                                     |
| 対応 OS の条件（glibc 2.35 以降など）                                               | `download.astro`・`docs/getting-started.md`・`screen/Stop.astro`             | Gasho.GPUI の README の「リリース」と、Gasho.Senju の README                                                                                                                                                          |
| macOS 版アプリのファイル（`Gasho Canary.app` を含む zip）                           | `download.astro`・`docs/getting-started.md`                                  | 正式版の Gasho の配布が始まったら、`Gasho.app` に変更する（[4rtofl/Gasho.Epic#1017](https://github.com/4rtofl/Gasho.Epic/issues/1017)）                                                                               |
| 1 台だけで使う場合のインストール方法（コマンドを使用）                              | `download.astro`・`docs/getting-started.md`                                  | インストーラーを開いたパソコンにも gasho-daemon と Gasho サーバーをインストールできるようになったら、インストーラーを使う手順に変更する（[4rtofl/Gasho.Epic#1190](https://github.com/4rtofl/Gasho.Epic/issues/1190)） |
| 登録コードの有効期限 10 分・使用回数 1 回                                           | `download.astro`・`how-it-works.astro`・`docs/`                              | Gasho.Hub の `PairingCodeTTL`                                                                                                                                                                                         |
| 休止までの時間 90 分（最短 60 分）                                                  | `docs/`                                                                      | Gasho.Daemon の `DEFAULT_HIBERNATE_MINUTES`・`MIN_HIBERNATE_MINUTES`                                                                                                                                                  |
| 自動処理の確認間隔 1 分・上限 1 日 20 セッション                                    | `automations.astro`・`automations/Day.astro`・`docs/automations.md`          | Gasho.Daemon の `AUTOMATIONS_EVERY`・`DAILY_LIMIT`                                                                                                                                                                    |
| アカウントの上限（エージェントごとに 20 個）                                        | `agents.astro`                                                               | Gasho.Daemon の `MAX_ACCOUNTS`                                                                                                                                                                                        |
| 添付ファイルの上限（1 回に 5 個、合計 10 MB）                                       | `docs/usage.md`                                                              | Gasho.GPUI の `MAX_FILES`・`MAX_TOTAL_BYTES`                                                                                                                                                                          |
| 保存期間（操作の記録 7 日・通知 30 日・使用量 370 日）                              | `how/things.ts`・`screen/Left.astro`・`docs/spec.md`・`docs/daemon-setup.md` | Gasho.Hub の `eventTTLMs`・`notificationTTLMs`・`firstTokenDay`                                                                                                                                                       |
| 使用するポートと外部の通信先                                                        | `docs/spec.md`・`how-it-works.astro`                                         | Gasho.Hub・Gasho.Web・Gasho.Daemon が待ち受けるポートと、Gasho.GPUI・Gasho.Hub・Gasho.Daemon が接続する URL                                                                                                           |
| Claude Code の会話の記録の保存期間 30 日                                            | `docs/spec.md`                                                               | [Claude Code の設定](https://code.claude.com/docs/ja/settings)の `cleanupPeriodDays`                                                                                                                                  |
| LAN の外にあるマシンへのインストール手順                                            | `download.astro`・`docs/troubleshooting.md`                                  | Gasho.Hub の `GASHO_ALLOW_NETS` の初期値と、Gasho.Installer がアプリを登録するアドレス                                                                                                                                |
| サーバーに保存する文字数（指示の 300 文字など）                                     | `how/things.ts`・`screen/Left.astro`・`docs/spec.md`・`docs/daemon-setup.md` | Gasho.Daemon が Gasho サーバーに送信する前に切り詰める文字数                                                                                                                                                          |
| 会話に表示する編集や結果の 2,000 文字、見出しの生成に送信する 300 文字と 6,000 文字 | `how/things.ts`・`how-it-works.astro`・`faq/questions.ts`                    | Gasho.Daemon の `MAX_TOOL`・`PROMPT_CHARS`・`REPLY_CHARS`                                                                                                                                                             |
| 画面操作の記録が 16 MB で 2 つのファイルに分かれること                              | `screen.astro`・`screen/Left.astro`・`docs/uninstall.md`                     | Gasho.Senju の `core/src/record.rs` の `MAX_BYTES`                                                                                                                                                                    |
| CI のトリガーで確認するオープンな PR 50 件                                          | `docs/automations.md`                                                        | Gasho.Daemon の `daemon/src/automations/github.rs` の `QUERY`                                                                                                                                                         |
| `gasho-daemon doctor` が登録の対処法に 7740 と表示すること                          | `docs/daemon-setup.md`・`docs/troubleshooting.md`                            | Gasho.Daemon の `daemon/src/setup.rs`。7742 と表示されるようになったら、注意書きを削除する                                                                                                                            |
| 新しいバージョンを確認する間隔（30 分・1 時間・6 時間）                             | `how/things.ts`・`how-it-works.astro`                                        | Gasho.Hub・Gasho.GPUI。6 時間は Gasho.Hub の `ReadEvery`                                                                                                                                                              |
| エージェントごとの対応表（1.128）                                                   | `agents/agents.ts`                                                           | Gasho.Daemon と Gasho.GPUI のコード                                                                                                                                                                                   |
| メッセージと対処法（1.128）                                                         | `docs/troubleshooting.md`・`docs/Trouble.astro`                              | Gasho.GPUI・Gasho.Daemon・Gasho.Hub のコード。画面の文言が変わったら、見出しも変更する                                                                                                                                |
| カタログのプラグイン 14 個                                                          | `home/topics.ts`・`customize.astro`・`plugins/catalog.ts`                    | [Gasho.Plugins](https://github.com/4rtofl/Gasho.Plugins) のカタログ                                                                                                                                                   |
| アプリに対応したプラグイン 4 個                                                     | `plugins/catalog.ts` の `inApp`・`docs/plugins.md`                           | [4rtofl/Gasho.Epic#1678](https://github.com/4rtofl/Gasho.Epic/issues/1678) が完了すると、ほかのプラグインの画面もアプリに表示される                                                                                   |
| 部品を配置できる場所 18 か所                                                        | `customize.astro`・`docs/plugins.md` の表                                    | プラグインの SDK の `PluginDefinition`                                                                                                                                                                                |

「記載箇所」の `home/`・`download/` などは、`src/components/` の中のフォルダーです。

## ライセンス

[MPL-2.0](LICENSE) です。サイトで使用しているフォントとアイコンのライセンスは、`/licenses.txt` に掲載しています。
