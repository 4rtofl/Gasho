// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { edition, grouped, titleAnswerLetters, titlePromptLetters, webPort } from "../../facts.ts";
import { browserOnly } from "../plugins/catalog.ts";

const plugins =
	browserOnly.length > 0 ? "プラグインの多くはまだアプリに対応していないので、使うときはブラウザーで開きます。" : "";

/** The answers are HTML; the first sentence of each is the answer. */
export const groups = [
	{
		id: "before",
		name: "使い始める前に",
		questions: [
			{
				id: "one-machine",
				q: "1 台のパソコンだけで使えますか？",
				a: [
					"Mac か Linux なら使えます。アプリ・gasho-daemon・Gasho サーバーの 3 つを、同じパソコンにインストールします。セッションを管理しているのは gasho-daemon なので、アプリを閉じても作業は続きます。後からマシンを追加しても、セッションは同じ一覧に並びます。",
					'<a href="/docs/">1 台で使う場合の手順</a>',
				],
			},
			{
				id: "windows",
				q: "Windows で使えますか？",
				a: [
					"アプリは Windows でも使えます。ただし、エージェントを実行する gasho-daemon は Windows に対応していないので、Mac か Linux のマシンが別に必要です。WSL で動くかどうかは、まだ確認していません。",
				],
			},
			{
				id: "intel-mac",
				q: "Intel の Mac や ARM の Linux で使えますか？",
				a: ["使えません。配布しているのは、Mac の Apple シリコン用と、Linux の x86_64 用だけです。"],
			},
			{
				id: "agents",
				q: "どのエージェントに対応していますか？",
				a: [
					"Claude Code・Codex・Antigravity・Qwen Code に対応しています。いずれも公式の CLI をそのまま起動します。自動処理と、スマートフォンから会話を続ける機能は、Claude Code だけで使えます。",
					'<a href="/agents/">エージェントごとの違い</a>',
				],
			},
			{
				id: "changes",
				q: "インストールすると、マシンの何が変わりますか？",
				a: [
					"プログラムはホームフォルダーにインストールされ、ログイン時にバックグラウンドで起動します。Mac のアプリは「アプリケーション」フォルダーに入れます。シェルの設定に、コマンドのパスが追加されることがあります。<code>gasho-daemon hooks install</code> を実行すると Claude Code の設定に、Antigravity のセッションを起動すると Antigravity の設定に、それぞれ項目が追加されます。",
					'<a href="/docs/uninstall/">インストール先とアンインストールの手順</a>',
				],
			},
			{
				id: "without-claude",
				q: "Claude Code をインストールせずに、Codex だけで使えますか？",
				a: [
					"使えます。Codex のセッションを起動して、指示を送れます。ただし、会話の見出しは Claude Code が作るため、表示されません。自動処理・計画の承認・スマートフォンから会話を続ける機能も、Claude Code だけで使えます。環境を確認する <code>gasho-daemon doctor</code> では、Claude Code の行に <code>✗</code> が表示されたままになります。",
				],
			},
			{
				id: "browser",
				q: "ブラウザーでも使えますか？",
				a: [
					`使えます。Gasho サーバーと一緒にブラウザー用の画面もインストールされ、<code>http://&lt;Gasho サーバー&gt;:${webPort}</code> で開けます。初回は登録コードの入力が必要です。`,
					`ふだんは、アプリを使うことをおすすめします。Gasho 本体の新機能は、アプリにだけ追加しています。${plugins}どちらで開いても、表示されるセッションは同じです。`,
				],
			},
			{
				id: "language",
				q: "英語で使えますか？",
				a: ["アプリの表示は日本語だけです。エージェントへの指示は、どの言語でも書けます。"],
			},
			{
				id: "canary",
				q: "Gasho Canary とは何ですか？",
				a: [
					`${edition.answer}試験中の機能（Beta）も入っています。更新したバージョンが起動しないときは、自動で前のバージョンに戻ります。${edition.later}`,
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
				q: "無料で使えますか？",
				a: [
					"Gasho は、すべての機能を無料で使えます。エージェントを使うための、Claude や ChatGPT などのプランまたは API の料金は別にかかります。",
					'<a href="/pricing/">料金</a>',
				],
			},
			{
				id: "tokens",
				q: "Gasho を使うと、エージェントの使用量は増えますか？",
				a: [
					`増えます。増えるのは、次の 2 つの分です。セッションの開始時に、工程や図をアプリに表示させるための指示文をエージェントに渡します。回答が終わるたびに、指示の先頭 ${titlePromptLetters} 文字と回答の ${grouped(titleAnswerLetters)} 文字までを Claude の Haiku モデルに渡し、見出しを作ります。Codex などのセッションの見出しも、同じマシンの Claude Code で作ります。見出しを作らない設定は、まだありません。`,
					'<a href="/docs/usage/#会話の表示">回答の 1 行目を見出しとして使う方法</a>',
				],
			},
			{
				id: "work",
				q: "業務で使えますか？",
				a: [
					"使えます。ソースコードは MPL-2.0 で公開しており、見積もりや契約は不要です。改変した Gasho を配布する場合は、改変したファイルのソースコードも受け取る人が入手できるようにする必要があります。",
					'Gasho は 4rtofl の 3 人で開発しています。不具合は <a href="https://github.com/4rtofl/Gasho.Epic/issues/new/choose">GitHub の Issue</a>、質問は <a href="https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a">Discussions の Q&amp;A</a> で受け付けています。有償サポートはありません。',
					'push の前の確認など、Claude Code の設定を組織全体でそろえる場合は、公式の<a href="https://code.claude.com/docs/ja/managed-settings">管理設定</a>を使います。Gasho は、そのマシンの Claude Code をそのまま起動します。',
					'<a href="/docs/spec/#ポートと通信先">使うポートと外部の通信先</a>・<a href="/docs/spec/#データの保存先と保存期間">データの保存場所と期間</a>',
				],
			},
			{
				id: "team",
				q: "チームで 1 つの Gasho サーバーを共有できますか？",
				a: [
					"共有できますが、ユーザーごとの権限の設定はありません。登録した端末からは、どのセッションでも会話を読み、指示やシェルのコマンドを送り、確認に答え、ファイルを編集できます。push と PR の作成は、そのマシンで GitHub にログインしているアカウントで行われます。分けて使いたい場合は、Gasho サーバーとエージェントを実行するマシンを、1 人ずつ用意してください。",
				],
			},
		],
	},
	{
		id: "data",
		name: "コードと会話の扱い",
		questions: [
			{
				id: "privacy",
				q: "コードや会話は、Gasho の開発元に送信されますか？",
				a: [
					"送信されません。開発元のサーバーに送信されるのは、更新の確認とファイルのダウンロードのリクエストだけです。ただし、会話はエージェントの提供元に送信され、見出しを作るために Anthropic にも送信されます。Claude Code の会話の記録は、セッションを開いている間、Anthropic のサーバーにも保存されます。",
					'<a href="/how-it-works/">送信先の一覧と無効にする方法</a>',
				],
			},
			{
				id: "login",
				q: "エージェントのログイン情報は、どこに保存されますか？",
				a: [
					"公式の CLI が、エージェントを実行するマシンに保存します。Gasho がその内容を読み取ることはありません。アプリで入力したログインコードと API キーは、Gasho サーバーを通ってそのマシンに送られますが、Gasho サーバーには保存されません。API キーは、ほかのユーザーが読み取れないファイルに gasho-daemon が保存します。",
				],
			},
			{
				id: "existing",
				q: "これまでの Claude Code の設定や会話は引き継げますか？",
				a: [
					"引き継げます。設定・スキル・MCP サーバーは、ターミナルで使っていたものがそのまま使われます。過去の会話も、worktree ごとの「過去の会話」から続けられます。Codex の会話や、VS Code の拡張機能で行った Claude Code の会話も表示されます。対象は、同じマシンで行った会話です。",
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
				q: "確認なしに push や削除が実行されることはありますか？",
				a: [
					"設定によっては、あります。Claude Code と Codex は、現在の設定を変えずに起動するので、確認が必要な設定なら、答えるまで実行されません。Claude Code の auto モードでは、作業中のリポジトリへの通常の push は確認なしで実行されます。Antigravity は Gasho が auto モードで起動し、Qwen Code も初期設定では実行してよいかを自動で判断するため、編集やコマンドごとの確認は表示されません。",
					'<a href="/automations/#ask">push の前に確認を求める設定</a>',
				],
			},
			{
				id: "closing",
				q: "アプリを閉じると、エージェントは止まりますか？",
				a: [
					"止まりません。エージェントを実行するマシンが動いていれば、作業は続きます。1 台だけで使っている場合は、そのパソコンがスリープすると作業も止まります。マシンを再起動すると実行中の作業は中断されますが、会話は「過去の会話」から続けられます。",
				],
			},
			{
				id: "terminal",
				q: "ターミナルで起動した Claude Code も操作できますか？",
				a: [
					"そのままでは操作できません。操作できるのは、Gasho から起動したセッションだけです。ターミナルで開いている会話は、アプリに表示される「Gasho に移す」で終了し、「過去の会話」から続けられます。Codex の会話は、ターミナルで終了してから開いてください。",
					'<a href="/terminal/">引き継ぎの手順と準備</a>',
				],
			},
			{
				id: "phone",
				q: "スマートフォンから使えますか？",
				a: [
					"Claude Code のセッションは、スマートフォンの Claude アプリで続けられます（Claude の有料プランが必要です）。スマートフォン用の Gasho アプリは、iOS 版を試作中です。",
					'<a href="/docs/iphone/">スマートフォンから会話を続ける</a>',
				],
			},
			{
				id: "updates",
				q: "自動で更新されますか？",
				a: [
					"自動では更新されません。新しいバージョンが公開されるとアプリに表示されるので、都合のよいときに更新します。アプリは画面上部のバナーの「更新して開き直す」で、Gasho サーバーと gasho-daemon は「端末」の「すべて更新」で更新します。更新中も Claude Code の作業は続きますが、ほかのエージェントの作業は止まることがあります。",
					'バナーが表示されるのは 1.127 以降のアプリです。それより前のバージョンは、<a href="/download/">ダウンロードページ</a>から再インストールしてください。',
					'<a href="/machines/#stops">更新すると作業はどうなるか</a>',
				],
			},
		],
	},
	{
		id: "leaving",
		name: "使うのをやめるとき",
		questions: [
			{
				id: "their-server",
				q: "開発元のサーバーが止まっても使えますか？",
				a: [
					"使えます。開発元のサーバーを使うのは、更新の確認とダウンロードだけです。ソースコードは MPL-2.0 で公開しているので、自分で修正してビルドすることもできます。",
					'<a href="/docs/development/">リポジトリの構成とビルド方法</a>',
				],
			},
			{
				id: "after",
				q: "使うのをやめると、何が残りますか？",
				a: [
					"リポジトリ・worktree・エージェントとの会話はそのまま残ります。会話はターミナルの <code>claude --resume</code> で続けられます。",
				],
			},
			{
				id: "uninstall",
				q: "どうすればアンインストールできますか？",
				a: [
					"バックグラウンドで動いているプログラムを止め、フォルダーを削除します。まとめてアンインストールするコマンドは、まだありません。",
					'<a href="/docs/uninstall/">アンインストールの手順</a>',
				],
			},
		],
	},
];

export const plain = (html: string) => html.replace(/<[^>]+>/g, "");
