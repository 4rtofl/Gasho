// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

/**
 * The plugin that the pages make: buttons, below a conversation, for the requests one sends over and over. It has been built
 * and checked against the types of @4rtofl/gasho-plugin-sdk 1.42.0. After a change, that has to be done again.
 */
export const requests = ["テストを実行して", "変更点を説明して"];
export const another = "コミットして";

export const manifest = `{
  "id": "requests",
  "name": "いつもの指示",
  "version": "0.1.0",
  "description": "よく使う指示のボタンを会話の下に表示する",
  "genre": "workflow",
  "api": "1.2",
  "permissions": ["session.input"],
  "web": { "js": "web.js" }
}`;

const list = (texts: string[]) => `const requests = [${texts.map((text) => `"${text}"`).join(", ")}];`;
export const changed = `const requests = [
${[...requests, another].map((text) => `  "${text}",`).join("\n")}
];`;

export const source = `import {
  type ConversationEndProps,
  definePlugin,
  PANEL_BUTTON,
  useSendInput,
} from "@gasho/plugin-sdk";

${list(requests)}

function Requests({ machine, session }: ConversationEndProps) {
  const send = useSendInput();
  const to = { machine: machine.id, sessionId: session.sessionId };
  return (
    <div style={{ display: "flex", gap: 8 }}>
      {requests.map((text) => (
        <button
          key={text}
          className={PANEL_BUTTON}
          onClick={() => send({ ...to, text })}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

export default definePlugin({
  conversationEnd: [
    {
      id: "buttons",
      when: ({ session }) => session.status === "idle",
      component: Requests,
    },
  ],
});`;

/** Lets npm read GitHub Packages: with a token for this only, or with the one of the GitHub CLI. */
export const token = `npm config set @4rtofl:registry https://npm.pkg.github.com
npm config set //npm.pkg.github.com/:_authToken "<トークン>"`;
export const borrowed = `gh auth refresh -s read:packages
npm config set @4rtofl:registry https://npm.pkg.github.com
npm config set //npm.pkg.github.com/:_authToken "$(gh auth token)"`;
export const prepare = `mkdir -p requests/src/web && cd requests
npm init -y
npm install -D "@gasho/plugin-sdk@npm:@4rtofl/gasho-plugin-sdk@^1"`;
export const build = "npx gasho-plugin build";
export const link = "gasho-hub plugin add --link dist";

/** The same, asked of an agent. Claude Code has made a plugin that builds from these words alone. */
export const wish = `Gasho のプラグインを、このフォルダーに作ってください。

作るもの：よく使う指示のボタンを会話の下に表示する。押すと、開いているセッションに指示を送る。エージェントの作業中は表示しない。
ボタンにする指示：「${requests.join("」「")}」「${another}」

最初に読む資料：
- node_modules/@gasho/plugin-sdk/lib/index.d.ts （画面に追加できる場所と、使える関数の型定義）
- https://gasho.app/docs/plugins/ （作り方と、gasho-plugin.json の書き方）
- https://github.com/4rtofl/Gasho.Plugins/tree/main/ok （似た機能を持つプラグインのコード）

gasho-plugin.json の api には、使った場所と関数に必要なバージョンのうち、最も新しいものを書いてください。permissions には、使う権限だけを書いてください。
npx gasho-plugin build が成功したら、gasho-hub plugin add --link dist でインストールしてください。`;
