// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** What a plugin's picture shows bright. Everything else of the window is dim. */
export interface Shows {
	/** Items in the sidebar's menu. */
	menu?: string;
	/** The sidebar's list, by session instead of by worktree. */
	sessions?: true;
	/** Tabs beside the worktree's sessions. */
	tabs?: string[];
	/** Buttons in the session's header, with their widths. */
	header?: [label: string, width: number][];
	panel?: "list" | "terminal" | "peek";
	/** In the answer: a word's meaning, or the next requests. */
	answer?: "meaning" | "requests";
	/** A page in place of the session. */
	page?: "board" | "review" | "meeting" | "chat";
	/** The colors of the whole window. */
	theme?: { paper: string; panel: string; border: string; text: string; soft: string; accent: string };
}

export interface Plugin {
	id: string;
	name: string;
	genre: string;
	does: string;
	/** Whose trouble it takes away, and how. */
	trouble: string;
	relief: string;
	/** Where in the window it is. */
	place: string;
	/** What else it can do. */
	also?: string[];
	/** What the app asks before it goes in. */
	permissions?: string[];
	/** The commands that it runs. */
	runs?: string[];
	/** Where it runs besides the screen. */
	runsOn?: "machines" | "hub";
	/** Works in the app already. The others' screens show in the browser until 4rtofl/Gasho.Epic#1678. */
	inApp?: true;
	shows: Shows;
}

/** The catalog of 4rtofl/Gasho.Plugins, by genre. */
export const plugins: Plugin[] = [
	{
		id: "github-implement",
		name: "GitHub Implement",
		genre: "連携",
		does: "worktree の Issue と PR を、セッションの隣のタブで読み、返信やマージまで行う",
		trouble: "PR を見るたびにブラウザーへ移り、マージしたあとの worktree も手で消している。",
		relief: "会話の隣のタブで、チェックを待ち、マージして、要らなくなった worktree まで片付けます。",
		place: "worktree のタブに、Issue と PR が 1 件ずつ並びます。",
		also: [
			"レビューがコードに付けたコメントを、差分と並べて読み、その場で返信できます。",
			"コメントやチェックが増えると、開いていないタブに数が出ます。",
			"担当・レビュアー・ラベルも、GitHub を開かずに変えられます。",
		],
		runsOn: "machines",
		permissions: ["worktree を削除する"],
		shows: { tabs: ["#12", "#42"] },
	},
	{
		id: "git",
		name: "Git",
		genre: "連携",
		does: "リポジトリの開いている Issue と PR を、セッションの横に出す",
		trouble: "頼む Issue に何が書いてあったかを、ブラウザーで探し直している。",
		relief: "会話を開いたまま、右のパネルで Issue と PR を中身まで読めます。",
		place: "セッションのヘッダーに「Issues」と「Pull requests」が出て、押すと右のパネルで開きます。",
		also: [
			"PR のチェックは、開くと 1 件ずつの名前と結果まで見えます。",
			"ホームには、リポジトリごとの Issue と PR の数が出ます。",
			"読むだけのプラグインで、GitHub には何も書き込みません。",
		],
		runsOn: "machines",
		shows: {
			header: [
				["Issues", 38],
				["Pull requests", 68],
			],
			panel: "list",
		},
	},
	{
		id: "github",
		name: "GitHub",
		genre: "連携",
		does: "リポジトリの Actions・Projects・Packages を読む",
		trouble: "CI が落ちるたびに、ブラウザーで実行を開き、ログの末尾を探している。",
		relief: "赤い実行を押すと、落ちたジョブのログの末尾が、会話の横に出ます。",
		place: "セッションのヘッダーに「Actions」「Projects」「Packages」が出て、押すと右のパネルで開きます。",
		also: [
			"Projects は、列の並んだボードのまま見られます。",
			"Packages は、版の一覧と、入れるコマンドが出ます。",
			"読むだけのプラグインで、GitHub には何も書き込みません。",
		],
		runsOn: "machines",
		shows: {
			header: [
				["Actions", 42],
				["Projects", 46],
			],
			panel: "list",
		},
	},
	{
		id: "kanban",
		name: "カンバン",
		genre: "作業の管理",
		does: "worktree と自分の PR を、次に動く人ごとの列に並べる",
		trouble: "worktree が増えて、どれが自分を待っているのか、1 つずつ開かないと分からない。",
		relief: "次に動く人ごとの列に分かれるので、左端の「自分の番」だけを見れば済みます。",
		place: "サイドバーの「カンバン」から開くページです。",
		also: [
			"どのカードをどの列に置くかは、自分で書いた決まりに替えられます。",
			"しばらく動けないカードは、理由を添えて「Blocked」に分けておけます。",
			"見なくてよい列は「簡潔」にすると、1 枚が 1 行になります。",
		],
		runsOn: "machines",
		permissions: ["セッションに発言を送る", "セッションを起動する"],
		shows: { menu: "カンバン", page: "board" },
	},
	{
		id: "github-review",
		name: "GitHub Review",
		genre: "作業の管理",
		does: "レビューする PR を選ぶと、worktree とセッションを作って、レビューを任せる",
		trouble: "レビューを頼まれるたびに手を止めて、ブランチを取ってきて、フォルダーを用意している。",
		relief: "PR を選ぶだけで、worktree とセッションができて、レビューが始まります。",
		place: "サイドバーの「レビュー」から開くページです。",
		also: [
			"レビューの結果は、PR のコメントとして GitHub に残ります。",
			"自分の PR なら、「修正してもらう」でそのまま直させられます。",
			"送る指示は、テンプレートとして書き足せます。",
		],
		runsOn: "machines",
		permissions: [
			"セッションに発言を送る",
			"セッションを起動する",
			"セッションを削除する",
			"worktree を削除する",
			"セッションの通知を受け取る",
		],
		shows: { menu: "レビュー", page: "review" },
	},
	{
		id: "kaimami",
		name: "KAIMAMI",
		genre: "監視",
		does: "作業中のセッションに、会話に何も残さず、いまの様子を聞く",
		trouble: "長い作業の途中を知りたいけれど、聞くと会話に割り込んでしまう。",
		relief: "フォークしたセッションに聞くので、作業は止まらず、会話にも何も残りません。",
		place: "セッションのヘッダーに「覗く」が出て、押すと右のパネルで開きます。",
		also: [
			"前に覗いた答えは時刻つきで残り、進み具合を見比べられます。",
			"Claude Code・Codex・Antigravity のセッションで使えます。",
			"答えるモデルと、答えの長さの目安は、設定で変えられます。",
		],
		runsOn: "machines",
		shows: { header: [["覗く", 32]], panel: "peek" },
	},
	{
		id: "session-list-rewind",
		name: "Session List Rewind",
		genre: "見た目",
		does: "サイドバーに、worktree の代わりにセッションを、リポジトリごとに並べる",
		trouble: "1 つの worktree でいくつも会話していて、目当ての会話を開くまでに 2 回選んでいる。",
		relief: "サイドバーにセッションがそのまま並ぶので、1 回で開けます。",
		place: "サイドバーの worktree の一覧が、セッションの一覧に替わります。",
		also: [
			"見出しと行はつかんで並べ替えられ、最後に使った順にも戻せます。",
			"見出しの右の「＋」で、そのリポジトリのセッションを始められます。",
			"設定はありません。入れると替わり、外すと戻ります。",
		],
		runsOn: "hub",
		shows: { sessions: true },
	},
	{
		id: "remote-control-shell",
		name: "Remote Control Shell",
		genre: "開発ツール",
		does: "セッションのフォルダーのターミナルを、会話の横で開く",
		trouble: "コマンドを 1 つ打つためだけに、別のターミナルを開いて、同じフォルダーへ移動している。",
		relief: "セッションのフォルダーのターミナルが、会話の横で開きます。",
		place: "セッションのヘッダーに「シェル」が出て、押すと右のパネルで開きます。",
		also: [
			"補完・履歴・Ctrl+C のほか、vim や top も使えます。",
			"シェルはフォルダーごとに 1 つで、別のセッションからも同じものが開きます。",
			"スマートフォンでは、Esc・Ctrl・矢印のキーが画面に並びます。",
		],
		permissions: ["ターミナルを開く"],
		shows: { header: [["シェル", 40]], panel: "terminal" },
	},
	{
		id: "ok",
		name: "OK",
		genre: "その他",
		does: "次に送りそうな指示を、回答の下にボタンで出す",
		trouble: "「はい、コミットして」「PR を作って」と、決まった返事を毎回打っている。",
		relief: "次に送りそうな指示がボタンで出るので、押すだけで送れます。",
		place: "いちばん新しい回答の下に、ボタンで出ます。",
		also: [
			"前に送った指示を手本にして、自分の言い方に寄せます。",
			"候補の数は、1 つから 9 つまで選べます。",
			"Claude Code のセッションで使えます。",
		],
		runsOn: "machines",
		permissions: ["セッションに発言を送る"],
		shows: { answer: "requests" },
	},
	{
		id: "word-meaning",
		name: "Word Meaning",
		genre: "その他",
		does: "回答で選んだ語の意味を、前後の文に合わせて一言で出す",
		trouble: "回答に知らない言葉が出るたびに、検索して、会話に戻ってきている。",
		relief: "選んだその場で、前後の文に合った意味が出ます。",
		place: "回答で語を選ぶと、そのすぐ下に出ます。",
		also: [
			"調べても、会話には何も増えません。",
			"40 字までの言葉なら、語でも言い回しでも調べられます。",
			"答えるモデルは、速さと詳しさで選べます。",
		],
		runsOn: "machines",
		permissions: ["コマンドを動かす"],
		runs: ["claude"],
		inApp: true,
		shows: { answer: "meaning" },
	},
	{
		id: "just-chat",
		name: "Just Chat",
		genre: "その他",
		does: "フォルダーを選ばずに、Claude・GPT・Gemini とチャットする",
		trouble: "ちょっと聞きたいだけなのに、どのフォルダーで始めるかを選ばされる。",
		relief: "ボタンを 1 回押すだけで、すぐ聞けます。",
		place: "サイドバーの「Chat」から開くページです。",
		also: [
			"会話の題は、最初のやりとりのあとに付きます。",
			"使えるツールは Web の検索と取得だけで、手元のファイルには触りません。",
			"前の会話は一覧から開いて、続きを聞けます。",
		],
		runsOn: "machines",
		permissions: ["セッションを起動する", "セッションに発言を送る", "セッションを削除する"],
		inApp: true,
		shows: { menu: "Chat", page: "chat" },
	},
	{
		id: "conversession",
		name: "Conversession",
		genre: "その他",
		does: "複数の AI と人が、制限時間つきで議論し、議事録まで作る",
		trouble: "設計に迷って 1 つの AI に聞くと、最初に出た案のまま話が進んでしまう。",
		relief: "2〜5 体の AI が違う意見から議論し、決まったことを議事録で受け取れます。",
		place: "サイドバーの「Conversession」から開くページです。",
		also: [
			"AI が Web を調べているあいだも、ほかの AI の議論は続きます。",
			"ブラウザーを閉じても、会議は最後まで進みます。",
			"Claude Code と Codex のモデルから、2〜5 体を選べます。",
		],
		runsOn: "machines",
		permissions: ["コマンドを動かす"],
		runs: ["claude", "codex", "agy"],
		shows: { menu: "Conversession", page: "meeting" },
	},
	{
		id: "ayu-dark",
		name: "ayu Dark",
		genre: "テーマ",
		does: "画面を、ayu の暗い配色にする",
		trouble: "エディターは ayu なのに、Gasho だけ白黒で、行き来するたびに色が変わる。",
		relief: "紺の地に黄のボタンの配色へ、画面の全体が替わります。",
		place: "設定の「表示」に並び、選ぶと画面の全体の色が替わります。",
		also: [
			"色は、エディターの ayu Dark（vscode-ayu）から取っています。",
			"黄のボタンの文字は、読みやすいよう濃い色に変えてあります。",
			"選んだ配色は、その端末だけに残ります。",
		],
		inApp: true,
		shows: {
			theme: {
				paper: "#10141c",
				panel: "#0d1017",
				border: "#1b1f29",
				text: "#c5c3bb",
				soft: "#5b6579",
				accent: "#e6b450",
			},
		},
	},
	{
		id: "vscode-dark-2026",
		name: "VS Code Dark 2026",
		genre: "テーマ",
		does: "画面を、VS Code の Dark 2026 の配色にする",
		trouble: "VS Code の隣に置くと、Gasho の黒だけが濃く見える。",
		relief: "地の色もボタンの青も、VS Code の Dark 2026 と同じになります。",
		place: "設定の「表示」に並び、選ぶと画面の全体の色が替わります。",
		also: [
			"入れると、テーマをまだ選んでいない端末では、すぐに色が替わります。",
			"設定の「表示」で、いつでも「Gasho（標準）」に戻せます。",
			"選んだ配色は、その端末だけに残ります。",
		],
		inApp: true,
		shows: {
			theme: {
				paper: "#121314",
				panel: "#191a1b",
				border: "#2a2b2c",
				text: "#bbbebf",
				soft: "#8c8c8c",
				accent: "#297aa0",
			},
		},
	},
];
