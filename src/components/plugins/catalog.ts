// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

export interface Plugin {
	id: string;
	name: string;
	genre: string;
	/** What the app says it does. Only the pictures of the app show it. */
	does: string;
	/** What it gets used for, in a few words. */
	use: string;
	/** What it does, in a sentence, and one more on what that is good for. */
	lead: string;
	more: string;
	/** Reads GitHub with the gh of the machines that run the agents. */
	gh?: true;
	/** The agents whose sessions it works with, of a plugin that does not take every one. */
	agents?: string;
	/** What else has to be there before it goes in. */
	needs?: string;
	/** What it uses up of the plan of the agent. */
	usage?: string;
	/** What one does once it is in, up to the first use. */
	begin?: string[];
	/** What one sees at once instead, of a plugin that leaves nothing to do. */
	seen?: string;
	/** The same in a few words, for a plugin that does nothing until then. */
	setup?: string;
	/** The plugins that one may mistake it for, each with when to take that one instead. */
	instead?: Record<string, string>;
	/** What it does besides what its film and the section below that show. */
	also?: string[];
	/** What the app asks before it goes in, each with what the plugin does with it. */
	permissions?: Record<string, string>;
	/** Where it runs besides the screen. */
	runsOn?: "machines" | "hub";
	/** Its part on the machines is one for Node.js, until 4rtofl/Gasho.Epic#1674. The others are wasm, which needs none. */
	node?: true;
	/** Its screen shows in the app, too. All that the pages say about the browser comes from this: see `browserOnly`. */
	inApp?: true;
}

/** The letters that the app makes from a name (`monogram` of Gasho.GPUI): "GitHub Review" → "GR", "Git", "GitHub" → "GH", "カンバン" → "カ". */
export function monogram(name: string) {
	const [first = "", second] = name.split(" ");
	if (!/^[a-z]/i.test(first)) return first.slice(0, 1);
	if (second) return (first.slice(0, 1) + second.slice(0, 1)).toUpperCase();
	if (first.length <= 3) return first;
	const capitals = first.match(/[A-Z]/g) ?? [];
	return capitals.length >= 2 ? capitals.slice(0, 2).join("") : first.slice(0, 1).toUpperCase();
}

const aboutThemes = [
	"有効にできるテーマは 1 つです。別のテーマをインストールすると、前のテーマは無効になります。",
	"同じ Gasho サーバーに接続しているすべてのアプリとブラウザーに反映されます。",
];

/** The catalog of 4rtofl/Gasho.Plugins, by genre. */
export const plugins: Plugin[] = [
	{
		id: "github-implement",
		name: "GitHub Implement",
		genre: "連携",
		does: "worktree の Issue と Pull request を読み、操作する",
		use: "自分の PR を Gasho の中でマージまで進める",
		lead: "PR の指摘の確認からマージ、不要になった worktree の削除まで、会話の隣のタブでできます。",
		more: "GitHub のページを別に開く必要はありません。",
		begin: ["サイドバーで worktree を選び、上に並ぶ PR のタブを開きます。"],
		gh: true,
		permissions: {
			"GitHub を読む": "Issue と PR の内容を表示します。",
			"GitHub に書き込む": "コメントの投稿、ラベルの変更、マージなどを行います。",
			"worktree を削除する": "マージ後の「worktree とセッションを削除」と、worktree の自動削除に使います。",
			コマンドを動かす: "git で worktree の一覧を調べます。",
		},
		instead: {
			"github-review": "ほかの人の PR のレビューをエージェントに任せたい場合",
			github: "失敗した CI のログを読みたい場合",
			git: "worktree がまだない Issue や PR を読みたい場合",
		},
		also: [
			"コメントを投稿したり、失敗したチェックを再実行したりできます。",
			"担当者・レビュアー・ラベルも、同じ画面で変更できます。",
		],
		runsOn: "machines",
		node: true,
	},
	{
		id: "git",
		name: "Git",
		genre: "連携",
		does: "リポジトリの開いている Issue と Pull request を読む",
		use: "Issue と PR をコメントまで読む",
		lead: "会話を開いたまま、右のパネルで Issue と PR を本文からコメントまで読めます。",
		more: "これから任せる Issue を読みながら、指示を書けます。",
		begin: ["セッションを開き、タイトルの下の「Issues」か「Pull requests」を押します。"],
		gh: true,
		permissions: {
			"GitHub を読む": "Issue と PR を取得します。",
		},
		instead: {
			github: "CI のログや Projects を見たい場合",
			"github-implement": "コメントを書いたり、マージしたりしたい場合",
		},
		also: ["ホームに、リポジトリごとの Issue と PR の件数が表示されます。"],
		runsOn: "machines",
	},
	{
		id: "github",
		name: "GitHub",
		genre: "連携",
		does: "リポジトリの Actions・Projects・Packages を読む",
		use: "CI が失敗した原因をログで調べる",
		lead: "GitHub Actions で失敗した実行を選ぶと、失敗したジョブのログの末尾が会話の横に表示されます。",
		more: "原因を読んで、そのまま会話で修正を指示できます。",
		begin: ["セッションを開き、タイトルの下の「Actions」を押します。"],
		gh: true,
		permissions: {
			"GitHub を読む": "Actions・Projects・Packages の情報を取得します。",
		},
		instead: {
			git: "Issue と PR の本文やコメントを読みたい場合",
			"github-implement": "失敗したチェックを再実行して、マージしたい場合",
		},
		also: ["Actions は、ワークフローとブランチで絞り込めます。", "再実行した場合は、前回の結果とログも見られます。"],
		runsOn: "machines",
	},
	{
		id: "kanban",
		name: "カンバン",
		genre: "作業の管理",
		does: "worktree と自分の Pull request を、列のボードに並べる",
		use: "自分の対応が必要な worktree を見分ける",
		lead: "worktree と PR を、次に動くのが自分か、エージェントか、GitHub かで列に分けて並べます。",
		more: "自分の対応が必要なものは、左端の「自分の番」に集まります。",
		begin: [
			"サイドバーの「カンバン」を開き、「表示するリポジトリ」でリポジトリを追加します。選べるのは、エージェントを実行するマシンの Claude Code で一度開いた GitHub のリポジトリです。",
			"追加したリポジトリの横で、列のルールを「example」（見本）に変更します。「プラグインなし」のままだと、カードはすべて「自分の番」に表示されます。",
		],
		setup: "インストールしたら、列のルールを選びます。",
		gh: true,
		permissions: {
			"GitHub を読む": "PR・Issue・CI の状態を取得します。",
			セッションに発言を送る: "カードのメニューで選んだ指示を、その worktree のセッションに送ります。",
			セッションを起動する: "セッションがない worktree に指示を送るときと、列のルールを会話で作るときに使います。",
			コマンドを動かす: "列のルールに書かれたコマンド（git・gasho-daemon・ps・lsof）を実行します。",
		},
		also: [
			"すぐに対応できないカードは、理由を添えて「Blocked」に分けておけます。",
			"詳しく見る必要のない列は、「簡潔」に切り替えるとカードが 1 行になります。",
			"状態を示す丸の色は、場所によって意味が違います。カードでは緑が作業中、オレンジが回答待ちです。サイドバーではオレンジが作業中か回答待ち、緑が待機中です。",
		],
		runsOn: "machines",
	},
	{
		id: "github-review",
		name: "GitHub Review",
		genre: "作業の管理",
		does: "レビューする Pull request の worktree とセッションを作る",
		use: "頼まれた PR のレビューをエージェントに任せる",
		lead: "PR を選ぶと、worktree とセッションが作成され、エージェントがレビューを始めます。",
		more: "PR ごとにブランチを取得したり、作業用のフォルダーを用意したりする手間がなくなります。",
		begin: ["サイドバーの「レビュー」を開き、PR の「worktree を作る」から「レビューする」を選びます。"],
		gh: true,
		permissions: {
			"GitHub を読む": "PR の一覧と内容を取得します。",
			セッションを起動する: "PR ごとに、レビュー用のセッションを起動します。",
			セッションに発言を送る: "レビュー・マージ・差し戻しの指示を送ります。",
			セッションの通知を受け取る: "レビュー完了の通知に、マージできるかどうかの判定を加えます。",
			セッションを削除する: "レビューの結果を PR に投稿し終えたセッションを削除します。",
			"worktree を削除する": "マージや差し戻しを頼むときに「終わったら worktree を片付ける」を選んだ場合に使います。",
			コマンドを動かす: "git で worktree を作成します。",
			リポジトリのファイルを読む: "作成済みの worktree があるかどうかを調べます。",
		},
		instead: {
			"github-implement": "自分の PR の指摘を読んで、マージまで進めたい場合",
		},
		also: [
			"自分の PR が「要修正」になったら、「修正してもらう」でそのまま修正を任せられます。",
			"指示を送らずに、worktree とセッションだけを作ることもできます。",
		],
		runsOn: "machines",
		node: true,
	},
	{
		id: "kaimami",
		name: "KAIMAMI",
		genre: "監視",
		does: "作業中のセッションをフォークして、いまの様子を、会話に何も残さずに右のパネルに出す",
		use: "作業を止めずに途中の状況を聞く",
		lead: "作業中のセッションの状況を、右のパネルで確認できます。",
		more: "答えるのは会話を複製した別のセッション（フォーク）なので、元の作業は止まらず、会話にも何も残りません。",
		begin: [
			"作業中のセッションを開き、タイトルの下の「覗く」を押します。",
			"右に開いたパネルの「覗く」を押すと、回答が表示されます。質問は入力しなくてもかまいません。",
		],
		agents: "Claude Code・Codex・Antigravity",
		usage: "覗くたびに、会話全体を読み込む分だけ使用量が増えます。",
		instead: {
			"just-chat": "作業中の会話と関係のない質問をしたい場合",
		},
		also: [
			"前の回答も時刻付きで右のパネルに残るので、進み具合を比べられます。",
			"回答の長さの目安は、設定で変えられます。Claude Code のセッションなら、回答に使うモデルも選べます。",
		],
		runsOn: "machines",
		node: true,
	},
	{
		id: "session-list-rewind",
		name: "Session List Rewind",
		genre: "見た目",
		does: "サイドバーにセッションを、リポジトリごとに分けて並べる",
		use: "サイドバーにセッションの一覧を表示する",
		lead: "サイドバーの一覧が worktree からセッションに変わり、選ぶとその会話が開きます。",
		more: "標準の一覧では worktree とタブの 2 回選ぶところを、1 回で開けます。",
		seen: "サイドバーがすぐに切り替わります。",
		also: [
			"リポジトリを折りたたむと、確認待ちのセッションの数が見出しに表示されます。",
			"リポジトリとセッションは、ドラッグで並べ替えられます。最後に使った順にも戻せます。",
		],
		runsOn: "hub",
	},
	{
		id: "remote-control-shell",
		name: "Remote Control Shell",
		genre: "開発ツール",
		does: "セッションのフォルダーのターミナルを、パネルで開く",
		use: "会話の横でターミナルを使う",
		lead: "セッションのフォルダーのターミナルを、会話の横のパネルで開けます。",
		more: "開発サーバーのログを見ながら、指示を送れます。",
		begin: ["セッションを開き、タイトルの下の「シェル」を押します。"],
		permissions: {
			ターミナルを開く: "セッションを実行しているマシンの同じフォルダーで、ふだんのログインシェルを起動します。",
		},
		also: [
			"シェルはフォルダーごとに 1 つです。同じフォルダーの別のセッションから開いても、同じシェルが表示されます。",
			"終了するには、「exit」と入力するか、パネルの「終了」を押します。",
			"シェルを使えるのは、Gasho サーバーに登録した端末（Gasho を開くパソコンなど）だけです。",
		],
	},
	{
		id: "ok",
		name: "OK",
		genre: "その他",
		does: "次に送りそうな指示をボタンで出し、押すだけで送る",
		use: "候補のボタンを押して次の指示を送る",
		lead: "回答が終わると、次に送りそうな指示がボタンで表示されます。押すと、そのまま送信されます。",
		more: "「はい、コミットして」「PR を作って」のような短い指示なら、入力せずに済みます。",
		begin: [
			"Gasho で起動した Claude Code のセッションに、いつもどおり指示を送ります。回答が終わるとボタンが表示されます。",
		],
		agents: "Claude Code（Gasho から起動したセッションのみ）",
		usage: "回答のたびに、Claude Code を 1 回実行します。モデルは軽量な Haiku で、設定から Sonnet に変えられます。",
		permissions: {
			セッションの会話を読む: "次の指示を予測するために、会話の最後のほうを読みます。",
			コマンドを動かす: "予測のために claude を実行します。",
			セッションに発言を送る: "押した候補を、そのセッションに送ります。",
		},
		also: [
			"「×」を押すと、次の回答まで表示されません。",
			"候補の数は、設定で 1〜9 個に変えられます。",
			"設定の「送った指示を手本にする」をオフにすると、送った指示は記録されず、候補を作るときにも使われません。それまでの記録も、設定から削除できます。",
		],
		runsOn: "machines",
		node: true,
	},
	{
		id: "word-meaning",
		name: "Word Meaning",
		genre: "その他",
		does: "回答で選んだ語の意味を、前後の文に合わせて一言で出す",
		use: "回答に出てきた言葉の意味を調べる",
		lead: "回答に出てきた言葉の意味を、前後の文に合わせてその場で調べられます。",
		more: "調べた結果は、会話には追加されません。",
		begin: ["回答の中の語を選び、すぐ下に出る「意味を調べる」を押します。"],
		needs: "エージェントを実行するマシンで、Claude Code にログインしておきます。",
		usage: "調べるたびに、Claude Code を 1 回実行します。モデルは軽量な Haiku で、設定から Sonnet に変えられます。",
		permissions: {
			コマンドを動かす: "意味を調べるために claude を実行します。",
		},
		also: ["40 文字以内の語句を調べられます。"],
		runsOn: "machines",
		inApp: true,
	},
	{
		id: "just-chat",
		name: "Just Chat",
		genre: "その他",
		does: "フォルダーを選ばずに、Claude・GPT・Gemini とチャットする",
		use: "フォルダーを選ばずに AI とチャットする",
		lead: "サイドバーの「Chat」から、フォルダーを選ばずに AI とのチャットを始められます。",
		more: "リポジトリに関係のない、ちょっとした質問をしたいときに便利です。",
		begin: ["サイドバーの「Chat」を開き、「Claude でチャットを始める」など、使う AI のボタンを押します。"],
		needs:
			"Claude には Claude Code、GPT には Codex、Gemini には Antigravity を使います。選べるのは、エージェントを実行するマシンでログインしている AI だけです。",
		permissions: {
			セッションを起動する: "チャットごとに、専用のセッションを 1 つ起動します。",
			セッションに発言を送る: "入力した文を、そのセッションに送ります。",
			セッションを削除する: "チャットを削除したときに、そのセッションも削除します。",
		},
		instead: {
			kaimami: "作業中の会話について質問したい場合",
			conversession: "いくつかの AI の意見を比べて決めたい場合",
		},
		also: ["過去のチャットを一覧から開いて、続きを話せます。", "チャットの名前は変更できます。"],
		runsOn: "machines",
		inApp: true,
	},
	{
		id: "conversession",
		name: "Conversession",
		genre: "その他",
		does: "複数の AI と人間が、制限時間つきで会議のように議論し、議事録まで作る",
		use: "複数の AI に議論させて議事録を読む",
		lead: "2〜5 体の AI が会議のように議論し、結論を議事録にまとめます。",
		more: "設計の方針で迷ったときに、最初に出た案だけで決めてしまうのを防げます。",
		begin: ["サイドバーの「Conversession」を開き、議題を入力して「会議を始める」を押します。"],
		needs: "エージェントを実行するマシンで、会議に参加させる AI の Claude Code か Codex にログインしておきます。",
		usage:
			"AI の発言 1 回につき、claude か codex を 2 回実行します（発言と、次に話す AI を選ぶ処理）。次に話す AI を選ぶのは、初期設定では軽量な Haiku です。発言数の上限は、会議を始める前に決められます。",
		permissions: {
			コマンドを動かす:
				"AI の発言と議事録の作成のために、claude・codex・agy（Antigravity）を実行します。会議中の AI にできるのは、発言と Web 検索だけです。",
		},
		instead: {
			"just-chat": "1 つの AI に聞けば十分な場合",
		},
		also: [
			"画面を閉じても、会議は最後まで続きます。",
			"「まとめに入る」を押すと、制限時間の前でも、最後のまとめと議事録の作成に進みます。",
			"参加できるのは、Claude Code と Codex のモデルです。議事録の担当には、Antigravity のモデルも選べます。",
		],
		runsOn: "machines",
	},
	{
		id: "ayu-dark",
		name: "ayu Dark",
		genre: "テーマ",
		does: "画面を ayu の暗い配色にする",
		use: "画面を ayu の配色にする",
		lead: "Gasho の画面全体を、紺色の背景に黄色いボタンの ayu Dark の配色に変えます。",
		more: "エディターで ayu を使っているなら、Gasho も同じ配色にできます。",
		seen: "画面の配色がすぐに切り替わります。",
		also: aboutThemes,
		inApp: true,
	},
	{
		id: "vscode-dark-2026",
		name: "VS Code Dark 2026",
		genre: "テーマ",
		does: "画面を VS Code の Dark 2026 の配色にする",
		use: "画面を VS Code の配色にする",
		lead: "画面の配色を、VS Code の Dark 2026 に合わせます。",
		more: "VS Code と並べて使うと、背景やボタンの色がそろいます。",
		seen: "画面の配色がすぐに切り替わります。",
		also: aboutThemes,
		inApp: true,
	},
];

/** The ones that show in the browser only, until 4rtofl/Gasho.Epic#1678. Without any, no page says where a plugin works. */
export const browserOnly = plugins.filter(({ inApp }) => !inApp);
/** The same for one written in TypeScript, as on /plugins/make/. That issue leaves it out: the app shows the ones in Rust. */
export const typescriptInApp: boolean = false;
