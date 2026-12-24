<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# プラグイン

Gasho に、ほしい画面や動きを足す仕組みです。公開しているものを入れるほか、TypeScript か Rust で自分でも作れます。

いまアプリで動くのは、画面の配色を変えるテーマ、フォルダーを選ばずに AI とチャットする Just Chat、回答で選んだ語の意味を出す Word Meaning です。ほかのプラグインの画面は、ブラウザーで開く Gasho（`http://<Gasho サーバー>:7740`）に出ます。アプリに出す作業は、[4rtofl/Gasho.Epic#1678](https://github.com/4rtofl/Gasho.Epic/issues/1678) で進めています。

どんなものがあるかは、[プラグインのページ](https://gasho.app/plugins/)で見られます。

## 入れる・外す

1. サイドバーの「プラグイン」を開き、「探す」を押す
2. プラグインを選び、権限と動く場所を確かめて「入れる」を押す。すぐに有効になる

有効・無効の切り替えと「外す」は、「入れているもの」で行います。新しい版が出たものは「更新」に並びます。

プラグインの一覧は、Gasho サーバーが、そのマシンの GitHub CLI で読みます。Gasho サーバーを入れたマシンで、先に `gh auth login` をしておきます。

## 入れる前に確かめること

TypeScript で書いたプラグインは、Gasho と同じ権限で動きます。入れるのは、作った人とコードを信頼できるものだけにしてください。

- 画面の部分は、Gasho の画面でできることをすべてできます。指示を送ることも、権限の確認に答えることもできます
- マシンで動く部分は、エージェントを動かすマシンのすべてで、`gasho-daemon` と同じユーザーとして動きます。そのユーザーのファイルを読み書きし、コマンドも動かせます

画面に出る権限の一覧は、プラグインがすることを示すもので、それ以外のことを止める働きはありません。

| 権限（`gasho-plugin.json` の `permissions`） | すること |
| --- | --- |
| `session.input` | セッションに指示を送る |
| `session.launch` | セッションを起動する |
| `session.remove` | セッションを削除する |
| `session.notification` | 回答が終わったことを受け取り、通知の文を変える |
| `worktree.remove` | worktree を削除する |
| `terminal` | ターミナルを開く |

プラグインを動かしたくないマシンでは、`~/.config/gasho/daemon.env` に `GASHO_PLUGINS=none` と書き、`gasho-daemon service install` で起動し直します。作業中の Codex・Antigravity・Qwen Code は止まるので、終わってから流します。

## 作ってみる

はじめて作る人は、「[プラグインを作る](https://gasho.app/plugins/make/)」から始められます。押すと指示を送るボタンを、画面の部分だけで作ります。このページでは、エージェントを動かすマシンで動く部分も書きます。

セッションのフォルダーの、commit していない変更を見るプラグインを作ります。セッションのヘッダーに「変更」のボタンを足し、押すと右のパネルにファイルの一覧を出します。

### 1. SDK を入れる

Node.js 24 以上を使います。SDK は GitHub Packages にあり、公開のパッケージでも、読むのに GitHub のトークンが要ります。`read:packages` だけを付けた [personal access token（classic）](https://docs.github.com/ja/packages/working-with-a-github-packages-registry/working-with-the-npm-registry)を作り、`<トークン>` と置き換えます。

```sh
npm config set @4rtofl:registry https://npm.pkg.github.com
npm config set //npm.pkg.github.com/:_authToken "<トークン>"
```

トークンは `~/.npmrc` に保存されます。GitHub Packages のトークンをもう設定してあれば、置き換わります。

GitHub CLI にログインしていれば、トークンを作らずに、次のようにも設定できます。`~/.npmrc` に入るのは GitHub CLI が使っているトークンで、リポジトリの読み書きなど、GitHub CLI に許した権限をすべて持っています。

```sh
gh auth refresh -s read:packages
npm config set @4rtofl:registry https://npm.pkg.github.com
npm config set //npm.pkg.github.com/:_authToken "$(gh auth token)"
```

フォルダーを作って、SDK とアイコンを入れます。

```sh
mkdir changes && cd changes
npm init -y
npm install -D @gasho/plugin-sdk@npm:@4rtofl/gasho-plugin-sdk@^1
npm install -D lucide-react
```

### 2. 名前と、入っているものを書く

`gasho-plugin.json` に書きます。

```json
{
  "id": "changes",
  "name": "変更",
  "version": "0.1.0",
  "description": "セッションのフォルダーの、commit していない変更を見る",
  "genre": "integration",
  "api": "1.3",
  "web": { "js": "web.js" },
  "daemon": { "js": "daemon.js" },
  "methods": { "list": { "kind": "read" } }
}
```

- **`genre`**：プラグインの一覧での分類です。`integration`（連携）・`workflow`（作業の管理）・`monitoring`（監視）・`appearance`（見た目）・`devtools`（開発ツール）・`theme`（テーマ）・`other`（その他）から 1 つ選びます
- **`permissions`**：指示を送る・セッションを起動するなど、[上の表の権限](#入れる前に確かめること)が要ることをするときに足します（例：`"permissions": ["session.input", "session.launch"]`）。このプラグインは読むだけなので、要りません

### 3. マシンで動く部分を書く

`src/daemon/index.ts` に、画面から呼ばれるメソッドを書きます。`ctx.session` は、画面で開いているセッションです。

```ts
import {
  defineDaemonPlugin,
  PluginError,
} from "@gasho/plugin-sdk/daemon";

export default defineDaemonPlugin({
  methods: {
    async list(_params, { exec, session }) {
      if (!session) throw new PluginError("セッションを開いてください。");
      const args = ["status", "--porcelain"];
      const { stdout } = await exec("git", args, { cwd: session.cwd });
      return stdout.split("\n").filter((line) => line !== "");
    },
  },
});
```

### 4. 画面の部分を書く

`src/web/index.tsx` に、2 つに分けて書きます。はじめは、パネルの中身です。`useRequest` が、手順 3 の `list` を呼び、返った行を並べます。

```tsx
import {
  definePlugin,
  Panel,
  type PanelProps,
  useRequest,
} from "@gasho/plugin-sdk";
import { FileDiff } from "lucide-react";

function Changes({ machine, session }: PanelProps) {
  const { data, error } = useRequest<string[]>({
    machine: machine.id,
    sessionId: session.sessionId,
    method: "list",
  });
  return (
    <Panel title="未コミットの変更">
      {error ?? (
        <ul>
          {data?.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
```

同じファイルの続きに、ヘッダーのボタンを書きます。`panel` の `id` と、`sessionPanels` の名前をそろえると、押したときにそのパネルが開きます。

```tsx
export default definePlugin({
  sessionHeader: [
    {
      id: "changes",
      label: "変更",
      icon: FileDiff,
      when: ({ daemon }) => daemon.ready,
      panel: { id: "changes" },
    },
  ],
  sessionPanels: { changes: Changes },
});
```

### 5. ビルドして、Gasho に入れる

Gasho サーバーを入れたマシンで流します。`--link` は、ビルドした `dist/` をその場所のまま使う入れ方です。

```sh
npx gasho-plugin build
gasho-hub plugin add --link dist
```

ブラウザーで `http://<Gasho サーバー>:7740` を開き、セッションを開くと、ヘッダーに「変更」が出ます。

続けて直すときは、`npx gasho-plugin build --watch` を動かしておきます。保存するたびにビルドされ、開いている画面と、マシンで動く部分が入れ替わります。

## 画面に足せる場所

`definePlugin` に書きます。

| 書くもの | 出るところ |
| --- | --- |
| `sidebar`・`pages` | サイドバーの項目と、押すと開くページ |
| `pagePanels` | そのページの右のパネル |
| `homeTiles` | ホームのタイル |
| `sessionHeader`・`sessionPanels` | セッションのヘッダーの項目と、右のパネル |
| `worktreeTabs`・`worktreeViews` | セッションと並ぶタブと、その中身 |
| `conversationEnd`・`replyCardEnd` | 会話の末尾と、最新の回答の下 |
| `answerSelection` | 回答の中で選んだ文の下 |
| `composerFooter`・`sessionFooter` | 入力欄の下の行と、画面のいちばん下の行 |
| `sessionList`・`worktreeGroupings` | サイドバーの一覧と、その分け方 |
| `fileViewers`・`attachmentViewers` | ファイルと添付の表示 |
| `settings` | 設定の画面 |

それぞれの形と、使える API の版は、[SDK の型](https://github.com/4rtofl/Gasho.Web/blob/main/packages/plugin-sdk/src/index.ts)に書いてあります。`gasho-plugin.json` の `api` には、使ったもののうち、いちばん新しい版を書きます。

## マシンで動く部分で使えるもの

メソッドは、画面から渡された引数と `ctx` を受け取ります。

| 名前 | 使いみち |
| --- | --- |
| `ctx.session` | 画面で開いているセッション。フォルダー（`cwd`）や、その中のリポジトリ（`repo()`）が分かる |
| `ctx.exec(command, args)` | コマンドを動かす。初めは 30 秒と 8 MB までで、変えられる |
| `ctx.github.read`・`ctx.github.write` | GitHub CLI を動かす。`write` を使えるのは、`methods` の `kind` を `write` にしたメソッドだけ |
| `ctx.settings` | 設定の値 |
| `ctx.dataDir` | そのプラグインだけのフォルダー。更新しても、外しても残る |
| `ctx.emit(topic, data)` | 画面に知らせる。画面では `useEvent` で受け取る |

- 引数はブラウザーから来るので、使う前に確かめます
- `PluginError` に書いた文は、そのまま画面に出ます。ほかのエラーは「処理に失敗しました」とだけ出て、中身は `gasho-daemon` のログに残ります
- 呼ばれなくても続ける処理は `start(ctx)` で始め、`stop()` で終えます

## 設定の画面とテーマ

`gasho-plugin.json` に書くだけで足せます。

- **設定**：`settings` に、項目ごとの `type`（`boolean`・`number`・`string`・`select`）・`scope`・`default`・`label` を書くと、設定の画面に入力欄が出ます。`scope` を `server` にすると、すべての端末で同じ値になります
- **テーマ**：`theme` に `background` や `primary` などの色を書きます。`web` も `daemon` も要りません。[ayu Dark の `gasho-plugin.json`](https://github.com/4rtofl/Gasho.Plugins/blob/main/ayu-dark/gasho-plugin.json) がそのまま見本になります

## Rust で作る（API 2.x）

プラグインの部分を Rust で書き、WebAssembly にして動かす形も作っています。エージェントを動かすマシン・Gasho サーバー・アプリで動く部分を作れます。自分で作ったものがアプリに画面を出せる場所は、いまは、回答の中で選んだ文のそばだけです。

こちらは、できることが限られています。開けるのはそのプラグインのフォルダーだけで、ネットワークにはつながりません。コマンドは、`gasho-plugin.json` に書いたものだけを動かせます。

書き方は、[Gasho.Plugins の README](https://github.com/4rtofl/Gasho.Plugins#rust-で書くプラグインの-api-2x) にあります。

## 使う・配る

- **自分の Gasho で使う**：`gasho-hub plugin add dist` で、ビルドしたものを写して入れます。一覧は `gasho-hub plugin list`、外すのは `gasho-hub plugin remove <ID>` です
- **公開の一覧に足す**：[Gasho.Epic の Issue](https://github.com/4rtofl/Gasho.Epic/issues/new/choose) の「変更の提案」で知らせてください。一覧のプラグインは [4rtofl/Gasho.Plugins](https://github.com/4rtofl/Gasho.Plugins) に置いています
- **チームの一覧に替える**：Gasho サーバーの `hub.env` に `GASHO_PLUGIN_REPO=<owner>/<リポジトリ>` を書きます。そのリポジトリには、Gasho.Plugins と同じ形のリリース（`catalog.json`）が要ります
