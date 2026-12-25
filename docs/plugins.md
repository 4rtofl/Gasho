<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# プラグイン

Gasho の画面や機能を拡張する仕組みです。公開されているプラグインをインストールできるほか、TypeScript または Rust で自作できます。

現在アプリで動作するのは、配色を変更する 2 つのテーマ（ayu Dark と VS Code Dark 2026）、フォルダーを選ばずに AI とチャットできる Just Chat、回答の中で選択した語の意味を表示する Word Meaning です。ほかのプラグインの画面は、ブラウザーで開いた Gasho（`http://<Gasho サーバー>:7740`）に表示されます。アプリへの対応は、[4rtofl/Gasho.Epic#1678](https://github.com/4rtofl/Gasho.Epic/issues/1678) で進めています。

公開中のプラグインは、[プラグインのページ](https://gasho.app/plugins/)で確認できます。必要なものと、使い方・設定は「[公開中のプラグイン](published-plugins.md)」にまとめています。

## インストールとアンインストール

プラグインの一覧は、Gasho サーバーが GitHub CLI を使って取得します。先に、Gasho サーバーをインストールしたマシンで `gh auth login` を実行し、ログインしておいてください。

1. サイドバーの「プラグイン」を開き、「探す」を押す
2. プラグインを選択し、[権限](#プラグインの権限)と動作する場所を確認して「入れる」を押す。インストール後、すぐに有効になる

有効・無効の切り替えとアンインストール（「外す」）は、「入れているもの」で行います。新しいバージョンがあるプラグインは「更新」に表示されます。

## プラグインの権限

TypeScript で作成されたプラグインは、Gasho と同じ権限で動作します。作者とコードを信頼できるプラグインだけをインストールしてください。

- 画面側の処理は、指示の送信や権限の確認への回答を含め、Gasho の画面でできるすべての操作を実行できます
- マシン側の処理は、エージェントを実行するすべてのマシンで、`gasho-daemon` と同じユーザーとして動作します。そのユーザーのファイルを読み書きしたり、コマンドを実行したりできます

画面に表示される権限の一覧は、プラグインが行う操作を示すもので、TypeScript の処理は一覧にない操作も実行できます。[Rust で作成されたマシン側の処理](#rust-で作るapi-2x)は、権限のない操作を実行できません。

| 権限 | 内容 |
| --- | --- |
| `session.input` | セッションに指示を送る |
| `session.launch` | セッションを起動する |
| `session.remove` | セッションを削除する |
| `session.notification` | 回答の完了を受け取り、通知の文面を変更する |
| `worktree.remove` | worktree を削除する |
| `terminal` | ターミナルを開く |
| `process` | `gasho-plugin.json` に記述したコマンドを実行する |
| `github.read` | GitHub の Issue や PR などを読む |
| `github.write` | コメントの投稿やマージなど、GitHub に書き込む |
| `files.read` | Git リポジトリのファイルを読む |
| `session.read` | セッションの指示と回答を読む |
| `session.ask` | セッションを複製し、複製したほうに質問する |

`process` から下は、Rust で作成されたマシン側の処理だけが使う権限です。

プラグインを実行したくないマシンでは、`~/.config/gasho/daemon.env` に `GASHO_PLUGINS=none` と記述し、[`gasho-daemon` を再起動](daemon-setup.md#設定)してください。

## プラグインを作る

プラグインの処理は、Gasho の画面で動作する「画面側」と、エージェントを実行するマシンで動作する「マシン側」に分かれています。初めて作る場合は、押すと指示を送るボタンを画面側の処理だけで作る[入門ページ](https://gasho.app/plugins/make/)がおすすめです。このページでは、マシン側の処理も使うプラグインを作ります。

作成するのは、セッションのフォルダーにある未コミットの変更を表示するプラグインです。セッションのヘッダーに「変更」ボタンを追加し、押すと右のパネルにファイルの一覧を表示します。

### 1. SDK をインストールする

Node.js 24 以上が必要です。SDK は GitHub Packages で公開しており、公開パッケージのインストールにも GitHub のトークンが必要です。`read:packages` の権限だけを付けた [personal access token（classic）](https://docs.github.com/ja/packages/working-with-a-github-packages-registry/working-with-the-npm-registry)を作成し、`<トークン>` を置き換えて実行します。

```sh
npm config set @4rtofl:registry https://npm.pkg.github.com
npm config set //npm.pkg.github.com/:_authToken "<トークン>"
```

トークンは `~/.npmrc` に保存されます。GitHub Packages のトークンを設定済みの場合は、上書きされます。

GitHub CLI にログインしている場合は、トークンを作成せずに次の方法でも設定できます。ただし、`~/.npmrc` に保存されるのは GitHub CLI が使用しているトークンで、リポジトリの読み書きなど、GitHub CLI に許可した権限をすべて持っています。

```sh
gh auth refresh -s read:packages
npm config set @4rtofl:registry https://npm.pkg.github.com
npm config set //npm.pkg.github.com/:_authToken "$(gh auth token)"
```

フォルダーを作成し、SDK とアイコンのパッケージをインストールします。

```sh
mkdir changes && cd changes
npm init -y
npm install -D @gasho/plugin-sdk@npm:@4rtofl/gasho-plugin-sdk@^1
npm install -D lucide-react
```

`E401` または `E403` のエラーになる場合は、トークンに `read:packages` の権限があるか確認してください。

### 2. gasho-plugin.json を作成する

プラグインの名前や構成を `gasho-plugin.json` に記述します。

```json
{
  "id": "changes",
  "name": "変更",
  "version": "0.1.0",
  "description": "セッションのフォルダーの未コミットの変更を表示する",
  "genre": "integration",
  "api": "1.3",
  "web": { "js": "web.js" },
  "daemon": { "js": "daemon.js" },
  "methods": { "list": { "kind": "read" } }
}
```

- **`genre`**：プラグインの一覧での分類です。`integration`（連携）・`workflow`（作業の管理）・`monitoring`（監視）・`appearance`（見た目）・`devtools`（開発ツール）・`theme`（テーマ）・`other`（その他）から 1 つ選択します
- **`api`**：使用する機能に対応した、プラグイン API の[バージョン](#画面に追加できる場所)です
- **`web`・`daemon`**：画面側とマシン側の、ビルドで `dist/` に作られるファイルの名前です
- **`permissions`**：指示の送信やセッションの起動など、[権限が必要な操作](#プラグインの権限)を行う場合に追加します（例：`"permissions": ["session.input", "session.launch"]`）。このプラグインは読み取りだけを行うため、不要です

### 3. マシン側の処理を書く

`src/daemon/index.ts` に、画面から呼び出すメソッドを記述します。2 つ目の引数の `session` は、画面で開いているセッションを表します。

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

### 4. 画面側の処理を書く

`src/web/index.tsx` に、パネルとボタンを順に記述します。まず、パネルの内容です。`useRequest` で手順 3 の `list` を呼び出し、返された行を一覧で表示します。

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

続けて、同じファイルにヘッダーのボタンを記述します。`panel` の `id` と `sessionPanels` のキーを一致させると、ボタンを押したときに対応するパネルが開きます。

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

エディターに型エラーが表示される場合は、`npm install -D @types/react` を実行し、`jsx` を `react-jsx` にした `tsconfig.json` を追加します。

### 5. ビルドして Gasho にインストールする

Gasho サーバーをインストールしたマシンで、次のコマンドを実行します。`--link` を付けると、ビルドした `dist/` をコピーせずに直接参照します。

```sh
npx gasho-plugin build
gasho-hub plugin add --link dist
```

ブラウザーで `http://<Gasho サーバー>:7740` を開いてセッションを表示すると、ヘッダーに「変更」ボタンが追加されています。

開発中は `npx gasho-plugin build --watch` を実行しておくと、ファイルを保存するたびにビルドされ、開いている画面とマシン側の処理に反映されます。

## 画面に追加できる場所

`definePlugin` に指定できる項目は、次のとおりです。

| 項目 | 表示される場所 |
| --- | --- |
| `sidebar`・`pages` | サイドバーの項目と、押すと開くページ |
| `pagePanels` | 上記のページの右のパネル |
| `homeTiles` | ホームのタイル |
| `sessionHeader`・`sessionPanels` | セッションのヘッダーの項目と、右のパネル |
| `worktreeTabs`・`worktreeViews` | セッションと並ぶタブと、その内容 |
| `conversationEnd`・`replyCardEnd` | 会話の末尾と、最新の回答の下 |
| `answerSelection` | 回答の中で選択した文の下 |
| `composerFooter`・`sessionFooter` | 入力欄の下の行と、画面の一番下の行 |
| `sessionList`・`worktreeGroupings` | サイドバーの一覧と、そのグループ分け |
| `fileViewers`・`attachmentViewers` | ファイルと添付ファイルの表示 |
| `settings` | 設定画面 |

会話・入力欄・ターミナル・Markdown の表示には、SDK のコンポーネントを使えます。作りたいものに近い[公開中のプラグインのコード](https://github.com/4rtofl/Gasho.Plugins)も参考になります。右のパネルを作る場合は Git、サイドバーから開くページを作る場合はカンバンが近い例です。

各項目の型と、その項目に必要な API のバージョンは、[SDK の型定義](https://github.com/4rtofl/Gasho.Web/blob/main/packages/plugin-sdk/src/index.ts)に記載しています。`gasho-plugin.json` の `api` には、使用した項目に必要なバージョンのうち、最も新しいものを指定してください。

## マシン側で使える API

メソッドは、画面から渡された引数と `ctx` を受け取ります。

| 名前 | 用途 |
| --- | --- |
| `ctx.session` | 画面で開いているセッション。フォルダー（`cwd`）や、フォルダー内のリポジトリ（`repo()`）を取得できる |
| `ctx.exec(command, args)` | コマンドを実行する。初期設定の上限は 30 秒・8 MB で、変更できる |
| `ctx.github.read`・`ctx.github.write` | GitHub CLI を実行する。`write` を使用できるのは、`methods` の `kind` を `write` にしたメソッドだけ |
| `ctx.settings` | 設定の値 |
| `ctx.dataDir` | プラグイン専用のフォルダー。更新やアンインストールの後も残る |
| `ctx.emit(topic, data)` | 画面にイベントを送る。画面側では `useEvent` で受け取る |

- 引数はブラウザーから渡されるため、使用する前に検証してください
- `PluginError` のメッセージは、そのまま画面に表示されます。ほかのエラーでは「処理に失敗しました。」と表示され、詳細は `gasho-daemon` のログに記録されます
- 呼び出しの有無にかかわらず動作させる処理は、`start(ctx)` で開始し、`stop()` で終了します

## 設定画面とテーマ

設定画面とテーマは、`gasho-plugin.json` に記述するだけで追加できます。

- **設定**：`settings` に、項目ごとの `type`（`boolean`・`number`・`string`・`select`）・`scope`・`default`・`label` を記述すると、設定画面に入力欄が表示されます。`scope` を `server` にすると、すべての端末で同じ値を使用します
- **テーマ**：`theme` に `background` や `primary` などの色を記述します。`web` と `daemon` は不要です。[ayu Dark の `gasho-plugin.json`](https://github.com/4rtofl/Gasho.Plugins/blob/main/ayu-dark/gasho-plugin.json) が参考になります。色を選びながら作る場合は、[カスタマイズのページ](https://gasho.app/customize/#color)で作成したファイルをコピーできます

作成したテーマが反映されるのは、ブラウザーで開いた Gasho だけです。アプリの配色は、プラグインではなく、[「設定」の「表示」](usage.md#設定を変更する)で選択します。

作成したテーマは、Gasho サーバーのマシンで `gasho-hub plugin add <フォルダー>` を実行するとインストールされます。コマンドでインストールした場合、使用中のテーマは自動では無効になりません。先に、アプリの「プラグイン」で無効にしてください。文字や線の一部にはダークテーマ用の色が残るため、現時点では暗い配色をおすすめします。

## Rust で作る（API 2.x）

プラグインは Rust でも作成でき、WebAssembly として実行されます。この方式は開発中です。エージェントを実行するマシン・Gasho サーバー・アプリで動作する処理を作成できますが、自作のプラグインがアプリに画面を表示できる場所は、現時点では回答の中で選択した文の周辺だけです。

TypeScript のプラグインと異なり、実行できる操作が制限されています。自由に読み書きできるのはプラグイン専用のフォルダーだけで、ネットワークには接続できません。コマンドの実行や、リポジトリのファイル・GitHub・会話の読み取りには、`gasho-plugin.json` の `wasm` の `permissions` に[権限](#プラグインの権限)を記述します。

作成方法は、[Gasho.Plugins の README](https://github.com/4rtofl/Gasho.Plugins#rust-で書くプラグインの-api-2x) をご覧ください。

## 作成したプラグインを使う・配布する

- **自分の Gasho で使う**：`gasho-hub plugin add dist` を実行すると、ビルドしたファイルをコピーしてインストールします。一覧は `gasho-hub plugin list`、アンインストールは `gasho-hub plugin remove <ID>` です
- **公開の一覧に追加する**：[Gasho.Epic の Issue](https://github.com/4rtofl/Gasho.Epic/issues/new/choose) の「変更の提案」からお知らせください。一覧のプラグインは [4rtofl/Gasho.Plugins](https://github.com/4rtofl/Gasho.Plugins) で管理していて、Issue と PR のルールは [`AGENTS.md`](https://github.com/4rtofl/Gasho.Plugins/blob/main/AGENTS.md) にあります
- **チーム独自の一覧を使う**：Gasho サーバーの `hub.env` に `GASHO_PLUGIN_REPO=<owner>/<リポジトリ>` を設定します。指定するリポジトリには、Gasho.Plugins と同じ形式のリリース（`catalog.json`）が必要です
