// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

export interface Plugin {
	id: string;
	name: string;
	genre: string;
	/** What the app says it does. */
	does: string;
	/** What it gets used for, in a few words. */
	use: string;
	/** Whose trouble it takes away, and how. */
	trouble: string;
	relief: string;
	/** Where in the window it is. */
	place: string;
	/** Reads GitHub with the gh of the machines that run the agents. */
	gh?: true;
	/** What else has to be there before it goes in. */
	needs?: string;
	/** What one does once it is in, up to the first use. */
	begin: string[];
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

/** The catalog of 4rtofl/Gasho.Plugins, by genre. */
export const plugins: Plugin[] = [
	{
		id: "github-implement",
		name: "GitHub Implement",
		genre: "連携",
		does: "worktree の Issue と Pull request を読み、操作する",
		use: "自分の PR の指摘を読んで、マージまで進める",
		trouble: "PR を見るたびにブラウザーへ移り、マージしたあとの worktree も手で消している。",
		relief: "会話の隣のタブで指摘を読み、マージして、要らなくなった worktree まで片付けます。",
		place: "worktree のタブに、Issue と PR が 1 件ずつ並びます。",
		begin: ["サイドバーで worktree を選び、上に並ぶ PR のタブを押します。"],
		gh: true,
		permissions: {
			"worktree を削除する": "マージしたあとの「worktree とセッションを削除」と、時間を決めた片付けで使います。",
		},
		instead: {
			"github-review": "ほかの人の PR のレビューを、エージェントに任せるとき",
			github: "落ちた CI のログを読むとき",
			git: "まだ worktree の無い Issue や PR を読むとき",
		},
		also: [
			"コメントを書くことも、落ちたチェックを流し直すこともできます。",
			"担当・レビュアー・ラベルも、GitHub を開かずに変えられます。",
		],
		runsOn: "machines",
	},
	{
		id: "git",
		name: "Git",
		genre: "連携",
		does: "リポジトリの開いている Issue と Pull request を読む",
		use: "Issue と PR を、本文まで読む",
		trouble: "頼む Issue に何が書いてあったかを、ブラウザーで探し直している。",
		relief: "会話を開いたまま、右のパネルで Issue と PR を中身まで読めます。",
		place: "セッションのヘッダーの「Issues」と「Pull requests」です。押すと、右のパネルで開きます。",
		begin: ["セッションを開き、題の下の「Issues」か「Pull requests」を押します。"],
		gh: true,
		instead: {
			github: "CI のログや、Projects を見るとき",
			"github-implement": "コメントを書いたり、マージしたりするとき",
		},
		also: [
			"PR のチェックは、1 件ずつの名前と結果まで見えます。",
			"ホームには、リポジトリごとの Issue と PR の数が出ます。",
		],
		runsOn: "machines",
	},
	{
		id: "github",
		name: "GitHub",
		genre: "連携",
		does: "リポジトリの Actions・Projects・Packages を読む",
		use: "CI が落ちた理由を、ログで読む",
		trouble: "CI が落ちるたびに、ブラウザーで実行を開き、ログの末尾を探している。",
		relief: "赤い実行を押すと、落ちたジョブのログの末尾が、会話の横に出ます。",
		place: "セッションのヘッダーの「Actions」「Projects」「Packages」です。押すと、右のパネルで開きます。",
		begin: ["セッションを開き、題の下の「Actions」を押します。"],
		gh: true,
		instead: {
			git: "Issue と PR の本文やコメントを読むとき",
			"github-implement": "落ちたチェックを流し直して、マージするとき",
		},
		also: ["Actions は、ワークフローとブランチで絞り込めます。", "やり直した実行は、前の回の結果とログも見られます。"],
		runsOn: "machines",
	},
	{
		id: "kanban",
		name: "カンバン",
		genre: "作業の管理",
		does: "worktree と自分の Pull request を、列のボードに並べる",
		use: "次に自分が動く worktree を、左端に集める",
		trouble: "worktree が増えて、どれが自分を待っているのか、1 つずつ開かないと分からない。",
		relief: "次に動くのが自分か、エージェントか、GitHub かで列に分かれるので、左端の「自分の番」だけを見れば済みます。",
		place: "サイドバーの「カンバン」から開くページです。",
		begin: [
			"サイドバーの「カンバン」を開き、「表示するリポジトリ」でリポジトリを足します。一覧には、Claude Code で一度開いたフォルダーの、GitHub のリポジトリが出ます。",
			"足したリポジトリの横で、カードをどの列に置くかの決まりを選びます。はじめは「プラグインなし」（決まりなし）で、カードはすべて「自分の番」に並びます。見本の「example」に替えると、列に分かれます。",
		],
		setup: "リポジトリと列の決まりを選ぶ",
		gh: true,
		permissions: {
			セッションに発言を送る: "カードを押すと出るメニューで選んだ指示を、その worktree のセッションに送ります。",
			セッションを起動する:
				"セッションの無い worktree に指示したときと、列の決まりを会話で書いてもらうときに使います。",
		},
		also: [
			"しばらく動けないカードは、理由を添えて「Blocked」に分けておけます。",
			"見なくてよい列は「簡潔」にすると、1 枚が 1 行になります。",
			"カードの中の丸は、緑が作業中、橙が答え待ちです。左のサイドバーの丸は、橙が作業中です。",
		],
		runsOn: "machines",
	},
	{
		id: "github-review",
		name: "GitHub Review",
		genre: "作業の管理",
		does: "レビューする Pull request の worktree とセッションを作る",
		use: "頼まれた PR のレビューをエージェントに任せる",
		trouble: "レビューを頼まれるたびに手を止めて、ブランチを取ってきて、フォルダーを用意している。",
		relief: "PR を選ぶだけで、worktree とセッションができて、レビューが始まります。",
		place: "サイドバーの「レビュー」から開くページです。",
		begin: ["サイドバーの「レビュー」を開き、PR の「worktree を作る」のメニューで「レビューする」を選びます。"],
		gh: true,
		permissions: {
			セッションに発言を送る: "レビュー・マージ・差し戻しを頼む文を送ります。",
			セッションを起動する: "PR ごとに、レビューするセッションを始めます。",
			セッションを削除する: "結果を PR に書き終えた、レビューのセッションを片付けます。",
			"worktree を削除する": "マージや差し戻しを頼むときに「終わったら worktree を片付ける」を選ぶと使います。",
			セッションの通知を受け取る: "レビューが終わった通知に、マージできるかどうかの判定を添えます。",
		},
		instead: {
			"github-implement": "自分の PR の指摘を読んで、マージまで進めるとき",
		},
		also: [
			"自分の PR が「要修正」になったら、「修正してもらう」でそのまま直させられます。",
			"worktree とセッションを作るだけで、何も送らないこともできます。",
		],
		runsOn: "machines",
	},
	{
		id: "kaimami",
		name: "KAIMAMI",
		genre: "監視",
		does: "作業中のセッションをフォークして、いまの様子を、会話に何も残さずに右のパネルに出す",
		use: "作業を止めずに、いまの様子を聞く",
		trouble: "長い作業の途中を知りたいけれど、聞くと会話に割り込んでしまう。",
		relief: "会話を写した別のセッションが答えるので、作業は止まらず、会話にも何も残りません。",
		place: "セッションのヘッダーの「覗く」です。押すと、右のパネルで開きます。",
		begin: [
			"作業中のセッションを開き、題の下の「覗く」を押します。",
			"右に出たパネルの「覗く」を押すと、答えが出ます。質問は、書いても空のままでもかまいません。",
		],
		needs:
			"Claude Code・Codex・Antigravity のセッションで使えます。覗くたびに、会話の全体を 1 回読む分の使用量がかかります。",
		instead: {
			"just-chat": "作業中の会話と関係のないことを聞くとき",
		},
		also: [
			"右のパネルには、前に覗いた答えが時刻つきで残ります。進み具合を見比べられます。",
			"答えの長さの目安は、設定で変えられます。Claude Code のセッションなら、答えるモデルも選べます。",
		],
		runsOn: "machines",
	},
	{
		id: "session-list-rewind",
		name: "Session List Rewind",
		genre: "見た目",
		does: "サイドバーにセッションを、リポジトリごとに分けて並べる",
		use: "サイドバーからセッションを 1 回で開く",
		trouble: "1 つの worktree でいくつも会話していて、目当ての会話を開くまでに 2 回選んでいる。",
		relief: "サイドバーの一覧に、worktree の代わりにセッションが並びます。押すと、その会話が開きます。",
		place: "サイドバーの worktree の一覧が、セッションの一覧に替わります。",
		begin: ["サイドバーが、すぐに替わります。"],
		also: ["リポジトリの見出しもセッションも、ドラッグで並べ替えられます。最後に使った順にも戻せます。"],
		runsOn: "hub",
	},
	{
		id: "remote-control-shell",
		name: "Remote Control Shell",
		genre: "開発ツール",
		does: "セッションのフォルダーのターミナルを、パネルで開く",
		use: "会話の横でターミナルを開く",
		trouble: "開発サーバーのログを見るために、別のターミナルを開いて、同じフォルダーへ移動している。",
		relief: "セッションのフォルダーのターミナルが、会話の横で開きます。",
		place: "セッションのヘッダーの「シェル」です。押すと、右のパネルで開きます。",
		begin: ["セッションを開き、題の下の「シェル」を押します。"],
		permissions: {
			ターミナルを開く: "そのセッションを動かしているマシンの、同じフォルダーで、いつものログインシェルを動かします。",
		},
		also: [
			"シェルはフォルダーごとに 1 つです。同じフォルダーの別のセッションからも、同じものが開きます。",
			"開けるのは、Gasho サーバーに登録した端末だけです。",
		],
	},
	{
		id: "ok",
		name: "OK",
		genre: "その他",
		does: "次に送りそうな指示をボタンで出し、押すだけで送る",
		use: "AI が予測した次の指示を、押して送る",
		trouble: "「はい、コミットして」「PR を作って」と、決まった返事を毎回打っている。",
		relief: "次に送りそうな指示がボタンで出るので、押すだけで送れます。",
		place: "いちばん新しい回答の下に、ボタンで出ます。",
		begin: ["セッションの返答が終わると、回答の下にボタンが出ます。"],
		needs: "Gasho から始めた、Claude Code のセッションで使えます。",
		permissions: {
			セッションに発言を送る: "押した候補を、そのセッションに送ります。",
		},
		also: ["「×」を押すと、次の返答まで出ません。", "候補の数は、1 つから 9 つまで選べます。"],
		runsOn: "machines",
	},
	{
		id: "word-meaning",
		name: "Word Meaning",
		genre: "その他",
		does: "回答で選んだ語の意味を、前後の文に合わせて一言で出す",
		use: "回答の中の語の意味を、その場で調べる",
		trouble: "回答に知らない言葉が出るたびに、検索して、会話に戻ってきている。",
		relief: "選んだその場で、前後の文に合った意味が出ます。",
		place: "回答で選んだ語の、すぐ下に出ます。",
		begin: ["回答の中の語を選び、下に出る「意味を調べる」を押します。"],
		needs: "エージェントを動かすマシン（working server）で、Claude Code にログインしておきます。",
		permissions: {
			コマンドを動かす: "意味を聞くために、claude を動かします。会話には何も増えません。",
		},
		also: ["40 字までなら、語でも言い回しでも調べられます。", "答えるモデルは、Haiku（速い）と Sonnet から選べます。"],
		runsOn: "machines",
		inApp: true,
	},
	{
		id: "just-chat",
		name: "Just Chat",
		genre: "その他",
		does: "フォルダーを選ばずに、Claude・GPT・Gemini とチャットする",
		use: "フォルダーを選ばずに AI に聞く",
		trouble: "ちょっと聞きたいだけなのに、どのフォルダーで始めるかを選ばされる。",
		relief: "サイドバーから開いて、フォルダーを選ばずに聞けます。",
		place: "サイドバーの「Chat」から開くページです。",
		begin: ["サイドバーの「Chat」を開き、「Claude でチャットを始める」など、使う AI を選びます。"],
		needs:
			"Claude は Claude Code、GPT は Codex、Gemini は Antigravity で動きます。エージェントを動かすマシン（working server）でログインしたものだけ、始められます。",
		permissions: {
			セッションを起動する: "チャットを 1 つ始めるたびに、そのためのセッションを 1 つ動かします。",
			セッションに発言を送る: "入力欄に書いたことを、そのセッションに送ります。",
			セッションを削除する: "チャットを消したときに、そのチャットのセッションを終わらせます。",
		},
		instead: {
			kaimami: "作業中の会話について聞くとき",
			conversession: "違う意見を比べて決めたいとき",
		},
		also: ["前のチャットは一覧から開いて、続きを聞けます。", "チャットの名前は、あとから変えられます。"],
		runsOn: "machines",
		inApp: true,
	},
	{
		id: "conversession",
		name: "Conversession",
		genre: "その他",
		does: "複数の AI と人間が、制限時間つきで会議のように議論し、議事録まで作る",
		use: "2〜5 体の AI に議論させて、議事録を受け取る",
		trouble: "設計に迷って 1 つの AI に聞くと、最初に出た案のまま話が進んでしまう。",
		relief: "2〜5 体の AI が違う意見から議論し、決まったことを議事録で受け取れます。",
		place: "サイドバーの「Conversession」から開くページです。",
		begin: ["サイドバーの「Conversession」を開き、議題を書いて「会議を始める」を押します。"],
		needs:
			"エージェントを動かすマシン（working server）で、参加させる AI に合わせて、Claude Code か Codex にログインしておきます。",
		permissions: {
			コマンドを動かす:
				"AI に発言させるために、claude・codex・agy（Antigravity）を動かします。参加する AI は、ファイルを読むことも、コマンドを動かすこともできません。",
		},
		instead: {
			"just-chat": "1 つの AI に聞けば済むとき",
		},
		also: [
			"画面を閉じても、会議は最後まで進みます。",
			"参加するのは、Claude Code と Codex のモデルから 2〜5 体です。議事録は、Antigravity にも頼めます。",
		],
		runsOn: "machines",
	},
	{
		id: "ayu-dark",
		name: "ayu Dark",
		genre: "テーマ",
		does: "画面を ayu の暗い配色にする",
		use: "画面を ayu の紺と黄にする",
		trouble: "エディターは ayu なのに、Gasho だけ白黒で、行き来するたびに色が変わる。",
		relief: "背景は紺、ボタンは黄の配色へ、画面の全体が替わります。",
		place: "画面の全体です。",
		begin: ["画面の色が、すぐに替わります。"],
		also: ["同じ Gasho サーバーにつないだアプリとブラウザーが、すべて同じ色になります。"],
		inApp: true,
	},
	{
		id: "vscode-dark-2026",
		name: "VS Code Dark 2026",
		genre: "テーマ",
		does: "画面を VS Code の Dark 2026 の配色にする",
		use: "画面を VS Code と同じ灰と青にする",
		trouble: "VS Code の隣に置くと、Gasho の黒だけが濃く見える。",
		relief: "背景もボタンの青も、VS Code の Dark 2026 と同じになります。",
		place: "画面の全体です。",
		begin: ["画面の色が、すぐに替わります。"],
		also: [
			"「プラグイン」で無効にすると、標準の色に戻ります。",
			"有効にできるテーマは 1 つです。別のテーマを入れると、前のテーマは無効になります。",
		],
		inApp: true,
	},
];

/** The ones that show in the browser only, until 4rtofl/Gasho.Epic#1678. Without any, no page says where a plugin works. */
export const browserOnly = plugins.filter(({ inApp }) => !inApp);
/** The same for one written in TypeScript, as on /plugins/make/. That issue leaves it out: the app shows the ones in Rust. */
export const typescriptInApp: boolean = false;
