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

ビルドは、下の帯に出す作者のアイコンを GitHub から読みます。

## 中身

[Astro](https://astro.build/) で、HTML に書き出します。

- `src/pages/`：ページ。`index.astro` がトップページ
- `src/layouts/Page.astro`：どのページにも要る head と、上下の帯
- `src/styles/global.css`：色（Dark と Light）・字体・ボタン
- `src/components/home/`：トップページの部品
  - `topics.ts`：「自分で決められること」の 6 つ。円の図の名前も、窓の上と下でつながる線の順番も、ここから作る。並べ替えるときは、`index.astro` の節の順もそろえる
  - `sample.ts`：図に出す架空の worktree。どの図も同じ worktree を使う
  - `AppWindow.astro`：アプリの画面。Gasho の画面が変わったら、合わせて直す
- `src/data/changelog.yaml`：Change log のページに出す変更。ページは `src/pages/changelog.astro`、部品は `src/components/changelog/`
- `src/authors.ts`：作者。下の帯と、Change log に出す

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

| 数                                               | 書いてある所                     | 元の値                                                                                                                                  |
| ------------------------------------------------ | -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| サイドバーを描き直す時間 3.8 ms                  | `index.astro`                    | [4rtofl/Gasho.GPUI#329](https://github.com/4rtofl/Gasho.GPUI/issues/329) の計測                                                         |
| macOS 用の大きさ 26.1 MB                         | `index.astro`                    | [Gasho.GPUI の Releases](https://github.com/4rtofl/Gasho.GPUI/releases)（1.118.0）の表示。1024 で割った値で、Finder では 27.4 MB と出る |
| 休止までの 90 分                                 | `index.astro`                    | Gasho.Daemon の `DEFAULT_HIBERNATE_MINUTES`                                                                                             |
| カタログのプラグイン 14 個                       | `topics.ts`・`PluginMap.astro`   | [Gasho.Plugins](https://github.com/4rtofl/Gasho.Plugins) のカタログ                                                                     |
| 部品を置ける場所 18 か所（図の 11 と、ほかの 7） | `index.astro`・`PluginMap.astro` | プラグインの SDK の `PluginDefinition`                                                                                                  |

## ライセンス

[MPL-2.0](LICENSE) です。サイトが配る字体とアイコンのライセンスは `/licenses.txt` に出ます。
