// SPDX-FileCopyrightText: 2026 4rtofl
//
// SPDX-License-Identifier: MPL-2.0

import { text } from "../../../texts.ts";

/**
 * The plugin that the pages make: buttons, below a conversation, for the requests one sends over and over. It has been built
 * and checked against the types of @4rtofl/gasho-plugin-sdk 1.42.0. After a change, that has to be done again.
 */
export const requests = () => [text("plugins-make-request-test"), text("plugins-make-request-changes")];
export const another = () => text("plugins-make-request-commit");

export const name = () => text("plugins-make-plugin");
export const manifest = () => `{
  "id": "requests",
  "name": ${JSON.stringify(name())},
  "version": "0.1.0",
  "description": ${JSON.stringify(text("plugins-make-plugin-does"))},
  "genre": "workflow",
  "api": "1.2",
  "permissions": ["session.input"],
  "web": { "js": "web.js" }
}`;

const list = (texts: string[]) => `const requests = [${texts.map((request) => `"${request}"`).join(", ")}];`;
export const changed = () => `const requests = [
${[...requests(), another()].map((request) => `  "${request}",`).join("\n")}
];`;

export const source = () => `import {
  type ConversationEndProps,
  definePlugin,
  PANEL_BUTTON,
  useSendInput,
} from "@gasho/plugin-sdk";

${list(requests())}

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

/** Lets npm read GitHub Packages. docs/plugins.md has the same with the token of the GitHub CLI. */
export const token = () => `npm config set @4rtofl:registry https://npm.pkg.github.com
npm config set //npm.pkg.github.com/:_authToken "<${text("plugins-make-token")}>"`;
export const prepare = `mkdir -p requests/src/web && cd requests
npm init -y
npm install -D "@gasho/plugin-sdk@npm:@4rtofl/gasho-plugin-sdk@^1"`;
export const build = "npx gasho-plugin build";
export const link = "gasho-hub plugin add --link dist";

const wished = () => {
	const [first = "", second = ""] = requests();
	return { first, second, third: another() };
};
/** The same, asked of an agent. Claude Code has made a plugin that builds from these words alone. */
export const wish = () => `${text("plugins-make-wish")}

${text("plugins-make-wish-does")}
${text("plugins-make-wish-buttons", wished())}

${text("plugins-make-wish-read")}
- ${text("plugins-make-wish-read-types")}
- ${text("plugins-make-wish-read-docs")}
- ${text("plugins-make-wish-read-code")}

${text("plugins-make-wish-manifest")}
${text("plugins-make-wish-install")}`;
