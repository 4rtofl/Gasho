// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { browserOnly } from "../plugins/catalog.ts";

const plugins =
	browserOnly.length > 0
		? "プラグインは、まだ多くがブラウザーで開く Gasho に出るので、使うときにブラウザーでも開きます。"
		: "";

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
					"Mac か Linux なら、使えます。その 1 台に、アプリ・gasho-daemon・Gasho サーバーの 3 つを入れます。セッションは gasho-daemon が動かすので、アプリを閉じても作業は続きます。Gasho サーバーは、あとから足したマシンのセッションも、同じ一覧にまとめます。",
					'<a href="/docs/">1 台に入れる手順</a>',
				],
			},
			{
				id: "windows",
				q: "Windows で使えますか",
				a: [
					"アプリだけ、使えます。エージェントを動かすマシンには、Mac か Linux が別に要ります。WSL で動くかは、まだ確かめていません。",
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
					"Claude Code・Codex・Antigravity・Qwen Code です。それぞれの公式のコマンドを起動します。自動処理と、スマートフォンから続ける機能は、Claude Code だけで使えます。",
					'<a href="/agents/">エージェントごとの違い</a>',
				],
			},
			{
				id: "changes",
				q: "入れると、マシンの何が変わりますか",
				a: [
					"ホームフォルダーにプログラムが入り、ログインすると裏で動き始めます。Mac のアプリは、「アプリケーション」フォルダーに置きます。シェルの設定に、コマンドの場所を足すことがあります。<code>gasho-daemon hooks install</code> を流すと、Claude Code の設定に行を足します。Antigravity のセッションを起動したときも、Antigravity の設定に行を足します。",
					'<a href="/docs/uninstall/">入る場所と、外す手順</a>',
				],
			},
			{
				id: "without-claude",
				q: "Claude Code を入れずに、Codex だけで使えますか",
				a: [
					"使えます。Codex のセッションを起動して、指示を送れます。ただし、会話の見出しが付きません。見出しは、Claude Code に付けさせているためです。自動処理・計画の承認・スマートフォンから続ける機能も、Claude Code だけのものです。足りないものを調べる <code>gasho-daemon doctor</code> にも、Claude Code の行に <code>✗</code> が出続けます。",
				],
			},
			{
				id: "browser",
				q: "ブラウザーでも使えますか",
				a: [
					"使えます。Gasho サーバーを入れると、ブラウザーで開く画面も入り、<code>http://&lt;Gasho サーバー&gt;:7740</code> で開けます。はじめに、登録コードを入れます。",
					`ふだんは、アプリを使います。Gasho そのものの新しい機能は、アプリにだけ足しています。${plugins}どちらにも、同じセッションが並びます。`,
				],
			},
			{
				id: "language",
				q: "英語で使えますか",
				a: ["アプリの表示は、日本語だけです。エージェントへの指示は、どの言葉でも書けます。"],
			},
			{
				id: "canary",
				q: "Gasho Canary とは何ですか",
				a: [
					"新しい機能を先に入れたアプリです。いま配っているのは、この Gasho Canary です。まだ試している機能（Beta）も入っています。更新した版が起動しなければ、前の版に戻って開き直します。正規版の Gasho は、これから出します。",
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
					"増えます。セッションの初めに、工程や図をアプリに出すための説明を読ませます。やり取りが終わるたびに、指示のはじめの 300 文字と、回答の 6,000 文字までを Claude Code の Haiku に読ませて、見出しを付けます。Codex などのセッションの見出しも、そのマシンの Claude Code で付けます。見出しを止める設定は、まだありません。",
					'<a href="/docs/usage/#会話を読む">回答の 1 行目を、そのまま見出しにする書き方</a>',
				],
			},
			{
				id: "work",
				q: "会社の仕事で使えますか",
				a: [
					"使えます。コードは MPL-2.0 で公開していて、見積もりや契約は要りません。書き換えた Gasho を配るときは、書き換えたファイルのコードも、受け取る人が見られるようにします。",
					'開発しているのは 4rtofl の 3 人です。不具合は <a href="https://github.com/4rtofl/Gasho.Epic/issues/new/choose">GitHub の Issue</a>、質問は <a href="https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a">Discussions の Q&amp;A</a> で受け付けます。サポートの契約はありません。',
					'push の前の確認など、Claude Code の設定を会社でまとめて決めるときは、公式の<a href="https://code.claude.com/docs/ja/managed-settings">管理設定</a>を使います。Gasho は、そのマシンの Claude Code をそのまま起動します。',
					'<a href="/docs/spec/#ポートと外の通信の相手">開くポートと、外の通信の相手</a>・<a href="/docs/spec/#どこに何が残るか">どこに何日残るか</a>',
				],
			},
			{
				id: "team",
				q: "チームで 1 つの Gasho サーバーを使えますか",
				a: [
					"使えますが、人ごとの権限がありません。登録した端末からは、だれでも、すべてのセッションの会話を読み、指示とシェルのコマンドを送り、確認に答え、ファイルを書き換えられます。push や PR は、そのマシンで GitHub にログインしている人の名前になります。分けたいときは、Gasho サーバーとエージェントのマシンを、1 人ずつ別に用意します。",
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
					"送られません。開発元のサーバーに届くのは、新しい版があるかの問い合わせと、ファイルのダウンロードです。ただし、AI のサービスには届きます。会話は、エージェントの会社に送られ、見出しを付けるために Anthropic にも送られます。Claude Code のセッションが開いているあいだの記録は、Anthropic のサーバーにも残ります。",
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
					"使えます。設定・スキル・MCP サーバーは、ターミナルで使っていたものがそのまま使われます。過去の会話も、worktree ごとの「過去の会話」から続けられます。Codex の会話と、VS Code の拡張でした Claude Code の会話も並びます。出るのは、同じマシンでした会話です。",
				],
			},
		],
	},
	{
		id: "using",
		name: "使っているとき",
		questions: [
			{
				id: "push",
				q: "確認なしに、push や削除をしませんか",
				a: [
					"エージェントの権限の設定のとおりに動きます。Claude Code と Codex は、いまの設定を変えずに起動します。設定が確認を出すときは、答えるまで進みません。Claude Code の auto モードでは、作業しているリポジトリへのふつうの push に確認が出ません。Antigravity は Gasho が auto モードで起動し、Qwen Code も、はじめの設定では流してよいかを自分で判断するので、編集やコマンドのたびには確認が出ません。",
					'<a href="/automations/#ask">push の前に確認を出す設定</a>',
				],
			},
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
					"指示を送れるのは、Gasho から起動したセッションだけです。ターミナルで開いている会話は、アプリに出る「Gasho に移す」で終わらせて、「過去の会話」から続きを進めます。Codex の会話は、ターミナルで自分で終わらせてから開きます。",
					'<a href="/terminal/">移す手順と、移る前にしておくこと</a>',
				],
			},
			{
				id: "phone",
				q: "スマートフォンから使えますか",
				a: [
					"Claude Code のセッションは、スマートフォンの Claude アプリで続けられます。Claude の有料のプランが要ります。スマートフォン用の Gasho のアプリは、iOS 向けを試作しています。",
					'<a href="/docs/iphone/">スマートフォンから続ける</a>',
				],
			},
			{
				id: "updates",
				q: "自動で更新されますか",
				a: [
					"自動では更新しません。新しい版が出るとアプリに出るので、好きなときに押します。アプリは、上の帯の「更新して開き直す」、Gasho サーバーと gasho-daemon は、「端末」の「すべて更新」です。更新のあいだも、Claude Code の作業は続きます。ほかのエージェントの作業は、止まることがあります。",
					'帯が出るのは、1.127 からのアプリです。それより前のアプリは、<a href="/download/">ダウンロードのページ</a>から一度入れ直します。',
					'<a href="/machines/#stops">更新で、それぞれの作業がどうなるか</a>',
				],
			},
		],
	},
	{
		id: "leaving",
		name: "やめるとき",
		questions: [
			{
				id: "their-server",
				q: "開発元のサーバーが止まっても、使えますか",
				a: [
					"使えます。開発元のサーバーを使うのは、新しい版の確認と、ダウンロードだけです。コードは MPL-2.0 で公開しているので、直して自分で組むこともできます。",
					'<a href="/docs/development/">コードの場所と、組み方</a>',
				],
			},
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
