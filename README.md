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

## 直したいものから探す

[Astro](https://astro.build/) で、HTML に書き出します。

| 直したいもの                                 | 直すファイル                                                                                                                                                   |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| トップページ                                 | `src/pages/index.astro` と、図の `src/components/home/`                                                                                                        |
| 「自分で決められること」の 6 つ              | `src/components/home/topics.ts`。円の図の名前と、線の順番もここから作る。並べ替えるときは、`index.astro` の節の順もそろえる                                    |
| トップページの映像に出るアプリの窓           | `src/components/window/`。何がいつ起きるかは `scenes.ts`                                                                                                       |
| ほかのページ                                 | `src/pages/<ページの名前>.astro` と、図の `src/components/<ページの名前>/`（`how-it-works` の図は `how/`）                                                     |
| 図に出てくる架空の worktree・PR・マシン      | `src/components/home/sample.ts`・`board.ts`。どの図も同じものを使う                                                                                            |
| よくある質問                                 | `src/components/faq/questions.ts`                                                                                                                              |
| Docs                                         | `docs/`。書き方は下の「Docs を直す」                                                                                                                           |
| エージェントが読む一覧                       | `src/pages/llms.txt.ts`。Docs の分は `docs/` から作り、Markdown も `/docs/<名前>.md` に出る                                                                    |
| 検索で出ない言葉                             | `src/components/docs/search.ts` の `also` に、言い換えを足す                                                                                                   |
| Change log                                   | `src/data/changelog.yaml`。書き方は下の「Change log にバージョンを足す」                                                                                       |
| プラグインの一覧と、1 つずつのページ         | `src/components/plugins/catalog.ts` と、同じフォルダーの、プラグインの名前のフォルダー                                                                         |
| プラグインが、アプリにも出るようになったとき | `catalog.ts` の `inApp`。TypeScript で作ったものが出るようになったら `typescriptInApp`。「ブラウザーだけ」と書いたページの文は、ここから変わる                 |
| 上と下のメニューに出すページの名前           | `src/components/site.ts`。ページを足したら、`SiteMenu.astro` と `SiteFooter.astro` にも足す                                                                    |
| 色（Dark と Light）・字の大きさ・ボタン      | `src/styles/global.css`                                                                                                                                        |
| リンクを共有したときに出る画像               | `src/og/pages.ts`。ページの題を変えたら、ここの題も直す。プラグインを足したら `plugins.ts` に絵を足す（無いとビルドが止まる）。Docs の分は、題と見出しから作る |
| 作者の名前とアイコン                         | `src/authors.ts`。下の帯と、Change log に出る                                                                                                                  |
| 🙏 Gasho のページ                            | `src/pages/gasho.astro`・`src/gasho/`。前の置き場所から書式を変えずに移したので、Biome の対象から外している                                                    |

アプリの絵は、画面の画像でなく HTML で描いています。Gasho の画面が変わったら、その絵も直します。

動く図には、決まりが 2 つあります。JavaScript が無くても、止まった絵だけで意味が分かるようにします。「視差効果を減らす」の設定の人には、自動で動かさず、「再生」を押したときだけ動かします（`src/components/film/motion.ts`）。

### ビルドのときに直していること

`astro.config.ts` から呼びます。文を直す人が気にしなくてよいように、書き出した HTML に手を入れています。

- `src/phrases.ts`：見出しと `data-phrases` を付けた要素を、語のまとまりで折る。数と単位も分けない
- `src/links.ts`：行き先の無いリンクを見つけて、ビルドを止める
- `src/sections.ts`：ページの節を、Docs の検索に足す
- `src/fonts.ts`：サイトで使う字だけの字体を作り、ページごとに入れる。太さは 400 から 700 まで使える。`npm run dev` では、npm の字体をそのまま使う

### 部品を足すとき

- 横に長い表は `src/components/Table.astro` を使う。狭い画面では、1 行ずつに分かれる
- コマンドのあるページには `src/components/Copy.astro` を置く。すべての `pre` に、コピーのボタンが付く
- 画面に貼り付く部品（`position: sticky`）は、`top` に `var(--over, 0px)` を足す。上に戻したときに出るメニュー（`src/components/header.ts`）の下に並ぶ

## Gasho の新しい版が出たら

1. `src/data/changelog.yaml` に、変わったことを足す
2. `src/pages/download.astro` のファイルの大きさを直す。図の中の版は、Change log のいちばん新しい版から入る
3. 画面の文や動きが変わっていたら、下の「手で書いている数」の表と、Docs の「使い方」「うまく動かないとき」を見直す

## Docs を直す

`docs/` の Markdown を直します。GitHub で読んでも、リンクと表がそのまま使えます。

- 1 行目の `#` の見出しがページの題、その下の 1 段落が一覧の説明です
- ほかのページへは `[使い方](usage.md#見出し)` のように書きます。行き先が無いと、ビルドが止まります
- ページを足したら、`src/components/docs/pages.ts` の並びに入れます
- `<!-- picture: screen -->` のように書いた所に、`src/components/docs/` の図（`Screen.astro`・`Answers.astro`・`Trouble.astro` など）が入ります。GitHub では何も出ないので、図が無くても読める文にします
- コードは 1 行 70 字までにします。長いと、横に送らないと読めません。コマンドの説明は、右でなく上の行に `#` で書きます。スマートフォンの幅では、右に書いた説明が次の行に落ちます

## Change log にバージョンを足す

`src/data/changelog.yaml` に、系列（x.y）ごとに書きます。x.y.1 からのリリースに入った変更も、その系列に書きます。新しい順に並べるのは、ページが番号を見て行います。

```yaml
v1.122:
  date: 2026-12-22 # 系列のリリースが最初に出た日（日本時間）
  summary: プラグインを、Gasho サーバーの中でも動かせる # 行に出す文。34 字まで
  major: true # 使えるエージェントや、動く場所が増えた版だけに書く。行が大きくなる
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

元の値が変わったら直します。定数の名前で、そのリポジトリを検索すると見つかります。

| 数や名前                                                                    | 書いてある所                                                                          | 元の値                                                                                                                                                                                       |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| サイドバーを描き直す時間 3.8 ms・選ぶ行を動かす時間 1.26 ms                 | `home/Palette.astro`                                                                  | [4rtofl/Gasho.GPUI#329](https://github.com/4rtofl/Gasho.GPUI/pull/329) の計測                                                                                                                |
| アプリの大きさ（macOS 用は約 32 MB）                                        | `index.astro`・`download.astro`                                                       | [Gasho.GPUI の Releases](https://github.com/4rtofl/Gasho.GPUI/releases) の表示。1024 で割った値で、Finder では少し大きく出る                                                                 |
| インストーラーの大きさ                                                      | `download.astro`                                                                      | [Gasho.Installer の Releases](https://github.com/4rtofl/Gasho.Installer/releases)                                                                                                            |
| 動く OS の条件（glibc 2.35 以降など）                                       | `download.astro`・`docs/getting-started.md`・`screen/Stop.astro`                      | Gasho.GPUI の README の「リリース」、Gasho.Senju の README                                                                                                                                   |
| macOS 用のアプリのファイル（`Gasho Canary.app` の入った zip）               | `download.astro`・`docs/getting-started.md`                                           | 正規版の Gasho を配り始めたら、`Gasho.app` のほうに直す（[4rtofl/Gasho.Epic#1017](https://github.com/4rtofl/Gasho.Epic/issues/1017)）                                                        |
| 1 台だけで使うときの入れ方（コマンドで入れる）                              | `download.astro`・`docs/getting-started.md`                                           | [4rtofl/Gasho.Epic#1190](https://github.com/4rtofl/Gasho.Epic/issues/1190) で、開いたパソコンにも gasho-daemon と Gasho サーバーを入れられるようになったら、インストーラーで入れる手順に直す |
| インストーラーの登録が 404 で止まること                                     | `download.astro`・`docs/troubleshooting.md`                                           | [4rtofl/Gasho.Epic#1496](https://github.com/4rtofl/Gasho.Epic/issues/1496) が直った版が出たら、手で登録する手順と、Senju を入れずに終える説明を外す                                          |
| 登録コードは 10 分・1 回だけ                                                | `download.astro`・`how-it-works.astro`・`docs/`                                       | Gasho.Hub の `PairingCodeTTL`                                                                                                                                                                |
| 休止までの 90 分、縮められるのは 60 分まで                                  | `docs/`                                                                               | Gasho.Daemon の `DEFAULT_HIBERNATE_MINUTES`・`MIN_HIBERNATE_MINUTES`                                                                                                                         |
| 自動処理は 1 分おきに見て、1 日 20 セッションまで                           | `automations.astro`・`examples.astro`・`automations/Day.astro`・`docs/automations.md` | Gasho.Daemon の `AUTOMATIONS_EVERY`・`DAILY_LIMIT`                                                                                                                                           |
| アカウントは、エージェントごとに 20 個まで                                  | `agents.astro`                                                                        | Gasho.Daemon の `MAX_ACCOUNTS`                                                                                                                                                               |
| 添付は 1 回に 5 個、合わせて 10 MB まで                                     | `docs/usage.md`                                                                       | Gasho.GPUI の `MAX_FILES`・`MAX_TOTAL_BYTES`                                                                                                                                                 |
| 操作の記録は 7 日、通知は 30 日、使用量は 370 日残る                        | `how/things.ts`・`how-it-works.astro`・`screen.astro`・`docs/spec.md`                 | Gasho.Hub の `eventTTLMs`・`notificationTTLMs`・`firstTokenDay`                                                                                                                              |
| 開くポートと、外の通信の相手                                                | `docs/spec.md`・`how-it-works.astro`                                                  | Gasho.Hub・Gasho.Web・Gasho.Daemon の待ち受けるポートと、Gasho.GPUI・Gasho.Hub・Gasho.Daemon がつなぐ URL                                                                                    |
| Claude Code の会話の記録が残る 30 日                                        | `docs/spec.md`                                                                        | [Claude Code の設定](https://code.claude.com/docs/ja/settings)の `cleanupPeriodDays`                                                                                                         |
| LAN の外にあるマシンに入れるときの手順                                      | `download.astro`・`docs/troubleshooting.md`                                           | Gasho.Hub の `GASHO_ALLOW_NETS` のはじめの値と、Gasho.Installer がアプリを登録するアドレス                                                                                                   |
| サーバーに残る文の長さ（指示の 300 文字など）                               | `how/things.ts`・`screen.astro`                                                       | Gasho.Daemon が Gasho サーバーに送る前に切る長さ                                                                                                                                             |
| 会話に出る編集や結果の 2,000 文字、見出しのために送る 300 文字と 6,000 文字 | `how/things.ts`・`how-it-works.astro`・`faq/questions.ts`                             | Gasho.Daemon の `MAX_TOOL`・`PROMPT_CHARS`・`REPLY_CHARS`                                                                                                                                    |
| 画面の操作の記録が、16 MB で 2 つのファイルに分かれること                   | `screen.astro`・`screen/Left.astro`・`docs/uninstall.md`                              | Gasho.Senju の `core/src/record.rs` の `MAX_BYTES`                                                                                                                                           |
| CI のきっかけが見る、開いている PR の 50 件                                 | `docs/automations.md`                                                                 | Gasho.Daemon の `daemon/src/automations/github.rs` の `QUERY`                                                                                                                                |
| `gasho-daemon doctor` が、登録の直し方に 7740 と出すこと                    | `docs/daemon-setup.md`・`docs/troubleshooting.md`                                     | Gasho.Daemon の `daemon/src/setup.rs`。7742 と出るようになったら、断り書きを外す                                                                                                             |
| 新しい版を調べる間隔（30 分・1 時間・6 時間）                               | `how/things.ts`・`how-it-works.astro`                                                 | Gasho.Hub・Gasho.GPUI。6 時間は Gasho.Hub の `ReadEvery`                                                                                                                                     |
| エージェントごとの違いの表（1.128）                                         | `agents/agents.ts`                                                                    | Gasho.Daemon と Gasho.GPUI のコード                                                                                                                                                          |
| 出る文と直し方（1.128）                                                     | `docs/troubleshooting.md`・`docs/Trouble.astro`                                       | Gasho.GPUI・Gasho.Daemon・Gasho.Hub のコード。画面の文を変えたら、見出しも直す                                                                                                               |
| カタログのプラグイン 14 個                                                  | `home/topics.ts`・`plugins.astro`・`customize.astro`・`plugins/catalog.ts`            | [Gasho.Plugins](https://github.com/4rtofl/Gasho.Plugins) のカタログ                                                                                                                          |
| いまアプリで動くプラグイン 4 つ                                             | `plugins/catalog.ts` の `inApp`・`docs/plugins.md`                                    | [4rtofl/Gasho.Epic#1678](https://github.com/4rtofl/Gasho.Epic/issues/1678) が終わると、ほかのプラグインの画面もアプリに出る                                                                  |
| 部品を置ける場所 18 か所                                                    | `customize.astro`・`docs/plugins.md` の表                                             | プラグインの SDK の `PluginDefinition`                                                                                                                                                       |

「書いてある所」の `home/`・`download/` などは、`src/components/` の中です。

## ライセンス

[MPL-2.0](LICENSE) です。サイトが配る字体とアイコンのライセンスは `/licenses.txt` に出ます。
