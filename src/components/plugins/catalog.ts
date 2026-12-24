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
	/** What has to be there before it goes in. */
	needs?: string;
	/** What it does besides what its film and the section below that show. */
	also?: string[];
	/** What the app asks before it goes in, each with what the plugin does with it. */
	permissions?: Record<string, string>;
	/** Where it runs besides the screen. */
	runsOn?: "machines" | "hub";
	/** Works in the app already. The others' screens show in the browser until 4rtofl/Gasho.Epic#1678. */
	inApp?: true;
}

/** The catalog of 4rtofl/Gasho.Plugins, by genre. */
export const plugins: Plugin[] = [
	{
		id: "github-implement",
		name: "GitHub Implement",
		genre: "連携",
		does: "worktree の Issue と PR を、セッションの隣のタブで読み、返信やマージまで行う",
		use: "PR を読んで、マージと片付けまで終える",
		trouble: "PR を見るたびにブラウザーへ移り、マージしたあとの worktree も手で消している。",
		relief: "会話の隣のタブで、チェックを待ち、マージして、要らなくなった worktree まで片付けます。",
		place: "worktree のタブに、Issue と PR が 1 件ずつ並びます。",
		needs: "working server の GitHub CLI（gh）に、ログインしておきます。",
		permissions: {
			"worktree を削除する": "マージしたあとの「worktree とセッションを削除」と、時間を決めた片付けで使います。",
		},
		also: [
			"レビューがコードに付けたコメントを、差分と並べて読み、その場で返信できます。",
			"コメントやチェックが増えると、開いていないタブに数が出ます。",
			"担当・レビュアー・ラベルも、GitHub を開かずに変えられます。",
		],
		runsOn: "machines",
	},
	{
		id: "git",
		name: "Git",
		genre: "連携",
		does: "リポジトリの開いている Issue と PR を、セッションの横に出す",
		use: "Issue と PR の中身を、会話の横で読む",
		trouble: "頼む Issue に何が書いてあったかを、ブラウザーで探し直している。",
		relief: "会話を開いたまま、右のパネルで Issue と PR を中身まで読めます。",
		place: "セッションのヘッダーの「Issues」と「Pull requests」です。押すと、右のパネルで開きます。",
		needs: "working server の GitHub CLI（gh）に、ログインしておきます。",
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
		use: "落ちた CI のログを、会話の横で読む",
		trouble: "CI が落ちるたびに、ブラウザーで実行を開き、ログの末尾を探している。",
		relief: "赤い実行を押すと、落ちたジョブのログの末尾が、会話の横に出ます。",
		place: "セッションのヘッダーの「Actions」「Projects」「Packages」です。押すと、右のパネルで開きます。",
		needs: "working server の GitHub CLI（gh）に、ログインしておきます。",
		also: ["Actions は、ワークフローとブランチで絞り込めます。", "やり直した実行は、前の回の結果とログも見られます。"],
		runsOn: "machines",
	},
	{
		id: "kanban",
		name: "カンバン",
		genre: "作業の管理",
		does: "worktree と自分の PR を、次に動く人ごとの列に並べる",
		use: "自分を待つ worktree を、左端に集める",
		trouble: "worktree が増えて、どれが自分を待っているのか、1 つずつ開かないと分からない。",
		relief: "次に動く人ごとの列に分かれるので、左端の「自分の番」だけを見れば済みます。",
		place: "サイドバーの「カンバン」から開くページです。",
		needs: "working server の GitHub CLI（gh）に、ログインしておきます。",
		permissions: {
			セッションに発言を送る: "カードに書いた指示を、その worktree のセッションに送ります。",
			セッションを起動する:
				"セッションの無い worktree に指示したときと、列の決まりを会話で書いてもらうときに使います。",
		},
		also: [
			"しばらく動けないカードは、理由を添えて「Blocked」に分けておけます。",
			"見なくてよい列は「簡潔」にすると、1 枚が 1 行になります。",
		],
		runsOn: "machines",
	},
	{
		id: "github-review",
		name: "GitHub Review",
		genre: "作業の管理",
		does: "レビューする PR を選ぶと、worktree とセッションを作って、レビューを任せる",
		use: "頼まれた PR を選んで、レビューを任せる",
		trouble: "レビューを頼まれるたびに手を止めて、ブランチを取ってきて、フォルダーを用意している。",
		relief: "PR を選ぶだけで、worktree とセッションができて、レビューが始まります。",
		place: "サイドバーの「レビュー」から開くページです。",
		needs: "working server の GitHub CLI（gh）に、ログインしておきます。",
		permissions: {
			セッションに発言を送る: "レビュー・マージ・差し戻しを頼む文を送ります。",
			セッションを起動する: "PR ごとに、レビューするセッションを始めます。",
			セッションを削除する: "「片付ける」を押したときに、レビューしたセッションを終わらせます。",
			"worktree を削除する": "同じときに、レビューのために作った worktree を消します。",
			セッションの通知を受け取る: "「レビューが終わりました」の通知に、判定を足します。",
		},
		also: [
			"自分の PR なら、「修正してもらう」でそのまま直させられます。",
			"worktree とセッションを作るだけで、何も送らないこともできます。",
		],
		runsOn: "machines",
	},
	{
		id: "kaimami",
		name: "KAIMAMI",
		genre: "監視",
		does: "作業中のセッションに、会話に何も残さず、いまの様子を聞く",
		use: "作業を止めずに、いまの様子を聞く",
		trouble: "長い作業の途中を知りたいけれど、聞くと会話に割り込んでしまう。",
		relief: "フォークしたセッションに聞くので、作業は止まらず、会話にも何も残りません。",
		place: "セッションのヘッダーの「覗く」です。押すと、右のパネルで開きます。",
		needs: "Claude Code・Codex・Antigravity のセッションで使えます。覗くたびに、そのエージェントを 1 回動かします。",
		also: [
			"前に覗いた答えは時刻つきで残り、進み具合を見比べられます。",
			"答えるモデルと、答えの長さの目安は、設定で変えられます。",
		],
		runsOn: "machines",
	},
	{
		id: "session-list-rewind",
		name: "Session List Rewind",
		genre: "見た目",
		does: "サイドバーに、worktree の代わりにセッションを、リポジトリごとに並べる",
		use: "サイドバーから、セッションを 1 回で開く",
		trouble: "1 つの worktree でいくつも会話していて、目当ての会話を開くまでに 2 回選んでいる。",
		relief: "サイドバーにセッションがそのまま並ぶので、1 回で開けます。",
		place: "サイドバーの worktree の一覧が、セッションの一覧に替わります。",
		also: [
			"リポジトリの見出しもセッションも、ドラッグで並べ替えられます。最後に使った順にも戻せます。",
			"見出しの右の「＋」で、そのリポジトリのセッションを始められます。",
		],
		runsOn: "hub",
	},
	{
		id: "remote-control-shell",
		name: "Remote Control Shell",
		genre: "開発ツール",
		does: "セッションのフォルダーのターミナルを、会話の横で開く",
		use: "会話の横で、ターミナルを開く",
		trouble: "コマンドを 1 つ打つためだけに、別のターミナルを開いて、同じフォルダーへ移動している。",
		relief: "セッションのフォルダーのターミナルが、会話の横で開きます。",
		place: "セッションのヘッダーの「シェル」です。押すと、右のパネルで開きます。",
		permissions: {
			ターミナルを開く: "セッションのフォルダーで、いつものログインシェルを動かします。",
		},
		also: ["シェルはフォルダーごとに 1 つです。同じフォルダーの別のセッションからも、同じものが開きます。"],
	},
	{
		id: "ok",
		name: "OK",
		genre: "その他",
		does: "次に送りそうな指示を、回答の下にボタンで出す",
		use: "次の指示を、ボタンで送る",
		trouble: "「はい、コミットして」「PR を作って」と、決まった返事を毎回打っている。",
		relief: "次に送りそうな指示がボタンで出るので、押すだけで送れます。",
		place: "いちばん新しい回答の下に、ボタンで出ます。",
		needs: "Claude Code のセッションで使えます。",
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
		use: "知らない語の意味を、その場で読む",
		trouble: "回答に知らない言葉が出るたびに、検索して、会話に戻ってきている。",
		relief: "選んだその場で、前後の文に合った意味が出ます。",
		place: "回答で選んだ語の、すぐ下に出ます。",
		needs: "working server の Claude Code に、ログインしておきます。",
		permissions: {
			コマンドを動かす: "意味を聞くために、claude を動かします。会話には何も増えません。",
		},
		also: ["40 字までなら、語でも言い回しでも調べられます。", "答えるモデルは、速さと詳しさで選べます。"],
		runsOn: "machines",
		inApp: true,
	},
	{
		id: "just-chat",
		name: "Just Chat",
		genre: "その他",
		does: "フォルダーを選ばずに、Claude・GPT・Gemini とチャットする",
		use: "フォルダーを選ばずに、AI に聞く",
		trouble: "ちょっと聞きたいだけなのに、どのフォルダーで始めるかを選ばされる。",
		relief: "ボタンを 1 回押すだけで、すぐ聞けます。",
		place: "サイドバーの「Chat」から開くページです。",
		needs:
			"Claude は Claude Code、GPT は Codex、Gemini は Antigravity で動きます。working server でログインしたものだけ、始められます。",
		permissions: {
			セッションを起動する: "チャットを 1 つ始めるたびに、そのためのセッションを 1 つ動かします。",
			セッションに発言を送る: "入力欄に書いたことを、そのセッションに送ります。",
			セッションを削除する: "チャットを消したときに、そのチャットのセッションを終わらせます。",
		},
		also: ["モデルは、チャットの途中でも入力欄で替えられます。", "前のチャットは一覧から開いて、続きを聞けます。"],
		runsOn: "machines",
		inApp: true,
	},
	{
		id: "conversession",
		name: "Conversession",
		genre: "その他",
		does: "複数の AI と人が、制限時間つきで議論し、議事録まで作る",
		use: "2〜5 体の AI に議論させて、議事録を受け取る",
		trouble: "設計に迷って 1 つの AI に聞くと、最初に出た案のまま話が進んでしまう。",
		relief: "2〜5 体の AI が違う意見から議論し、決まったことを議事録で受け取れます。",
		place: "サイドバーの「Conversession」から開くページです。",
		needs: "参加させる AI に合わせて、working server の Claude Code か Codex にログインしておきます。",
		permissions: {
			コマンドを動かす:
				"AI に発言させるために、claude・codex・agy（Antigravity）を動かします。参加する AI は、ファイルを読むことも、コマンドを動かすこともできません。",
		},
		also: [
			"ブラウザーを閉じても、会議は最後まで進みます。",
			"参加するのは、Claude Code と Codex のモデルから 2〜5 体です。議事録は、Antigravity にも頼めます。",
		],
		runsOn: "machines",
	},
	{
		id: "ayu-dark",
		name: "ayu Dark",
		genre: "テーマ",
		does: "画面を、ayu の暗い配色にする",
		use: "紺と黄の、ayu の配色にする",
		trouble: "エディターは ayu なのに、Gasho だけ白黒で、行き来するたびに色が変わる。",
		relief: "背景は紺、ボタンは黄の配色へ、画面の全体が替わります。",
		place: "設定の「表示」に、選べるテーマとして並びます。",
		also: ["選んだテーマは、いま使っているアプリかブラウザーだけに残ります。"],
		inApp: true,
	},
	{
		id: "vscode-dark-2026",
		name: "VS Code Dark 2026",
		genre: "テーマ",
		does: "画面を、VS Code の Dark 2026 の配色にする",
		use: "VS Code と同じ、灰と青の配色にする",
		trouble: "VS Code の隣に置くと、Gasho の黒だけが濃く見える。",
		relief: "背景もボタンの青も、VS Code の Dark 2026 と同じになります。",
		place: "設定の「表示」に、選べるテーマとして並びます。",
		also: [
			"設定の「表示」で、いつでも「Gasho（標準）」に戻せます。",
			"選んだテーマは、いま使っているアプリかブラウザーだけに残ります。",
		],
		inApp: true,
	},
];
