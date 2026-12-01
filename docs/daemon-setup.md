# gasho-daemon のセットアップ

gasho-daemon は、Claude Code を動かすマシン（working server）ごとに1つ動かすプログラム。そのマシンのセッションの様子を Gasho サーバーに送り、Gasho から起動したセッションには指示を送る。この文書では、working server に gasho-daemon を入れて、動かし続けるまでの手順を説明する。Gasho サーバーの用意は [hub-setup.md](hub-setup.md) を見る。

手順は次の6つで、Ubuntu と Mac で違うのは 5 だけ。

1. 要るものを入れる
2. GitHub Packages から入れられるようにする
3. Gasho サーバーに登録する
4. `doctor` で確かめる
5. 常駐させる
6. 通知を使うときは hooks を入れる

## 1. 要るものを入れる

| もの | 使う機能 | ないとき |
|---|---|---|
| Node.js 24 以上 | gasho-daemon そのもの | 動かない |
| Claude Code（`claude`）、ログイン済み | セッションを見る、起動する | 動かない |
| セッションの端末（gasho-daemon に入っている。Linux と macOS の x64・arm64） | Gasho からセッションを起動し、指示を送る | セッションを見るだけになる |
| git | ブランチグラフ | ブランチグラフが出ない |
| GitHub CLI（`gh`）、ログイン済み | GitHub プラグインの Issues と Pull requests のパネル、新しいセッションの「GitHub から clone」 | パネルに gh のエラーが出る。clone できない |
| Claude Code の hooks | 通知（応答の完了、確認待ち、入力待ち）、Gasho からの権限の確認への回答 | 通知が来ない。権限の確認には端末か公式アプリで答える |

Mac では、Homebrew で `brew install node gh` のように入れられる。Ubuntu では、Node.js は公式のバイナリかバージョン管理のツール（nvm など）、gh は公式の apt リポジトリから入れる。どれも、`which claude gh` で見つかる場所に置く。

セッションの端末は、macOS arm64 と Linux x64 では、gasho-daemon のパッケージに入っている Rust の端末（ビルド済み）で作る。そのほかのマシンでは、gasho-daemon が npm から一緒に入れる node-pty（ビルド済みのもの。コンパイラは要らない）と xterm.js で作る。gasho-daemon 0.10 までは zellij が要ったが、0.11 からは要らない。0.10 までが zellij で起動したセッションは、終わるまで zellij で扱うので、そのあいだは zellij を消さない。

Claude Code は公式の手順で入れ、端末で一度 `claude` を起動してログインしておく。Gasho の「新しいセッション」の一覧には、Claude Code が信頼しているフォルダーと、その親フォルダーが出る。まだ信頼していないフォルダー（clone したリポジトリなど）で起動するときは、Gasho の画面で信頼するかを確かめ、「信頼して起動する」を選べば gasho-daemon が Claude Code の確認に答える（gasho-daemon 0.10.0 以上。それより前の gasho-daemon では、端末で一度 `claude` を起動して信頼しておく）。

## 2. GitHub Packages から入れられるようにする

gasho-daemon は、GitHub Packages の npm パッケージ `@4rtofl/gasho-daemon` として配っている。npx で実行するので、リポジトリを置く必要も `npm install` も要らない。gasho-daemon は Node.js の組み込みの機能だけで動く。

GitHub Packages の npm パッケージは、公開されていても、読むのに GitHub のトークン（`read:packages` の権限）が要る。GitHub CLI でログインしていれば、そのトークンに権限を足して、npm に設定する。

```bash
gh auth refresh -s read:packages
npm config set @4rtofl:registry https://npm.pkg.github.com
npm config set //npm.pkg.github.com/:_authToken "$(gh auth token)"
```

トークンは `~/.npmrc` に保存される。gh を使わないときは、GitHub の設定で `read:packages` の権限を付けた classic の personal access token を作り、最後の行の `$(gh auth token)` の代わりに使う（fine-grained のトークンは GitHub Packages の npm に使えない）。

以下の手順の `npx @4rtofl/gasho-daemon` は、どのフォルダーで実行してもよい。初めて実行したときに、パッケージを npm のキャッシュに入れる。毎回 `npx` を付けたくないときは、`npm install -g @4rtofl/gasho-daemon` で入れて、`gasho-daemon` のコマンドで実行する。

開発のためにリポジトリを clone したマシンでは、`npx @4rtofl/gasho-daemon` の代わりに、リポジトリのフォルダーで `node apps/daemon/src/cli.ts` を実行してもよい。

## 3. Gasho サーバーに登録する

まず登録コードを出す。Gasho の画面の「端末」で「コードを発行」を押すか、Gasho サーバーで `npm run hub:pair` を実行する。コードは10分間有効で、1回だけ使える。

```bash
npx @4rtofl/gasho-daemon register --server http://<Gasho サーバーの IP アドレス>:7740 --code <コード>
```

working server は、このマシンのホスト名で画面に出る。別の名前にしたいときは `--name <名前>` を付ける。名前は、あとから「端末」画面でも変えられる。登録は `~/.config/gasho/daemon.json` に保存される（本人だけが読める権限）。

## 4. `doctor` で確かめる

```bash
npx @4rtofl/gasho-daemon doctor
```

要るものが揃っているかを、1行ずつ確かめる。次は、hooks を入れていないマシンでの例。

```
gasho-daemon 0.11.0 のセットアップの確認

✓ Node.js         24.22.2
✓ 登録            「ubuntu-server」として http://192.168.3.133:7740 に登録済み
✓ Gasho サーバー  つながります
✓ Claude Code     2.1.325 (Claude Code)
✓ 端末            セッションの端末を作れます
✓ git             2.53.0
✓ GitHub CLI      2.103.3、ログイン済み
! hooks           入っていません
    → 通知（応答の完了、確認待ち）と、Gasho からの権限の確認への回答に使います。docs/daemon-setup.md の「通知を使う」を見てください
✓ daemon          動いています（127.0.0.1:7741）

daemon は動かせます。! の機能は、入れるまで使えません。
```

✓ は揃っているもの、! はその機能だけが使えないもの、✗ は gasho-daemon が動かないもの。✗ があれば、→ の指示に従って直す。

## 5. 常駐させる

gasho-daemon を、マシンの起動とともに動かし、止まったら動かし直すようにする。Ubuntu では systemd のユーザーサービス、Mac では launchd のエージェントで動かす。設定は `service install` がまとめて行う。

```bash
npx @4rtofl/gasho-daemon service install
```

`service install` は、次のことを行う。

1. 実行した版の gasho-daemon を、版ごとのフォルダー（`~/.local/share/gasho/daemon/versions/<版>`）に npm で入れ、起動できることを確かめる
2. 使う版を指すリンク（`~/.local/share/gasho/daemon/current`）を、その版に向ける
3. `current` の gasho-daemon を起動する設定ファイルを書き出す。前の設定ファイルがあれば、`.bak` を付けて残す
4. systemd か launchd に設定を読み直させ、gasho-daemon を起動する。動いていれば、動かし直す

こうして常駐させた gasho-daemon は、Gasho の画面から更新できる（「更新する」）。設定ファイルには、実行した端末の PATH と Node.js の場所が入るので、`doctor` で claude・gh が見つかる端末で実行する。あとでこれらを入れ直して場所が変わったら、もう一度実行する。

設定ファイルを書き出すだけにしたいときは、`service print` を使う。npx で実行したときは、同じ版の gasho-daemon を npx で起動する設定になり、Gasho の画面からは更新できない。

### Ubuntu（systemd）

設定ファイルは `~/.config/systemd/user/gasho-daemon.service` に書き出す。ログインしていなくても、マシンが起動したときから gasho-daemon が動くように、一度だけ次を実行しておく（`service install` も、まだのときは知らせる）。

```bash
loginctl enable-linger "$USER"
```

Gasho から起動したセッション（端末と Claude Code）は、セッションごとに systemd のスコープ（`gasho-<名前>-xxxx.scope`）を作って、その中で動かす。gasho-daemon のサービスの外なので、gasho-daemon を動かし直したり止めたりしても、セッションは止まらない。動いているセッションは `systemctl --user list-units 'gasho-*.scope'` で見られる。

`systemd-run` でスコープを作れないマシンでは、セッションを gasho-daemon のサービスの中で起動し、ログに `terminal <名前> runs inside gasho-daemon's service` と出す。このセッションは、gasho-daemon を動かし直したり更新したりすると、systemd がサービスごと止める。会話は残るので、端末で `claude --resume` を使えば開き直せる。端末を直接見て操作するには `gasho-daemon attach <名前>` を使う（Ctrl+] で抜ける）。

| すること | コマンド |
|---|---|
| 状態を見る | `systemctl --user status gasho-daemon` |
| ログを見る | `journalctl --user -u gasho-daemon -f` |
| 動かし直す | `systemctl --user restart gasho-daemon` |
| 止める | `systemctl --user stop gasho-daemon` |

### Mac（launchd）

設定ファイルは `~/Library/LaunchAgents/local.gasho.daemon.plist` に書き出す。

| すること | コマンド |
|---|---|
| 状態を見る | `launchctl print gui/$(id -u)/local.gasho.daemon` |
| ログを見る | `tail -f ~/Library/Logs/gasho-daemon.log` |
| 動かし直す | `launchctl kickstart -k gui/$(id -u)/local.gasho.daemon` |
| 止める | `launchctl bootout gui/$(id -u)/local.gasho.daemon` |

Mac では、ログインしているあいだだけ動く。スリープすると Gasho サーバーとの接続が切れ、スリープから戻ると自動でつなぎ直す。長く離れるあいだも使うときは、スリープしない設定にする。

### 試しに動かすとき

常駐させずに、端末の前面で動かすこともできる。Ctrl+C で止まる。

```bash
npx @4rtofl/gasho-daemon run
```

1台のマシンで gasho-daemon を2つ動かさない。常駐させたあとに前面でも動かすと、hooks の待ち受けのポート（7741）がぶつかり、Gasho サーバーとの接続も取り合いになる。

## 6. 通知を使う（hooks）

応答の完了、権限の確認待ち、入力待ちを通知するには、Claude Code に hooks を入れる。hooks を入れなくても、セッションを見る、起動する、指示を送ることはできる。

hooks は、gasho-daemon にだけ分かる秘密の値を付けて送る。まず、その値を `~/.config/gasho/daemon.env` に書く。gasho-daemon のコマンドは、どれも起動するときにこのファイルを読む。

```bash
umask 077
echo "GASHO_HOOK_SECRET=$(openssl rand -hex 32)" >> ~/.config/gasho/daemon.env
```

次に、hooks を Claude Code の設定（`~/.claude/settings.json`）に追記する。秘密の値は `daemon.env` から入る。元のファイルはバックアップされる。

```bash
npx @4rtofl/gasho-daemon hooks print     # 追加される内容を確かめる
npx @4rtofl/gasho-daemon hooks install   # 追記する
```

最後に、gasho-daemon を動かし直して、秘密の値を読ませる（5 の表の「動かし直す」）。

- hooks はユーザーの設定に入るので、そのマシンのすべての Claude Code のセッションにかかる。設定は、動いているセッションにも数秒で反映される
- 秘密の値は `~/.claude/settings.json` にもそのまま書き込まれる
- gasho-daemon が止まっていても、hooks の失敗は無視され、Claude Code の動きは変わらない
- 権限の確認（PermissionRequest）の hook は、Gasho で答えるまで最大1時間待つ。そのあいだも端末の確認は開いていて、端末や公式アプリでも答えられる
- 権限の確認に Gasho から答えられるようにする前に hooks を入れたマシンでは、`hooks install` をもう一度実行する。`doctor` は、PermissionRequest が入っていないときに知らせる

## 更新する

`service install` で常駐させた gasho-daemon は、Gasho の画面から更新できる。「端末」の画面の「Gasho サーバーと gasho-daemon の更新」に、working server ごとの版と、公開されている最新の版が出る。「<版> に更新」を押すと、gasho-daemon が次の順に進め、画面にもその段階が出る。

1. 新しい版を、今の版とは別のフォルダーに npm で入れる
2. 新しい版を一度起動して、動くことを確かめる
3. Gasho から送るのを待っている入力があれば、送り終えるまで待つ。5分たっても残っているときは、更新をやめる
4. 使う版を新しい版に切り替えて終わる。systemd か launchd が、新しい版で起動し直す

1〜3 で失敗したときは何も変えず、画面に理由を出す。セッションは止まらない。動かし直すあいだ（10秒ほど）は、その working server の様子が届かない。Gasho で答えるのを待っている権限の確認は、動かし直したあとは Gasho から答えられなくなるので、端末か公式アプリで答える。

更新できる working server があるときは、区切りの右上の「すべて更新（N）」でまとめて更新できる。N は、いま Gasho から更新できる gasho-daemon の数で、サイドバーの「更新」のバッジと同じく数える。Gasho から更新できない gasho-daemon（古い版、`service install` で常駐させていないもの）、オフラインの working server、新しい版がうまく起動せずに自分で戻した版は数えない。Gasho サーバーも含めない（更新するあいだ画面とのつながりが切れるので、今どおり先頭の行から更新する）。更新できるものが無いときは、ボタンを出さない。

- 押すと、更新する working server と版の一覧、それぞれで送るのを待っている入力と権限の確認の数を出して確かめる
- 1台ずつ順に更新する。1台の更新が終わる（新しい版でつながり直して試しの期間に入る）か、失敗してから、次の working server に進む。10分たっても終わらない working server は待たずに次へ進み、その行にそう出す
- 更新しているあいだは、ボタンに「更新しています（1/3）：<名前>」と出し、その行に段階が出る
- 1台が失敗しても残りは続け、失敗した working server の行に理由を出す（1台ずつ更新したときと同じ）
- 「端末」の画面を離れると、そのとき更新している working server のあとは更新しない

### 新しい版がうまく起動しなかったとき

切り替えたあとの新しい版は、起動を終えてからの1分を試しの期間として動く。1分動き続け、hooks の待ち受け（7741）が答えたら、うまく起動したとみなす。そのあいだ、画面のその working server の行に「新しいバージョンを確かめています」と出る。

起動は、答えない端末が1つあるごとに5秒ずつ遅くなる。5分のうちに起動を終えれば失敗には数えない。5分たっても起動を終えない版は、固まったとみなして自分で終わる。

試しの期間のうちに止まった版（例外で落ちた、強制終了されたなど）は、systemd か launchd が起動し直したときに、自分で前の版に切り替えて終わる。そのあと systemd か launchd が、前の版で起動し直す。戻したときは、画面のその working server の行に理由が出る。

- 自動で戻すのは、更新する前と後の版の両方にこの仕組みが入っているとき。この仕組みが入る前の版から更新したときと、入る前の版に戻したときは、自動では戻さない
- 更新の確認のダイアログに「自動で前のバージョンに戻します」と出るのは、新しい版に更新するときだけ。古い版に戻すときは、ダイアログには出ないが、その版にこの仕組みが入っていれば自動で戻す
- 試しの期間に、サービスを止めたり、マシンを起動し直したりしても、失敗には数えない。次に起動したときに、新しい版をもう一度試す
- Gasho サーバーに登録を取り消されて止まったときも、失敗には数えない
- 読み込むこともできない版は、2 の確かめで止まり、切り替えない

次のものは自動では戻せない。画面の「<前の版> に戻す」で戻す。画面からも戻せないときは、working server で `~/.local/share/gasho/daemon/current` を前の版のフォルダーに向け直して、動かし直す（5 の表）。

- 起動を終えたあとに、止まらずに固まる版
- 試しの期間を過ぎてから落ちる版（systemd か launchd が起動し直し続ける）

前の版のフォルダーは残しておき、画面の「<版> に戻す」で戻せる。使わなくなった版のフォルダーは、gasho-daemon が起動してしばらくしてから消す。今の版、戻す先の版、セッションの端末が使っている版は残す。

公開されている最新の版は、Gasho サーバーが30分ごとに `npm view` で調べる。すぐに調べるときは、画面の「今すぐ調べる」を押す。Gasho サーバーのマシンにも、2 の GitHub Packages の設定が要る。調べなくてよいときは、Gasho サーバーを `GASHO_LATEST_CHECK=off` で起動する。

### 常駐の設定ファイルの形

`service install` が書く設定ファイルは、`/bin/sh` を起動する。`/bin/sh` は、`current` のパッケージにこのマシン用の `native/<platform>-<arch>/gasho-daemon`（Rust で書いた gasho-daemon）があればそれを、無ければ `node` で `lib/cli.js` を起動する。前の版の `service install` が書いた設定ファイルは、`node` で `current` の `lib/cli.js` を直接起動する形で、`lib/cli.js` の無い版を起動できない。

この形を書く版に Gasho から更新すると、その版の試しの期間が終わったときに、前の形の設定ファイルを 1 回だけ今の形に書き換える。変えるのは起動するコマンドだけで、`node` のパスと `PATH` は前のファイルのままにする。前のファイルは `.bak` を付けて残す。

- Ubuntu（systemd）：書き換えたあと `systemctl --user daemon-reload` を流す。gasho-daemon は動かし直さず、次に起動したときから今の形で起動する
- Mac（launchd）：設定を読み直させるために、gasho-daemon が 1 回起動し直す。Gasho から送るのを待っている入力があれば、送り終えるまで待つ。セッションは止まらない。launchd が今の形のファイルを読み込めなかったときは、ファイルを前の形に戻して launchd に読み込ませ直す（gasho-daemon は前の形で起動し、`lib/cli.js` の無い版への更新は、`service install` を実行し直すよう画面に出す）。そのことは `~/Library/Logs/gasho-daemon.log` に出る
- 書き換えるのは、ファイルの全体が前の版の `service install` の書く形と同じとき（コマンド・`node`・`PATH` のほかを変えていないとき）だけである。手で直した設定ファイル（`Environment=` や `Restart=` を足した unit、`EnvironmentVariables` に `HTTPS_PROXY` を足した plist など）は書き換えない。その working server を `lib/cli.js` の無い版に更新しようとすると、更新を止めて、`service install` を実行し直すよう画面に出す

### 手で更新する

Gasho の画面から更新できないときは、working server で次を実行する。Gasho からの更新に対応する前の版の gasho-daemon、`service print` で常駐させた gasho-daemon、常駐させずに動かしている gasho-daemon がそうで、画面にもこのコマンドが出る。最新の版を入れ、これからは Gasho から更新できる形で常駐させ直す。

```bash
npx @4rtofl/gasho-daemon@latest service install
```

GitHub の Org の名前が `4rtofl` に変わったため、パッケージの名前も `@4rtofl/gasho-daemon` に変わった（#85）。0.21.1 までの gasho-daemon は、前の名前で更新を探すので、Gasho の画面からは更新できない。画面にもその旨とこのコマンドが出る。working server で、npm の設定に新しい名前を足してから、このコマンドを一度実行する。

```bash
npm config set @4rtofl:registry https://npm.pkg.github.com
npx @4rtofl/gasho-daemon@latest service install
```

前の名前で入れた版のフォルダーは、「<版> に戻す」の戻す先にならない。セッションの端末が使わなくなったら消える。

0.10.0 までの gasho-daemon は、systemd で動かしているときに起動したセッションを、自分のサービスの中で動かしていた。そのため、0.10.0 から更新して動かし直すと、そのセッションは止まる。会話は working server に残るので、端末で `claude --resume` を使えば開き直せる。

`npm install -g` で入れて `service print` で常駐させたときは、`npm install -g @4rtofl/gasho-daemon@latest` のあと動かし直す。clone したリポジトリで動かしているときは、`git pull` のあと動かし直す。

新しい機能には、Gasho サーバーと gasho-daemon の両方の更新が要ることが多いので、Gasho サーバーも新しくしておく（同じ「端末」の画面の先頭の行。[hub-setup.md](hub-setup.md) の「更新する」）。gasho-daemon の版は、ホームの「working server」のタイルに出る。

## やめる

1. 常駐をやめる
   - Ubuntu：`systemctl --user disable --now gasho-daemon` のあと、`~/.config/systemd/user/gasho-daemon.service` を消す
   - Mac：`launchctl bootout gui/$(id -u)/local.gasho.daemon` のあと、`~/Library/LaunchAgents/local.gasho.daemon.plist` を消す
   - `service install` で入れた gasho-daemon の版は、`~/.local/share/gasho/daemon` にある。フォルダーごと消す
2. 登録を取り消す：Gasho の「端末」画面でこの working server を取り消し、`~/.config/gasho/` を消す
3. hooks を入れたときは、`~/.claude/settings.json` から Gasho の hooks（`http://127.0.0.1:7741/hooks` を送り先にしたもの）を消す。インストールしたときのバックアップから戻してもよい

## うまくいかないとき

| こと | 確かめること |
|---|---|
| 「端末」画面で working server がオフラインのまま | `doctor` の「Gasho サーバー」と「daemon」。動いていなければログを見る |
| ログに `the Gasho server rejected this machine` と出る | 登録が取り消されている。3 からやり直す |
| 「新しいセッション」で起動できない | `doctor` の端末。信頼の確認が出たら「信頼して起動する」を選んだか（gasho-daemon が 0.10.0 より前なら、フォルダーを端末の `claude` で信頼したか） |
| 「GitHub から clone」できない | `doctor` の GitHub CLI（ログインしているか）。gh が SSH で clone する設定（`gh config get git_protocol` が ssh）なら、working server の SSH の鍵と known_hosts。gasho-daemon が 0.10.0 以上か |
| Issues と Pull requests が出ない | Gasho の「プラグイン」の画面で、GitHub プラグインが入っていて有効か、その working server が「動いている」か。「gasho-daemon が古い」と出たら gasho-daemon を更新する。パネルにエラーが出るときは `doctor` の GitHub CLI |
| セッション画面に「ファイル」が出ない | gasho-daemon が 0.11.0 以上か |
| 通知が来ない | `doctor` の hooks。`~/.config/gasho/daemon.env` と `~/.claude/settings.json` の秘密の値が同じか |
| 常駐させると claude や gh が見つからない | 設定ファイルの PATH。`doctor` で見つかる端末で `service install` を実行し直す |
| Gasho の画面から更新できない | 画面に出る理由。多くは、working server で `npx @4rtofl/gasho-daemon@latest service install` を一度実行すれば直る |
| 更新に失敗する（npm で入れられない） | working server の npm の設定（2）。`npm view @4rtofl/gasho-daemon version` が版を返すか |
| 「公開されている最新の版」を調べられない | Gasho サーバーのマシンの npm の設定（2）。Gasho サーバーを動かしている端末で `npm view @4rtofl/gasho-daemon version` |
| 更新のあと、working server がつながらない | ログ（5 の表）。試しの期間のうちに止まっていれば、次の起動で前の版に戻る。戻らないときは、`~/.local/share/gasho/daemon/current` を前の版のフォルダーに向け直して動かし直す |
| 「自動で戻しました」と出る | 画面の理由と、ログ（5 の表）の、新しい版が止まったところ |

## 設定（環境変数）

gasho-daemon の設定は環境変数で変える。gasho-daemon のコマンドは、どれも起動するときに `~/.config/gasho/daemon.env` を読むので、そこに `名前=値` の形で1行ずつ書いておけば、常駐させたときも前面で動かすときも同じ値になる。端末で設定した値のほうが優先される。

| 変数 | 意味 | 既定値 |
|---|---|---|
| `GASHO_HOOK_SECRET` | hooks に付ける秘密の値 | なし |
| `GASHO_HOOK_PORT` | hooks を待ち受けるポート（127.0.0.1） | `7741` |
| `GASHO_DAEMON_CONFIG` | 登録を保存するファイル。`daemon.env` は、このファイルと同じフォルダーから読む | `~/.config/gasho/daemon.json` |
| `GASHO_HUB_URL` | Gasho サーバーにつなぐ URL | 登録した Gasho サーバーから決める |
| `GASHO_CLAUDE_DIR` | Claude Code の設定と会話の記録のフォルダー | `~/.claude` |
| `GASHO_CLAUDE_BIN` | Claude Code のコマンド | `claude` |
| `GASHO_CLAUDE_TMPDIR` | Gasho が起動する Claude Code の一時フォルダー（スクラッチパッドとバックグラウンドの作業の出力）を置く場所。絶対パスで書く。tmpfs ではないディスクを選ぶ。実際のフォルダーは、この下に daemon の state フォルダーごとに分かれる。書き込めない場所のときは、ログに残して Claude Code の既定の場所（`/tmp` など）で起動する | `$XDG_CACHE_HOME/gasho/claude-tmp`（`XDG_CACHE_HOME` が無ければ `~/.cache/gasho/claude-tmp`） |
| `GASHO_CODEX_BIN` | Codex のコマンド | `codex` |
| `GASHO_GH_BIN` | GitHub CLI のコマンド | `gh` |
| `GASHO_POLL_MS` | セッションの一覧を読み直す間隔（ミリ秒） | `3000` |
| `GASHO_PLUGINS` | `none` にすると、この working server ではプラグインの daemon の部分を動かさない | なし |
| `GASHO_HIBERNATE` | `off` にすると、使っていないセッションを休止しない | なし |
| `GASHO_HIBERNATE_AFTER_MINUTES` | 最後の活動から休止までの時間（分）。60 より小さい値は 60 として扱う | `90` |
| `GASHO_DAEMON_HOME` | `service install` と更新が、gasho-daemon を版ごとに入れるフォルダー | `~/.local/share/gasho/daemon` |
| `GASHO_DAEMON_PROBATION_MS` | 更新したあとの試しの期間（ミリ秒）。小数は整数に丸める。1時間（`3600000`）を超える値と、丸めて正の数にならない値は、既定の値になる | `60000` |
| `GASHO_NPM_BIN` | 更新で版を入れる npm | Node.js と同じフォルダーの `npm` |
