// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/** The answers are HTML; the first sentence of each is the answer. */
export const groups = [
	{
		id: "before",
		name: "使い始める前",
		questions: [
			{
				id: "one-machine",
				q: "1 台のパソコンだけでも使えますか",
				a: [
					"Mac か Linux なら、使えます。その 1 台に、アプリと、エージェントを動かすプログラムの両方を入れます。",
					'<a href="/docs/">1 台に入れる手順</a>',
				],
			},
			{
				id: "windows",
				q: "Windows で使えますか",
				a: [
					"アプリは Windows で動きます。エージェントを動かすマシンには、Mac か Linux が別に要ります。WSL で動くかは、まだ確かめていません。",
				],
			},
			{
				id: "intel-mac",
				q: "Intel の Mac や、ARM の Linux で使えますか",
				a: ["使えません。配っているのは、Mac は Apple シリコン用、Linux は x86_64 用だけです。"],
			},
			{
				id: "agents",
				q: "どのエージェントを動かせますか",
				a: [
					"Claude Code・Codex・Antigravity・Qwen Code です。それぞれの公式のコマンドを起動します。Claude Code は、ほかのエージェントを使うときも入れておきます。自動処理と、スマートフォンから続ける機能は、Claude Code だけで使えます。",
					'<a href="/agents/">エージェントごとの違い</a>',
				],
			},
			{
				id: "browser",
				q: "ブラウザーでも使えますか",
				a: [
					"使えます。Gasho サーバーを入れると、ブラウザーで開く画面もいっしょに入り、<code>http://&lt;Gasho サーバー&gt;:7740</code> で開けます。はじめに、登録コードを入れます。",
					"新しい機能は、アプリにだけ足しています。カタログのプラグインの多くは、いまはブラウザーのほうに出ます。",
				],
			},
			{
				id: "canary",
				q: "Gasho Canary とは何ですか",
				a: [
					"新しい機能を先に入れたアプリです。いま配っているのは、この Gasho Canary です。正規版の Gasho は、これから出します。",
				],
			},
		],
	},
	{
		id: "money",
		name: "料金と契約",
		questions: [
			{
				id: "free",
				q: "無料で使えますか",
				a: [
					"Gasho は、どの機能も無料です。エージェントを動かすための、Claude や ChatGPT などのプランか API の料金は、別にかかります。",
					'<a href="/pricing/">料金</a>',
				],
			},
			{
				id: "tokens",
				q: "Gasho を通すと、エージェントの使用量は増えますか",
				a: [
					"少し増えます。工程や図をアプリに出すための指示を、セッションに足します。また、やり取りが終わると、その指示と回答を Claude Code の Haiku に読ませて、見出しを付けます。Codex などのセッションでも、同じマシンで Claude Code を使えれば、Claude Code のアカウントで付けます。",
				],
			},
			{
				id: "work",
				q: "会社の仕事で使えますか",
				a: [
					"使えます。コードは MPL-2.0 で公開していて、見積もりや契約は要りません。書き換えた Gasho を配るときは、書き換えたファイルのコードも、受け取る人が見られるようにします。",
				],
			},
			{
				id: "team",
				q: "チームで 1 つの Gasho サーバーを使えますか",
				a: [
					"使えますが、人ごとの権限がありません。登録した端末からは、だれでもすべてのセッションを見て指示できます。分けたいときは、Gasho サーバーを 1 人に 1 つずつ用意します。",
				],
			},
		],
	},
	{
		id: "data",
		name: "コードと会話",
		questions: [
			{
				id: "privacy",
				q: "コードや会話が、Gasho の開発元に送られますか",
				a: [
					"送られません。開発元のサーバーに届くのは、新しい版があるかの問い合わせと、ファイルのダウンロードです。AI のサービスには届きます。どのエージェントも、会話を、Anthropic や OpenAI などの作った会社に送ります。Claude Code の会話の記録は、Anthropic のサーバーにも残ります。Codex などの指示と回答も、見出しを付けるために Anthropic に送ります。",
					'<a href="/how-it-works/">何がどこに届き、どう止めるか</a>',
				],
			},
			{
				id: "login",
				q: "エージェントのログインの情報は、どこに置かれますか",
				a: [
					"公式のコマンドが、そのマシンに保存します。Gasho は読みません。アプリで入れたログインのコードと API キーは、Gasho サーバーを通って、エージェントを動かすマシンに届きます。Gasho サーバーは保存しません。API キーは、そのマシンの、本人だけが読めるファイルに置きます。",
				],
			},
			{
				id: "existing",
				q: "これまでの Claude Code の設定や会話は使えますか",
				a: [
					"使えます。設定・スキル・MCP サーバーは、ターミナルで使っていたものがそのまま使われます。過去の会話も、worktree ごとの「過去の会話」から続けられます。",
				],
			},
		],
	},
	{
		id: "using",
		name: "使っているとき",
		questions: [
			{
				id: "closing",
				q: "アプリを閉じると、エージェントは止まりますか",
				a: [
					"止まりません。エージェントを動かすマシンの電源が入っていれば、作業は続きます。1 台だけで使っていて、そのパソコンがスリープすると、作業も止まります。マシンを起動し直すと、動いていた作業は終わります。会話は残っているので、「過去の会話」から続けられます。",
				],
			},
			{
				id: "terminal",
				q: "ターミナルで起動した Claude Code も操作できますか",
				a: [
					"指示を送れるのは、Gasho から起動したセッションだけです。ターミナルで開いている会話は、その worktree の画面に出る「Gasho に移す」で終わらせ、「過去の会話」から開くと、続きを進められます。",
					'<a href="/terminal/">ターミナルから移る</a>',
				],
			},
			{
				id: "phone",
				q: "スマートフォンから使えますか",
				a: [
					"Claude Code のセッションは、公式の Claude アプリから続けられます。Claude の有料のプランが要ります。スマートフォン用の Gasho のアプリは、iOS 向けを試作しています。",
					'<a href="/docs/iphone/">スマートフォンから続ける</a>',
				],
			},
			{
				id: "updates",
				q: "自動で更新されますか",
				a: [
					"自動では更新しません。新しい版が出るとアプリに出るので、好きなときに「すべて更新」を押します。新しくなるのは、Gasho サーバーと gasho-daemon です。アプリは、ダウンロードし直すか、インストーラーで更新します。更新のあいだも、Claude Code のセッションは止まりません。Antigravity と Qwen Code は、作業中なら止まります。Codex も、止まることがあります。どれも、次の指示で続きから始まります。",
					'<a href="/changelog/">Change log</a>',
				],
			},
		],
	},
	{
		id: "leaving",
		name: "やめるとき",
		questions: [
			{
				id: "after",
				q: "やめると、何が残りますか",
				a: [
					"リポジトリ・worktree・エージェントとの会話は、そのまま残ります。会話は、ターミナルの <code>claude --resume</code> で続けられます。",
				],
			},
			{
				id: "uninstall",
				q: "どうやって外しますか",
				a: [
					"裏で動いているプログラムを止めて、フォルダーを消します。まとめて外すコマンドは、まだありません。",
					'<a href="/docs/uninstall/">Gasho を外す手順</a>',
				],
			},
		],
	},
];

export const plain = (html: string) => html.replace(/<[^>]+>/g, "");
