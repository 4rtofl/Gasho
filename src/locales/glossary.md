<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# 用語集

サイトの文を訳すときに、同じ語をいつも同じ訳にするための表です。訳の足し方は、README の「[サイトの文を編集する](../../README.md#サイトの文を編集する)」にあります。

アプリの画面に出る語は、アプリの訳（[4rtofl/Gasho.GPUI](https://github.com/4rtofl/Gasho.GPUI) の `locales/` に入る予定。[4rtofl/Gasho.Epic#1290](https://github.com/4rtofl/Gasho.Epic/issues/1290)）と同じにします。図の中の画面と、読んだ人がインストールしたアプリの画面で、語が違わないようにするためです。日本語と英語のほかの言語の訳と、その言語の決まり（引用符・話し方など）は、`src/locales/<言語>/glossary.md` に書きます。

## 訳し方

- 1 文ずつ置き換えず、読む人が開発者向けのサイトで普通に見る言い方で書く。見出しとボタンは短くする
- 日本語の文にあることだけを書く。事実を足さず、減らさない。ほかの製品と比べる言葉や「唯一」「初めて」も足さない
- `{ $count }` などの値・リンクの行き先・`<code>` の中のコマンドは変えない。値を置く場所は、語順に合わせて動かす
- `<br>` は図の行の区切り、`<span class="phrase">` は途中で折り返さない語のまとまりなので、訳した文の切れ目に付け直す。改行が要らなければ外す
- 数で形の変わる語は、Fluent の書き分け（`{ $count -> [one] … *[other] … }`）で、その言語の形をすべて書く
- 文の始めか終わりに空白が要るときは `{ " " }` と書く
- 句読点と引用符は、その言語のものを使う

英語は、文の始めだけを大文字にします（`See all plugins`）。見出しとボタンにはピリオドを付けません。アポストロフィーは `’`、引用符は `“ ”` を使います。

## 訳さずに書くもの

Gasho・Gasho Canary・Gasho Senju・gasho-hub・gasho-daemon・Just Chat・Reactions（1 つは Reaction）・Claude Code・Claude・Codex・Antigravity・Qwen Code・GitHub・Git・ADE・PR・CI・Beta・worktree・working server・Effort・プラグインの名前・モデルの名前・コマンド・ファイルの名前

## アプリの画面と同じ語

| 日本語                           | 英語                             | 何を指すか                                                                 |
| -------------------------------- | -------------------------------- | -------------------------------------------------------------------------- |
| Gasho サーバー                   | Gasho server                     | gasho-hub が動くマシン。アプリと、エージェントを実行するマシンがつながる   |
| 端末（Gasho を使う機械）         | device                           | Gasho を開いているパソコンやスマートフォン。サイドバーの「端末」は Devices |
| ターミナル                       | terminal                         | コマンドを打つ画面                                                         |
| 登録コード                       | registration code                | アプリやマシンを Gasho サーバーに登録するときに入れるコード                |
| リポジトリ・ブランチ・フォルダー | repository, branch, folder       |                                                                            |
| セッション                       | session                          | Gasho から見て操作できる、エージェント 1 つ分                              |
| セッションを起動する             | start a session                  |                                                                            |
| 会話                             | conversation                     |                                                                            |
| 会話の見出し                     | conversation heading             | 会話や回答に付く短い題。繰り返すときは heading だけでよい                  |
| 指示                             | prompt                           | 使う人がエージェントに送る文                                               |
| 回答                             | reply                            | エージェントの答え                                                         |
| 「2 件目」（会話の中の順番）     | turn 2                           | 1 つの指示と、その回答までのひとまとまり                                   |
| 作業の工程                       | steps                            |                                                                            |
| 作業が続く                       | work continues                   | 画面を閉じても止まらないこと。エージェントが主語なら keeps working         |
| 回答の中のグラフ・表             | chart, table                     | アプリの「表で見る」は Show table                                          |
| エージェント                     | agent                            |                                                                            |
| ツール・スキル                   | tool, skill                      |                                                                            |
| 確認待ち                         | waiting for you                  | 使う人が答えるのを、エージェントが待っている                               |
| 待機中                           | idle                             | 作業が終わり、次の指示を待っている                                         |
| 作業中・完了                     | working, done                    |                                                                            |
| 権限の確認                       | permission request               |                                                                            |
| 許可・拒否                       | allow, deny                      |                                                                            |
| 今後も許可                       | always allow                     | コマンドが続くときは `Always allow (Bash(npm test:*))`                     |
| 画面の許可                       | screen permission                | エージェントがパソコンの画面を使う前の確認                                 |
| 画面を見る・操作する             | view, control                    | 画面の許可の 2 つの段階                                                    |
| 今回だけ・このセッションのあいだ | just this once, for this session | 画面の許可への答え。断るは Deny                                            |
| 計画の承認                       | plan approval                    |                                                                            |
| いまの様子                       | right now                        | 作業中のエージェントがしていること                                         |
| アカウント・ログイン             | account, login                   | 動詞は log in                                                              |
| 使用量・上限                     | usage, limit                     | 「5 時間の上限」は 5-hour limit                                            |
| プラグイン                       | plugin                           |                                                                            |
| 入れる・外す（プラグイン）       | install, remove                  |                                                                            |
| 自動処理                         | automation                       | アプリの画面では Reactions                                                 |
| 変更の要求（レビュー）           | changes requested                |                                                                            |
| ホーム・設定                     | Home, Settings                   | サイドバーの項目                                                           |

## サイトの文に出る語

| 日本語                             | 英語                                        | 何を指すか                                                                |
| ---------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------- |
| 自分で作り変えられる、次世代の ADE | A next-gen ADE you can make your own        | トップページの見出し                                                      |
| ADE                                | ADE                                         | 見出しのすぐ下の文に、略さない形（agentic development environment）を書く |
| ブラウザーで試す                   | Try the demo                                | 決まった流れをサイトの中で動かすページ                                    |
| 以前のブラウザー版                 | the old browser version                     | 提供を終了した、ブラウザーで開く Gasho。上の Try the demo と区別する      |
| 準備中（プラグイン）               | Not available yet                           | アプリでまだ使えないプラグインの印                                        |
| カスタマイズ                       | customization                               |                                                                           |
| トリガー                           | trigger                                     | 自動処理が始まるきっかけ                                                  |
| 実行するマシン                     | the machines agents run on                  |                                                                           |
| 手元のパソコン                     | your computer                               | Gasho のアプリを開いているパソコン。手順の中では「このパソコン」とも書く  |
| エージェントが操作するパソコン     | the computer the agent controls             | Gasho Senju を入れたパソコン。エージェントが画面を見て操作する            |
| サーバーの置き場所                 | server location                             |                                                                           |
| カンバン・列                       | Kanban, column                              | 狭い所では board                                                          |
| 自分の番・レビュー待ち             | Your turn, In review                        | カンバンの列の名前                                                        |
| 画面操作                           | screen control                              | エージェントが、アプリの画面を見て操作する                                |
| データの流れ                       | where data goes                             |                                                                           |
| 経路・保存場所                     | route, where it’s saved                     |                                                                           |
| 常時稼働のマシン                   | always-on machine                           |                                                                           |
| Gasho の開発元                     | Gasho’s developers                          |                                                                           |
| 更新の確認                         | update check                                |                                                                           |
| 正式版                             | the stable version                          | Gasho Canary のあとに公開するもの                                         |
| 試験中の機能（Beta）               | features that are still being tested (Beta) |                                                                           |
| クイックスタート                   | Quickstart                                  | Docs の最初のページ                                                       |
| よくある質問・料金・ダウンロード   | FAQ, Pricing, Download                      | メニューの名前                                                            |
