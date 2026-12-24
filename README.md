<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Gasho

Gasho の公式サイト（ https://gasho.app ）です。まだ公開していません。

- アプリやサーバーのコードと Issue は、[Gasho.Epic](https://github.com/4rtofl/Gasho.Epic) にあります
- リポジトリを分ける前（2026 年 11 月から 12 月）の Gasho の Issue と PR は、[Gasho.Legacy](https://github.com/4rtofl/Gasho.Legacy) にあります。`4rtofl/Gasho#123` のように書いてある古い番号は、Gasho.Legacy の番号です

## 動かす

Node.js 24 以上が要ります。

```sh
npm install
npm run dev      # http://localhost:4321 で開く。保存すると表示も変わる
npm run build    # dist/ に書き出す
npm run check    # 書式（Biome）と型の検査
```

ビルドは、下の帯に出す作者のアイコンと、日本語の字体（Noto Sans JP）を GitHub から読みます。字体は `node_modules/.cache/` に残し、次のビルドで使います。

## 中身

[Astro](https://astro.build/) で、HTML に書き出します。

- `src/pages/`：ページ。`index.astro` がトップページ
- `src/layouts/Page.astro`：どのページにも要る head と、上下の帯
- `src/styles/global.css`：色（Dark と Light）・字体・ボタン
- `src/fonts.ts`：ビルドのときに、サイトで使う字だけの字体を作り、ページごとに入れる。太さは 400 から 700 まで使える。`npm run dev` では、npm の字体をそのまま使う
- `src/components/home/`：トップページの部品
  - `topics.ts`：「自分で決められること」の 6 つ。円の図の名前も、窓の上と下でつながる線の順番も、ここから作る。並べ替えるときは、`index.astro` の節の順もそろえる
  - `sample.ts`・`board.ts`：図に出す架空の worktree と、カンバンのカード。どの図も同じものを使う
- `src/components/film/`：窓に寄るカメラと、再生のボタン。どのページからも使う
- `src/components/window/`：トップページの映像に出すアプリの窓と、その 4 場面。Gasho の画面が変わったら、合わせて直す
  - `scenes.ts`：窓の中で、何がいつ起きるか。部品は `during` で、いつからいつまで出ているかを書く
- `src/components/plugins/catalog.ts`：プラグインのページと、窓の中のカタログに出す一覧
- `src/components/customize/`・`how/`・`automations/`・`start/`・`download/`・`screen/`・`agents/`・`machines/`・`examples/`・`terminal/`：同じ名前のページの図。アプリの絵があるものは、Gasho の画面が変わったら合わせて直す
- `src/components/site.ts`：上と下のメニューの両方に出すページの名前。ページを足したら、ここと、`SiteMenu.astro`・`SiteFooter.astro` に足す
- `src/components/header.ts`：上のメニューを、上に戻したときだけ画面に出す。画面に貼り付く部品（`position: sticky`）は、`top` に `var(--over, 0px)` を足すと、メニューの下に並ぶ
- `src/components/Table.astro`：狭い画面では 1 行ずつに分かれる表
- `src/phrases.ts`：ビルドのときに、見出しと `data-phrases` を付けた要素に、語のまとまりで折る印を入れる。Safari と Firefox のため
- `src/links.ts`：ビルドのときに、行き先の無いリンクを見つけて止める
- `docs/`：Docs の本文。下の「Docs を直す」を見る
- `src/components/docs/index.ts`・`search.ts`：Docs の検索。ビルドのときに、Docs とよくある質問の本文を `/docs/search.json` に書き出し、開いた人のブラウザーの中で探す。言い換えの言葉は `search.ts` の `also` に足す
- `src/data/changelog.yaml`：Change log のページに出す変更。ページは `src/pages/changelog.astro`、部品は `src/components/changelog/`
- `src/pages/gasho.astro`・`src/gasho/`：🙏 Gasho のページ。前の置き場所から書式を変えずに移したので、Biome の対象から外している
- `src/og/`・`src/pages/og/`：リンクを共有したときに出る画像。ビルドのときに、ページごとに描く。ページの題を変えたら `pages.ts` の題も直す。プラグインを足したら `plugins.ts` に絵を足す（無いとビルドが止まる）。Docs は題と見出しから作るので、直さなくてよい
- `src/noto.ts`：字体の Noto Sans JP を取ってくる。`src/fonts.ts`（サイトの字体）と `src/og/` が使う
- `src/authors.ts`：作者。下の帯と、Change log に出す

## Docs を直す

`docs/` の Markdown を直します。GitHub で読んでも、リンクと表がそのまま使えます。

- 1 行目の `#` の見出しがページの題、その下の 1 段落が一覧の説明です
- ほかのページへは `[使い方](usage.md#見出し)` のように書きます。行き先が無いと、ビルドが止まります
- ページを足したら、`src/components/docs/pages.ts` の並びに入れます
- `<!-- picture: screen -->` のように書いた所に、`src/components/docs/` の図（`Screen.astro`・`Answers.astro`・`Trouble.astro`）が入ります。GitHub では何も出ないので、図が無くても読める文にします
- コードは 1 行 70 字までにします。長いと、横に送らないと読めません

## Change log にバージョンを足す

`src/data/changelog.yaml` に、系列（x.y）ごとに書きます。x.y.1 からのリリースに入った変更も、その系列に書きます。新しい順に並べるのは、ページが番号を見て行います。

```yaml
v1.122:
  date: 2026-12-22 # 系列のリリースが最初に出た日（日本時間）
  summary: プラグインを、Gasho サーバーの中でも動かせる # 行に出す文。34 字まで
  added:
    - text: アプリの会話・サイドバー・タブ・プラグインの画面などを、Tab と Enter で操作できる
      in: [アプリ] # どこの変更か
      by: [yu1sh] # PR を書いた人
      refs: [1236] # Gasho.Epic の Issue。PR は GPUI#25 のように書く（Gasho.GPUI の #25）
  internal: # 開発の仕組みの変更。ページには、件数と作成者だけが出る
    by: [4rna-y]
    refs: [1211]
```

- 追加・改善は `added`、修正は `fixed` に書きます。`fixed` の書き方は `added` と同じです
- アプリの変更のうち、Gasho Canary にだけ入れたものは、`in` を `Gasho Canary` にします
- 使える名前と字数は `src/content.config.ts` で決めています。合わないと、ビルドが止まります

## デプロイ

[Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) に置きます。設定は `wrangler.jsonc` と `public/_headers` です。

- main に入ると、Cloudflare がビルドしてデプロイします（[Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)）
- PR は、ブランチごとの確認用の URL に出ます。URL は、Cloudflare が PR にコメントします
- ページがそろうまでは `gasho.app` につながず、`gasho-site.<アカウントの名前>.workers.dev` に出します。つなぐときは、`wrangler.jsonc` の `workers_dev` を、そこに書いてある `routes` に替えます

### 最初の 1 回だけすること

`gasho.app` のある Cloudflare のアカウントで行います。

1. [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages) で「Create application」→「GitHub」と進み、`4rtofl/Gasho` を選ぶ。一覧に無ければ、組織 4rtofl の owner が、GitHub App「[Cloudflare Workers and Pages](https://github.com/apps/cloudflare-workers-and-pages)」にこのリポジトリを読ませる
2. 名前を `gasho-site`、Build command を `npm run build` にする。Deploy command（`npx wrangler deploy`）と Preview command（`npx wrangler preview`）は、初めから入っている値のままにする
3. 「Save and Deploy」を押す
4. 「Settings」→「Build」→「Branch control」の「Enable Preview Builds」が付いていることを確かめる。付いていないと、PR ごとの確認用の URL が出ない

## 手で書いている数

元の値が変わったら直します。

| 数や名前                                                      | 書いてある所                                                   | 元の値                                                                                                                                                                                       |
| ------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| サイドバーを描き直す時間 3.8 ms                               | `index.astro`                                                  | [4rtofl/Gasho.GPUI#329](https://github.com/4rtofl/Gasho.GPUI/issues/329) の計測                                                                                                              |
| macOS 用の大きさ 31.6 MB                                      | `index.astro`                                                  | [Gasho.GPUI の Releases](https://github.com/4rtofl/Gasho.GPUI/releases) の `gasho-gpui-darwin-arm64.zip`（1.125.2）の表示。1024 で割った値で、Finder では 33.2 MB と出る                     |
| インストーラーの大きさ                                        | `download.astro`                                               | [Gasho.Installer の Releases](https://github.com/4rtofl/Gasho.Installer/releases)                                                                                                            |
| 図の中の、プログラムごとの最新のバージョン                    | `Dashboard.astro`                                              | 各リポジトリの Releases（2026-12-25 の値）                                                                                                                                                   |
| アプリの Linux の条件（glibc 2.35 以降）                      | `download.astro`・`docs/getting-started.md`                    | Gasho.GPUI の README の「リリース」                                                                                                                                                          |
| macOS 用のアプリのファイル（`Gasho Canary.app` の入った zip） | `download.astro`・`docs/getting-started.md`                    | 正規版の Gasho を配り始めたら、`Gasho.app` のほうに直す（[4rtofl/Gasho.Epic#1017](https://github.com/4rtofl/Gasho.Epic/issues/1017)）                                                        |
| 1 台だけで使うときの入れ方（コマンドで入れる）                | `download.astro`・`Dashboard.astro`・`docs/getting-started.md` | [4rtofl/Gasho.Epic#1190](https://github.com/4rtofl/Gasho.Epic/issues/1190) で、開いたパソコンにも gasho-daemon と Gasho サーバーを入れられるようになったら、インストーラーで入れる手順に直す |
| 休止までの 90 分                                              | `index.astro`・`docs/`                                         | Gasho.Daemon の `DEFAULT_HIBERNATE_MINUTES`                                                                                                                                                  |
| 困ったときに出る文と直し方                                    | `docs/troubleshooting.md`・`Trouble.astro`                     | Gasho.GPUI・Gasho.Daemon・Gasho.Hub の 1.127 のコード。画面の文を変えたら、見出しも直す                                                                                                      |
| カタログのプラグイン 14 個                                    | `topics.ts`・`PluginMap.astro`・`catalog.ts`                   | [Gasho.Plugins](https://github.com/4rtofl/Gasho.Plugins) のカタログ                                                                                                                          |
| いまアプリで動くプラグイン 4 つ                               | `catalog.ts` の `inApp`・`plugins.astro`・`docs/plugins.md`    | [4rtofl/Gasho.Epic#1678](https://github.com/4rtofl/Gasho.Epic/issues/1678) が終わると、ほかのプラグインの画面もアプリに出る                                                                  |
| 部品を置ける場所 18 か所（図の 11 と、ほかの 7）              | `index.astro`・`PluginMap.astro`                               | プラグインの SDK の `PluginDefinition`                                                                                                                                                       |

## ライセンス

[MPL-2.0](LICENSE) です。サイトが配る字体とアイコンのライセンスは `/licenses.txt` に出ます。
