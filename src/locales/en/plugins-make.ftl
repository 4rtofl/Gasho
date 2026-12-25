# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

plugins-make-title = Make a plugin
plugins-make-about = Make a plugin that adds buttons below the conversation for the prompts you send often, step by step from the code to the installation. It takes 2 files and { $lines } lines of code. There is also a prompt to have Claude make it.
plugins-make-lead = In { $lines } lines of code, make a plugin that adds buttons below the conversation for the prompts you send often.
plugins-make-needs = Do this on the machine where <a href="/docs/hub-setup/">you installed the Gasho server</a>. You need Node.js 24 or later and a GitHub account.
plugins-make-by-hand = Make it yourself
plugins-make-ask = Have Claude make it

plugins-make-film = On the left, the code of the plugin is written and built, and after one command, two buttons with prompts appear below the conversation in Gasho on the right. Clicking a button sends its prompt. After one more is added to the code and saved, there are three buttons
plugins-make-film-write = List your usual prompts in an array
plugins-make-film-install = Build it, and install it in Gasho
plugins-make-film-save = It updates as soon as you save

plugins-make-sdk = Install the SDK
plugins-make-sdk-token = You need a GitHub token to download the SDK. Create a <a href="https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry" target="_blank" rel="noopener">personal access token (classic)</a> with only the <code>read:packages</code> scope, put it in place of <code>&lt;token&gt;</code>, and run this.
plugins-make-sdk-saved = The token is saved in <code>~/.npmrc</code>, and replaces any GitHub Packages token already there. <a href="/docs/plugins/#1-sdk-をインストールする">See how to use your GitHub CLI token, and how to fix errors</a>
plugins-make-sdk-folder = Make a folder, and install the SDK.
plugins-make-manifest = Set its name and permissions
plugins-make-manifest-permission = The buttons send prompts, so add <code>session.input</code> to <code>permissions</code>. <a href="/docs/plugins/#2-gasho-pluginjson-を作成する">See what the other fields mean</a>
plugins-make-button = Write the code for the buttons
plugins-make-button-when = The component you pass to <code>conversationEnd</code> is shown at the bottom of the conversation. With <code>when</code>, it’s shown only while the agent is idle.
plugins-make-install = Build it, and install it in Gasho
plugins-make-install-done = It’s done when you see <code>built</code> and <code>linked</code>.
plugins-make-install-see = Open a session in Gasho, and the buttons are below the conversation. They aren’t shown while the agent is working or waiting for you.
plugins-make-install-see-in-browser = Open <code>http://127.0.0.1:{ $webPort }</code> in the browser and choose a session, and the buttons are below the conversation. If it asks for a registration code, <a href="/docs/hub-setup/#アプリとマシンを登録する">get one and enter it</a>. The buttons aren’t shown while the agent is working or waiting for you. They don’t show in the app yet.
plugins-make-more = Add another button
plugins-make-more-watch = Leave this command running, and the plugin is built every time you save.
plugins-make-more-save = Add one prompt and save, and the open screen has three buttons.
plugins-make-after = To uninstall it, run <code>gasho-hub plugin remove requests</code>.
plugins-make-next = Make a plugin that also uses files and commands on the machine

plugins-make-screen = { $count ->
    [one] { $count } button below the conversation in Gasho
   *[other] { $count } buttons below the conversation in Gasho
}
plugins-make-screen-none = The buttons will appear here
plugins-make-screen-two = After step 4
plugins-make-screen-three = After step 5

plugins-make-ask-says = Start a Claude Code session in the folder from step 1, change the prompt below to fit what you want to make, and send it.
plugins-make-ask-code = See the code of the published plugins

plugins-make-plugin = Usual prompts
plugins-make-plugin-does = Buttons for the prompts you send often
plugins-make-request-test = Run the tests
plugins-make-request-changes = Explain the changes
plugins-make-request-commit = Commit it
plugins-make-token = token

plugins-make-wish = Make a Gasho plugin in this folder.
plugins-make-wish-does = What to make: buttons below the conversation for the prompts I send often. Clicking one sends its prompt to the open session. Don’t show them while the agent is working.
plugins-make-wish-buttons = Prompts for the buttons: “{ $first }”, “{ $second }”, “{ $third }”
plugins-make-wish-read = Read these first:
plugins-make-wish-read-types = node_modules/@gasho/plugin-sdk/lib/index.d.ts (the types of the places on the screen you can add to, and of the functions you can call)
plugins-make-wish-read-docs = https://gasho.app/docs/plugins/ (how to make a plugin, and how to write gasho-plugin.json)
plugins-make-wish-read-code = https://github.com/4rtofl/Gasho.Plugins/tree/main/ok (the code of a plugin that does something similar)
plugins-make-wish-manifest = In gasho-plugin.json, set api to the newest version required by the places and functions you use. In permissions, write only the ones it uses.
plugins-make-wish-install = When npx gasho-plugin build succeeds, install it with gasho-hub plugin add --link dist.

plugins-make-birthday-says = Dates in the future can no longer be registered.
plugins-make-done = Done { $time } · { $count } min
plugins-make-testing = Running the tests.
plugins-make-tested = All 148 tests passed
plugins-make-tested-says = One of them is new: it checks that a date in the future is rejected.
