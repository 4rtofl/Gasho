# Claude Code の Remote Control と連携するための調査と検証

Gasho を、Mac と Ubuntu Server で動いている `claude rc` のセッションのクライアントにできるかを、2026年11月11日に調べた。実機での確認は Ubuntu Server で行い、Claude Code は 2.1.318 を使った。検証の途中で自動更新が入ったため、サーバーモードの子プロセスだけは 2.1.322 で動いた。仕様の案は [spec.md](spec.md) にまとめている。

## 結論

- rc の通信は、ローカルの子プロセスと Anthropic の API のあいだで直接行われる。第三者のクライアントが加わるための公開 API はなく、ローカルの認証情報で非公開の API を呼ぶことは規約で禁じられている
- 同じマシンの上なら、`claude agents --json`、トランスクリプト、hooks を使って、セッションの状態と履歴を取得し、権限の確認に答えられる。rc のサーバーモードで起動したセッションでも動くことを確かめた
- Gasho が自分の端末（はじめは zellij、gasho-daemon 0.11 からは node-pty と xterm.js。検証7）で `claude --remote-control` を起動したセッションには、発言の送信、割り込み、新規作成もできる。同じセッションを公式アプリからも操作できる

## rc の仕組み

`claude rc`（`claude remote-control`）の親プロセスは、セッションごとに次の子プロセスを起動する。

```
claude --print --sdk-url https://api.anthropic.com/v1/code/sessions/cse_… \
  --input-format stream-json --output-format stream-json --replay-user-messages …
```

子プロセスの入出力は Anthropic の API に直接つながっていて、ローカルで待ち受けるポートはない。公式ドキュメントも、ローカルのセッションは外向きの HTTPS 通信だけを行い、通信はすべて Anthropic の API を経由すると説明している。

ローカルには、次の情報が残る。

| 場所 | 中身 | 位置づけ |
|---|---|---|
| `claude agents --json` の出力 | pid、作業ディレクトリ、sessionId、名前、状態（busy・waiting・idle）、待っているもの（`waitingFor`） | 公式。CLI のヘルプにスクリプト用と書かれている |
| `~/.claude/projects/<作業ディレクトリ>/<sessionId>.jsonl` | 会話の記録（トランスクリプト） | 形式は非公開。Agent SDK の `getSessionMessages()` で読める |
| `~/.claude/sessions/<pid>.json` | 動いているセッションの情報。`sessionId`（`claude agents --json` に出るものと同じ）と `bridgeSessionId` を含む | 内部用 |

トランスクリプトには、Gasho で使える記録が入っている。

| 記録 | 中身 |
|---|---|
| 各メッセージの `gitBranch` | その時点のブランチ |
| `pr-link` | セッションで扱った PR の番号、URL、リポジトリ |
| `bridge-session` | Remote Control のセッション ID。`cse_` で始まり、後半は公式アプリの URL の ID と同じ |
| `ai-title` | セッションの題名 |
| `cost-state` | 費用、所要時間、変更した行数 |
| `[Request interrupted by user]` | 割り込まれたこと |

公式アプリでセッションを開く URL は `https://claude.ai/code/<bridgeSessionId>` だった。`bridgeSessionId` は `~/.claude/sessions/<pid>.json` の値で、`session_` で始まる。

## 使えない手段と、その理由

- claude.ai/code が使う API を直接呼ぶ方法：規約は「Claude.ai の認証情報やセッショントークンを収集・保存・仲介してはならない」「Claude Code のバイナリを改変してはならない」と定めている（[Legal and compliance](https://code.claude.com/docs/en/legal-and-compliance)）
- `--sdk-url` を自前のサーバーに向ける方法と、セッション間の通信に使われている Unix ソケットを使う方法：どちらも非公開の内部仕様に頼る
- Channels（MCP サーバーから、動いているセッションにメッセージを送る研究プレビューの機能）：自作のチャンネルには `--dangerously-load-development-channels` が要り、このフラグは `-p` で動く rc の子プロセスでは無視される。また、`claude remote-control` の前に付けたフラグは、安全と分かっているもの以外は起動を拒否される
- Agent SDK で専用のセッションを作る方法：Remote Control と併用できるという記載がない。規約は、製品やサービスを作る開発者に API キーでの認証を求めていて、個人用の常駐サーバーがサブスクリプションの認証で使ってよいかは明記されていない

規約は、改変していない Claude Code に自分のサブスクリプションでログインして使うことは妨げないとしている。Gasho は、ローカルの `claude` を公式の手段で動かすだけにする。

## 検証1：rc の子セッションでも hooks が届く

Gasho のフォルダーに一時的な hook を置き、rc のサーバーモードで起動されたセッションで確かめた。

- PreToolUse と PostToolUse が、command 型と HTTP 型の両方で届いた。HTTP 型では、イベントの JSON が 127.0.0.1 の受信サーバーに POST された。本文には `session_id`、`transcript_path`、`cwd`、`permission_mode`、`tool_name`、`tool_use_id`、`duration_ms` などが入っていた
- Stop はターンの終わりに届き、最後の応答の全文（`last_assistant_message`）と、動いているバックグラウンド処理の一覧（`background_tasks`）が入っていた
- 設定ファイルは、作ったときも書き換えたときも、セッションを再起動せずに数秒で反映された
- hook のプロセスには、`CLAUDE_CODE_SESSION_ID`、`CLAUDE_PID`、`CLAUDE_PROJECT_DIR`、`CLAUDE_CODE_ENVIRONMENT_KIND=bridge` が渡る。ドキュメントにある `CLAUDE_CODE_BRIDGE_SESSION_ID` は渡らなかった
- HTTP 型の hook のヘッダーに環境変数を入れる機能は、`${HOME}` では動いた。`CLAUDE_CODE_SESSION_ID` と `CLAUDE_PID` は空になったので、これらは hook の子プロセスにだけ渡されると見ている
- MessageDisplay（応答の文章を表示したときのイベント）は、文章を8回出したうち2回しか届かなかった

## 検証2：権限の確認は、先に答えたほうが採用される

テスト用のフォルダーに PermissionRequest の hook を置き、受信サーバーで応答を保留したり、時間をおいて許可したりした。対話モード（`claude --remote-control`）とサーバーモード（`claude remote-control --spawn session`）の両方で、同じ結果になった。

- hook が応答を保留しているあいだも、スマホのアプリに許可の確認が出た。対話モードでは、端末にもダイアログが出た
- スマホで先に許可すると、コマンドはすぐに実行された
- hook が先に許可を返すと、スマホの確認は消えてコマンドが実行された。端末には「Allowed by PermissionRequest hook」と表示された
- スマホで先に答えても、保留中の hook の HTTP リクエストは打ち切られなかった。時間切れで判断なしを返しても、何も起きなかった。接続が閉じられたのは、セッションのプロセスが終わったときだけだった
- 確認が出てから約6秒後に、`permission_prompt` の Notification が届いた
- 入力待ちの Notification（`idle_prompt`）は、対話モードでは応答の終わりから約60秒後に届いた。サーバーモードでは、約85秒待っても届かなかった
- 対話モードで確認が開いているあいだ、`claude agents --json` の状態は `waiting`、`waitingFor` は `permission prompt` になった

hook から拒否を返す動きは確かめていない。

## 検証3：Gasho が起動したセッションを操作できる

Ubuntu Server には tmux がなく、普段の `claude rc` は zellij（0.45.1）の中で動いていたので、zellij を使った。

- `zellij attach --create-background` と `zellij run` で `claude --remote-control` を起動でき、スマホのセッション一覧にも出た
- `zellij action paste` で文章を貼り付けてから Enter を送ると、発言として送信された。発言と応答はスマホにも表示された
- スマホから送った発言は、端末にも hooks にも届いた
- Esc で割り込めた。応答が始まる前に割り込むと、送った発言が入力欄に戻った。応答の途中で割り込むと、途中までの応答と `[Request interrupted by user]` がトランスクリプトに残った。どちらの場合も Stop は届かなかった
- 入力欄に戻った発言は、Ctrl+U と Backspace を交互に送ると消せた。Ctrl+U が画面上の1行を消し、Backspace がその前の改行を消す。長い文章を貼り付けたときは入力欄に `[Pasted text #2 +40 lines]` のようにまとめて表示され、Backspace 1回でまとめて消えた。空の入力欄に送っても何も起きなかった。Ctrl+C でも消せたが、`Press Ctrl-C again to exit` と表示され、続けて押すと Claude Code が終了するので使わない
- 応答のテキストは、ブロックが終わるまでトランスクリプトに書かれなかった。1から2000までの数字を書かせると、応答が始まってから約31秒後にまとめて書かれた。そのため Gasho の会話の表示では、長い応答は終わるまで出てこない
- 確認のダイアログが開いているときに文章を貼り付けて Enter を送ると、文章は捨てられ、Enter が選択中の「1. Yes」として扱われてコマンドが実行された
- 新しいフォルダーでは、最初に端末で信頼の確認に答える必要があった

zellij を操作するときは、`--session` で対象を必ず指定する。rc から起動されたセッションの環境変数には `ZELLIJ_SESSION_NAME=main` が入っていて、指定しないと普段使っている main セッションを操作してしまう。

## 検証4：モデルの切り替えと添付ファイル

2026年11月12日に、Gasho が起動したセッション（Claude Code 2.1.322）で確かめた。

- `/model sonnet` のように名前を付けて送ると、切り替えたうえで「新しいセッションの既定」として `~/.claude/settings.json` に保存された（`Set model to Sonnet 5.5 and saved as your default for new sessions`）。この検証で既定が変わったので、`model` の項目を消して元に戻した
- 名前を付けずに `/model` を送ると選択画面が開き、`Enter to set as default · s to use this session only · Esc to cancel` と表示された。矢印キーで移ってから「s」を押すと、そのセッションだけが切り替わり（`Set model to Haiku 5.5 for this session only`）、`settings.json` は変わらなかった
- 発言に `@絶対パス` を書くと、送信のときに Claude Code がそのファイルを読んだ。作業フォルダーの外にあるテキストも画像も、許可を求められずに読まれた
- 貼り付けた発言は、トランスクリプトに `<pasted_content id="…">…</pasted_content id="…">` で包まれて残る
- スラッシュコマンドは、`<command-name>` の付いたユーザーの発言と、出力の `<local-command-stdout>` として残る。選択画面を Esc で閉じたときのように、system の記録（subtype が `local_command`）として残ることもある
- 使ったモデルは、ターンの初めの `attachment` の記録（type が `model`）と、返答の `message.model` に残る
- まれに満足度のアンケート（`How is Claude doing this session?` と `1: Bad 2: Fine 3: Good 0: Dismiss`）が出る。モデルを切り替えた直後に出たとき、続けて貼り付けた発言が入力欄に入らず、送られなかった
- Claude Code 2.1.325 では、auto モードのセッションで「Teach auto mode about your environment?」（`1. Yes` `2. Not now` `3. Don't show again`、`Enter to confirm · Esc to cancel`）が入力欄のすぐ上に出ることがある。入力欄は消えないが、キーはこの確認が受け取り、貼り付けた発言は入力欄に入らない。Esc で閉じると入力欄に戻る（2026-11-14 に live の2つのセッションで確認）
- Node の組み込みの WebSocket は、14MB のメッセージを受け取れた

## 検証5：Effort と Ultracode

2026年11月12日に、Gasho が起動したセッション（Claude Code 2.1.322）で確かめた。設定ファイルの控えを取ってから試し、変わったものは元に戻した。

- `/effort high` は「新しいセッションの既定として保存」になり、`~/.claude/settings.json` に `modelSettings.<モデル>.effortLevel` が加わった。Gasho からは送らない
- `/effort ultracode on` と `/effort ultracode off` は、どちらも「このセッションだけ」で、設定ファイルは変わらなかった（`Ultracode on (this session only): …`、`Ultracode off. Effort stays high.`）
- `/model` の選択画面では、←→ で Effort が Low・Medium（既定）・High・xHigh・Max の順に変わり、端で止まる。「s」を押すと、モデルと Effort がそのセッションだけに適用された（`Set model to Sonnet 5.5 (default) for this session only with medium effort`）。設定ファイルは変わらなかった
- 選択画面の「Default (recommended)」が指すモデルは、時間とともに変わった（13時台の初めは Opus 5.5、30分後は Sonnet 5.5）。幅が狭いと、名前は `Default (recommend…` のように切れる
- 会話の途中でモデルを切り替えると、`… means the full history gets re-read.` と確認され、`1. Yes, switch to Haiku 5.5` と `2. No, go back` を選ぶ画面が出た。Enter で Yes を選ぶと、そのセッションだけ切り替わった
- 入力欄の上の `◐ medium · ultracode · /effort` は、変更のあとしばらくだけ出る。Ultracode がオンのあいだは、入力欄の上の罫線に `ultracode` と出続ける
- 入力欄には、次の発言の候補が薄い文字で出ることがある。Ctrl+U では消えない。`zellij action dump-screen --ansi` で見ると、候補は薄い文字（SGR 2）で描かれ、打った文字（SGR 22）と見分けられる
- Effort だけを変えて「s」を押したときも、`Set model to Haiku 5.5 for this session only with low effort` と出た
- 選択画面の枠の上端は `▔` の線で描かれ、入力欄の罫線（`─`）とは違う。選択画面と確認は、画面のいちばん下に出る
- 返答の記録には `"effort": "medium"` が残る。`claude agents --json` には、モデルも Effort も Ultracode も出ない
- CLI には `--effort <level>`（low・medium・high・xhigh・max）があり、`--effort ultracode` でも Ultracode が有効になる

## 検証6：フォーク、名前の変更、終了

2026年11月13日に、Claude Code 2.1.323 で確かめた。作業用の一時フォルダーで試し、試したあとで `claude purge` で消した。

- `claude --resume <ID> --fork-session` で起動すると、`claude agents --json` には、はじめから元と違う ID で出た。`--remote-control <名前>` と一緒に付けても起動し、Remote Control につながった
- フォークのトランスクリプトは、すぐには書かれなかった。`--name` を付けても同じだった。`/rename` を送ると、コピーした会話と一緒に書かれた
- コピーされた発言は、元と同じ uuid とタイムスタンプを持っていた。フォークは API を呼んでいないのに、終了したときの `cost-state` には元の会話の費用が入っていた
- 起動したときのレジストリ（`~/.claude/sessions/<pid>.json`）の名前は、`gasho-73` のような自動の名前（`nameSource` が `derived`）で、`--remote-control` に渡した名前とは別だった。`claude agents --json` の `name` も同じ
- `/rename <名前>`（別名 `/name`）を送ると、`Session renamed to: <名前>` と表示された。レジストリの名前（`nameSource` が `user` になる）と `claude agents --json` の名前が変わり、トランスクリプトに `custom-title` が記録された。入力欄の上の罫線にも名前が出る
- Claude Code のコードでは、`/rename` は、Remote Control のセッションがあるとその名前も変える。同じマシンで同じ名前のセッションが動いていると、別の名前を付ける。どちらも、画面ではまだ確かめていない
- SIGTERM を送ると、Claude Code は0.25秒以内に終了した。レジストリのファイルを消し、トランスクリプトの最後に `cost-state` を書いて、`claude --resume <ID>` で再開できると表示した。Remote Control につながっているセッションでは、1秒より長くかかった
- Claude Code のコードでは、前の発言から70分以上（`CLAUDE_CODE_RESUME_THRESHOLD_MINUTES`）たち、会話が10万トークン以上（`CLAUDE_CODE_RESUME_TOKEN_THRESHOLD`）あるセッションを再開すると、要約から始めるかを尋ねる。出るかどうかは、サーバー側の設定でも変わる。Esc で閉じると、何も保存せずにそのまま再開する。`Don't ask me again` を選ぶと、全体の設定（`resumeReturnDismissed`）に保存される。この問いも、画面ではまだ見ていない
- 2026年11月29日に、Claude Code 2.1.332 で、隔離した `HOME` に偽の認証情報と古い会話の記録（約58万トークン、97分前）を置き、API はローカルの模擬サーバーにして確かめた。`claude --resume` は `Resume this conversation?`（`This conversation has been inactive for 1h 37m and is 583.9k tokens long.`、`1. Resume`、`2. Start a new conversation`、`Esc to resume`）を尋ねた。Esc で閉じると同じ会話のまま再開し、続けて入力した発言は前の会話と一緒に送られた。カーソルが `2. Start a new conversation` にある版（サーバー側の設定 `tengu_stateful_mitten`）でも同じだった。Claude Code のコードでは、この画面はサーバー側の設定 `tengu_amber_tally` があるサブスクリプションで、プロンプトキャッシュが切れ、5時間の上限に占める見込みの割合がしきい値（既定は5%）以上のときに出る。起動中のセッションで発言を送るときにも同じ本文で出て、そのフッターは `Esc to dismiss` である（画面では見ていない）

## 検証7：zellij を使わずに Claude Code を動かす

2026年11月14日に、Claude Code 2.1.325 で確かめた。作業用の一時フォルダーで試し、試したあとで `claude purge` で消した。

- node-pty（`@lydell/node-pty` 1.1.0。node-pty のビルド済み版）で疑似端末を作り、出力を `@xterm/headless` 6.0.0 に読ませると、Claude Code の画面を読めた。信頼の確認は起動から約0.4秒で出て、`trustQuestion` などの画面を読む関数は、zellij の画面と同じように働いた
- xterm.js は、Claude Code の問い合わせのうち DA1 に答えた。kitty キーボードの問い合わせ（`CSI ? u`）には答えないので、Claude Code は従来のキーを使う。↓ ↑ Enter Esc Ctrl+U Backspace は、端末が送るのと同じバイト列で効いた
- 入力欄の薄い文字の候補（`Try "how does <filepath> work?"`）は、セルの属性（dim）で、打った文字と見分けられた。2行の日本語を bracketed paste で貼ると入力欄に入り、Enter を押さずに `clearPromptKeys` のキーで消せた
- 本家の node-pty 1.1.0 には Linux 用のビルド済みが入っておらず、コンパイラがないと入らない（この Ubuntu Server には gcc も make もない）。`@lydell/node-pty` は、プラットフォームごとのビルド済み（linux-x64 は約72KB）だけを入れ、install スクリプトもない
- 1セッション分の端末のプロセスは、メモリを約73MB 使った（zellij のサーバーは約74MB）
- systemd のユーザーサービスとして動く gasho-daemon が起動したプロセスは、サービスの cgroup に入る。KillMode の既定（control-group）では、サービスを動かし直すとそれらも止まる。`systemd-run --user --scope` で起動したプロセスは別のスコープに入り、サービスの外にいた。すでに動いているプロセスも、`StartTransientUnit` に PID を渡すとスコープへ移せた
- KillMode=process では直らない。npx で起動した gasho-daemon は `npm exec` → `sh -c` → `node` の形で動き、停止のときに sh は SIGTERM を node に渡さずに終わる。同じ形の一時的な unit で試すと、unit は止まったのに node が残った
- gasho-daemon の起動・入力・再起動・削除を、本物の Claude Code で通した（Remote Control・hooks・MCP は外した）。信頼の確認への回答を含めて起動は約2.4秒、`/rename` の入力は約0.6秒で済み、gasho-daemon を作り直しても端末を見つけてセッションを引き継ぎ、削除で Claude Code と端末が終わった

## 検証8：Claude が送ったファイル（SendUserFile）の記録

2026年11月15日に、この Ubuntu Server に残っている会話の記録（Claude Code 2.1.318〜2.1.325。SendUserFile の呼び出し10回、ファイル20個）で確かめた。

- 別の端末から会話を追える（Remote Control につながった）セッションの Claude は、SendUserFile で利用者にファイルを送る。呼び出しの入力は、`files`（パスの配列。作業フォルダーからの相対パスでもよい）、`caption`、`status`（`normal` か `proactive`）、`display`（`render` はその場で表示、`attach` はファイルとして渡す。無いときは種類で決まる）
- 結果の記録の `toolUseResult` には、`caption`、`display` と、ファイルごとの `attachments`（`path`、`size`、`isImage`、`media_type`、`pathValidated`、届いたときは `file_uuid`、届かなかったときは `upload_error`）が残る。結果の文は `N files delivered to user.` か `… could NOT be delivered to the user: …` になる
- 2.1.318 では届かなかった（`not delivered: this session is not on a project thread, so it has nowhere to place a file`）。2.1.322 以降は届いていた。どちらでも、ファイルは working server に残っていた
- 送ったファイル20個のうち17個は、UI のテストで撮った PNG だった（残りは HTML 1個と Markdown 2個）。PNG はどれも Claude の作業用のフォルダー（`/tmp/claude-<uid>/…/scratchpad/`）にあり、セッションのフォルダーの外だった。このフォルダーは、マシンを再起動すると消える
- 会話の記録に残るのはパスだけで、ファイルの中身は残らない。Claude が Read で読んだ画像は、結果の中に base64 で残る（Gasho では「[image]」とだけ出している）

## 検証9：Claude Code の一時フォルダーの場所（CLAUDE_CODE_TMPDIR）

2026年11月18日に、Claude Code 2.1.327 の対話画面で確かめた。作業用のフォルダーで試し、ユーザー設定の hooks は外した（`--setting-sources project`）。

- `CLAUDE_CODE_TMPDIR` を渡すと、一時フォルダーは `<CLAUDE_CODE_TMPDIR>/claude-<uid>/<作業フォルダーを変換した名前>/<セッション ID>/` になった。中には `scratchpad/`、`tasks/`、`started/` がある
- Write ツールと Bash からスクラッチパッドに書き込めた。バックグラウンドの作業の出力は `tasks/<ID>.output` に書かれ、Read で読めた
- `--resume` は同じ ID のフォルダーを使い続け、前のファイルを読めた。`--resume --fork-session` は新しい ID のフォルダーになり、元のファイルは引き継がなかった
- 場所を変えて `--resume` すると、新しい場所に空のフォルダーができ、前の場所のファイルは移らなかった
- `--session-id` や `--resume` を付けて起動すると、セッションの ID のフォルダーのほかに、どのセッションも使わない ID の、空の `scratchpad/` だけのフォルダーが1つできた
- `/clear` をすると、同じ PID のまま `claude agents` の出す ID が変わり、新しい ID のフォルダーができた。前の ID のフォルダーは残る
- Bash には `TMPDIR` は渡されなかった（サンドボックスを使わないとき）
- `/tmp` が tmpfs の Ubuntu 26.04 で、gasho-daemon から起動したセッションの一時フォルダーが ext4 の上にできることと、削除でそのフォルダーが消えることを確かめた

確かめられなかったこと：サンドボックスの中の Bash。このマシンでサンドボックスを有効にすると、Bash は `apply-seccomp: write /proc/self/setgroups (nested userns is capability-restricted; caller must provide CAP_SYS_ADMIN): Permission denied` で失敗した。`CLAUDE_CODE_TMPDIR` を渡さない既定の場所でも同じエラーになるので、場所を変えたことが原因ではない（このマシンは `kernel.apparmor_restrict_unprivileged_userns = 1`）。公式の文書には、サンドボックスの中の Bash には、パスが長くなりすぎないように短い別の `$TMPDIR` を渡すとある。

## 検証10：Codex が使えるかの調べ方

2026年11月18日に、Ubuntu の codex-cli 0.170.0 で確かめた。発言は送っていない。未ログインと設定の異常は、`CODEX_HOME` に空のフォルダーと存在しないフォルダーを渡して再現した。

| 場面 | `codex login status` の終了コード | stderr |
|---|---|---|
| ログイン済み（ChatGPT） | 0 | `Logged in using ChatGPT` |
| 未ログイン | 1 | `Not logged in` |
| 設定を読めない | 1 | `Error loading configuration: …` |

- 結果は stdout ではなく stderr に出る。終了コードだけでは、未ログインと設定の異常を区別できない
- `codex --version` は stdout に `codex-cli 0.170.0` と出す
- どちらのコマンドも 100ms 以内に終わった
- 空の `CODEX_HOME` で `codex login status` を実行すると、その中に `tmp` フォルダーができた

## 検証11：Codex の app-server との接続

2026年11月18日に、Ubuntu の codex-cli 0.170.0 と ChatGPT のログイン（Free プラン）で、ワークツリーの gasho-daemon とテスト用の Gasho サーバーを使って確かめた。

確かめられたこと：

- Node の組み込みの WebSocket は `ws:` と `wss:` の URL しか受け付けず、Unix ソケットにつなげない。そのため gasho-daemon の依存に `ws` を足した
- `codex app-server daemon start` は、stdout に1行の JSON を出す。起動したときは `status` が `started`、動いていたときは `alreadyRunning` で、どちらにも `socketPath` がある
- ソケットは `~/.codex/app-server-control/app-server-control.sock` にあり、実体は `/tmp/codex-daemon-<uid>/` の下にある
- 常駐の app-server は `--listen unix:// --analytics-default-enabled --managed-daemon` の引数で動いていた
- `systemd-run --user --scope` で起動すると、app-server はそのスコープの cgroup に入り、gasho-daemon を止めても動き続けた
- この環境で承認のポリシーを指定せずに `thread/start` すると、応答の `approvalPolicy` は `on-request`、サンドボックスは `readOnly` だった
- 発言がまだないスレッドの `thread/turns/list` は「not materialized」のエラーを返す。`thread/items/list` は発言があるスレッドでだけ使える
- 無いスレッドの `thread/resume` は `no rollout found` のエラーを返す
- 実行中でないスレッドの `turn/interrupt` は `no active turn to interrupt` のエラーを返す
- 拒否したコマンドの項目は、`thread/items/list` の履歴には残らなかった。そのターンの応答の文だけが残る
- `codex app-server daemon restart` のあとも、`stop` のあとも、gasho-daemon はつなぎ直してスレッドを読み込み直した。`stop` のあとは gasho-daemon が app-server を起動し直す
- CLI からの起動、発言、通知、権限の確認の許可と拒否、gasho-daemon の起動し直し、割り込み、名前の変更、削除を、実際の Codex で確かめた

Claude Code の状態の調べ方：`claude --version` は `2.1.327 (Claude Code)` と出す。`claude auth status --json` は、ログイン済みなら終了コード 0、未ログインなら終了コード 1 で、どちらも stdout の JSON の `loggedIn` で分かる（空の `CLAUDE_CONFIG_DIR` で確かめた）。この JSON にはメールアドレスや組織の名前も入るので、gasho-daemon は `loggedIn` と `subscriptionType` だけを読む。Claude Code 2.1.332 の Pro アカウントでは、`subscriptionType` は `"pro"` で、`/model` に Fable が表示された（2026-11-27 の実機確認）。Gasho ではプラン種別を使って選択肢から外す。

確かめられなかったこと：

- `config.toml` に書いた承認のポリシーとサンドボックスの値が使われること
- 権限の確認を長く保留したときの動き
- ファイルの変更の承認、Codex からの質問、権限の追加の要求の実際の中身（型の定義と偽のサーバーでだけ確かめた）
- `--analytics-default-enabled` の意味と、止める設定
- tmpfs の容量がいっぱいのときの動き
- Codex を更新したときのつなぎ直し
- Mac での動き

## 検証12：セッションの休止と `--resume`

2026年11月18日に、Claude Code 2.1.327 で確かめた。作業用の一時フォルダーで試し、試したあとで `claude purge` で消した。

- `claude --remote-control <名前> --resume <ID>` で起動すると、セッション ID、トランスクリプトのファイル、`/rename` で付けた名前が続いた。再開のあとの返答は、休止の前の発言の内容を答えた
- Remote Control は、再開すると同じ `bridgeSessionId` で「/remote-control is active」と表示された。公式アプリの画面からは確かめていない
- 権限モード（manual、accept edits、plan、auto）は、再開のあとも同じだった。トランスクリプトの `permission-mode` の記録から戻る
- Effort は戻らなかった。low や xhigh にしていても、再開すると既定の medium になった。Ultracode も戻らなかった
- モデルは、最後の返答のモデルに戻った。`/model` でこのセッションだけ切り替えて、発言せずに止めると、切り替えは失われた
- `--resume <ID> --model claude-sonnet-5-5 --effort high` で起動すると、次の返答は実際にそのモデルと Effort になった。`--effort ultracode` は Effort を xhigh にするので、元の Effort を保つときは `--effort` で戻してから `/effort ultracode on` を送る。どれも `~/.claude/settings.json` を変えなかった
- SIGTERM を送ると、Claude Code は約1〜1.3秒で終了し、セッションの登録（`~/.claude/sessions/<pid>.json`）が消えた
- 短い会話の再開では、入力欄が約0.9秒で出た。長い会話の再開にかかる時間は測っていない
- 1セッションのメモリは、`claude` が PSS 194〜228MB（RSS 約300MB）、端末のプロセスが PSS 約41MB（RSS 約92MB）だった。休止すると、どちらのプロセスも残らなかった
- gasho-daemon の休止と再開を、本物の Claude Code、別の hub、headless Chrome で通した。休止、gasho-daemon の再起動、画面からの発言での再開、モデル・Effort・Ultracode の復元、再開の失敗と「もう一度再開」を確かめた。バックグラウンドのシェルが動いているセッションと、質問（AskUserQuestion）に答えを待っているセッションは、休止しなかった

## 未確認の事項

- 名前の変更が、公式アプリのセッション名に反映されるか
- 古く長い会話を再開するときの問いの画面と、Esc で閉じたときの動き
- hook から拒否を返したときの動き
- Mac（launchd）での動き（端末の node-pty を含む）
- AskUserQuestion に hook で答える方法
- MessageDisplay が届く条件

## 参照したドキュメント

code.claude.com の次のページを、2026年11月11日に読んだ。

- Remote Control、Agent view
- Channels、Channels reference
- Hooks、Hooks guide
- Legal and compliance、Headless
- Agent SDK（overview、sessions、permissions、streaming input）

## Codex のモデル・Effort（#347）

Codex CLI 0.172.0 の app-server スキーマでは、`model/list` が各モデルの表示名、非表示かどうか、既定かどうか、選べる Effort と既定の Effort を返す。スキーマの `TurnStartParams` には、`model` と `effort` の指定はそのターンと後続ターンに適用するとある。初回と再接続時の現在値は、それぞれ `ThreadStartResponse`・`ThreadResumeResponse` の `model` と `reasoningEffort` で受け取れる。

Codex の RPC をプロセス内で置き換えた確認では、複数ページの候補の読み取り、非表示モデルの除外、Effort の検証、発言時の指定と後続の発言で指定を省く動作を確かめた。

本物の Codex に対し、Gasho の画面から切り替える動作は未確認。Codex の偽 app-server を使うテストとブラウザーの E2E は、元の作業時のサンドボックスでソケットを待ち受けられず未確認だった。

## Codex の確認の「今後も許可」（#355）

2026年11月28日に `codex-cli 0.172.0` の app-server スキーマを読んだ。

- コマンドの確認は `acceptForSession`、`acceptWithExecpolicyAmendment`、`applyNetworkPolicyAmendment` を、ファイルの変更は `acceptForSession` を受け付け、追加の権限は `scope: "session"` を指定できる。これまでの Gasho は実行ポリシーの追加だけを出していた
- 受け付ける値のすべてがコマンドの確認で提示されるわけではない。公開されているソース（[openai/codex](https://github.com/openai/codex) の `rust-v0.172.0`）では、app-server は確認ごとの選択肢を `availableDecisions` で送る。これは実験的なフィールドで、生成した安定版のスキーマには載らないが、`experimentalApi` を宣言しないクライアントから落とすのは `additionalPermissions` だけである。既定の一覧では、ネットワークの確認は一回・セッション中・（許可の提案があれば）規則の追加、ほかのコマンドは一回・（提案があれば）実行ポリシーの追加である

応答の組み立ては単体テストで確かめた。本物の Codex の app-server が送る `availableDecisions` と、`acceptForSession`、`scope: "session"`、`applyNetworkPolicyAmendment` を返したときの動きは確かめていない。ファイルの変更の `grantRoot` はスキーマに「UNSTABLE」とある。

## Codex のコンテキストとトークン（#349）

`codex-cli 0.172.0` の `app-server generate-json-schema` では、`thread/tokenUsage/updated` が `threadId`、`turnId`、`tokenUsage`（`total`、`last`、`modelContextWindow`）を持つ。数え方はスキーマに書かれていないので、公開されているソース（[openai/codex](https://github.com/openai/codex) の `rust-v0.172.0`）を読んで確かめた。

- `total` は応答ごとの使用量をスレッドで足したもの。`last` は最後の応答で、要約のあとは `totalTokens` が見積もりになり、ほかの項目は0になる
- `cachedInputTokens` と書き込みのトークンは、Responses API の `input_tokens_details` から来るので、`inputTokens` の内数である
- コンテキストがあふれると、`total` は `totalTokens` だけを持つ値に置き換わり、内訳はゼロからになる
- 同じ使用量は、プランの上限の更新などでも再送される
- `thread/resume` で使用量が再送されるのは、ターンを含めて読み込むときと、ページに分けて読み込むときだけである。Gasho の `excludeTurns: true` では届かない
- Codex の端末は、固定の 12,000 トークンを引いた残りの割合を出す。Gasho は `last.totalTokens` ÷ `modelContextWindow` を出す

### 確かめていないこと

- 本物の Codex の app-server が実際に送る値と、画面の表示。テストは偽の app-server で行った
- Codex のサブエージェントの使用量が、親のスレッドの `total` に入らないこと（ソースの作りからの判断で、実機では見ていない）。サブエージェントのスレッドの通知は数えていない

## Codex のプランの使用量の上限（#350）

2026年11月29日に、`codex-cli 0.172.0` の `app-server generate-json-schema`、公開されているソース（`rust-v0.172.0`）、手元の Codex で確かめた。

- `account/rateLimits/read` は `rateLimits`（`limitId` が `codex` のもの）と、枠ごとの `rateLimitsByLimitId` を返す。ChatGPT のログインでないと「chatgpt authentication required to read rate limits」（ログインがなければ「codex account authentication required to read rate limits」）で断る
- `account/rateLimits/updated` は、トークンの使用量の通知と一緒に、そのスレッドを購読している接続にだけ届く。`threadId` はなく、スキーマには「欠けうる値は直前の読み取りに重ねる」とある。中身はそのスレッドが最後に受け取った API の返答の枠で、`codex` 以外の枠のこともある
- 利用者の ChatGPT（Plus）のログインで、別の `codex app-server` を stdio で起動して1回読んだ。`planType` は `plus`、`primary` は 300 分、`secondary` は 10080 分で、`usedPercent` は整数、`resetsAt` は秒だった

### 確かめていないこと

- 本物の app-server の `account/rateLimits/updated`。テストは偽の app-server で行った
- 本物の Codex につないだ Gasho の画面。表示は、偽の working server と Chromium（パソコンの幅とスマホの幅）で確かめた。WebKit と iPhone の実機では確かめていない
- Plus 以外のプランの窓の長さと、API キーのログインでの実際の応答（ソースの文言で判定している）
- 0.172.0 以外の版

## Codex の worktree のルール（#357）

2026年11月28日に、codex-cli 0.172.0 の公開されているソース（`rust-v0.172.0`）と手元の Codex で確かめた。

- `developerInstructions` は、config の `developer_instructions` の代わりになる（足されない）
- 読み込み済みのスレッドへの `thread/resume` の `developerInstructions` は無視される。購読者がいなくなったスレッドは、既定で60秒後に読み込みから外れる

手元の Codex では、利用者の `~/.codex` を使わず、一時の `CODEX_HOME` と `HOME`、偽の Responses API を使った。`developerInstructions` を渡すと、config の `developer_instructions` は developer の指示に入らなかった。利用者の `developer_instructions` の後ろに Gasho のルールを足して渡すと、両方が入った。

2026年11月29日に、一時の `CODEX_HOME` と `HOME` で、codex-cli 0.172.0 の `codex sandbox`（Linux）から、サンドボックスの外で待ち受ける Unix ソケット（`gasho-daemon` の control socket の代わりの使い捨て）につないだ。

| 設定 | 結果 |
|---|---|
| `sandbox_mode = "read-only"` | `EPERM` |
| `sandbox_mode = "workspace-write"`（ネットワークは既定の不許可） | `EPERM` |
| `workspace-write` と `sandbox_workspace_write.network_access = true` | つながった |

`gasho-daemon session` は control socket を使うので、上の2つの設定では、サンドボックスの外で実行する承認が要る。

### 確かめていないこと

- 本物のモデルと ChatGPT のログインでの動作、Gasho の画面からの起動
- Codex が worktree のルールに従うか、`gasho-daemon session launch` の実行の承認を求めて、起動できるか
- macOS の Codex のサンドボックス
- 0.172.0 以外の版

## Codex への添付（#351）

2026年11月29日に、codex-cli 0.172.0 の `app-server generate-json-schema` と手元の Codex で確かめた。

スキーマの `UserInput` は、`text`、`image`、`localImage`（`path`）、`audio`、`localAudio`、`skill`、`mention`（`name`、`path`）の形を持つ。任意のファイルを渡す形はない。

一時の `CODEX_HOME` を使い、モデルの接続先を偽の Responses API にした `codex app-server` で、モデルに届く内容を記録した。

| 渡したもの | モデルに届いたもの |
|---|---|
| `localImage`：PNG、JPEG、WebP | 画像（`input_image`）と、パスを書いた `<image>` の印 |
| `localImage`：GIF | PNG に変えた画像 |
| `localImage`：拡張子のない PNG | 画像（中身で判定する） |
| `localImage`：BMP、TIFF、SVG、HEIC、AVIF、画像でない中身 | 画像の代わりに「image content omitted because it could not be processed」。ターンは成功し、エラーは返らない |
| `mention`：PDF、テキストのパス | 何も届かない（エラーも返らない） |

`model/list` の `inputModalities` は、手元の11モデルすべてが `text` と `image` だった。

本物のモデル（利用者の ChatGPT のログイン、`gpt-6-luna`、Effort は low）では、別に起動した `codex app-server` に、gasho-daemon の `session.input` の処理から2回送った。

- 赤い円と文字を描いた PNG：図形の色と形、文字を正しく答えた
- テキストファイル：発言の `@パス` を `cat` で読み、書かれた合言葉を答えた（承認の確認は出なかった）

### 確かめていないこと

- 本物の Codex につないだ Gasho の画面からの添付。画面は偽の working server と Chromium で確かめた
- PDF などのテキストでないファイルを Codex が読めるか
- `inputModalities` に `image` のないモデル（別のプロバイダーを設定した場合）。画面では区別しない
- 読み取りを添付フォルダーに許さないサンドボックスの設定
- 0.172.0 以外の版


## Codex の入力欄の候補・「!」・要約（#352）

2026年11月30日に、codex-cli 0.172.0 で確かめた。一時の `HOME` と `CODEX_HOME` を使い、モデルの接続先を偽の Responses API にした `codex app-server`（標準入出力）に JSON-RPC を送った。本物のモデルは呼んでいない。

### `skills/list`

- `cwds` のフォルダーごとに、`name`、`scope`（`user`・`repo`・`system`・`admin`）、`enabled`、`description`、`interface.shortDescription`、`path` が返る。同じ実体へのシンボリックリンクは1つになる
- スキルをあとから足すと、12秒待っても一覧に出ず、`skills/changed` も届かなかった。`forceReload: true` では出た
- `turn/start` の本文に `$<名前>` と書くだけで、スキルの中身（`<skill>`）がモデルへの入力に入る。`:` を含む名前も同じだった。`skill` の入力を足しても、入るのは1回である
- 同じ名前のスキルが2つあると、`$<名前>` ではどちらも入らなかった

### `thread/shellCommand`

- スキーマの説明は「サンドボックスなし、フルアクセスで実行し、スレッドのサンドボックスの設定を引き継がない」。実際に、`sandbox_mode = "read-only"`、`approval_policy = "on-request"` のスレッドで、作業フォルダーの外にファイルを書けた。承認の要求は届かなかった
- 応答（`{}`）は、`turn/started` より先に届く
- idle のときは専用のターンになり、`source` が `userShell` の `commandExecution` が1つ残る。モデルは呼ばれない。次の発言のモデルへの入力に、`<user_shell_command>` としてコマンドと出力が入る
- 作業中は、実行中のターンの中で実行され、モデルへの要求が1回増える
- `command` は `/usr/bin/bash -lc <引用したコマンド>` で、引用は `'…'` と `"…"` がつながる形がある。`commandActions` は切り詰めることがある（`ls -la | head -2` が `ls -la`）
- `turn/interrupt` で止められる（`exitCode` は -1、出力は `command aborted by user`）

### `thread/compact/start`

- 応答（`{}`）は、`turn/started` より先に届く。専用のターンで、モデルに要約を1回頼み、`contextCompaction` の項目が残る（本文はない）
- 会話のないスレッドでも実行される
- 作業中に呼ぶと、実行中のターンは `interrupted` になる
- 要約を `turn/interrupt` で止めると、項目は残らない

### 確かめていないこと

- 本物のモデルと ChatGPT のログイン。要約は、偽のプロバイダーでの動きだけを確かめた
- プラグインのスキル
- bash 以外のシェル（zsh、fish）の引用
- 0.172.0 以外の版
