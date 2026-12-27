// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import type { Part } from "./index.ts";

/** Words that people look for, and those that the Docs have. */
const also: Record<string, string[]> = {
	入れる: ["インストール"],
	導入: ["インストール"],
	外す: ["アンインストール", "解除"],
	アンインストール: ["削除"],
	install: ["インストール"],
	uninstall: ["アンインストール"],
	始め方: ["クイックスタート"],
	使い方: ["基本操作"],
	消: ["削除"],
	消す: ["削除"],
	片付け: ["削除"],
	終わらせ: ["終了"],
	起動し直す: ["再起動"],
	直: ["修正", "対処法"],
	直す: ["修正", "対処法"],
	直らない: ["解決しない"],
	足: ["追加"],
	足す: ["追加"],
	つなぐ: ["接続"],
	つながらない: ["接続できない", "つながりません"],
	接続できません: ["接続できない", "つながりません"],
	サーバーにつながらない: ["サーバーにつながりません", "アプリが接続できない"],
	サーバーに接続できない: ["サーバーにつながりません", "アプリが接続できない"],
	繋: ["接続"],
	アップデート: ["更新"],
	アップグレード: ["更新"],
	バージョンアップ: ["更新"],
	期限切れ: ["期限が切れ"],
	掃除: ["削除"],
	会社: ["社内"],
	寝ている間: ["スリープ"],
	承認: ["許可"],
	許可: ["確認"],
	設定ファイル: [".env"],
	スマホ: ["スマートフォン"],
	携帯: ["スマートフォン"],
	iphone: ["スマートフォン", "phone"],
	android: ["スマートフォン", "phone"],
	リモート: ["外部から"],
	外から: ["外部から"],
	自動化: ["自動処理"],
	自動処理が動かない: ["自動処理が起動しない"],
	reactions: ["自動処理", "automation"],
	reaction: ["自動処理", "automation"],
	きっかけ: ["トリガー"],
	拡張: ["プラグイン"],
	価格: ["料金", "無料"],
	値段: ["料金", "無料"],
	コスト: ["使用量", "料金"],
	トークン: ["使用量"],
	節約: ["使用量"],
	制限: ["上限"],
	リミット: ["上限"],
	limit: ["上限"],
	中断: ["停止"],
	止: ["停止"],
	止める: ["停止"],
	作業を止める: ["作業を停止する"],
	割り込: ["停止"],
	キャンセル: ["取り消", "作業を停止する"],
	キュー: ["作業中にも指示", "送信待ち"],
	複数人: ["チーム"],
	共有: ["チーム"],
	同僚: ["チーム"],
	メンバー: ["チーム"],
	バックアップ: ["別のマシンに移行", "ファイルの場所"],
	引っ越: ["別のマシンに移行"],
	移す: ["移行"],
	ダウングレード: ["以前のバージョン"],
	ロールバック: ["以前のバージョン"],
	古い版: ["以前のバージョン"],
	版: ["バージョン"],
	フォント: ["文字の大きさ"],
	言語: ["英語"],
	root: ["sudo"],
	launchd: ["launchctl"],
	サーバ: ["サーバー"],
	エラー: ["トラブルシューティング", "正常に動作しない", "✗"],
	動かない: ["動作しない", "起動しない"],
	動か: ["動作しない", "起動しない"],
	出ない: ["表示されない", "届かない"],
	来: ["届"],
	一覧に出ない: ["一覧に表示されない"],
	見つからない: ["ない場合", "not found"],
	枝分かれ: ["フォーク"],
	分岐: ["フォーク"],
	fork: ["フォーク"],
	オフライン: ["接続できない"],
	ログ: ["journalctl", "正常に動作しない"],
	ファイアウォール: ["通信先"],
	ドメイン: ["通信先"],
	ポート番号: ["ポートと"],
	履歴: ["会話の記録"],
	会話の記録: ["データの保存先"],
	vps: ["LAN の外にあるマシン"],
	困: ["トラブルシューティング"],
	クラッシュ: ["起動しない", "開かない"],
	落: ["失敗", "クラッシュ"],
	落ちる: ["失敗", "クラッシュ"],
	真っ白: ["開かない"],
	重い: ["動作が遅い"],
	固: ["動作が遅い"],
	電源: ["スリープ", "マシンを再起動"],
	シャットダウン: ["再起動"],
	見た目: ["配色"],
	デザイン: ["配色"],
	テーマ: ["配色"],
	ダークモード: ["配色"],
	ライトモード: ["配色"],
	"2台目": ["マシンを追加", "複数台", "複数のマシン", "マシンの台数"],
	複数台: ["マシンの台数"],
	構成: ["マシンの台数"],
	マシン構成: ["マシンの台数"],
	乗り換え: ["移行"],
	セキュリティ: ["経路", "暗号化"],
	プライバシー: ["開発元"],
	試: ["体験"],
	試す: ["体験"],
	お試し: ["体験"],
	活用例: ["指示の例"],
	変更履歴: ["change log"],
	リリースノート: ["change log"],
	新機能: ["change log"],
	ショートカット: ["キー"],
	server: ["サーバー"],
	hub: ["gasho-hub"],
	daemon: ["gasho-daemon"],
	// In the English pages. What has a space in it is looked for as one word.
	"get started": ["quickstart"],
	"getting started": ["quickstart"],
	"how to use": ["using the app"],
	setup: ["install", "quickstart"],
	delete: ["remove", "uninstall"],
	erase: ["remove", "uninstall"],
	upgrade: ["update"],
	phone: ["claude app"],
	mobile: ["phone"],
	smartphone: ["phone"],
	registration: ["register"],
	login: ["log in"],
	"log in": ["login"],
	"sign in": ["log in"],
	logout: ["log out"],
	"log out": ["logout"],
	theme: ["colors"],
	themes: ["colors"],
	"dark mode": ["colors"],
	"light mode": ["colors"],
	font: ["text size"],
	reach: ["connect"],
	cannot: ["can’t"],
	unreachable: ["can’t connect"],
	approve: ["allow", "permission"],
	approval: ["permission", "approve"],
	permission: ["allow"],
	interrupt: ["stop"],
	cancel: ["stop"],
	pause: ["stop"],
	queue: ["while it’s working"],
	team: ["share", "several people"],
	backup: ["another machine", "where files are"],
	migrate: ["another machine", "move"],
	downgrade: ["earlier version"],
	rollback: ["earlier version"],
	cost: ["usage", "pricing"],
	price: ["pricing", "free"],
	quota: ["limit"],
	privacy: ["developers"],
	security: ["encrypt", "route"],
	token: ["usage"],
	remote: ["tailscale", "outside your"],
	schedule: ["automation"],
	trigger: ["automation"],
	extension: ["plugin"],
	crash: ["doesn’t start", "doesn’t open"],
	slow: ["memory"],
	log: ["journalctl"],
	firewall: ["connects to"],
	history: ["past conversations", "record"],
	release: ["change log"],
	demo: ["try"],
	examples: ["example prompts"],
	branch: ["fork"],
	english: ["language"],
};

/** The same text with its katakana as hiragana, which people type for one another. */
export const hiragana = (text: string) =>
	text.replace(/[ァ-ヶ]/g, (kana) => String.fromCharCode(kana.charCodeAt(0) - 0x60));
const byKana = <T>(table: Record<string, T>) =>
	new Map(Object.entries(table).map(([word, value]) => [hiragana(word), value]));

/** Between what is written in Latin letters and in Japanese, the Docs have a space, and what is typed often has none: "1台". */
const joints = /(?<=[a-z0-9])(?=[ぁ-んァ-ヶ一-龠])|(?<=[ぁ-んァ-ヶー一-龠])(?=[a-z0-9])/gi;
/** Words that are a part of another, which is not what they mean. */
const alone = byKana({
	ログ: "(?<![ァ-ヶー])ログ(?!イン|アウト)",
	インストール: "(?<!アン)インストール",
	install: "(?<!un)install",
	hub: "(?<!git)hub",
	session: "(?<!conver)session",
	port: "(?<![a-z])port",
	mac: "(?<![a-z])mac(?!h)",
	log: "(?<![a-z]|change )log(?!s? ?in|s? ?out|ged)",
});
/** An English word with an end that changes, "updates", finds it with the others too: "updating". But "theme" not "them". */
function inflected(word: string) {
	const [, stem, end = ""] = /^([a-z]{4,}?)(ies|ing|ed|es|e|s|y)$/i.exec(word) ?? [];
	return (
		stem && `${stem.replace(/([dgmnpt])\1$/i, "$1$1?")}(?:ies|ing|ed|es|e|s|y)${/^(?:ing|ed|s)$/i.test(end) ? "?" : ""}`
	);
}
const literal = (text: string) =>
	alone.get(hiragana(text)) ??
	inflected(text) ??
	text
		.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
		.replace(joints, "\\s?")
		.replace(/[ぁ-ゖァ-ヶ]/g, (kana) => {
			const same = hiragana(kana);
			return `[${same}${String.fromCharCode(same.charCodeAt(0) + 0x60)}]`;
		});
const others = byKana(also);
/** A word, or one that means the same. */
const either = (word: string) => [word, ...(others.get(hiragana(word.toLowerCase())) ?? [])].map(literal).join("|");
/** What finds a word, or one that means the same. */
export const finder = (word: string) => RegExp(either(word), "gi");

/** The words of what is typed, cut where the browser says that one ends, without the kana that a verb changes. */
function cut(typed: string) {
	if (!("Segmenter" in Intl)) return [];
	const segmenter = new Intl.Segmenter("ja", { granularity: "word" });
	const segments = (text: string) =>
		[...segmenter.segment(text)].filter(({ isWordLike }) => isWordLike).map(({ segment }) => segment);
	// It cuts アンインストール in two, of which the second means the opposite.
	const words = typed.split(/(アンインストール)/).flatMap((text, i) => (i % 2 ? [text] : segments(text)));
	return [
		...new Set(
			words.map((word) => word.replace(/(?<=[一-龠])[ぁ-ん]+$/, "")).filter((word) => /[^ぁ-ん\d]/.test(word)),
		),
	];
}

export interface Found {
	part: Part;
	/** The text around the first word that is found, and which letters of it are found. */
	excerpt: { text: string; found: boolean }[];
	heading: { text: string; found: boolean }[];
}

/** The text in pieces, found and not. */
export function mark(text: string, words: string[]) {
	const all = RegExp(`(${words.map(either).join("|")})`, "gi");
	return text
		.split(all)
		.map((text, i) => ({ text, found: i % 2 === 1 }))
		.filter(({ text }) => text !== "");
}

function around(text: string, words: string[]) {
	const first = Math.min(...words.map((word) => text.search(finder(word))).filter((at) => at >= 0));
	// Latin letters are half as wide.
	const long = /[ぁ-んァ-ヶ]/.test(text) ? 90 : 160;
	if (!Number.isFinite(first)) return text.slice(0, long);
	// From the start of the sentence, when that is near.
	const sentence = /^.*(?:。|[.?!] )/s.exec(text.slice(0, first))?.[0].length ?? 0;
	const from = first - sentence < 40 ? sentence : first - 24;
	return `${from > 0 && from !== sentence ? "…" : ""}${text.slice(from, from + long).trim()}${from + long < text.length ? "…" : ""}`;
}

const features = /^(?:\/[a-z-]+)?\/(?:docs\/)?(?:automations|(?:published-)?plugins|screen|iphone)\//;
/** Whether a part is about one feature or one message, and comes after those about all of Gasho. */
const narrow = ({ href, heading }: Part) => features.test(href) || /^[「“]/.test(heading ?? "");

/** Every part that has the words, or at least so many of them, the best first: of all, one whose heading is what is typed. */
function rank(parts: Part[], words: string[], typed: string, least = words.length) {
	const finders = words.map(finder);
	const whole = RegExp(literal(typed), "i");
	return parts
		.map((part) => {
			let score = whole.test(part.heading ?? part.page) ? 24 : 0;
			let has = 0;
			let named = false;
			let asked = false;
			for (const finder of finders) {
				const inHeading = (part.heading ?? part.page).search(finder) >= 0;
				const inPage = part.page.search(finder) >= 0;
				const times = part.text.match(finder)?.length ?? 0;
				if (!inHeading && !inPage && times === 0) continue;
				has += 1;
				named ||= inPage;
				asked ||= inHeading;
				// How often the text says it is for those without it in the heading: the others stay in the order of the list.
				score += 4 + (inHeading ? 8 : Math.min(times, 3)) + (inPage ? 4 : 0);
			}
			if (narrow(part) && !named) score -= 2;
			// The beginning of a page is about all of it, and all the more when nothing but its title is typed.
			if (!part.heading) score += part.page.toLowerCase() === typed ? 2 : 1;
			// A question answers more than its heading asks.
			if (!asked && part.href.includes("/faq/#")) score += 3;
			return { part, words, score: has < least ? 0 : score };
		})
		.filter(({ score }) => score > 0)
		.sort((a, b) => b.score - a.score);
}

export function search(parts: Part[], typed: string, most = 8): Found[] {
	const all = typed
		.normalize("NFKC")
		.trim()
		.toLowerCase()
		.replaceAll("'", "’")
		.replace(/(?<=\d)\s+(?=[ぁ-んァ-ヶ一-龠])/g, "");
	const words = others.has(hiragana(all)) ? [all] : all.split(/\s+/).filter(Boolean);
	if (words.length === 0) return [];
	const ranked = rank(parts, words, all);
	const cuts = words.flatMap(cut);
	if (ranked.length < 5 && cuts.length > 0) {
		const near = rank(parts, cuts, all, Math.ceil(cuts.length * 0.6));
		// At least one of the words: one letter alone, as of 切る, is in too much.
		const long = cuts.filter((word) => word.length > 1);
		if (ranked.length + near.length === 0) near.push(...rank(parts, long, all, 1));
		ranked.push(...near.filter(({ part }) => ranked.every((found) => found.part !== part)));
	}
	return ranked.slice(0, most).map(({ part, words }) => ({
		part,
		heading: mark(part.heading ?? part.page, words),
		excerpt: mark(around(part.text, words), words),
	}));
}
