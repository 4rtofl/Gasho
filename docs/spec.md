<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# 仕組み

Gasho は、アプリ・Gasho サーバー・`gasho-daemon` に分かれています。セッションはエージェントを動かすマシンで動き、アプリはその様子を見て、指示を送ります。

指示・回答・コード・ログインが、それぞれどこを通ってどこに残るかは、[図で見られます](https://gasho.app/how-it-works/)。指示も回答も、自分で入れた Gasho サーバーを通り、Gasho の開発元には届きません。

## それぞれがすること

| 名前 | 動くところ | すること |
| --- | --- | --- |
| アプリ | 手元のパソコン | 画面を出し、押したことや書いた指示を Gasho サーバーに送る |
| `gasho-hub` | Gasho サーバー（ポート 7742） | アプリと `gasho-daemon` のあいだでやり取りを渡す。登録・通知・設定を保存する |
| `gasho-web` | Gasho サーバー（ポート 7740） | ブラウザーで開く画面を配る |
| `gasho-daemon` | エージェントを動かすマシン | セッションを起動し、会話・Git・ファイルを読んで送る |
| `gasho-terminal-host` | エージェントを動かすマシン | ターミナルの代わりに Claude Code を動かす。`gasho-daemon` とは別に動くので、`gasho-daemon` を更新してもセッションは止まらない |
| `gasho-senju` | 画面のあるパソコン | 画面を撮り、マウスとキーボードの操作を送る（Beta） |

アプリも `gasho-daemon` も、自分から Gasho サーバーにつなぎます。外からの接続を受けるのは、Gasho サーバーのマシンだけです。

## 指示を送ってから、回答が出るまで

1. アプリが、指示を Gasho サーバーに送る
2. Gasho サーバーが、そのセッションのあるマシンの `gasho-daemon` に渡す
3. `gasho-daemon` が、エージェントに送る。Claude Code には、ターミナルに打つのと同じように入れる。Codex・Antigravity・Qwen Code には、公式のコマンドがほかのプログラム向けに用意している方法（Codex は app-server、ほかの 2 つは ACP）で送る
4. エージェントが会話の記録に書き足した分を、`gasho-daemon` が読んで Gasho サーバーに送る
5. Gasho サーバーが、その会話を開いている画面に渡す

Claude Code も Codex も、公式のコマンドをそのまま動かします。使えるモデルや使用量の上限は、いつもの使い方と同じです。

## どこに何が残るか

| もの | 残るところ | 残るあいだ |
| --- | --- | --- |
| コードと worktree | エージェントを動かすマシン | 自分で消すまで |
| Claude Code の会話の記録 | そのマシンの `~/.claude/projects/` | [Claude Code の設定](https://code.claude.com/docs/ja/data-usage)のとおり。はじめは 30 日 |
| その記録の、セッションが開いているあいだの分 | [Anthropic のサーバー](iphone.md#会話の記録が残る場所) | Anthropic が決めている |
| 指示に添えたファイル | そのマシンの `~/.local/share/gasho/attachments/` | セッションを終わらせるまで。休止しても残る |
| エージェントのログイン | そのマシン。それぞれの公式のコマンドが保存する | ログアウトするまで |
| 操作の記録（指示と回答の、はじめの 300 文字まで） | Gasho サーバーの `~/.local/share/gasho/hub.db` | 7 日 |
| 通知（回答は、はじめの 300 文字まで） | 同じ `hub.db` | 30 日 |
| 日ごとのトークンの使用量 | 同じ `hub.db` | 370 日 |
| いまのセッションの一覧（名前、フォルダー、送信や確認を待つ内容） | 同じ `hub.db` | 変わるたびに書き直す |
| 登録、worktree に付けた名前 | 同じ `hub.db` | 自分で消すまで。登録は、取り消した時刻も残る |
| 更新する前の `hub.db` の写し | 同じフォルダーの `hub.db.before-<版>` | 次に更新するまで |
| 文字の大きさや、送信のキーなどの設定 | アプリを使うパソコン | 自分で消すまで |

`gasho-daemon hooks install` を流したマシンでは、ターミナルで起動した `claude` の操作の記録も、同じように 7 日残ります。

## ポートと、外の通信の相手

ファイアウォールを設定するときや、会社に申請するときに使う一覧です。

| ポート | 受けるもの | 通すとき |
| --- | --- | --- |
| 7742 | Gasho サーバーの `gasho-hub` | アプリ・ブラウザー・`gasho-daemon`・Senju が、別のマシンにある |
| 7740 | Gasho サーバーの `gasho-web` | 別のパソコンのブラウザーで開く |
| 7741 | エージェントを動かすマシンの `gasho-daemon` | 通さない。同じマシンの中からだけつながる |

外へは、HTTPS（443）でつなぎます。インストーラーは、入れる先のマシンに SSH（ふつうは 22）でもつなぎます。

| 相手 | つなぐもの | 使いみち |
| --- | --- | --- |
| `gasho.4rtofl.org` | アプリ・インストーラー・Gasho サーバー・`gasho-daemon` | 新しい版の確認とダウンロード |
| `github.com`・`release-assets.githubusercontent.com` | 同じ 4 つ | ダウンロードするファイルの置き場所 |
| `github.com` | エージェントを動かすマシンの `gh` と `git` | リポジトリの clone と push |
| `claude.ai` | エージェントを動かすマシン | インストーラーで Claude Code を入れる |
| `api.github.com` | Gasho サーバーと、エージェントを動かすマシンの `gh` | プラグインの一覧、Issue と PR のカード、自動処理 |
| `avatars.githubusercontent.com` | アプリ | Issue と PR のカードに出す、作った人のアイコン |
| 回答の中の画像を置いているサイト | アプリ | 画像を出す |
| エージェントの会社のサービス（Qwen Code と API 接続では、設定した接続先） | エージェントを動かすマシン | エージェントが動くのに要る。Claude Code の相手は、[公式の一覧](https://code.claude.com/docs/ja/network-config)にある |

入れたプラグインと、エージェントが流すコマンドは、このほかの相手にもつなぎます。ブラウザーで開く Gasho の通知をオンにすると、Gasho サーバーが、ブラウザーの会社の通知サービスにもつなぎます。

## Gasho から起動したセッションに付くもの

Gasho から起動した Claude Code には、次のものが付きます。起動するときに渡すもので、`~/.claude/settings.json` には書きません。

- **Remote Control**：[スマートフォンの Claude アプリから続ける](iphone.md)ための、Claude Code の公式の機能
- **スキル**：worktree を作ってセッションを起動する、自動処理を作る、worktree を片付ける、Chrome で動きを確かめる、の 4 つ
- **MCP のツール**：作業の工程を「作業工程」に出す、回答の中に図を出す、Senju のあるパソコンの画面を使う
- **ステータスライン**：会話の長さと使用量をアプリに送る。自分のステータスラインも、ターミナルではそのまま出る
- **決まりを伝える文**：worktree での作業のしかたと、上のツールの使い方
- **hook**：質問をアプリに出す。また、Claude が別の worktree でサブエージェント（Claude Code の中から動かす別の Claude）を動かそうとしたら止めて、代わりに Gasho のセッションを起動させる。どの作業も、アプリの一覧に並ぶ

権限の確認と計画の承認をアプリに出し、通知を届ける hooks は、これとは別に、[`gasho-daemon hooks install`](daemon-setup.md#確認と通知をアプリで受ける) で `~/.claude/settings.json` に足します。

Codex・Antigravity・Qwen Code にも、同じツールを渡し（画面を使うツールは、Qwen Code には渡しません）、worktree で作業するときは Gasho のセッションを起動するよう伝えます。

## 休止

90 分使わなかったセッションは、メモリーを空けるために終わらせます。会話は残っていて、次に指示を送ると、続きから起動し直します。作業中のセッションや、確認を待っているセッションは休止しません。

## もっとくわしく

- [Gasho.Hub の docs](https://github.com/4rtofl/Gasho.Hub/tree/main/docs)：入れ方、更新の流れ、アプリや `gasho-daemon` とやり取りするメッセージ
- [Gasho.Daemon の docs](https://github.com/4rtofl/Gasho.Daemon/tree/main/docs)：入れ方、アカウントの守り方、エージェントごとの動かし方
- [Gasho.Legacy の docs](https://github.com/4rtofl/Gasho.Legacy/tree/main/docs)：今の形に分ける前の設計と調査の記録
