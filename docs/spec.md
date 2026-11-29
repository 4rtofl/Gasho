# Gasho 仕様（案）

Gasho は、Mac と Ubuntu Server で動く Claude Code のセッションと、その作業対象のリポジトリの Git・GitHub の状況を、1つのブラウザ画面で見て、必要な操作をするためのダッシュボードである。この文書は、[調査と検証の記録](research.md) をもとにした仕様の案である。

## 用語

| 用語 | 指すもの |
|---|---|
| working server | `claude rc` などで Claude Code が動き、gasho-daemon を動かすマシン（Ubuntu Server、MacBook など） |
| Gasho サーバー | ダッシュボードのサーバー（gasho-hub）。画面を配信し、各 working server からの情報をまとめる |
| 端末 | Gasho サーバーに登録したもの。ブラウザと working server の2種類がある |

## 前提

- 利用者は自分1人で、自分のマシンだけを対象にする
- 各 working server では `claude rc` を使い、Claude Desktop とスマホのアプリからセッションを操作している。Gasho は公式アプリを置き換えず、並べて使う
- Anthropic の非公開 API と認証情報には触れない。Claude Code は、CLI、hooks、トランスクリプトといった公式の手段だけで扱う
- Gasho の本体は、GitHub の情報を見るだけにする。GitHub での操作は rc 上の Agent が行い、Gasho は GitHub のページへのリンクを出す。GitHub を変える操作（assign、コメントなど）は、プラグインで足せる（[プラグインの仕様](plugins.md)の「GitHub を読む・変える」）。リポジトリの clone（S13）は GitHub を変えないので、Gasho から working server の gh で行う
- Gasho サーバーは、同じマシンと同じ LAN の中からだけ使う。外から使う必要が出たときは、Tailscale などを導入する。Cloudflare Tunnel と Cloudflare Access も検討したが、LAN を基本にする方針にしたので採らなかった

## 機能

### セッション

| 番号 | 機能 | 対象 | 取得・操作の方法 |
|---|---|---|---|
| S1 | 全 working server のセッションの一覧と状態（busy・waiting・idle、待っているもの、題名、リポジトリ、ブランチ） | すべて（画面に出すのは Gasho が起動したものだけ） | `claude agents --json`、トランスクリプト |
| S2 | 会話の履歴（ツールの呼び出しと割り込みを含む） | すべて | トランスクリプト |
| S3 | 通知（ツールの実行、応答の完了、権限の確認待ち、入力待ち） | すべて | hooks |
| S4 | 権限の確認への許可と拒否 | すべて | PermissionRequest hook |
| S5 | （廃止）公式アプリでセッションを開くリンク | - | - |
| S6 | 新しいセッションの起動 | Gasho が起動するもの | gasho-daemon の端末（Rust。macOS arm64・Linux x64 のほかは node-pty と xterm.js） |
| S7 | 発言の送信（モデル・Effort・Ultracode の切り替えと、ファイルの添付を含む） | Gasho が起動するもの | 端末（貼り付けと Enter、/model の選択画面、/effort ultracode） |
| S8 | 割り込み | Gasho が起動するもの | 端末（Esc） |
| S9 | 端末画面の表示 | Gasho が起動するもの | 端末（画面の取得） |
| S10 | セッションの名前の変更 | Gasho が起動するもの | 端末（`/rename`） |
| S11 | フォーク（会話を引き継いだセッションを、同じフォルダーで起動する） | Gasho が起動するもの | `claude --resume <ID> --fork-session`、端末 |
| S12 | 削除（Claude Code を終了し、一覧から外す。会話の記録は残す） | Gasho が起動するもの | SIGTERM、端末 |
| S13 | 起動の前に、選んだフォルダーの中にフォルダーを作る・GitHub のリポジトリを clone する。Claude Code がまだ信頼していないフォルダーは、利用者が選んだときだけ信頼して起動する | Gasho が起動するもの | mkdir、`gh repo clone`、端末（信頼の確認） |
| S14 | セッションのフォルダーの中のファイルの一覧と表示、テキストのファイルの編集と保存、新しいファイルの作成 | Gasho が起動するもの | gasho-daemon（ファイルの読み書き） |
| S15 | 過去の会話の一覧と、開き直し（開いている Claude Code が無い会話を、Gasho が起動するセッションとして開く） | Gasho が起動するもの | `~/.claude/projects` の会話の記録、`claude --resume <ID>`、端末 |
| S16 | Claude がバックグラウンドで動かしているもの（`run_in_background` のコマンド、Monitor、サブエージェント、ワークフロー）の一覧と停止 | Gasho が起動するもの | トランスクリプト、Claude Code のセッションの登録（`~/.claude/sessions/<pid>.json`）の状態、端末（`/tasks` の一覧と x） |
| S17 | Gasho の外で起動した Claude Code の終了（worktree ごとにまとめて終了し、会話を S15 で開き直せるようにする） | Gasho の外で起動したもの | SIGTERM |
| S18 | Claude が会話で利用者に送った画像と動画の表示（SendUserFile。画像は押すと大きく開き、動画はその場で再生する） | Gasho が起動するもの | トランスクリプト、gasho-daemon（ファイルの読み出し） |
| S19 | 入力欄で `/` を打つと、そのセッションの Claude Code が読むスキルとカスタムコマンド（Codex のセッションでは、Codex が読むスキルと要約）を候補に出す | Gasho が起動するもの | gasho-daemon（`~/.claude`、セッションのフォルダー、プラグイン、claude.ai から同期されたスキルの SKILL.md とコマンドのファイルの読み出し。Codex は app-server の `skills/list`） |
| S20 | worktree の削除（中のセッションを終え、`git worktree remove` で消す。ローカルのブランチも消せる） | すべて | SIGTERM、端末、`git worktree remove`、`git branch -D` |

「すべて」は、`claude rc` が起動したセッションと Gasho が起動したセッションの両方を指す。`claude rc` が起動したセッションへの発言の送信と割り込みには公式の手段がないので、これまでどおり公式アプリで行う。

サーバーモードのセッションでは入力待ちの Notification が届かないので、S3 の入力待ちは Stop と `claude agents --json` の状態から判断する。

### 端末の登録

| 番号 | 機能 |
|---|---|
| D1 | ブラウザを登録コードで登録する |
| D2 | working server を登録コードで登録する |
| D3 | 登録した端末の一覧、名前の変更、登録の取り消し |
| D4 | 登録コードの発行。Gasho サーバーのコマンドか、登録済みの端末の「端末」画面から出す |

### Git

| 番号 | 機能 | 取得の方法 |
|---|---|---|
| G1 | ブランチの一覧（ローカルとリモート、push していないコミットの数、作業中の変更の有無） | `git for-each-ref`、`git status` |
| G2 | worktree の一覧 | `git worktree list` |
| G3 | ブランチツリー（コミットのグラフ） | `git log` の親コミットの情報 |
| G4 | セッションとブランチ・PR の対応 | トランスクリプトの `gitBranch` と `pr-link` |

git のリポジトリでないフォルダー（例：hardcore2）では、Git と GitHub の表示を出さない。

フォルダー自体はリポジトリでなく、その中に複数のリポジトリを置いて運用しているとき（例：zen）は、2階層下までのリポジトリを探して一覧にする。隠しフォルダーと node_modules は探さず、探すフォルダーは400まで、リポジトリは50までにする。中のリポジトリが1つだけなら、そのリポジトリで作業しているものとして表示する。ブランチグラフで読めるのは、gasho-daemon が見つけたリポジトリだけにする。

### GitHub（見るだけ）

| 番号 | 機能 |
|---|---|
| H1 | Issues の一覧 |
| H2 | PRs の一覧（下書きかどうか、レビューの状態、CI の結果、関係するセッション） |
| H3 | Actions の実行の一覧（ワークフロー、ブランチ、結果、所要時間） |

どの項目からも、GitHub の該当ページへリンクで移動できるようにする。GitHub の情報は60秒ごとに取得し、間隔は設定で変えられるようにする。Webhook による即時の反映は、今回は扱わない。

いまは H1 と、H2 のうち関係するセッション以外を、セッション画面のパネルとして作った。このパネルは、Gasho の本体ではなく GitHub プラグイン（[plugins.md](plugins.md)）にある。プラグインの daemon の部分が、working server の GitHub CLI（`gh issue list`、`gh pr list`）で、開いているものを新しいほうから50件まで読む。一覧の項目を押すと、GitHub へは移らず、Gasho の中でその Issue や Pull request を開く（`gh issue view`、`gh pr view`）。本文とコメント（多いときは新しいほうから200件）、Pull request ではレビュー、ブランチ、変更の量、チェック（CI の結果）、変更したファイルを出す。gh のログインを使うので、Gasho は GitHub のトークンを扱わない。読むのはパネルを開いたときと再読み込みのときだけで、60秒ごとの取得はまだない。

## 構成

```
ブラウザ・スマホ ──(同じ LAN、HTTP)──▶ Gasho サーバー（gasho-hub、Ubuntu Server）──▶ GitHub の API
                                           ▲ WebSocket（gasho-daemon から接続）
                       ┌───────────────────┴────────────────────┐
         gasho-daemon（working server：Ubuntu）     gasho-daemon（working server：Mac。同じ LAN にいるあいだ）
           ├ Claude Code（hooks、トランスクリプト、claude agents）
           ├ git
           └ セッションの端末（Rust、または node-pty と xterm.js）
```

| 構成要素 | 置き場所 | 役割 |
|---|---|---|
| gasho-hub（Gasho サーバー） | Ubuntu Server | 各 working server からの情報をまとめて保存し、画面に送る。端末の登録を管理する。GitHub の情報を取得する。画面のファイルを配信する |
| gasho-daemon | 各 working server | Claude Code・git の情報を集めて Gasho サーバーに送り、Gasho サーバーからの操作を実行する |
| gasho-web（画面） | Gasho サーバーから配信 | ブラウザとスマホで使う画面 |

技術は次のとおり。

- 言語：TypeScript。hub・daemon・画面で、通信の型を共有する
- gasho-hub と gasho-daemon：Node.js（24 以上）。TypeScript をビルドせずに実行する。hub のデータは SQLite（node:sqlite）に保存する
- gasho-web：Vite、React、Tailwind CSS v4、shadcn/ui に、easyui.site の部品を加える

リポジトリは、次の構成にする。

```
apps/web/          gasho-web
apps/hub/          gasho-hub
apps/daemon/       gasho-daemon
packages/protocol/ hub・daemon・web で共有する型
docs/
nakamaba/          Nakamaba で配信している 🙏 のサイト（ダッシュボードとは別）
```

## ネットワークと端末の登録

### 待ち受けと接続元の制限

Gasho サーバーは、LAN 側（既定は 0.0.0.0:7740）で待ち受ける。受け付ける接続元は `GASHO_ALLOW_NETS` で決め、既定ではこのマシン自身と LAN のプライベートアドレスだけにする。具体的には、127.0.0.0/8、::1、10.0.0.0/8、172.16.0.0/12、192.168.0.0/16、169.254.0.0/16、fc00::/7、fe80::/10 である。これ以外からのリクエストは、画面のファイルも含めてすべて 403 で断る。

Tailscale で外から使うときは、Tailscale Serve（`tailscale serve --bg 7740`）で HTTPS の入り口を作る。Serve は tailnet の端末からしか受け付けず、Gasho サーバーには 127.0.0.1 からつなぐので、`GASHO_ALLOW_NETS` は既定のままでよい。そのかわり、Serve を通る端末は、どれも同じ接続元（127.0.0.1）として扱われる。Mac の gasho-daemon を家の外からつなぐときだけ、`GASHO_ALLOW_NETS=lan,tailscale` として Tailscale のアドレスの範囲を加える。手順は [iphone.md](iphone.md) にまとめた。

### 登録の流れ

LAN の中にも自分以外の機器はある。そのため、接続元の制限に加えて、登録した端末しか Gasho を使えないようにする。

1. 登録コードを発行する。最初の1台は Gasho サーバーで `npm run hub:pair` を実行して出す。2台目からは、登録済みの端末の「端末」画面からも出せる
2. 登録コードは8文字（例：`ABCD-2345`）で、10分間有効、1回だけ使える。読み間違えやすい文字（I・L・O・0・1）は使わない
3. ブラウザでは、Gasho を開くと登録の画面が出るので、コードと端末の名前を入れる
4. working server では、`node apps/daemon/src/cli.ts register --server <Gasho サーバーの URL> --code <コード>` を実行する
5. Gasho サーバーは端末の ID とトークンを発行する。保存するのはトークンのハッシュだけにする
6. ブラウザはトークンを Cookie（HttpOnly、SameSite=Strict）に、working server は `~/.config/gasho/daemon.json`（本人だけが読める権限）に保存する

working server は、ホスト名ではなく登録時に発行した ID で区別する。名前は表示用で、あとから変えられる。

登録を取り消すと、その端末の接続はすぐに切れ、次からの接続も拒否される。コマンド（`node apps/hub/src/cli.ts revoke <id>`）で取り消した場合は、30秒以内に切れる。登録コードを間違えた入力が10分間に10回続いた接続元は、しばらく受け付けない。

### LAN だけで使うときの制約

- HTTPS がないので、スマホへのプッシュ通知（Web Push）と、PWA としてホーム画面に追加することはできない。通知は、画面を開いているあいだだけになる（Tailscale Serve の HTTPS で開けば使える）
- 通信は暗号化されない。端末のトークンも LAN の中を平文で流れるので、家の LAN を信用できる前提で使う
- Mac の gasho-daemon がつながるのは、Mac が同じ LAN にいるあいだだけになる。家の外にいるあいだは、Mac のセッションは画面に出ない

どれも、Tailscale を導入すれば解消する（[iphone.md](iphone.md)）。

## gasho-daemon

### 役割

1. `claude agents --json` を数秒ごとに取得し、セッションの増減と状態の変化を Gasho サーバーに送る。状態は、Claude Code がセッションの登録（`~/.claude/sessions/<pid>.json`）に書いたもの（`status`・`waitingFor`）を先に使い、登録が変わるたびに読み直す。`claude agents --json` も同じファイルを読んで状態を出すが、負荷の高い Mac では 20 秒を超え、そのあいだ作業中のセッションが待機中と出た。Gasho が起動したセッションの状態が変わると、登録に書かれてから何秒たっていたかを daemon のログに残す
2. トランスクリプトに追記された分を読み、Gasho サーバーに送る。Claude と利用者の発言は 40,000 文字まで送り、長い回答も途中で切らない（図や表の多い回答は 9,000 文字ほどになる）。ツールの入力と結果は 2,000 文字までにする
3. hooks を HTTP で受け、イベントを Gasho サーバーに送る
4. 権限の確認（PermissionRequest）への応答を保留し、確認の内容を Gasho サーバーに送る。画面で許可か拒否が決まったら、それを応答として返す
5. Gasho が起動するセッションを、セッションごとの端末で起動し、発言の送信、割り込み、画面の取得を行う（「セッションの端末」）
6. `claude rc` のプロセスを監視する。通信断で終了したときは画面で知らせ、`claude remote-control --continue` で起動し直せるようにする
7. セッションの作業ディレクトリから git のリポジトリを見つけ、ブランチ・worktree・コミットのグラフを Gasho サーバーに送る。`.git` の中の参照を監視し、変化をすぐに送る
8. 起動の前に、画面で選んだフォルダーの中にフォルダーを作り、GitHub のリポジトリを `gh repo clone` で clone する（S13）
9. セッションのフォルダーの中のフォルダーの一覧とファイルの中身を読み、画面で編集したテキストを書き込む（S14）
10. 画面から頼まれたら、自分を指定された版に更新する。新しい版を今の版とは別のフォルダーに入れ、起動できることを確かめてから切り替え、常駐させているサービスに起動し直させる（docs/daemon-setup.md の「更新する」）
11. Claude が会話で利用者に送った画像と動画（S18）を、Gasho サーバーが求めた範囲ずつ読んで送る
12. セッションの Claude Code か Codex が読むスキルなど（S19）の名前と説明を、ブラウザーが求めたときに読んで送る
13. working server の Claude Code と Codex の状態を調べて、Gasho サーバーに送る。Claude Code は `claude --version` と、`claude auth status --json` のログインの有無とプラン種別（`subscriptionType`）を使い、メールアドレスや組織名は送らない。`codex` は、環境変数 `GASHO_CODEX_BIN` があればそれを、なければ PATH から探す。調べるのは gasho-daemon の起動のときと5分ごとで、`codex --version` と `codex login status` の結果だけを使う（`~/.codex/auth.json` は読まない）。状態は、使える（ログイン済み）、未ログイン（`Not logged in`）、確かめられない（そのほかの失敗）の3つで、`codex` が見つからないときは何も送らない

常駐は、systemd のユーザーサービス（Ubuntu）か launchd のエージェント（Mac）で行う（`service install`、docs/daemon-setup.md）。

### Codex のセッション

Codex のセッションは、Codex の常駐の app-server のスレッドである。gasho-daemon は Claude Code の経路（`claude agents`、トランスクリプト、hooks、端末）を通さず、app-server に JSON-RPC でつなぐ。

- つなぐ前に `codex app-server daemon start` を実行し、返ってきた Unix ソケットに WebSocket でつなぐ。このコマンドは systemd のスコープの中で実行し、gasho-daemon のサービスを起動し直しても app-server が止まらないようにする
- コンテキストとトークンは、`thread/tokenUsage/updated` から取る。コンテキストは `last.totalTokens` と `modelContextWindow`（無ければ出さない）。トークンは `total`（スレッドの累計）を、重ならない4種類に分ける。`inputTokens` から `cachedInputTokens` と `cacheWriteInputTokens` を除いたものを入力、`outputTokens`（推論を含む）を出力にする。前に受け取った `total` から増えた分だけを、受け取った時刻の1時間と日に足す。同じ値の再送は増えない。値が減ったとき（コンテキストがあふれると、Codex は累計をゼロからにする）は、引かずに次の基準にする。セッションの「これまでに使ったトークン」は `total` そのままではなく、増えた分を足した値にする（`total` が戻っても減らない）。基準と時間・日ごとの値は `codex-threads.json` にスレッドと一緒に残し、日の値は `token-days.json` に置き換えで記録するので、起動し直しても二重に数えない。基準のない保存済みのスレッド（この版より前のもの）は、最初に受け取った `total` を基準にするだけで数えない。値を取るためだけの接続や再読み込みはしない。`excludeTurns` を付けた `thread/resume` では使用量が再送されないので、起動し直したあとのコンテキストは次の返答まで出ない
- 使用量の上限は、`account/rateLimits/read` で読み（モデルは呼ばない）、`account/rateLimits/updated` で更新する
  - `usedPercent`、`windowDurationMins`、`resetsAt`（秒）を持つ `primary` と `secondary`、`planType` を使う。窓の長さはプランで違いうるので、名前（5時間の上限、週の上限、30日の上限など）は長さから付ける
  - 画面は `codex.usage.get` で読み直しを頼む。間隔は Claude の `usage.get` と同じで、Footer が出ているあいだは 5 分、詳細を開いているあいだは 1 分より古ければ読み直す。通知はスレッドの作業中にしか届かず、Gasho の外で使った分が反映されないためである
  - 通知は `threadId` を持たず、欠けた項目があるので、読んだ値に重ねる。gasho-daemon を起動してから一度も読んでいないあいだの通知は使わない（欠けた値が、Gasho サーバーの持つそろった値を置き換え、読み直しも抑えるため）。`limitId` が `codex` でないもの（モデルごとの別の枠）は使わない。値が変わったときだけ、gasho-daemon が `codex.usage` を送る
  - API キーのログインなど、読み取りが ChatGPT の認証を求めて断られるときは、上限なし（`available: false`）にする
  - 上限はアカウントのものなので、`SessionInfo` には入れず、Gasho サーバーが working server ごとにメモリに持つ。読めると gasho-daemon が知らせていない working server（`AgentInfo.canReadUsage`）には頼まない
- 起動は `thread/start` にフォルダーと、下の「worktree のルール」を渡す。承認のポリシーとサンドボックスは、利用者の Codex の設定に従う
- worktree のルール：Gasho が起動したスレッドには、`thread/start` と `thread/resume` のたびに、worktree の作業は Gasho のセッションを立てるというルールを `developerInstructions` で渡す。この指定は利用者の `developer_instructions` を置き換えるので、`config/read` で読んだ利用者の指示の後ろに足して渡す。`config/read` に失敗したときは渡さない。手順のスキル（`launch-gasho-session`）は Codex に読み込ませず、`SKILL.md` の path を指示に書く。Codex のサンドボックス（`read-only` と、ネットワークを許可しない `workspace-write`）の中からは control socket につながらないので、`gasho-daemon session` のコマンドはサンドボックスの外で実行する承認を求めるように指示する。承認の確認は Gasho の画面に出る。承認を求められない設定（`approval_policy = "never"`）では起動できない。利用者の `~/.codex` のファイルは書き換えず、Gasho の外で起動した Codex には付かない。指示だけで、worktree の subagent を止める仕組みはない
  - Codex の app-server は、読み込み済みのスレッドへの `thread/resume` の `developerInstructions` を無視する。ほかのクライアント（`codex resume`）が先に読み込んだスレッドと、この版より前に起動して読み込まれたままのスレッドには付かない
- Gasho が起動したスレッドは、`managed.json` と同じ場所の `codex-threads.json` に残す。接続が切れたら間隔を広げながら（1秒から30秒まで）つなぎ直し、スレッドを `thread/resume` で読み込み直す。切れているあいだに増えた会話は画面に送り、作業中だったターンが終わっていれば `Stop` を送る。読み込み直しに失敗したスレッドは、そのスレッドだけを間隔を広げながら（1秒から30秒まで）読み込み直す。Codex にスレッドが無くなっていたら、一覧から外す
- 発言は、スレッドが idle なら `turn/start` で送り、作業中は gasho-daemon で待たせて、idle になったら1つずつ送る。Codex が発言を受け付けなかったときは、その発言を捨てて通知し、次の発言を送る。待たせた発言は、gasho-daemon を起動し直すと消える（Claude Code と同じ）
- モデル一覧は app-server の `model/list` でプロバイダーごとに読む。非表示のモデルは候補から外し、名前と既定の印を出す。Effort は選んだモデルの `supportedReasoningEfforts` を出す。初めの値と再接続後の値は `thread/start`・`thread/resume` の `model` と `reasoningEffort` から読む
- Codex の既定値はユーザーの設定とは別に Gasho サーバーの `meta` に保存する。既存の接続があるときに `model/list` を読み、モデルとモデルごとの Effort を設定画面に出す。候補は接続時と定期確認時に読み、候補を取得するためだけの接続は行わない。新規起動時に既定値があれば、起動するフォルダーのプロバイダーの候補を読み終えるのを待って使える値を確かめ（候補を読めなかったときは確かめない）、`thread/start` にモデルと `config.model_reasoning_effort` を渡す。候補にない値は省き、app-server が明示的に断った場合は指定を外して起動し、理由を画面に出す
- Codex の既定値は、`gasho-daemon session launch --agent codex` にも使う。Claude Code の既定と同じく `launch.defaults`（`codex`）で gasho-daemon に送り、使えなかった理由は CLI の結果の `warning` に出る
- 画面で選んで発言を送るときだけ、`turn/start` に `model` や `effort` を付ける。モデルだけを変えるときは、選んだモデルの既定の Effort が候補にあれば使う。指定は後続ターンにも引き継がれるので、次の発言で指定し直す必要はない。候補にない値や app-server が断った発言は送信済みとして扱わず、理由を画面に出す
- 設定の「Codex の既定値」の欄と見出しは、その欄の候補が1つも無いあいだは保存済みの値を ID と「（候補を受け取る前です）」で出し、候補があってその中に値が無いときは「前に選んだモデル（いまは選べません）」のように出す。候補は届いているが保存済みのモデルがその中に無く、Effort の候補が1つも無いときは、Effort の欄は ID と「（モデルを選び直すと選べます）」を出す。見出しは値を「・」でつなぎ、ID に添える注記は最後に1回だけ付ける。開き直しでは既定値を適用しない。Codex の既定値に対応していない gasho-daemon には従来どおりの起動要求を送る
- モデルや Effort の切り替えを含む発言は、セッションが入力を受け付けられるときに限る。作業中などに送ろうとした場合は、理由を出して入力欄に発言を残す。選択を出すのは、現在の daemon 接続の `operations` に対応する操作があり、候補が分かるときに限る。切り替えはそのセッションにだけ反映する
- 権限の確認の許可は `accept`、拒否は `decline` である。今後も許可は、確認の種類ごとに次の内容で出し、ボタンに添える
  - コマンド：要求の `availableDecisions` にあるものだけを、次の順で1つ出す。実行ポリシーの追加（`acceptWithExecpolicyAmendment`）、ホストを許可するネットワークの規則（`applyNetworkPolicyAmendment`）、このセッションのあいだの許可（`acceptForSession`）。どれもなければ出さない
  - ファイルの変更：`acceptForSession`（同じファイルを、このセッションのあいだ）。要求に `grantRoot` があるときは、そのフォルダーへの書き込みとしてボタンに出す
  - 追加の権限：求められた権限を `scope: "session"` で与える（許可は `turn`）。画面に出す JSON が長くて切り詰めるときは、出さない
- 別のクライアントが答えたら（`serverRequest/resolved`）、画面から消す
- Gasho の画面で答えられない要求（MCP サーバーからの問い合わせなど）は、エラーで返す
- 通知は、Claude Code の hook と同じ名前のイベント（`UserPromptSubmit`、`Stop`、`StopFailure`、`Notification`、`SessionEnd`）を gasho-daemon が作って送る
- セッションの削除は、進行中のターンを止めてスレッドから離れ、記録から外す。会話は Codex に残り、`codex resume` で開ける
- Codex のセッションを起動できると gasho-daemon が知らせていない working server への起動は、Gasho サーバーが断る（`AgentInfo.canLaunch`）。gasho-daemon 0.30.0 は Codex の状態を知らせるが `session.launch` の `agent` を読まないので、届くと Claude Code が起動してしまうためである
- Claude Code の形のモデルと Effort の指定（`session.input` の `model`・`effort`）、Ultracode の切り替えは適用しない（`unapplied` で返す）。Codex のモデルと Effort は `agentSelection` で受ける。フォーク、バックグラウンドの作業の停止は断る
- 添付ファイルは、Claude Code と同じ場所に保存し、同じく `@パス` の行を発言の末尾に並べる（「発言の送信」）。拡張子が PNG・JPEG・GIF・WebP のファイルは、`turn/start` の `input` に `localImage`（パス）も付ける。ほかのファイルは本文のパスだけを伝え、Codex がコマンドで読む。`UserInput` の `mention` はファイルに使わない（パスを渡してもモデルに何も届かない）。画面は、これらの4形式でないファイルを添付すると、送る前にそのことを入力欄に出す。添付フォルダーはセッションを削除すると消す
- 「/」の候補は、`skills/list`（セッションのフォルダー、`forceReload`。付けないと、あとから足したスキルが出ない）の有効なスキルと、要約（`compact`）である。Codex がスキルを呼ぶ書き方は `$<名前>` なので、スキルは選ぶと `$<名前> ` を入れ、本文のまま `turn/start` で送る（本文の `$<名前>` だけで、Codex はスキルの中身をモデルに渡す。`skill` の入力は付けない）。同じ名前のスキルが2つ以上あるときは、その名前は出さない（`$<名前>` で、どちらも読み込まれないため）。Codex の端末の「/」のコマンドは、要約のほかは出さない（`skills/list` に含まれず、それぞれに対応する操作を Gasho が持たない）
- 発言が `/compact` だけのときは、`thread/compact/start` で会話を要約する（モデルを呼ぶ）。指示やファイルを添えた `/compact` は断る。会話には、要約が終わったところ（`contextCompaction` の項目。Codex が自分で要約したときも同じ）に、Claude Code と同じ区切り線を出す。要約の本文は出さない
- 「!」で始まる発言は、`thread/shellCommand` で実行する。**スレッドのサンドボックスと承認のポリシーは効かない**（フルアクセスで、確認なしに実行する）。コマンドと出力は、`source` が `userShell` の `commandExecution` から、Claude Code のシェルモードと同じ形にして出す。コマンドは `<シェル> -lc <引用したコマンド>` の引用を外して取り出す（`commandActions` はコマンドを切り詰めるので使わない）。出力は Codex の会話に残り、次の発言でモデルに伝わる。Claude Code と違い、実行しただけではモデルは返答しない
- `/compact` と「!」は、ほかの発言と同じく、作業中は gasho-daemon で待たせる（作業中の `thread/compact/start` は実行中のターンを中断し、`thread/shellCommand` は実行中のターンに混ざる）。どちらの応答もターンの開始より先に返り、ターンの ID を持たないので、送る前からセッションを作業中にして、idle の知らせまで次を送らない。画面で選んであるモデルと Effort は、次のモデルへの発言まで持ち越す
- 画面は、gasho-daemon が知らせるエージェントごとのできる操作（`AgentInfo.operations`）を見て、モデル、Effort、Ultracode、ファイルの添付、フォーク、バックグラウンドの作業の一覧、`/` の候補、`!` のシェルを出すかを決める。Codex のセッションで「!」を入れると、サンドボックスと承認の確認を通らないことを入力欄に出す
- 既定のエージェントは Gasho サーバーの `meta` に保存し、どのブラウザーでも同じにする。初めは Claude Code である。＋ボタンは既定のエージェントで起動し、その working server で Codex を使えないときは Claude Code で起動する。＋ボタンを右クリック（タッチでは長押し）すると、その場でエージェントを選べる。ここで選んでも既定は変わらない。Codex が入っていない working server では、メニューを出さない
- 起動フォームには、Codex が入っている working server でだけエージェントの欄を出す。初めの値は既定のエージェントである
- Codex を使える working server が1つでもあれば、サイドバーのセッションの行、タブ、セッション画面の見出しにエージェントの印（Claude Code は CC、Codex は Cx）を出す。サイドバーの worktree の行には出さない
- プラグインが起動するセッションは、プラグインが `agent` を指定しない限り Claude Code である

### セッションの端末

Gasho が起動するセッションは、gasho-daemon がセッションごとに起動する小さなプロセス（端末）の中で動く。端末は、疑似端末で Claude Code を動かし、画面を保つ。gasho-daemon は、Unix ソケット（`~/.config/gasho/terminals/<名前>.sock`）で、画面の取得、キーと貼り付けの入力、終了を頼む。

- macOS arm64 と Linux x64 では、gasho-daemon のパッケージに入っている Rust の端末（`apps/daemon/terminal-host/`。画面は alacritty_terminal で保つ。Linux 版は musl で静的にリンクし、glibc の版によらず動く）を使う。そのほかのマシンと、Rust の端末が動かないマシンでは、node-pty で疑似端末を作り、画面を xterm.js（VS Code の端末と同じもの）で保つ。gasho-daemon は、最初の端末を起動するときに `gasho-terminal-host --version` を流してどちらにするかを決め、ログに残す
- 2つの端末は、ソケットでの頼み方（`HOST_PROTOCOL`）と設定のファイルが同じ。gasho-daemon を更新する前から Node.js の端末で動いているセッションも、更新のあとにそのまま使える。Rust の端末は、バイナリのパスにバージョンのフォルダーが入るので、動いているあいだはそのバージョンのフォルダーを消さない

- 端末は gasho-daemon とは別のプロセスなので、gasho-daemon を動かし直してもセッションは続く。gasho-daemon は起動したとき、記録（`managed.json`）にあるセッションのうち、端末が答え、Claude Code の PID が合うものを引き継ぐ
- systemd のユーザーマネージャーがあるマシンでは、端末を `systemd-run --user --scope` で起動し、セッションごとのスコープ（`gasho-<名前>-xxxx.scope`）に入れる。systemd はサービスを止めるときにサービスの中のプロセスをすべて止める（KillMode の既定）ため、サービスの外に出しておく。systemd 254 以降の `systemd-run` は、`--scope` でもコマンドの引数の `$` を環境変数として展開する（`$$` は `$` になる）ので、`--expand-environment=no` を付けて、パスをそのまま渡す。254 より前の版はこの指定を知らないが、展開もしないので付けない。どちらにするかは、最初に1回、`$$` を表示させて確かめる
- Claude Code の一時フォルダーは、tmpfs に置かない。Gasho が起動する Claude Code（新規、開き直し、フォーク）には、環境変数 `CLAUDE_CODE_TMPDIR` に、`GASHO_CLAUDE_TMPDIR`（既定は `~/.cache/gasho/claude-tmp`）の下の `<state フォルダーのハッシュ>/` を渡す。daemon は自分のセッションしか知らないので、同じマシンの別の daemon のフォルダーを片付けないように、state フォルダーごとに分ける。Claude Code は、その下の `claude-<uid>/<作業フォルダー>/<セッション ID>/` に、スクラッチパッドとバックグラウンドの作業の出力を置く。この場所に切り替える前から動いているセッションは、終わるまで元の場所（`/tmp/claude-<uid>`）を使う。開き直すと新しい場所に空のフォルダーができ、前のスクラッチパッドのファイルは新しい場所には見えない。元の場所に残ったフォルダーは、gasho-daemon は片付けない。Claude Code は、渡された場所を使えないと起動の直後に終わる。そのため gasho-daemon は、起動のたびに渡す場所の中にフォルダーを作れるかを試し、作れないときはログに残して `CLAUDE_CODE_TMPDIR` を渡さずに起動する。このセッションの一時フォルダーは Claude Code の既定の場所にでき、gasho-daemon は片付けない
- セッションを削除すると、Claude Code が終わったのを確かめてから、そのセッションの一時フォルダーを消す。フォルダーは、渡した場所の中を読んで、セッション ID と同じ名前の本物のフォルダーだけを選ぶ。シンボリックリンクはたどらず、実体が渡した場所の外にあるものは消さない。消せなくても削除は成功にし、ログに残す。Claude Code が終わっていないときと、ほかのセッションがまだ必要とするときは消さず、次の片付けに任せる。ほかのセッションが必要とするのは、同じ会話を開き直している途中のとき、そのセッションからフォークしたセッションを Gasho が記録しているとき、動いているセッションの会話がそのフォルダーの画像や動画を表示しているとき（フォークの会話には、元のセッションのファイルのパスが残る）、動いているセッションの前の ID だったとき（その会話を別のセッションが開き直して ID を譲ったあとも、`managed.json` の `releasedIds` に残す。バックグラウンドの作業が出力を書き続けているため）である
- gasho-daemon は、起動して最初にセッションの一覧と会話を読み終えたときと、その後1時間おきに、渡した場所の `claude-<uid>` の中を片付ける。中のファイルを含めて72時間更新がないセッションのフォルダーを消す。`claude agents` に出ているセッション、Gasho の記録（`managed.json`）にあるセッション、開き直している途中のセッションのフォルダーは、古くても消さない。`/clear` をすると、Claude Code は動いたままセッション ID を変えるが、バックグラウンドの作業は起動したときの ID のフォルダーに出力を書き続ける。そのため、Gasho が起動したセッションの前の ID（`managed.json` の `previousIds`、新しいものから20件）のフォルダーも、そのセッションが動いているあいだは消さない。削除のときと同じく、ほかのセッションが必要とするフォルダーも消さない。`claude agents` を読めなかった回は、何も消さない。`--resume` などで起動すると、どのセッションも使わない ID の空のフォルダーが1つできる。これも72時間で消える。72時間は、金曜に止めたセッションを月曜に開き直せる長さである
- 端末の大きさは 50 桁 × 50 行。画面を読む規則は、この大きさの画面で確かめている
- 画面は、薄い文字（SGR 2）と反転（SGR 7）だけを印にした文字列で受け取り、zellij の `dump-screen --ansi` と同じ読み方で読む
- キーは、端末が送るのと同じバイト列にする。矢印は、Claude Code が選んだカーソルキーのモードに合わせる。キーとキーのあいだは 25 ミリ秒あける（Claude Code は、Esc だけのキーと、Esc で始まるほかのキーを、続く入力までの時間で見分けるため）
- 貼り付けは、Claude Code が求めたときは bracketed paste の印で囲む。文の中の Esc の文字は除く（貼り付けの終わりの印として読まれ、残りがキーになるのを防ぐ）
- プログラムが終わったあとも、最後の画面を1分間は読めるようにしておく（起動に失敗したときに、画面の終わりをログに残すため）
- `gasho-daemon attach <名前>` で、端末を直接見て操作できる。そのあいだ端末はその大きさになり、抜けると元に戻る
- gasho-daemon 0.10 までは zellij を使っていた。そのころに起動したセッションは、終わるまで zellij で扱う（`managed.json` には、0.10 までと同じ `zellijSession` で記録する）

### hooks の設定

`~/.claude/settings.json` に、HTTP 型の hook として次のイベントを登録する。

- SessionEnd、UserPromptSubmit
- PreToolUse、PostToolUse、PostToolUseFailure
- PermissionRequest、Notification、Stop、StopFailure

ドキュメントでは SessionStart は HTTP 型に対応していないとされているので、セッションの開始は `claude agents --json` で見つける。

送り先は、gasho-daemon が 127.0.0.1 で待ち受けるポートにする。ヘッダーには共有シークレットを入れ、その値は hooks の設定に直接書く。環境変数から差し込む方式（`allowedEnvVars`）は、Claude Code 本体の環境変数しか読まないので、動いている `claude rc` を起動し直すまで効かない。そのため採らない。ユーザー設定の hooks は、Mac の Claude Desktop で動かすセッションも含め、そのマシンのすべてのセッションにかかる。

hook の `onFailure` は既定のままにする。こうすると、gasho-daemon が止まっていても hook の失敗は判断なしとして扱われ、公式アプリの動きは変わらない。

### ステータスライン

この節の値は Claude Code のものである。セッション画面の Footer は、Claude のプランの使用量の上限を Claude Code のセッションにだけ出し、ほかのエージェントのセッションでは `get_usage` の読み取りも頼まない。Codex のセッションに出す上限は「Codex のセッション」に書く。

Claude Code は、Context Window の使用量と、Claude.ai のプランで決まっている使用量の上限を、ステータスラインのコマンドにだけ渡す。標準入力で渡す JSON の `context_window` と `rate_limits` で、hook には渡さない。そこで gasho-daemon は、Gasho が起動するセッション（フォークを含む）に `--settings` を付ける。これで、ステータスラインのコマンドが gasho-daemon の中継のコマンド（`statusline-relay`）になる。ユーザー設定は書き換えない。

- 中継のコマンドは、`session_id`、`context_window`、`rate_limits` だけを、hooks と同じ 127.0.0.1 のポート（`/statusline`）に、同じ共有シークレットを付けて送る。gasho-daemon は、それを `SessionInfo` の `context` と `limits` に入れる（[plugins.md](plugins.md) の P14）
- `--settings` はユーザーとプロジェクトの設定より優先されるので、そのままでは利用者のステータスラインが消える。gasho-daemon は起動の前に、フォルダーのローカルの設定、プロジェクトの設定、ユーザー設定の順に `statusLine` を探し、そのコマンドを中継のコマンドに渡す。中継のコマンドは、同じ JSON でそれを bash で実行し、出力をそのまま返す。`padding` と `refreshInterval` も引き継ぐ
- 中継のコマンドは、gasho-daemon に送れなくても、利用者のステータスラインの出力は返す
- Gasho が起動していないセッションには付けないので、その `context` と `limits` はない
- 中継のコマンドと、次の節（worktree での作業）の hook は、Claude Code がステータスラインを更新するたび・ツールを呼ぶたびに起動する。gasho-daemon は、Rust の端末（`gasho-terminal-host`）があるマシンでは、そのバイナリの `statusline-relay` と `worktree-guard-hook` で動かし、Node.js を立ち上げない。最初のセッションを起動するときに `gasho-terminal-host statusline-relay` を流して決め、ログに残す。動かないマシン（バイナリが無い、中継のコマンドが入る前にビルドしたもの）では、Node.js のスクリプト（`statusline-relay.ts`・`worktree-guard-hook.ts`）で動かす

### worktree での作業

Gasho が起動したセッション（フォークを含む）の Agent が worktree で作業するときは、worktree の中に Gasho のセッションを立て、そのセッションに指示する。Agent ツールの `isolation: "worktree"` の Subagent や `EnterWorktree` では、worktree の中にセッションができず、Gasho の画面から作業を見守れないためである。利用者が「Subagent でやって」と頼んでも、worktree を使う作業はこの形にする。worktree を使わない Subagent（Explore などの調べもの）はそのまま使う。

gasho-daemon は、Claude Code を起動するたびに（新しいセッション、フォーク、休止からの再開）、次のものを付ける。どれも利用者・プロジェクトの設定ファイルは書き換えず、そのプロセスのあいだだけ効く。Gasho の外（ターミナルで直接）起動した Claude Code には付かない。

- PreToolUse の hook（`--settings` の `hooks`。ステータスラインと同じ `--settings` に入れる）: マッチャーは `Agent|Task|EnterWorktree`。gasho-daemon の `worktree-guard-hook` を動かし（Rust の端末か Node.js。決め方はステータスラインの中継と同じ）、`EnterWorktree` と、`tool_input.isolation` が `"worktree"` の `Agent`（古い名前の `Task` も）を `permissionDecision: "deny"` で止める。理由には、スキル `gasho:launch-gasho-session` の手順（`git worktree add` で worktree を作り、`gasho-daemon session launch` で起動して指示する）を書く。ほかの呼び出しには何も返さない。`--settings` の hooks は、利用者とプロジェクトの hooks に足され、置き換えない（Claude Code 2.1.332 で確かめた）
- 同じ決まりを `--append-system-prompt` で足し、最初からその手順を選ばせる
- `--plugin-dir` で、gasho-daemon のプラグイン `gasho`（`apps/daemon/claude-plugin`。npm のパッケージでは `lib/` の隣の `claude-plugin/`）を読ませる。スキル `gasho:launch-gasho-session`（worktree を作ってセッションを起動し、指示する）、`gasho:remove-gasho-worktree`（worktree をセッションごと片付ける）、`gasho:verify-in-chrome`（自分を Chrome つきでフォークして確かめさせる）が入る。どのリポジトリのセッションでも使えるよう、リポジトリの `.claude/skills` には置かない。画面の「/」の候補（S19）にも、Gasho が起動したセッションではこれらを出す

カスタムエージェントの定義（`.claude/agents/*.md`）の frontmatter で `isolation: worktree` を指定したものは、呼び出しの `tool_input` に `isolation` が無いので止めない。

`gasho-daemon session launch` は、呼んだセッションを親として覚える。Claude Code は、Bash などで動かすコマンドに、そのセッションの ID を環境変数 `CLAUDE_CODE_SESSION_ID` で渡す。CLI はそれを `launchedBy` として control socket に送り、gasho-daemon は、その ID のセッション（Gasho が起動したもの。`/clear` の前の ID でもよい。ほかに gasho-daemon が見ているセッションでもよい）の ID と作業フォルダーを、新しいセッションの記録（`managed.json` の `launchedBy`）に残す。gasho-daemon が知らない ID なら残さない。Gasho サーバーには `SessionInfo.launchedBy`（`{sessionId, cwd}`）で送る。`sessionId` は、親が Gasho に残っているあいだは親の今の ID（`/clear` で変わったら新しい ID）、残っていなければ覚えたときの ID。`cwd` は覚えたときの親の作業フォルダーで、親のセッションが消えても残る。サイドバーは、子のセッションの `launchedBy.cwd` が入っている worktree を親にして、worktree を親の worktree の子として入れ子に出す（[usage.md の「入れ子」](usage.md#入れ子)）。Codex のセッションと、Gasho の画面から起動したセッションには付かない。

### 操作の規則

検証で分かったことから、次の規則を守る。

- 発言を送るのは、状態が idle のときと、busy でも権限の確認が開かないと分かっているときだけにする。権限の確認が開いているときに Enter を送ると、確認への許可として扱われる。確認が開いた直後に届いた Enter でもそうなる（2.1.332 で確かめた）。実装では、待たせた発言を idle になるたびに1件ずつ送り、送る直前に状態を取り直して、画面に権限の確認が出ていないことも確かめる
- busy のあいだに Enter で送った発言は、Claude Code が待ち行列に入れ（入力欄の上に `Queued` と出る）、今の手順が終わったところで Claude に渡す。渡したものは user の記録にならず、`queued_command` の attachment（`commandMode: "prompt"`、`origin.kind: "human"`）として記録される。ターンの終わりまで残ったものと、Esc で止めたあとのものは、user の記録になる
- gasho-daemon は busy のあいだ、ファイル・`/`・`!`・切り替えの無い発言だけを入力し、ほかは idle まで待たせる（その後ろの発言も）。入力するあいだは、そのセッションの PreToolUse の hook の応答を最大3秒待たせる。Claude Code は PreToolUse の hook が返るまでツールの権限を確かめないので、そのあいだは確認が開かない（2.1.332 で確かめた。待っているあいだに送った発言は待ち行列に入った）。キーは、待たせる時間が1秒以上残っているときだけ押す。応答した PreToolUse は、同じ `tool_use_id` の PostToolUse か PostToolUseFailure が届くまで（15秒まで）、確認を開くかもしれないとみなし、PermissionRequest から2秒（確認が描かれるまで）とあわせて、そのあいだは入力しない。PermissionRequest には `tool_use_id` が無い。gasho-daemon が起動してからそのセッションの UserPromptSubmit が届いていなければ、hook が届くか、いま動いているツールがあるかが分からないので、idle まで待たせる
- 応答が始まる前に割り込むと、送った発言が入力欄に戻る。次の発言を貼り付ける前に、Ctrl+U と Backspace を入力欄の行数より1組多く送って、入力欄を空にする。割り込んでから1.5秒は、発言が入力欄に戻るのを待つために送らない。Ctrl+C は、続けて押すと Claude Code が終了するので使わない
- 割り込まれたときは Stop が届かない。トランスクリプトの `[Request interrupted by user]` か、状態の変化から判断する
- 停止の Esc は続けて送らない。Claude Code は、Esc が短い間隔で2回届くと巻き戻し（Rewind）の画面を開き、セッションはその画面で止まって、それからの発言も送れなくなる（2.1.325。停止を素早く何度も押すと起きた）。gasho-daemon は停止の Esc を3秒に1回だけ送り、そのあいだに届いた停止は、同じ停止として扱う
- Claude のターンが終わっても、バックグラウンドで動かしたもの（`run_in_background` の Bash、Monitor、サブエージェント、ワークフロー）が動いているあいだは、Claude Code は `claude agents --json` でセッションを busy と報告する。Esc では、これらは止まらない。シェルと Monitor だけが動いているときは、Claude Code はセッションの登録（`~/.claude/sessions/<pid>.json`。Claude Code の内部のファイルで、Remote Control の ID も読んでいる）に `shell` と書く。gasho-daemon は、このセッションを idle として扱い、発言をそのまま送り、停止の Esc は送らない。画面の状態の表示（サイドバーの点、セッションのヘッダー、ホーム）では、バックグラウンドで動いているものがあるあいだは作業中と出す。サブエージェントやワークフローが動いているあいだは、Claude はその報告を待って続けるので、busy のままにする。このとき入力欄の上に `Waiting for 1 background agent to finish` と出ていれば、Claude のターンは終わっているので、停止では Esc を送らず、サブエージェントとワークフローを止める（シェルは止めない）
- バックグラウンドで動いているものは、トランスクリプトから一覧にする。始まりは、ツールの結果に Claude Code が残す `toolUseResult`（Bash の `backgroundTaskId`、Agent の `status: "async_launched"` と `agentId`、Monitor と Workflow の `taskId`）で、終わりは、Claude Code が Claude に送る `<task-notification>`（`<status>` が completed・failed・killed のもの。Monitor の途中の知らせには `<status>` が無い）か、TaskStop の結果。端末の Ctrl+X Ctrl+K でサブエージェントを止めたときのように、終わりが記録されないこともあるので、Claude Code の登録の状態が、書かれた時刻（`statusUpdatedAt`）に idle（何も動いていない）か shell（サブエージェントもワークフローも動いていない）なら、その時刻より前に始まったものは終わったとみなす。いまの Claude Code より前に始まったもの（再開やフォークで引き継いだ会話のもの）も外す
- バックグラウンドで動いているものを止めるときは、Claude Code のバックグラウンドのタスクの一覧を、端末で手で止めるのと同じように操作する。Claude はそれを止めたことを知らされる（`stopped by the user`）。一覧は、Claude のターンが終わっていれば `/tasks` で開く。ターンの途中では `/tasks` は送っても待たされるので、入力欄で ↓ を押してフッターのタスクの項目（`1 shell` など）を選び、それが反転表示になったのを確かめてから Enter で開く。入力欄に Claude Code の次の発言の提案が薄く出ていると、ほかの場所での Enter はそれを送ってしまうためである。サブエージェントだけが動いているときは、↓ でその下のエージェントの行に移るので、↑ で入力欄に戻し、止めない。一覧では、行の表示（シェルはコマンド、サブエージェントは説明。長いものは「…」で切られる）でタスクを見分け、カーソルを合わせて x を押し、最後に Esc で閉じる。一覧が開いているあいだの Esc は一覧だけを閉じ、Claude のターンは止めない（確かめた）。1つ止めると、カーソルは次の行に移って見えるが、カーソルを動かすまで x は止めた行に向かって何もしないので、↓ ↑ で動かし直してから押す。タスクが1つだけのときは、そのタスクの画面が直接開くので、← で一覧に戻ってから同じように止める。入力欄に書きかけの文があるときと、確認が開いているときは、止めない
- 権限の確認は、PermissionRequest の hook の応答を gasho-daemon が保留して、Gasho から答えられるようにする。hook の timeout は3600秒にする（ほかの hook は5秒）。保留しているあいだも、端末の確認は開いたままで、端末や公式アプリでも答えられる。hook の応答で許可・拒否を返すと、開いている確認はそれで閉じる（検証済み）
- 拒否は `interrupt: true` で返す。端末で「No」を選んだときと同じく、Claude は作業を止めて次の指示を待つ（`Interrupted · What should Claude do instead?`）
- 「今後も許可」は、Claude Code の `permission_suggestions` のうち、許可のルールを足すもの（`addRules`、`behavior: "allow"`）があるときだけ出し、それだけを `updatedPermissions` で返す。フォルダーを足すもの（`addDirectories`）は、次の同じコマンドの確認を省かず、モードを変えるもの（`setMode`）は、この確認より広く効くので返さない。ルールの保存先は Claude Code の提案のままにし、セッションの中だけのときは「このセッションのみ」と出す
- Claude の質問（AskUserQuestion）と計画の承認（ExitPlanMode）は、許可だけを返しても閉じない。Claude Code は答えを待ったまま、確認を開いておく（検証済み）。そこで、この2つには専用のカードを出し、答えをツールの入力（`updatedInput`）に入れて返す
  - 質問：Claude Code が送ってきた入力に、質問の文ごとの答え（`answers`）を足して返す。答えは、選んだ選択肢のラベルと、自分の言葉で書いた文を「, 」でつないだものにする。Gasho からは、質問と選択肢を番号で指して答え、gasho-daemon が元の文に戻す。Gasho に出す文は、長いと切り詰めるため。端末の「Type something.」にあたる「その他」の欄は、どの質問にも出す。答えずに止めるときは、拒否と同じく `interrupt: true` で返す
  - 計画：Claude Code が入力に入れて送ってきた計画（`plan`、`planFilePath`）をそのまま返し、承認したあとのモードを `setMode` で返す。モードは端末の選択肢に合わせて、auto か、編集のたびに確認するか（`default`）のどちらかにする。「直してほしいところを伝える」は、伝える文を添えた拒否を `interrupt: false` で返す。Claude はそれを読んで計画を立て直す（検証済み）
  - 質問や計画を送ってこない古い gasho-daemon のときは、許可のボタンを出さない。許可だけを返すと hook を使い切ってしまい、Gasho から答えられなくなるため。Gasho サーバーも、答えのない許可を断る
  - hook を持っていない質問にも答えられるようにする。hook がないのは、質問が開いているあいだに gasho-daemon を再起動したとき、hook が時間切れになったとき、すでに使われたとき（古い Gasho の「許可」）である。Gasho から起動したセッションが waiting で、トランスクリプトの最後の AskUserQuestion に答え（その呼び出しの結果か、そのあとの発言）がないあいだは、gasho-daemon がその質問をトランスクリプトから読んで Gasho に出す。トランスクリプトの記録は切り詰めずに読む。答えるときは、セッションがまだ waiting で、画面の下に質問（「Chat about this」）が出ていることを確かめてから、Esc で端末の質問を閉じる。Claude は質問に答えてもらえなかったと受け取って止まるので、そのあとで、質問と答えを並べた文を次の発言として送る。送り方は Gasho からの発言と同じで、Esc のあと少し待ち、idle になってから入れる。カードには、答えが次の発言として届くことを書いておく
  - hook を持っていない権限の確認にも答えられるようにする。hook がないのは、確認が出ているあいだに gasho-daemon を再起動したときと、hook が時間切れになったときである。Gasho から起動したセッションが waiting で、`claude agents` が permission prompt を待っていると言うあいだは、トランスクリプトにある結果のないツール呼び出しのうち、端末の確認に出ているものを、確認としてカードに出す。AskUserQuestion、ExitPlanMode と、確認を出さない Agent（サブエージェントの確認は、そのトランスクリプトにある）は除く。1 つの返答に結果のない呼び出しが 2 つ以上あると、Claude Code は呼び出した順に 1 つずつ確認を出すので、画面をまだ読んでいないあいだは最初のものを出す。画面の確認がどの呼び出しにも合わないとき（サブエージェントの確認など）も最初のものを出し、押すと何も押さずに端末で答えるようカードに出す。確認に出ているかは、選択肢より上の部分で見分ける。見出しの後ろか次の行に「· from the … agent」などが付く確認は、サブエージェント・workflow・プラグインなどの呼び出しについてのもので、どの呼び出しにも合わない。確認の上が画面に出ていれば、罫線のすぐ下の見出し（「Bash command」「Edit file」「Fetch」など。確認が並ぶと右端に付く「1 of 2」は除く）で確認の種類を決め、同じ種類の呼び出しだけを比べる。確認が画面より高く、上が切れていれば、Bash だけを比べる。Bash は「╌」の線に挟まれたコマンドの全体（上が切れているときは見えている末尾）、Edit・Write などは見出しの下のパス（呼び出したときのフォルダーからの相対パス、またはパスの全体）と、問いの末尾の動詞とファイル名（「Do you want to make this edit to managed.ts?」）、WebFetch は「url:」の行の URL の全体、そのほかは入力の文字列が 1 つのツールの「ツール名(文字列)」の全体（Read は「Read(/etc/hosts)」）が出ていることを確かめる。MCP のツールは、画面に人向けの名前で出るので合わない。行の折り返しで抜ける空白と改行は比べず、行の中の空白は比べる。合う呼び出しが 1 つに決まらないとき（同じ入力の呼び出しは 1 つと数える）は、合わないとみなす。答えるときは、セッションがまだ waiting で、画面の下に確認の選択肢（1 が「Yes」で、「No」で始まるものがある）が出ていて、その確認がカードの呼び出しに合うことを確かめる。合わなければ何も押さず、端末か公式アプリで答えるようカードに出す。カーソルを動かしたあと Enter を押す前にも、もう一度確かめる。「許可」なら、カーソルを「Yes」に合わせて Enter を押す。「拒否」なら Esc を押す。端末で「No」を選んだときと同じく Claude は止まり、ことばが添えてあれば次の発言として送る。hook から来た提案がないので、「今後も許可」は出さない
- 画面の承認待ちの表示は gasho-daemon が消す。端末や公式アプリで答えられても hook は打ち切られない（検証済み）ので、PostToolUse や状態の変化を見て、hook に判断なし（空の応答）を返して消す。PermissionRequest には `tool_use_id` がないので、PostToolUse（とその失敗）とは、セッション・ツール名・入力の内容で対応づける。ただし、質問は質問の内容だけで、計画はツール名だけで対応づける。PostToolUse の入力には、質問では答えが加わり、計画では何も入らないため。新しい発言、Stop、StopFailure、SessionEnd では、そのセッションの確認をすべて消す。状態は、確認のあとで一度 waiting になったのを見てから、ほかの状態に変わったときに消す（割り込みでは hook が来ないため）。waiting になる前に状態で消さないのは、`claude agents` が確認に追いついていないことがあるため
- 端末は名前で必ず指定する（0.10 までの zellij のセッションでは、`--session` と `--pane-id` を必ず指定する）
- 発言は、貼り付けたあと入力欄に入ったことを確かめてから Enter を1回だけ送り、Enter のあとで入力欄が空になったことを確かめる。入力欄の文字は端末の画面から読み、Claude Code が薄い文字で出す次の発言の候補を除く。入らなければ発言を預かったままにし、5秒後にやり直す。満足度のアンケートが入力欄のすぐ上に出ていたら、評価は付けずに「0」で閉じ、画面を読み直してから続ける。アンケートが「0」を受け取らなかったときは入力欄に入るので、貼り付ける前に消す。auto モードの設定を勧める確認（`Teach auto mode about your environment?`）が入力欄のすぐ上に出ていたら、Esc で閉じる（「Not now」と同じで、設定は変えない）。この確認が出ているあいだは、入力欄が見えていても貼り付けた文字が入らない
- Enter のあと8秒たっても入力欄に発言が残っていたら、Enter は続けて押さない。Claude Code が Enter を遅れて受け取ることがあり、2回目の Enter が遅れて開いた選択画面に入ると、全体の既定が保存されるため。発言は預かり直し、20秒後に確かめる。トランスクリプトにその発言が記録されていれば（トランスクリプトを読めないセッションでは、そのあいだに作業中になっていれば）、送れたとみなす。止めたあとで Claude Code が入力欄に戻した発言を、送り直さないため。記録がなく、入力欄にまだ残っていれば Enter を押す。`/model` などのコマンドの Enter がこうなったときは、そのあとに何も入力せず、発言ごと20秒後にやり直す
- モデルと Effort は、`/model` の選択画面で目的のモデルに移り、←→ で Effort を合わせてから「s」を押し、そのセッションだけ切り替える。選択画面で Enter を押すと、全体の既定として `~/.claude/settings.json` に保存されるので、押さない
- Effort は、←→ を1回押すごとに選択画面を読み直して合わせる。モデルによっては選べない段階があり、その段階は飛ばされるため。選べないときは元の段階に戻してモデルだけを切り替え、戻せなければ Esc で何も変えずに閉じる。Effort だけを変えるときは、カーソルがいまのモデル（✔）にあることを確かめてから「s」を押す
- `/model <名前>` と `/effort <段階>` も既定を保存するので、送らない。利用者が入力欄にこれらを書いて送ったときも、Gasho サーバーと gasho-daemon が断る（`/effort ultracode on` と `off` は、そのセッションだけなので送れる）
- 新しいセッションの Effort は、設定の「既定の Effort」で選ぶ。Gasho サーバーが `meta` に保存し、どのブラウザーでも同じにする。初めは「Claude Code の既定」で、今までどおり `--effort` を付けずに起動し、working server の `effortLevel` の Effort で始まる。段階を選ぶと、Gasho サーバーが Claude Code の起動（＋ボタン、起動フォーム、プラグイン）に `effort` を足し、gasho-daemon が `--effort <段階>` を付けて起動する。`gasho-daemon session launch` は Gasho サーバーを通らないので、Gasho サーバーが既定の Effort とモデルを gasho-daemon に送り（`launch.defaults`。接続したときと、設定を変えたとき）、gasho-daemon が起動に使う。gasho-daemon は保存せず、接続するたびに受け直す。一度も受け取っていないあいだ（起動してから Gasho サーバーにつながるまでと、古い Gasho サーバーにつないだとき）は、何も付けない。古い gasho-daemon は `launch.defaults` を無視し、`session launch` に何も付けない。`--effort` はそのセッションだけのもので、`~/.claude/settings.json` は変えない。開き直し、フォークには使わない。Codex のセッションには使わない（Codex の既定値は別に持つ。[Codex のセッション](#codex-のセッション)）。モデルにその段階が無いときも起動は止まらず、Claude Code がそのモデルにある段階か、Effort なしで始める（Claude Code 2.1.332 で確かめた）。`effort` を読まない古い gasho-daemon は、`--effort` を付けずに起動する
- 新しいセッションのモデルは、設定の「既定のモデル」で選ぶ（コンボボックス）。Effort と同じく Gasho サーバーが `meta` に保存し、Claude Code の起動に `model` を足し、gasho-daemon が `--model <別名>`（`opus`・`fable`・`sonnet`・`haiku`）を付けて起動する。「Claude Code の既定」なら何も付けない。`--model` はそのセッションだけのもので、設定は変えない。使わない場面と古い gasho-daemon の扱いは Effort と同じ
- 会話の途中でモデルを切り替えたときの確認（履歴を読み直す）には、確認の文が会話のキャッシュについてのもので、カーソルが「1. Yes」にあるときだけ Enter で答え、次の返答で履歴を読み直すことを利用者に伝える。同じ選択肢でも、フックが求める確認のような別の確認には答えず、Esc で切り替えをやめる。切り替えが終わったかは、トランスクリプトに新しい「for this session only」が記録されたかで判断する
- 選択画面、確認、権限の確認は、画面のいちばん下の行で見分ける。会話の中に同じ文が引用されていることがあるため。入力欄が画面のいちばん下（その下は案内の数行だけ）にあるときは、どれも開いていないとみなす。Claude Code は、これらを出すあいだ入力欄を隠すため
- 「!」で始まる発言を貼ると、入力欄はシェルのモードになり、行頭が「!」になる。この入力欄も入力欄として読む。Enter でシェルのコマンドとして実行され、そのあいだ状態は busy になる。Claude Code は、コマンドが終わってから、コマンドと出力を2つのユーザーの発言（`<bash-input>…</bash-input>` と `<bash-stdout>…</bash-stdout><bash-stderr>…</bash-stderr>`）として記録し、続けて Claude が出力に返答する（2.1.323 で確かめた）。終了コードが 0 でないときは、出力がすべて stderr の側に入る。Esc で止めると、コマンドは入力欄に戻り、記録は残らない
- 「!」の発言には、ファイルを添付できない。添付は `@パス` の行としてコマンドのあとに付き、シェルがそれも実行するためである。「!」だけの発言も、Gasho サーバーと gasho-daemon が断る
- Ultracode は、`/effort ultracode on|off` で、そのセッションだけ切り替える。オンになったかは、入力欄の上の罫線の `ultracode` で確かめる
- 入力欄が画面に見えないときや、選択画面・確認が開いているときは、何も入力しない。確認の画面などに Enter が入ると、何を選ぶか分からないため。前の操作で `/model` の選択画面が開いたままなら、Esc で閉じてから入力する
- いまの Effort と Ultracode は、トランスクリプト（返答の `effort`、コマンドの出力）と、入力欄のまわりの表示から読む
- Claude Code が Pro プランの working server では、モデル一覧をまだ読んでいない場合も Fable を選択肢に出さない。Gasho の共通の既定モデルが Fable の場合、その working server での新規セッションは Claude Code 自身の既定モデルで起動する
- モデルの名前（Opus 5.5 など）は、`/model` の選択画面から読み、working server ごとに覚える。覚えていないか24時間たったときは、待機中の Gasho のセッションのうち、起動から30秒たったいちばん新しいもので選択画面を開き、Esc で閉じて読む。入力欄に文字があるときは、端末で誰かが打っているかもしれないので開かない。読めなかったときは、次に試すのを24時間後にする。`/model` の Enter が受け取られたか分からなかったときは、そのセッションを5分間見て、選択画面が遅れて開いたら Esc で閉じる
- いまのモデルは、選択画面の名前と完全に一致したときだけ、そのモデルとして扱う。一致しない（Opus 4.6 など、選択画面にない版の）ときは、その名前をそのまま出し、どのモデルを選んでも切り替える
- gasho-daemon は、発言と一緒に扱えるもの（モデル・Effort・Ultracode・添付）を Gasho サーバーに知らせる。知らせない古い gasho-daemon（0.6.0 より前）は版で判断し、0.5 ならモデルの切り替えと添付だけ、それより前なら文字の入力だけを扱えるものとする。扱えないものの操作は出さず、Gasho サーバーもそれらを含む発言を断る
- 添付ファイルは、working server の `~/.local/share/gasho/attachments/<セッションの ID>/` に保存し、発言の末尾に `@パス` を1行ずつ並べる。Claude Code は送信のときにそのファイルを読む（Codex への渡し方は「Codex のセッション」）。ファイル名は、文字と数字と `. _ -` 以外を `_` に置き換える。セッションが終わったら、フォルダーごと消す。gasho-daemon の起動のときは、記録にある Claude Code と Codex のどのセッションのものでもないフォルダーを消す
- 名前の変更は、gasho-daemon の記録（`managed.json`）の名前をすぐ変え、Claude Code には `/rename <名前>` を発言と同じ規則で送る。まだ送っていない `/rename` があれば、新しいほうに置き換える。`/rename` は行の残りを名前にするので、名前は1行、60文字までにする
- トランスクリプトに新しい `custom-title` が記録されたら、Gasho の名前をそれに合わせる。同じマシンで同じ名前のセッションが動いていると、Claude Code は別の名前を付けるためである。端末で `/rename` したときの名前も、これで Gasho に反映される。ただし、Gasho の `/rename` を預かっているあいだは合わせない。合わせると、送る前の古い名前に戻ってしまう。合わせるのは、トランスクリプトを読み始めてから記録された名前だけにする
- 名前を付けずに起動したセッションは、`<フォルダー名>-gasho` で始め、最初の発言のあとで名前を付け直す。名前には、Claude Code が最初の発言から作って記録する会話のタイトル（トランスクリプトの `ai-title`）を、1行・60文字までにして使う。Gasho の名前はすぐ変え、Claude Code には `/rename <名前>` を発言と同じ規則で送る。ただし、入力欄に文字があるときは、端末で誰かが打っているかもしれないので、消さずに空くのを待つ。この `/rename` は、利用者の指示ではないので「送信待ち」の件数に数えない
- 付け直すのは1回だけで、Claude Code が名前（`custom-title`）を記録したら終わる。それより先に Gasho や端末で名前を変えたときは、その名前を残し、待たせている `/rename` は送らない。daemon が預かっている入力は再起動で消えるので、再起動のあとで名前がまだ記録されていなければ、`/rename` を送り直す
- フォークは、元のセッションのフォルダーで `claude --remote-control=<名前> --resume <ID> --fork-session` を新しい端末で起動する。`claude agents` に元と違う ID で出たら、それをフォークの ID とする。Claude Code は、フォークのトランスクリプトを、発言やコマンドが記録されるまで書き出さない（`--name` を付けても同じ）。そこで、入力欄が出たら `/rename <名前>` を送って書き出させ、トランスクリプトができてから、Gasho が起動したセッションとして記録する。送れなかったときは預かって、あとで送る
- フォークのトランスクリプトの最初には、元の会話のコピーが、元と同じ uuid とタイムスタンプで入る。フォークのトークンは、フォークした時刻より後の返答だけを数える。元の会話の分を二重に数えないためである。フォークした時刻は state フォルダーの `token-forks.json` にも残し、フォークを削除したあとに過去の会話から開き直しても、同じように数える
- Claude Code は、前の発言から70分以上たち、会話が10万トークン以上あるセッションを再開するとき、要約から始めるかを尋ねることがある（`Resume from summary`、`Resume full session as-is`、`Don't ask me again`）。または `Resume this conversation?`（`Resume`、`Start a new conversation`、`Esc to resume`）を尋ねる。フォーク、過去の会話の再開、休止したセッションの再開の起動中に、どちらかの問いが入力欄の代わりに出ていたら Esc で答える。Esc はそのまま再開するのと同じで、要約も新しい会話も始めず、設定の保存もしない。Enter は押さない（カーソルが `Start a new conversation` にあることがある）。`Esc to dismiss` の問いは、起動中のセッションで出るものなので対象にしない。`Don't ask me again` は、すべてのセッションでこの問いを出さない設定を保存するので選ばない。入力欄が画面のいちばん下にあるときは、会話の中の引用とみなして Esc を送らない。Esc を続けて押すと、Claude Code の巻き戻しの画面が開くためである
- 削除は、まず gasho-daemon の記録から外して、それ以上は何も入力しないようにする。続けて、`claude agents` がそのセッションの ID で出している PID にだけ SIGTERM を送る。PID が別のプロセスに使い回されていても、そのプロセスを止めないためである。8秒待っても終わらなければ端末を閉じ、まだ残っていれば SIGKILL を送る。SIGTERM を受けた Claude Code は、トランスクリプトを残して終了するので、`claude --resume <ID>` で開き直せる。添付ファイルのフォルダーと、Claude Code の一時フォルダー（「セッションの端末」）は消す
- `/clear`（と `/resume`）では、Claude Code は同じプロセスのまま、別の ID で別の会話を続ける。Gasho が起動したセッションの PID が `claude agents` に別の ID で出たら、gasho-daemon は記録をその ID に移し、前の ID を `previousIds` に残す（新しいものから20件）。PID が記録より後に起動したプロセスのものなら、PID を使い回した別の Claude Code なので移さない。名前・端末・預かっている指示はそのまま引き継ぎ、前の ID の添付ファイルのフォルダーは、セッションと一緒に消す。Gasho サーバーには、前の ID を `previousSessionIds` で送る。画面は、前の ID で開いていたページを新しい ID のページに移し、入力欄の下書き（文章・添付ファイル・選んだモデル・送れたか分からない指示）、送った指示のうちまだ打ち込まれていないもの（「送信中…」と「送信待ち」の表示）、ファイルパネルの保存していない編集も新しい ID へ移す。プラグインのセッションの一覧で手で並べた順番では、前の ID の場所に置く。画面が新しい ID を知る前に前の ID で送った指示と名前の変更は、gasho-daemon が今の ID のセッションで受け取る。前の ID に届いた通知は、そのセッションの通知として数え、開けば既読にする。前の ID の会話を別のセッションが開き直したら、その ID を前のセッションの `previousIds` から外し、開き直した答えを返す前にセッションの一覧を送る（画面が古い一覧のままだと、開き直したセッションではなく前のセッションのページへ移るため）。記録を移してから新しい ID を一覧に入れるまでは、セッションの一覧を送らない。送ると、どちらの ID も無い一覧になり、開いているページが「見つかりません」を出すためである
- Gasho の外で起動した Claude Code の終了（S17）も、`claude agents` がそのセッションの ID で出している PID にだけ SIGTERM を送る。端末は Gasho のものではないので閉じない。8秒待っても終わらなければ、SIGKILL は送らずに残し、終わらなかったことを返す。作業の途中で強制的に止めると、会話の記録が書きかけで残るおそれがあるためである。Gasho が起動したセッションは断る（削除を使う）。Gasho が起動している途中（フォークでは会話を読み込むまで）と、削除している途中の Claude Code も、Gasho が起動したものとして断り、gasho-daemon はその会話を Gasho サーバーに送らない。送ると、Gasho の外で開いている会話に数えられるためである。終わった会話は、どの Claude Code も開いていないので、過去の会話（S15）に出る。まとめて開き直すと、大量のセッションが起動しうるので、開き直しは1件ずつ利用者が選ぶ
- worktree の削除（S20、`worktree.remove`）は、gasho-daemon が次の順に行う。(1) `git worktree list` にあり、リポジトリの main の worktree（一覧の最初の、リポジトリのフォルダーそのもの）ではない worktree の最上位のフォルダーだけを消す。リポジトリの外のフォルダー、worktree の中のフォルダー、一覧に無いフォルダーは断る。ブランチの指定があれば、その worktree が checkout しているブランチと同じ名前でなければ断る。(2) `force` が無ければ、未コミットの変更（`git status --porcelain` の行。未追跡のファイルを含み、無視するファイルは含まない）と、HEAD にあってどのリモートのブランチにも無い commit（`git rev-list HEAD --not --remotes`）を数え、どちらかがあれば何もせずに件数を返す。`pushed` に渡した commit（マージした Pull request の head など）とその前の commit は、push 済みとして数える。squash でマージして GitHub のブランチを消したあとでも、手元の commit がその head までなら、そのまま消せる。(3) フォルダーがその worktree の中にあるセッションを終える。Gasho の外で起動したものを S17 と同じく先に終え、終わらないものがあれば、そこで止めて理由を返す。続けて、Gasho が起動したものを S12 と同じく削除する。セッションが終わるあいだに書いたファイルがありうるので、変更をもう一度数える。(4) `git worktree remove`（`force` では `--force --force`。ロックされた worktree も消す）で消し、ブランチの指定があれば `git branch -D` で消す。squash でマージしたブランチは git からはマージされていないように見えるので、`-d` ではなく `-D` を使う。ブランチを消せなければ、worktree は消えているので、注意として返す。(5) 登録したリポジトリの worktree の一覧を送り直す。Gasho サーバーは、操作のログに、フォルダー、ブランチ、`force`、終えたセッションの名前、頼んだプラグインを残し、150秒まで答えを待つ
- Claude Code がまだ信頼していないフォルダーで起動すると、最初に信頼の確認（`Quick safety check`。選択肢は `No, exit` と `Yes, I trust this folder` で、2.1.323 ではカーソルが `No, exit` にある）が出る。確認は、画面のいちばん下にある2つの選択肢で見分ける。起動の命令に信頼の指定がなければ、何も押さずに端末を閉じ、確認が出たこと（`needsTrust`）と、確認の中の注意（`⚠ This folder pre-approves …` など）を返す。利用者が画面で「信頼して起動する」を選んだときだけ、↓ か ↑ を1回押すごとに画面を読み直し、カーソルが `Yes, I trust this folder` に来てから Enter を1回だけ押す
- Claude Code は、リポジトリの中のフォルダーには、リポジトリの外のフォルダーの信頼を引き継がない（2.1.323 で確かめた）。そのため、clone したリポジトリではいつも信頼の確認が出る。リポジトリでないフォルダーは、親のフォルダーの信頼を引き継ぐ
- 信頼のあとに、フォルダーの `.mcp.json` にある新しい MCP サーバーを使うかの確認（`New MCP server found in this project`）が出たら、Esc で答える。Esc は「使わない」と同じで、Claude Code はそれをフォルダーの `.claude/settings.local.json`（`disabledMcpjsonServers`）に保存する。誰も中身を見ていない MCP サーバーを、Gasho が動かさないためである。起動の結果で、そのことを利用者に知らせる。この確認が出ているあいだは `claude agents` にセッションが出ないので、答えなければ起動は時間切れになる
- フォルダーの作成と clone（S13）は、選んだフォルダーの中に1階層だけ作り、すでにあるものは上書きしない。名前は、`/` を含まず、`-` で始まらず、`.`・`..` でないものに限る。clone は、選んだフォルダーで `gh repo clone <リポジトリ> <フォルダーの名前>` を実行し、clone 先を名前で必ず指定する。gh と git は、制御端末のない新しいセッションで、`GH_PROMPT_DISABLED=1` と `GIT_TERMINAL_PROMPT=0` を付けて動かす。パスワードや SSH のホスト鍵を尋ねて止まるのではなく、失敗させるためである。10分で終わらなければプロセスグループに SIGTERM を送り（git が途中までの clone を消す）、5秒後に SIGKILL を送る。同じフォルダーへの clone が進んでいるあいだは、次の clone を断る
- ファイル（S14）は、セッションのフォルダーからの相対パスで指定する。パスは `/` で区切り、空の名前、`.`、`..` を含まないものに限る。gasho-daemon は、シンボリックリンクをたどった先（`realpath`）がセッションのフォルダーの中にあるものだけを読み書きする。フォルダーの外を指すリンクは、一覧には「フォルダーの外」と出すが、開かない。`.git` は一覧に出さない。一覧は、フォルダーを先にして名前の順に並べ、2000件までにする
- 中身を送るのは、UTF-8 のテキストのファイル（1MB まで）と、画像（PNG、JPEG、GIF、WebP、AVIF、BMP、ICO。5MB まで）だけにする。先頭の8000バイトに NUL があるファイルと、UTF-8 として読めないファイルは、バイナリとして中身を送らない。テキストは、改行コードと BOM もそのまま送る。SVG はテキストとして送る。FIFO やデバイスなど、ふつうのファイルでないものは開かない
- 保存するときは、読んだときの中身の SHA-256 を添える。gasho-daemon は、ファイルがまだその中身のときだけ書き込み、違っていれば（Claude が書き換えたときなど）書き込まずにそう返す。利用者が「上書きして保存」を選んだときだけ、確かめずに書き込む。書き込みは、ファイルをその場で書き換える。ファイルの権限と、そのファイルを指すリンクを保つためである。確かめてから書き込むまでのごく短いあいだに変わったときは、上書きになる
- 新しいファイルは、すでにあるフォルダーの中に作り、同じ名前のものがあれば作らない。`O_EXCL` で開くので、リンク切れのリンクがあっても、その先に作らない
- 画面の入力欄は改行を LF にするので、CRLF のファイルは、保存するときに CRLF に戻す。LF と CRLF が混ざっているファイルは、多いほうにそろえる。BOM も保つ
- Claude が送った画像と動画（S18）は、トランスクリプトにある SendUserFile の呼び出しが送ったファイルのうち、拡張子が画像（PNG、JPEG、GIF、WebP、AVIF、BMP、SVG）か動画（MP4、M4V、MOV、WebM、OGV）のものだけを読む。作業フォルダーからの相対パスは、その記録の `cwd` から絶対パスにする。gasho-daemon は、セッションごとに送られたファイルを新しいほうから2000個まで覚え、ほかのパスは断る。Claude はスクリーンショットを作業用のフォルダー（`/tmp/claude-<uid>/…`）に置いて送るので、セッションのフォルダーの外でも読む。ふつうのファイルでないものは開かない。1回に読むのは 1MB までで、続きは Gasho サーバーが順に求める
- スキルとカスタムコマンド（S19）は、Claude Code の資料（code.claude.com/docs/en/skills・plugins-reference）にある置き場から読む。`~/.claude/skills/<名前>/SKILL.md` と `~/.claude/commands/**/*.md`、セッションのフォルダーとその上のフォルダー（worktree の一番上まで）の `.claude/skills` と `.claude/commands`、`~/.claude/plugins/installed_plugins.json` のうちそのフォルダーで使えて設定（`enabledPlugins`）で切っていないプラグインの `skills/`・`commands/`（plugin.json の `skills`・`commands` が指すものを含む）、`~/.claude.json` のアカウントの `~/.claude/skills/synced/<組織>_<アカウント>/`、Gasho が起動したセッションでは gasho-daemon のプラグイン `gasho`（`--plugin-dir` で読ませるもの。「worktree での作業」）。worktree の一番上に `.claude/skills` が無いときは、リポジトリの本体のものを読む。名前は Claude Code と同じく、SKILL.md の `name`（無ければフォルダーの名前）、コマンドはファイルの名前（フォルダーは `:` でつなぐ）、プラグインのものは `<プラグイン>:<名前>`、同期されたものは `anthropic-skills:<名前>`（名前だけでは、組み込みの `/help` などと重なることがあるため）にする。同じ名前は、個人のスキル、フォルダーのスキル、個人のコマンド、フォルダーのコマンドの順に先のものを残す。`user-invocable: false` のものと、設定（`~/.claude/settings.json`、フォルダーの `.claude/settings.json`・`.claude/settings.local.json`）の `skillOverrides` で `off` にしたものは出さない。読むのは各ファイルの先頭 16KB で、説明は frontmatter の `description`（無ければ本文の最初の行）を1行にして200文字で切る

### セッションの休止

Claude Code は、何もしていないあいだも 1 プロセスで 200MB ほどのメモリを使う。gasho-daemon は、Gasho が起動したセッションのうち使っていないものの Claude Code と端末を止め、セッションは一覧に残す。使うときに `claude --resume` で戻す（[research.md](research.md) の検証12）。

- 次のすべてに当てはまるセッションを、1 分ごとに探して休止する（`apps/daemon/src/hibernate.ts` の `mayHibernate`）
  - 状態が idle で、Claude Code の登録の状態も idle である（シェルや Monitor だけが動いている `shell` は対象外）
  - バックグラウンドの作業、送信待ちの入力、答えを待っている確認がない
  - Claude の質問（AskUserQuestion）に、会話の記録の上で答えが出ている。Claude Code の状態や画面が質問を示していなくても（gasho-daemon の再起動で hook が外れたときなど）、記録に答えも本人の発言もなければ休止しない
  - gasho-daemon が入力やモデルの切り替えをしている途中ではない
  - Claude がいまのプロセスで `CronCreate` か `ScheduleWakeup` を呼んでいない（止めると、予定した実行が消えるため）。予定は `/clear` のあともプロセスに残るので、呼んだ時刻を `managed.json` に記録して引き継ぎ、再開したら消す
  - 入力欄に文字がなく、選択画面や確認が開いていない。`gasho-daemon attach` で端末を開いている人がいない
  - 入力欄の下に権限モード（manual、accept edits、plan、auto、don't ask）が読み取れる。読めないときと、起動時に確認が出る bypass permissions のときは、同じモードで再開できないので休止しない
  - 会話の記録があり、フォルダーがある（どちらかがないと再開できないため）。gasho-daemon 0.10 までが zellij で起動したセッションは対象外
  - 最後の活動（会話の記録、Claude Code の起動、状態の変化のうち最も新しいもの）から、決めた時間以上たっている
- 時間の既定は 90 分で、`GASHO_HIBERNATE_AFTER_MINUTES` で変える。60 分より短くはしない。Claude Code のプロンプトキャッシュは 1 時間で切れるので、それより長く置いたセッションは、止めても止めなくても次の発言で会話を読み直す。`GASHO_HIBERNATE=off` で休止を切る
- 止め方は削除と同じで、`claude agents` がそのセッションの ID で出している PID にだけ SIGTERM を送り、端末を閉じる。添付ファイルと一時フォルダーは消さない
- 動いているあいだ、最後に分かった Effort を `managed.json` に記録する。`/clear` のあとは、新しい会話の記録にも画面にも Effort が出ないためである
- 休止の直前に、モデル、Effort、Ultracode、権限モードを `managed.json` に記録する。記録できなかったときは休止をやめ、Claude Code を動かし続ける。`--resume` は Effort と Ultracode を戻さず、モデルは最後の返答のものに戻り、`/clear` のあとは権限モードも既定のものに戻るためである。返答の記録には 1M コンテキストかどうかが残らないので、Claude Code がターンの初めに記録するモデルの名前（`Opus 4.6 (1M context)`）から `[1m]` を付ける
- 休止中のセッションは、`SessionInfo.hibernation` が `hibernated`、`status` が `idle` になる。サイドバーとホームの同じ場所に同じ名前で残り、会話も読める。過去の会話（S15）の一覧には出ない
- 再開は、発言（プラグインの `session.input`、`gasho-daemon session send` を含む）か、再開に失敗したあとの「もう一度再開」（`session.wake`）で始まる。`claude --remote-control=<名前> --resume <ID> --model <モデル> --effort <Effort> --permission-mode <権限モード>` を新しい端末で起動し、`claude agents` に同じ ID で出て入力欄が出たら、Ultracode を戻し、預かった発言を入力する。`Resume from summary` の問いは、フォークと同じく Esc で答える。再開のあいだ `hibernation` は `resuming` になる
- 質問を開いたまま休止したセッション（gasho-daemon 0.36.0 までが休止したものなど）には、その質問を休止中も出す。Gasho から答えると、答えを次の発言として預け（`managed.json` の `answeredQuestion` に質問の ID を記録して、質問はもう出さない）、再開して入力する。`--resume` で質問の画面は戻らないためである。「答えずに止める」は質問を出さなくするだけで、再開はしない
- 再開に失敗したら、`resumeError` に理由を入れ、発言は預かったままにする。休止中のセッションの送信待ちの入力は `managed.json` に保存するので、gasho-daemon を再起動しても失わない。再開のあとも、入力し終わるまで保存する。再起動のあとは、入力を始めていた発言だけを、始めた時刻より後の会話の記録と全文で比べ、入っていなければ入力する。入力し終わる前に Claude Code が終わったら休止に戻す
- 休止中に名前を変えたときは、Claude Code を起こさずに記録だけを変え、再開のあとで `/rename` を送る
- gasho-daemon を再起動・更新しても、休止中のセッションは休止中のまま残る。ただし、1 つの会話を 2 つの Claude Code が開かないよう、起動時に次のように扱う
  - 休止の途中で再起動したときは、Claude Code が終わるのを削除と同じ時間だけ待つ。終わったら端末を閉じて休止のままにし、動き続けていれば休止を取り消す。端末の応答が遅くても、その PID が動いていて `claude agents` に同じ ID で出ていれば、動いているものとして同じように扱う。再開を始める前にも同じことを確かめる
  - 再開の途中で再起動したときは、起動する前に `managed.json` に保存した端末（`resumingIn`）が動いていれば、それを引き継いで再開を続ける。動いていなければ休止のままにし、送信待ちの入力があれば再開し直す
- 休止中の会話を Gasho の外（`claude --resume` など）で開くと、`claude agents` に別の PID で同じ ID が出る。2 つのプロセスが同じ会話に書き込まないよう、gasho-daemon はそのセッションを Gasho の管理から外し、Gasho の外で起動したセッションとして扱う。送信待ちの入力があるあいだは管理から外さず、外で開かれていることを `resumeError` で伝え、外の Claude Code が終わるまで再開しない

## gasho-hub（Gasho サーバー）

- 各 working server からの情報を、登録した ID ごとにまとめて SQLite に保存する
- 画面とは WebSocket でつなぎ、変化をすぐに送る。30秒ごとに ping を送り、応答のない接続を切る。画面からも、前面に出ているあいだは25秒ごとと、前面に戻ったときに `ping` のメッセージを送る。8秒のうちに何も返ってこなければ、その接続をあきらめてつなぎ直す（スマホが裏で切った接続は、切れたと分からないことがあるため）
- Claude が送った画像と動画（S18）は、登録したブラウザにだけ、HTTP の `GET /media/<working server>/<セッション>?path=<パス>` で返す。working server から 1MB ずつ読み、ブラウザが受け取るのに合わせて次を求める。Range に答える（動画を途中から再生できるようにするためで、Safari は Range に答えるサーバーからしか動画を再生しない）。ETag はファイルの大きさと最終更新の日時から作り、ブラウザは表示のたびに変わっていないかを確かめる（Claude は、同じパスのファイルを送り直すことがある）。送っているあいだにファイルが変わったら、そこで切る。返す型は、gasho-daemon が拡張子から決めた画像か動画のものだけにし、`X-Content-Type-Options: nosniff` を付ける。SVG には、単独で開いてもスクリプトが動かないよう、CSP の sandbox を付ける
- GitHub の情報を取得する。トークンは、対象のリポジトリだけに絞った fine-grained personal access token を読み取り専用で作り、Gasho サーバーだけに置く。CI の結果の取得に要る権限は、実装のときに確かめる
- 画面から頼まれたら、自分を指定された版に更新する。新しい版を今の版とは別のフォルダーに入れ、起動できることとデータベースの写しを開けることを確かめ、処理中の命令が終わるのを待ってから切り替え、常駐させているサービスに起動し直させる。新しい版は最初の1分を試しの期間とし、そのうちに止まったら、起動用のファイル（最後にうまく起動した版のもの）が前の版に戻す（[hub-setup.md](hub-setup.md) の「更新する」）
- 前の版に戻せるように、データベースの移行は足すだけにし、前の版が読むものを消すのは次の版にする。守れない移行は `meta` の `min_schema` を上げ、それより古い版はデータベースを開かない
- 開いているページには、配っている画面のビルドを知らせる。別のビルドのページは、書きかけ（入力欄の文と添付、送れたか分からない指示、保存していないファイル、開いているダイアログ）が無ければ読み込み直し、あれば帯で知らせる
- 通知を Web Push でブラウザ（iPhone ではホーム画面に追加した Web アプリ）に送る。HTTPS は Tailscale Serve で用意する。ブラウザごとに、設定の画面で通知するかと、通知の種類（完了・確認待ち・入力待ち・エラー）を選ぶ。公式アプリの通知と重なるので、種類ごとに切り替えられるようにした。送る文はセッションの名前と通知の種類だけで、会話の中身は出さない。そのブラウザで Gasho が前面に出ているあいだは送らない。アイコンのバッジに、確認待ちのセッションの数を出す。VAPID の鍵は初回に作って `meta` に保存し、購読は `push_subscriptions` に端末ごとに保存する。push service が 404・410 を返した購読と、登録を取り消した端末の購読は消す。詳しくは [iphone.md](iphone.md)

## 画面

| 画面 | 内容 | 主な部品 |
|---|---|---|
| ホーム | 大きさの違うタイルを並べたダッシュボード（bento grid）。作業中・確認待ち・待機中のセッションの数（全体に占める割合のバーと、セッションの名前を添える）、過去24時間に Gasho から送った指示の数（2時間ごとの推移と、前の24時間との比較）、セッションのカード（確認待ちを先頭に、状態、リポジトリ、モデル、Effort、これまでに使ったトークン）、過去24時間に使ったトークン（2時間ごとの推移、前の24時間との比較、入力・出力・キャッシュへの書き込み・キャッシュからの読み込みの内訳、セッションごとの量）、トークンのヒートマップ（1日を1マスにして過去1年分のトークンの合計を、すべての working server を足して出す。Gasho が起動した Claude Code と Codex のセッションの分で、Claude Code はサブエージェントを含み（Codex は含まない）、セッションを削除しても過去の日の数は残す。1日は日本標準時で区切る。Codex の数え方は「Codex のセッション」を参照。gasho-daemon が state フォルダーの `token-days.json` にセッションと日の組ごとに保存し、接続したときに過去1年分を、そのあとは変わった日の合計だけを多くても1分に1回 Gasho サーバーへ送る。Gasho サーバーは working server と日の組で SQLite に保存し、オフラインの working server の分も出す。幅が足りないときは古い週から省く。使用量がないときと、古い gasho-daemon だけのときは、そのことを文で出す）、通知、最近の操作（起動、指示、停止、名前の変更、フォーク、削除、フォルダーの作成、clone、ファイルの保存と作成、プラグインの操作）、working server、プラグインのタイル（GitHub プラグインの、開いている Issue と Pull request の数。押すとそのパネルを開く）。列の数は、ホームの幅（サイドバーを除く）に 1 列 210px 以上で入る数（2〜5 列）にする。スマホでは数のタイルを2列にし、ほかは縦に並べる。出すのは Gasho が起動したセッションと、その通知だけ（Gasho サーバーも、ほかのセッションの通知は作らない）。タイルは、上の辺の真ん中にあるつまみをドラッグして並べ替えられる。つまみは、PC ではタイルにポインターを乗せたときに出し、スマホではいつも出す。ドラッグ中は、ほかのタイルが動いて場所を空け、落とす先を点線の枠で示す。メインの領域の上端・下端に近づけるとスクロールし、Esc で元の並びに戻す。行き先は、ポインターが乗っているタイルで決める。そのタイルの前半（左半分。画面の幅いっぱいのタイルでは上半分）なら前に、後半なら後ろに入れる。タイルの位置は、ドラッグを始めたときのものを使う（大きさの違うタイルが入れ替わり続けないように）。つまみにフォーカスすると、矢印キーと Home・End でも動かせる。並びはブラウザーごとに localStorage に覚える。並べ替えたときだけ見出しの横に出す「並びを元に戻す」で、最初の並びに戻す | Stat Card、Badge、Notification Stack |
| 新しいセッション | ホームの「新しいセッション」で開くフォーム（プラグインがセッションを並べるときは、見出し「セッション」の「＋」でも開く）。working server、名前、フォルダーを選ぶ。フォルダーの一覧には、Claude Code が信頼しているフォルダーと、その親フォルダー（ホームのフォルダーと、その上は除く）を出す。フォルダーの下の「新しいフォルダー」は、選んだフォルダーの中にフォルダーを作り、それを選ぶ。「GitHub から clone」は、選んだフォルダーの中に clone し、選んだフォルダーはそのままにして（同じフォルダーに続けて clone できるように）、clone したものを選ぶボタンを出す。作ったものは、フォームを開いているあいだ一覧に出す。Claude Code がまだ信頼していないフォルダーで起動すると、信頼するとどうなるかと、Claude Code からの注意（英語のまま）を出し、「信頼して起動する」か「やめる」を選ばせる。起動のあとで知らせることがあれば（MCP サーバーを使わずに起動したなど）、開く前に出す | 自作 |
| セッション | 会話の履歴と、Agent への入力欄。入力欄は EasyUI の Prompt Input を使い（文を打つ欄だけ CodeMirror 6 にして、Markdown の記号を隠して整形して出し、カーソルがある所だけ記号を出す。送る文は打ったとおり。シェルのコマンドは整形しない）、モデルの選択（版付きの名前）、Effort の選択（そのメニューの下に Ultracode の切り替えのスイッチ。切り替えてもメニューは閉じない）、バックグラウンドで動いているものがあるあいだはその一覧を隠す・出すボタン（回る印と件数。隠したかはブラウザーごとに localStorage に覚える）、ファイルの添付を出す。選んだものは、次の発言を送るときにそのセッションだけ切り替え、切り替えられなかったものは、送ったあとでいまの状態の表示に戻す（送っているあいだに選び直したものは戻さない）。返答がまだないセッションのモデルは、gasho-daemon が Claude Code の起動時の表示（`Sonnet 5.5 · …`）から読む。それも読めないあいだは既定のモデルを出し、選んだモデルはどれでも切り替える。既定のモデルがどのモデルを指すかは、セッション自身の表示（`Sonnet 5.5 (default)`）か、working server が選択画面を読んでから24時間のあいだだけ名前を添え、1時間を過ぎたら、いつ読んだかを添える。Effort はラジオ項目のメニューで選ぶ。スマホで入力欄の下の操作が入りきらないときは、横にスクロールし、右端をぼかす。Effort のメニューは、指で触れたときではなくタップで開く（横になぞったときはスクロールだけにする）。入力欄の下は、左にキー操作の案内、右に文字数を出す（スマホでは出さず、文字数は上限に近づいたときだけ入力欄の中に出す）。セッション画面の最下部には 1 行の Footer を置き、接続とこのブラウザーの名前、working server のメモリ、Context Window、Claude.ai のプランの使用量の上限（モデルごとの週の上限は gasho-daemon が `get_usage` で読む）を出す（[usage.md](usage.md) の「Footer」）。入力欄は画面の下に浮かせ、会話はその後ろへぼかして流す。下から離れると、最新の発言へ戻るボタンを出す。会話は新しいほうから80件ずつ読み、上へスクロールして、読み込んだところの上端まで画面2つ分を切ったら、その前の80件を自動で読み込む（読み込むボタンは置かない）。読み込んだ分は上に足し、画面に見えている発言は動かさない（ブラウザーのスクロールの固定は切り、Gasho が位置を合わせる）。スマホで、指が触れているあいだと、指を離したあとの慣性のスクロールのあいだに届いた分は、スクロールが止まってから足す。スクロール中に位置を動かすと、スクロールが止まったり、iOS では位置の変更が打ち消されたりするためである。読み込めなかったときは、一覧の上に理由と「もう一度」を出し、自動では読み込み直さない。入力欄に「!」で始まる文を入れると、Claude Code のシェルモードと同じく、シェルのコマンドとして実行する。そのあいだ入力欄には「! シェル」の印を出し、文字を等幅にし、枠を琥珀色にし、送信ボタンを「実行」にし、添付のボタンを押せなくする。入力欄が「/」と名前の途中だけのあいだは、入力欄の上に、セッションのスキルとカスタムコマンド（S19）のうち名前（または `-`・`:`・`_` の後ろ）がその文字で始まるものを、名前と説明の先頭の1行ずつで出す（EasyUI の Combobox の一覧。選んだ行へハイライトが滑って移り、打った文字に下線を引く）。名前が文字で始まるものを先に、それぞれ最後の `:` の後ろの名前の順に並べる。↑↓ で選び、Tab か Enter で `/<名前> `（Codex のスキルは `$<名前> `）を入れ（送らない）、Esc で閉じる。Codex のスキルは、`/<名前>` を最後まで打った Enter でも `$<名前> ` を入れる。行を押しても入れ、入力欄のフォーカスは動かさない（スマホのキーボードを閉じない）。入力欄の外を押すと隠す。会話では、コマンドとその出力の記録を1つのカードにまとめ、stderr の側は赤で出す。Claude Code はコマンドが終わってから記録するので、Gasho から送ったコマンドは、セッションが作業中のあいだ「実行中…」として出しておく。Claude の返答と自分の発言は Markdown として表示する（自分の発言の HTML は打ったとおりの文字で出す）。Claude が SendUserFile で送った画像と動画（S18）は、ツールの折りたたみの代わりに、会話の中にそのまま出す。1枚なら大きく、複数ならタイルに並べ、どちらも読み込む前から高さを取っておいて、読み込んでも会話が動かないようにする。画像を押すと画面いっぱいのビューアーで開き、もう一度押すと原寸にし、←・→ で同じ呼び出しのほかの画像と動画に移る。動画はブラウザの操作で再生する。ほかのファイルと、Claude がファイルとして渡すように送ったもの（`display: "attach"`）は名前だけを出し、そのうち画像と動画は押すとビューアーで開く。読めなかったファイルは、そのことを出す。作業中は、入力欄が空なら送信ボタンが停止ボタンに変わり、文があれば送信ボタンのまま送れる。送った発言は、Claude Code が会話に記録するまで、会話の末尾に「送信中…」と出し、記録されたらそれに置き換える。作業中に入力した発言は「送信待ち（今の手順が終わったら届きます）」、gasho-daemon が預かった発言は「送信待ち（作業が終わったら送ります）」と出す。入力欄の文、添付、選んだモデル・Effort・Ultracode、送った文の履歴は、セッションごとにページの中に覚えておき、ほかの画面から戻っても残す。ツールやイベントのタブは置かない。ツールの呼び出しは、その結果と一緒に1つの折りたたみにまとめる（結果の呼び出しがまだ読み込んでいない古いページにあるときだけ、結果を単独で出す）。ツールの呼び出しが続くところは、ツールの種類にかかわらず全部を1つの折りたたみにまとめ、閉じたままでも、呼び出した回数、最後に呼び出したツールとその内容、エラーになった回数を出す。ツールの名前と内容が行に収まらないときは、内容から先に「…」で切り、それでも収まらなければ名前も切る（エラーの数はいつも見せる）。会話の欄は横にスクロールさせず（`overflow-x: hidden`）、コードブロックと表はそれぞれの中で横にスクロールする。開くと、呼び出しごとの折りたたみが並ぶ。Claude Code が会話を要約したところ（compaction）は、「会話を要約しました」と時刻の区切り線にし、要約の本文はその下に折りたたむ（Claude Code は要約をユーザーの発言として記録するが、発言としては出さない。要約の前後にある Claude への指示の文は除く）。Claude がバックグラウンドで動かしているもの（シェル、Monitor、サブエージェント、ワークフロー）があるあいだは、入力欄の上に「バックグラウンドで実行中」の欄（EasyUI のパネルと同じ角丸・縁取り・影）を出し、それぞれの説明、種類、始まってからの時間、コマンドと、「止める」（2つ以上のときは「すべて止める」も）を置く。4つ目からは欄の中でスクロールする。セッションのタブにも、回る印を出す。権限の確認を待っているあいだは、入力欄の上に確認のカード（ツール、入力、許可・今後も許可・拒否）を出す。Claude の質問のカードには、質問ごとに選択肢（複数選べる質問ではチェックボックス）と「その他」の欄を出し、「回答する」と「答えずに止める」を置く。「その他」の欄は1行から始め、書いた分だけ広げる。書くと「その他」を選んだことにする。計画の承認のカードには、計画を Markdown で出し、「はい、auto モードで進める」「はい、編集はその都度承認する」「直してほしいところを伝える」「止める」を置く。どちらのカードも、長いときはカードの中でスクロールする。ヘッダーは、タブの一覧の右端のボタン（スマホでは画面上部のバーの右端）で隠せる。ボタンはタブと一緒に横にスクロールせず、タブの一覧はヘッダーの上にあるので、押しても動かない。ボタンはセッションを開いているときだけ出し、プラグインの画面を開いているときは出さない。隠したときは、ヘッダーの代わりの行を出さない（セッション名と状態はタブに出ていて、プラグインがセッションのタブを外す設定ではサイドバーに出ているため）。スマホでは、セッション名と状態をいつも画面上部のバーに出してヘッダーには出さない（全体のバーとセッションのヘッダーを1段にし、会話に使える高さを増やすため）。スマホと、高さが 500px に満たない窓（スマホを横にしたとき。ヘッダーと入力欄で会話の欄が約 30px になるため）では、隠したかどうかを覚えず、セッション画面を開くたびにヘッダーを閉じた状態から始める。ヘッダーのブランチ名からブランチグラフを開き、その右のアイコンから GitHub のブランチのページを開く。ブランチの右の「ファイル」（gasho-daemon 0.11.0 以上）から、セッションのフォルダーのファイルのパネルを開く。プラグインは、この行に項目を足せる。GitHub プラグインは、ブランチ名と「ファイル」のあいだに「Issues」「Pull requests」を足し、それぞれのパネルを開く。パネルは、PC ではセッションの右に並べて開き、× か Esc で閉じる。PC のパネルの幅は、ウィンドウの幅の40%を380〜620pxに収めたものから始め、左の端をドラッグして380〜620pxのあいだで変えられる。会話の欄が140pxより狭くなる幅にはせず、サイドバーを広げたときもパネルのほうを狭める。端をダブルクリックするとウィンドウの幅の40%に戻し、端にフォーカスすると ←・→ で8pxずつ変える。幅はパネルの種類によらず1つを、ブラウザーごとに localStorage に覚え、40%に戻したときは消す。スマホではセッションの代わりに画面全体に出し、「セッションに戻る」で戻る。作業フォルダーに複数のリポジトリがあるときは、リポジトリ名の代わりに「複数のリポジトリ…」（押すと、GitHub で開くリポジトリを選ぶポップアップ）、ブランチ名の代わりに「ブランチ…」（押すとブランチグラフ）を出す | 自作の会話の表示、Prompt Input（文を打つ欄は CodeMirror 6）、AI Response のコードブロック |
| ブランチグラフ（パネル） | セッションのリポジトリのブランチ（push していないコミットの数、未コミットの変更）と、全ブランチの新しいほうから300件のコミットのグラフ（G1、G3）。ブランチの一覧は、リモートにだけあるブランチも雲のアイコンで同じ一覧に並べ、折りたためる。コミットの件名は省略せず、行ごとに横へスクロールする。列はパネルの幅に合わせる。作業フォルダーに複数のリポジトリがあるときは、タブで切り替える | 自作の SVG |
| Issues、Pull requests（パネル） | GitHub プラグインのパネル。セッションの GitHub のリポジトリの、開いている Issue と Pull request（H1、H2 の一部）。番号、作成者、更新、ラベル、Pull request は下書きかどうか、ブランチ、レビューの状態。押すと、同じパネルの中でその Issue や Pull request を開く。状態、本文と会話（コメントとレビュー）を時刻の順に Markdown で出し、Pull request ではブランチ、変更の量、チェック、変更したファイルも出す。「一覧」で戻り、GitHub のボタンで GitHub のページを開く。作業フォルダーに複数のリポジトリがあるときは、GitHub にあるものをタブで切り替える | 自作の一覧と表示 |
| ファイル（パネル） | セッションのフォルダーの中のフォルダーとファイル（S14）。上に、セッションのフォルダーから開いているところまでの場所を出し、どのフォルダーにも戻れる。フォルダーは、中のフォルダーとファイル（大きさと最終更新）を並べ、押すと開く。リンクはアイコンで分け、フォルダーの外を指すものとリンク切れは押せなくする。「新しいファイル」で、そのフォルダーに空のファイルを作り、編集の画面で開く。ファイルは、テキストに行番号を付けて出し、長い行は横にスクロールする。「折り返す」で折り返す（ブラウザーごとに覚え、スマホでは折り返す状態から始める）。Markdown と SVG は、表示したものとテキストを切り替えられる（Markdown は会話と同じ表示にする。SVG は画像として出すので、スクリプトは動かず、ほかのものも読み込まない）。画像は画像として出す。バイナリのファイルと大きすぎるファイルは、そのことだけを出す。「編集」で入力欄に変わり、「保存」か Ctrl+S（⌘S）で保存する。入力欄の文字は、スマホでは iOS が拡大しないよう 16px にする。保存していない変更があるときは「やめる」（変更を捨ててよいか確かめる）、ないときは「閉じる」で表示に戻る。編集中の内容は、ほかの画面に移ってもページの中に残し、一覧に「未保存」と出す。ページを閉じる・読み込み直すときは、ブラウザーが確かめる。保存しようとしたファイルが開いたあとで変わっていたときと、読み込み直したファイルが編集を始めたときから変わっていたときは、その知らせと「上書きして保存」「編集を捨てて読み込み直す」を出す | 自作の一覧、表示、入力欄 |
| リポジトリ | worktree、Issues、PRs、Actions | Animated Tabs、Data Table |
| 端末 | 登録した端末の一覧、登録コードの発行。Gasho サーバーと各 working server の gasho-daemon の版、公開されている最新の版、更新と前の版に戻すこと（先頭の行が Gasho サーバー）。更新できる gasho-daemon があれば「すべて更新（N）」で1台ずつ順にまとめて更新する（Gasho サーバーは含めない）。更新できるものがあれば、サイドバーの「端末」に「更新」と出す。working server の行には、Claude Code の版と状態を出し、未ログインなら `claude auth login` を添える。Codex が入っている working server には、Codex の版と状態も出し、未ログインなら `codex login` を、確かめた版（0.170.0）より古ければそのことを添える。Codex が入っていない working server には Codex の行を出さず、オフラインの working server にはどちらも出さない | Data Table、Badge |
| プラグイン | Gasho サーバーに入れたプラグインと、GashoPlugins にあるプラグイン（カタログ）の一覧。GashoPlugins のプラグインを、ジャンルごとに分けて出し、追加し、カタログに新しい版があれば更新し（「すべて更新（N）」で、更新できるものを1つずつ順にまとめて更新できる）、外す（ゴミ箱のボタン）。入れたものは、ジャンルを出し、有効・無効をスイッチで切り替え、daemon の部分が working server ごとに動いているかを出す（daemon の部分は、すべての working server で動く）。カタログにないもの（GashoPlugins で ID を変えた、消したなど）には「GashoPlugins の一覧にない」と出す。サイドバーの「プラグイン」には、更新できるプラグインと、カタログにないプラグインを合わせた数を出す。プラグインの仕組みは [plugins.md](plugins.md) にまとめた | 自作 |
| 設定 | 既定のエージェント（Codex が入っている working server があるときだけ出す。Gasho サーバーに保存する）、Claude Code の既定のモデル（コンボボックスで選ぶ）と既定の Effort（半円のゲージで Low〜Max を選ぶか、「Claude Code の既定」を選ぶ）、Codex の既定のモデルと Effort（どれも Gasho サーバーに保存する）と、このブラウザーだけの設定。セッション画面の会話の文字の大きさを、本文の大きさで12〜20px（標準は14px）から、スライダーと両端の「A」のボタンで選ぶ。会話のほかの文字（時刻、ツールの折りたたみ、コード、表）も同じ割合で変え、アイコン、余白、入力欄、ヘッダーは変えない。選んだ大きさは、見本の会話（依頼、ツールの折りたたみ、コードと箇条書きのある返答）にすぐ出す。localStorage に覚え、標準に戻したときは消す | 自作 |
| ロゴの隠し機能 | サイドバーのロゴ（「🙏 Gasho」。畳んだときは 🙏）を、1秒以上3秒未満の間隔で3回押すと、ロゴの 🙏 が大きくなりながら画面の中央へ動き、着いたら背景を暗くする。画面のどこかを長押しすると、🙏 を縦の中心線で切った左右の半分（手）が、震えながら一定の速さで離れていき、5秒で画面の端に着く。震えは、離れるほど大きくする（「動きを減らす」設定では震わせない）。離すと、手が素早く戻って拍手の音を鳴らし、その1秒後に、同じタブで Gasho のサイト（`nakamaba/` を Nakamaba で配信しているもの）へ移る。0.5秒より短く押して離したときは、手が戻るだけにする。右上の × と Esc で閉じる。ロゴは、ほかには押しても何も起きない。スマホの画面上部のバーのロゴは対象外 | 自作 |
| 登録 | 登録していないブラウザに出す、登録コードの入力 | 自作 |
| 全体の枠 | ナビゲーション、検索。サイドバーには、セッションがある worktree を working server に分けずに1つの一覧で出し、最後に会話があったセッションの worktree から並べる。まだ会話がないセッションは、起動した時刻で数える。各行には、ブランチ名（無ければフォルダー名。名前を付けた worktree はその名前）とリポジトリ名を出す。worktree は gasho-daemon がセッションの作業フォルダーで git を流して調べ、リポジトリの外のフォルダーは作業フォルダーごとに1行にする。worktree は、ドラッグで並べ替えられる。PC ではマウスで項目そのものを動かし（押して離すだけなら、worktree を開く）、スマホでは項目の右端のつまみを動かす（項目に触れて動かすと一覧がスクロールする）。キーボードでは、項目にフォーカスして Alt+↑・Alt+↓ で動かす。並べ替えたあとは、その並びを保つ。そのあとにセッションを起動した worktree は、一覧の先頭に出す。見出しの「最後に使った順に戻す」（並べ替えたときだけ出す）で、元の並び方に戻す。並び順は、ブラウザーごとに localStorage に覚える。オフラインの working server の worktree には「オフライン」と出す。worktree を押すと、その worktree で最後に開いたセッションを開き、セッション画面の上に同じ worktree のセッションを起動した順にタブで並べる。タブの右の「＋」は、その worktree の最上位のフォルダーで新しいセッションを起動して開く。タブの左のボタンは、その worktree の過去の会話（開いている Claude Code が無いもの）を出し、押した会話を開き直す。タブの上には、Gasho の外で起動した Claude Code がその worktree で開いている会話の数と「Gasho に移す」を出し、確認のダイアログでそれらを終了する（S17）。セッションがすべて無くなった worktree は、ブラウザーが覚えて一覧の最後に残し、セッションの無い worktree の画面の「サイドバーから外す」で外す。working server ごとにリポジトリを登録でき、登録したリポジトリの worktree は、gasho-daemon が `git worktree list` で 10 秒おきに読んで送り、セッションが無くても一覧に出す（セッションのある worktree の後ろ。git で消えたら一覧からも消す）。登録は、見出しの絞り込みのボタンのメニューの「リポジトリを登録・解除…」で開くダイアログで行う。ダイアログは、Claude Code が信頼しているフォルダーとセッションのフォルダーのリポジトリを、検索欄つきの一覧に出す（gasho-daemon が5分おきに git で調べ、worktree のフォルダーと、本体と worktree を並べた親フォルダーは本体の1行にまとめ、Git でないフォルダーと登録済みのリポジトリは出さない）。行には本体のフォルダー名を大きく、パスと worktree の数を小さく出し、行を押す（↑・↓で選んで Enter でもよい）と登録する。一覧に無いフォルダーはパスを入れて登録し、worktree のフォルダーならそのリポジトリの本体のフォルダーを、リポジトリの外のフォルダーなら直下にある worktree が1つのリポジトリのものであれば、そのリポジトリを登録する（直下に別々のリポジトリがあれば断る）。候補を送らない古い gasho-daemon では、パスの入力欄と、更新すると候補が出ることだけを出す。登録は gasho-daemon の置き場の `repos.json` に残す。絞り込みのボタンのメニューでリポジトリにチェックを付けると（複数付けられ、付けてもメニューは閉じない）、チェックを付けたリポジトリの worktree だけを出し、見出しを「worktree · <リポジトリ名>」（2つ以上なら「、」でつなぐ）にする。「すべて」か、1つも付けていないときは、すべてを出す。選んだリポジトリは、ブラウザーごとに localStorage に覚える。メニューの「すべて」の下のリポジトリの行は、高さを約8行（256px）に固定した枠でスクロールさせ、画面が低いときは、メニュー全体が画面に収まるよう枠をさらに小さくする。「分け方」と「リポジトリを登録・解除…」はスクロールせずにいつも見せ、キーボードで移った行は枠の中に見えるようスクロールする。一覧の見出しには「＋」を出さない（行が worktree なので、押すと worktree が増えるように見えるため）。新しいセッションは、worktree のタブの右の「＋」か、ホームの「新しいセッション」で起動する。セッションがないときも、見出しは出す。セッションのタブを右クリック（スマホでは長押し）すると、名前の変更、フォーク、削除のメニューを開く。名前の変更とフォークは名前を入れるダイアログを、削除は確認のダイアログを出す。フォークしたら新しいセッションを開き、開いているセッションを削除したら隣のタブ（右、無ければ左）を、タブが無くなったら worktree の画面を開く。working server がオフラインのときと、gasho-daemon が 0.9.0 より前のときは、メニューの項目を押せなくする。サイドバーの worktree の行（Gasho の一覧と、分け方のカテゴリの中の行）を右クリック（スマホでは長押し、キーボードではコンテキストメニューのキー）すると、「名前を変更…」と「削除…」のメニューを開く。「名前を変更…」は、ブランチ名の代わりに行に出す名前を入れるダイアログを出し、「名前を消す」か、空にして変更すると、ブランチ名に戻す。名前は Gasho サーバーが working server と worktree の最上位のフォルダーごとに保存し（working server がオフラインでも付けられる）、どのブラウザーにも同じ名前を出す。gasho-daemon の `worktree name` でも付けられ、Gasho から worktree を削除すると消す。名前を付けた行は、ポインターを乗せるかキーボードでフォーカスすると、横にブランチ名を出す。メニューの見出しと worktree の画面にも、名前の下にブランチ名を出す。「削除…」の確認のダイアログには、worktree のフォルダー・ブランチ・working server と、一緒に終わるセッション（Gasho の外で起動したものを含む）を出し、「ローカルのブランチ <ブランチ> も消す」のチェックを既定で付ける。未コミットの変更や push していない commit で断られたら、その件数を出し、ボタンを「変更を捨てて削除」に変える。それをもう一度押したときだけ、変更を捨てて消す（S20）。リポジトリの外のフォルダー、リポジトリの main の worktree、オフラインの working server、worktree を削除できない古い gasho-daemon では、項目を押せなくして理由を出す。削除した worktree は、このブラウザーが覚えている一覧からも外し、その worktree の画面か中のセッションを開いていたら、ホームへ移る。ブランチを消せなかったときなどの注意は、画面の上の帯に出す。PC では、サイドバーの右の端をドラッグして、幅を200〜360px（標準は248px）のあいだで変えられる。ウィンドウの幅から520px（セッションの横のパネルの最も狭い幅の380pxと、標準の幅で768pxの画面に残る会話の欄の140px）を引いた幅より広くはしない。端をダブルクリックすると標準の幅に戻し、端にフォーカスすると ←・→ で8pxずつ変える。畳んだサイドバーとスマホのドロワーでは変えない。幅はブラウザーごとに localStorage に覚え、標準に戻したときは消す。プラグイン（docs/plugins.md の P17）があれば、worktree の一覧の代わりに、プラグインが決めたカテゴリにセッションを並べる。カテゴリは畳め、カテゴリとセッションをドラッグで並べ替えられ、その順と畳んだ状態はブラウザーごとに覚える。分け方を足すプラグイン（docs/plugins.md の P18）があれば、見出しの絞り込みのボタンのメニューの「分け方」で選んだ分け方のカテゴリに、worktree の行を分けて出す。カテゴリは畳め、カテゴリと worktree をドラッグで並べ替えられ、選んだ分け方と、その順と畳んだ状態はブラウザーごとに覚える。行を別のカテゴリへ動かす関数を持つ分け方（API 1.9）では、worktree を別のカテゴリへドラッグして入れられ、どのカテゴリに入れたかはプラグインが決めて覚える。プラグインがカテゴリの当たるリポジトリを伝えたとき（API 1.19）は、その見出しを右クリック（スマホでは長押し）すると、見出しと working server・フォルダーを出したメニューを開き、「登録を外す…」で、残る worktree とセッションの数と消える worktree の数を出した確認のダイアログのあと、そのリポジトリの登録を外す（フォルダーとファイルは消さない）。オフライン、古い gasho-daemon、登録していないリポジトリでは、項目を押せなくして理由を出す。worktree の行を1つ押したあと、Shift キーを押しながら別の行を押すと、その間の行を画面に並んでいる順で（分け方のカテゴリをまたいで）選び、選んだ見た目にする。Esc か、Shift キーなしで行を押すと、選択を外す。選んだ行を右クリックすると、メニューの見出しを「選んだ N 件の worktree」にし、「削除…」は選んだ worktree を1つずつ削除する確認のダイアログを出す（削除できないものは理由を添えて対象から外し、変更のあるものは件数を出して残し、「変更を捨てて削除」でもう一度押したときだけ消す）。「名前を変更…」は、検索文字列と置換文字列の欄があるダイアログを出し、今の表示名（名前が無ければブランチ名）の中の検索文字列（文字どおり。大文字と小文字を区別する）をすべて置換文字列に置き換える。変更前と変更後を並べてから変える。選んだ行の1つを別のカテゴリへドラッグすると、選んだ worktree をまとめてそこへ移す。選択に入っていない行を右クリックしたときとドラッグしたときは、その行だけを扱う | Sidebar、Sheet、Command Menu、Context Menu、Dialog、Combobox |
| 検索と操作 | ⌘K（Mac 以外は Ctrl+K）で開き、もう一度押すか Esc で閉じる画面。上の検索欄に入れた語（空白で区切った語がすべて合うもの。全角の英数字は半角として比べる）で、操作（サイドバーを畳む・開く、1 つ下・上の行へ移る、開いているセッションを削除…、新しいセッション…、リポジトリを登録・解除…、リポジトリを clone…）、ページ（サイドバーの上の段）、worktree（絞り込みで外したものも出す）、セッション（worktree を最後に使った順）を、この順の見出しの下に絞り込む。行には、アイコン、名前、その下の行（リポジトリと working server など）、右にショートカットのキーを出し、↑↓ かポインターで選んで Enter か押して開く・実行する。今は使えない操作（一覧の端での移動、セッションを開いていないときの削除）は、薄くして理由を出し、選んでも何もしない。選んだ行は、画面を閉じて開く前のフォーカスに戻してから実行する。ほかのショートカットは画面全体で受ける。⌥⌘↓・⌥⌘↑ は、サイドバーに見えている行（畳んだカテゴリーと親の下は見えている行だけ。プラグインがセッションを並べるときはセッションの行）の 1 つ下・上へ移り、一覧の端で止まる。開いている行が一覧に無いときは、↓ で先頭、↑ で末尾へ移る。⌥⌘W は、開いているセッションの削除の確認を、作業中でなくても出す。⌘B はサイドバーを畳む・開く。Mac 以外では ⌘ を Ctrl に、⌥ を Alt に読み替える。ダイアログとメニューの中では、⌘B だけを受ける。日本語の変換中のキー、⇧ を足したキー、Mac の文字の入力欄での Ctrl と文字のキーは、ショートカットにしない。サイドバーで開いている行は、キーや検索と操作の画面で変わったときも、一覧の中で見える所までスクロールする | Spotlight Search、Command Menu、Dialog |

easyui.site にない部品は、次のもので補う。

- 端末画面の表示：xterm.js
- 長い会話やログの仮想スクロール：TanStack Virtual
- 画面の分割：shadcn/ui の Resizable
- ホーム画面の Web アプリ：manifest とアイコンは `apps/web/public` に置く。Service Worker は Web Push のためだけに自分で書き、ファイルはキャッシュしない（vite-plugin-pwa は使わない）
- ブランチツリー：SVG で自作する

easyui.site の部品はアニメーションが多いので、会話の逐次表示のように更新が多い場所では、アニメーションの少ない部品を使う。

スクロールバーは、OS とブラウザーの既定のものではなく、easyui.site の部品に合わせて、溝の無い細い丸いつまみ（6px）にする。色はテーマの枠線の色（`--border-hover`）で、ポインターを乗せると `--muted-foreground` にする。ライトとダークで形は同じにし、色はテーマの変数から取る。Chromium と Safari は `::-webkit-scrollbar` で、Firefox は `scrollbar-width` と `scrollbar-color` で描く。プラグインの SDK の `theme.css` に置くので、プラグインの部品も同じ見た目になる。サイドバー、タブの列、入力欄の下の操作、ブランチグラフのコミットの行のように、スクロールバーを隠している場所は隠したままにする（スマホのブラウザーは、スクロールバーを内容に重ねて描く）。

## セキュリティ

Gasho からは手元のマシンでコマンドを実行させられるので、次のように守る。

- Gasho サーバーは、許可したネットワーク（既定はこのマシンと LAN）からの接続だけを受け付ける
- 画面と API は、登録したブラウザしか使えない。working server も、登録したものしか接続できない
- 状態を変える API は、JSON で、同じオリジンから送られたものだけを受け付ける。別のサイトからの操作を防ぐためである
- hooks を受けるポートは 127.0.0.1 に限り、`Origin` の付いた要求と、`application/json` でない要求を断る。そのマシンのブラウザーで開いたページから送られた要求を受けないためである（Claude Code の hooks と status line の中継は、`Origin` を付けずに JSON を送る）。共有シークレットを設定したときは、それも確かめる
- 「!」で始まる発言は、Claude Code の権限の確認も、Codex のサンドボックスと承認の確認も通らずに、working server でシェルのコマンドとして実行される（端末で「!」を使ったときと同じ）。`gasho-daemon session send` で送った文も同じである。ほかの発言と同じく、操作のログに残す
- 発言の送信と承認は、すべて操作のログに残す。Claude の質問への答え（選んだ選択肢と書いた文）と、計画の承認や差し戻し（伝えた文）も残す。添付ファイルは、名前と大きさだけを残し、中身は Gasho サーバーに保存しない
- 添付できるのは、1回の発言につき5個、合わせて10MB まで
- Claude Code にフォルダーを信頼させるのは、利用者が画面で「信頼して起動する」を選んだときだけにする。確認の中の注意は、そのまま画面に出す。信頼させたことは、操作のログに残す
- フォルダーの作成と clone は、選んだフォルダーの中だけに作り、すでにあるものは上書きしない。clone には working server の gh のログインを使い、Gasho は GitHub のトークンを扱わない
- ファイルの読み書き（S14）は、セッションのフォルダーの中だけにする。シンボリックリンクの先も確かめる。保存と新しいファイルの作成は、パスと大きさだけを操作のログに残し、中身は Gasho サーバーに保存しない。読むだけのときは、ログに残さない
- Claude が送った画像と動画（S18）として読むのは、そのセッションの会話で Claude が SendUserFile で送ったファイルのうち、画像と動画の拡張子のものだけにする。ブラウザが送ってきたパスはそのまま読まず、gasho-daemon が会話から覚えたパスと一致したときだけ読む。読むだけなので、操作のログには残さない
- 保存できるのは、1回に 1MB まで
- gasho-daemon の更新で入れるのは、決まったパッケージ（`@4rtofl/gasho-daemon`）を版の番号で指定したものだけにする。入れるときは、working server の npm の設定（GitHub Packages のトークン）を使う。どの working server をどの版からどの版にしたかは、操作のログに残す
- Anthropic の認証情報は読まない。GitHub のトークンは Gasho サーバーだけに置く

## 実装の順序

1. セッションの観測と通知（S1〜S3）：済み
2. LAN での待ち受けと端末の登録（D1〜D4）：済み
3. Gasho が起動するセッションと、そこへの入力（S6〜S8）、名前の変更、フォーク、削除（S10〜S12）、起動の前のフォルダーの作成と clone（S13）：済み
4. 権限の確認への許可と拒否（S4）：済み
5. Git と GitHub の表示（G1〜G4、H1〜H3）：G1 と G3 はブランチグラフ、H1 と H2 の一部は GitHub プラグインの Issues と Pull requests のパネルとして済み
6. 端末画面の表示（S9）
7. セッションのフォルダーのファイルの閲覧と編集（S14）：済み
8. Claude が送った画像と動画の表示（S18）：済み

3は、セッション画面から Agent に入力したいという要望を受けて、順番を早めた。5のうち G1 と G3 も、セッション画面のブランチ名からブランチグラフを開きたいという要望を受けて先に作った。`claude rc` が起動したセッションには公式の手段で入力できないので、入力できるのは Gasho が起動したセッションだけにしている。7は、セッションのフォルダーのファイルを Gasho から見て、読み書きしたいという要望を受けて作った。8は、エージェントが送った画像や動画を、チャットの画面で見たいという要望を受けて作った。

## 未確認の事項

- Mac（launchd）での動き。端末は、macOS の arm64 では Rust の端末、x64 では node-pty のビルド済みを使う
- AskUserQuestion に hook で答える方法
- トランスクリプトなどの内部の形式が、Claude Code の更新で変わったときの影響
- easyui.site の部品の、スマホでの重さ
- Gasho サーバーを名前（`rg.local`）で開く方法。avahi-daemon を有効にするか、ルーターで IP アドレスを固定する必要がある
