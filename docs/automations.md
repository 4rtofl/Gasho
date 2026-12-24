<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# 自動処理

GitHub の出来事や決まった時刻、ほかのセッションが質問で止まったことをきっかけに、セッションを起動して指示を送る機能です。アプリの画面では「Reactions」と出ます。

たとえば、次のことを任せられます。

- PR に「変更の要求」のレビューが付いたら、その worktree で指摘に対応する
- PR の CI が落ちたら、原因を調べて直す
- レビューを頼まれたら、差分を読んで要点をまとめる
- 平日の朝 9 時に、開いている Issue と PR の状況をまとめる

GitHub の出来事は、working server の GitHub CLI で見ます。先に `gh auth login` でログインしておきます。

## 作る

1. サイドバーの「Reactions」を開いて「新しい Reaction」を押し、絵文字と名前を決めて「作成する」を押す
2. 開いた会話に、いつ何をするかを書く

   ```text
   my-org/my-app の PR に変更の要求のレビューが付いたら、
   その worktree で指摘に対応して
   ```

3. リポジトリや相手が決まらなければ聞き返されるので、答える。決まった内容が表で返ってきたら、そのときから有効になる

きっかけや送る文を変えるときも、同じ会話に書きます。

ほかのセッションで「CI が落ちたら直すセッションを立てて」のように頼んでも作れます。その場合は、登録する前に内容を見せて、よいかを聞きます。

## きっかけ

| きっかけ | 絞り込めること |
| --- | --- |
| PR にレビューが付いた | 書いた人、判定（承認・変更の要求・コメント）、本文にある文字 |
| PR のレビューを頼まれた | 頼まれた人（自分など）、PR を立てた人 |
| PR の CI が終わった | 成功したか、失敗したか |
| Issue か PR にコメントが付いた | Issue か PR か、書いた人、本文にある文字 |
| 決まった時刻になった | 時刻と曜日。時刻は working server の時計で見る |
| Claude Code のセッションが止まった | フォルダー、質問で止まったか・返答を終えたか、質問や最後の返答にある文字 |

レビューの依頼は、人への依頼だけを見ます。チームへの依頼では起動しません。

セッションのきっかけでは、権限の確認や計画の承認で止まったとき、自動処理が起動したセッションが止まったときは、起動しません。起動する前に自分で答えたときも、起動しません。

## セッションを起動するフォルダー

次のどちらかを選びます。

- **PR のブランチの worktree**：Gasho に登録したリポジトリの worktree から、その PR のブランチのものを探して起動します。worktree が無いときと、fork からの PR のときは、新しく作らずに見送ります
- **決めたフォルダー**：いつも同じフォルダーで起動します

セッションのきっかけでは、止まったセッションと同じフォルダーでも起動できます。

Claude Code がまだ信頼していないフォルダーでは起動できません。先に、そのフォルダーで一度セッションを起動して、信頼しておきます。

## 結果を見る

起動したセッションの最後の返答が、作るときに使った会話に投稿として並びます。「セッションを開く」で、途中の作業も読めます。

起動した時刻と、見送った出来事の理由は、左の一覧の「記録」に残ります。

## 止める・今すぐ動かす

その会話の見出しに、止める・動かすを切り替えるスイッチと、「今すぐ動かす」のボタンがあります。

- 止めているあいだに起きた出来事では、動かし直しても起動しません
- PR のブランチの worktree で起動するものは、どの PR か決まらないので、「今すぐ動かす」は使えません

## 知っておくこと

- GitHub は 1 分おきに見ます。出来事から起動するまで、1 分ほどかかることがあります
- 同じ出来事では、1 つの自動処理につき 1 度だけ起動します
- 起動するセッションは、全部の自動処理を合わせて 1 日 20 個までです。超えた分は見送り、「記録」に残します
- working server が止まっていたあいだの GitHub の出来事は、次に動いたときに処理します。時刻のきっかけは、過ぎた最後の 1 回だけ動きます

## コマンドで作る

working server のターミナルからも、作ったり直したりできます。

```sh
gasho-daemon automation add --name レビュー対応 \
  --on review --state changes_requested --repo my-org/my-app \
  --worktree --prompt 'PR #{number} のレビューの指摘に対応して'
```

| `--on` | 条件 |
| --- | --- |
| `review` | `--author <ID>`、`--state approved`（`changes_requested`・`commented`）、`--body <文字>` |
| `review-request` | `--reviewer <ID>`（自分は `@me`）、`--author <ID>` |
| `checks` | `--conclusion success`（`failure`） |
| `comment` | `--comment-on issue`（`pr`）、`--author <ID>`、`--body <文字>` |
| `schedule` | `--at 09:00`、`--days mon,tue,wed,thu,fri`（省くと毎日） |
| `session` | `--in <フォルダー>`（必ず書く。その下のフォルダーも見る）、`--state question`（質問で止まった。`ended` は返答を終えた）、`--body <文字>` |

`<ID>` は GitHub のユーザー名です。フォルダーは `--worktree`（PR のブランチの worktree）か `--cwd <フォルダー>` で決めます。`--chrome` を付けると、ブラウザーを操作できる Claude in Chrome つきで起動します。

送る文の次の部分は、出来事に合わせて置き換わります。

| 書き方 | 入るもの |
| --- | --- |
| `{number}` | Issue か PR の番号 |
| `{repo}` | リポジトリ（`my-org/my-app` の形） |
| `{branch}` | PR のブランチ |
| `{url}` | Issue・PR・レビュー・コメントの URL |
| `{author}` | レビューやコメントを書いた人。レビューの依頼では、PR を立てた人 |
| `{title}` | Issue か PR の題。セッションのきっかけでは、止まったセッションの名前 |
| `{session}`・`{cwd}` | 止まったセッションの ID と、そのフォルダー。セッションのきっかけだけで使える |

質問で止まったセッションには、起動したセッションから `gasho-daemon session answer <ID>` で答えられます。ID だけで流すと、質問と選択肢が出ます。`--id <質問の ID> --answer <答え>` を付けると、答えを送ります。

作ったものは、名前で指して操作します。

```sh
gasho-daemon automation list
gasho-daemon automation edit レビュー対応 --author alice
gasho-daemon automation pause レビュー対応
gasho-daemon automation resume レビュー対応
gasho-daemon automation runs レビュー対応 --limit 20
gasho-daemon automation remove レビュー対応
```
