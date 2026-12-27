# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

plugins-make-title = Make a plugin
plugins-make-about = Make a plugin that adds buttons below the conversation for the prompts you send often, step by step from the Rust code to the installation. It takes 3 files and { $lines } lines of code. There is also a prompt to have Claude make it.
plugins-make-lead = In { $lines } lines of Rust, make a plugin that adds buttons below the conversation for the prompts you send often.
plugins-make-needs = Do this on the machine where <a href="/docs/hub-setup/">you installed the Gasho server</a>. You need <a href="https://rust-lang.org/tools/install/">Rust</a> { $rust } or later.
plugins-make-by-hand = Make it yourself
plugins-make-ask = Have Claude make it

plugins-make-film = On the left, the code of the plugin is written, built, and installed, and two buttons with prompts appear below the conversation in Gasho on the right. Clicking a button sends its prompt. After one more is added to the code and it’s built again, there are three buttons
plugins-make-film-write = Put your usual prompts in the code
plugins-make-film-install = Build it, and install it in Gasho
plugins-make-film-again = Build it again, and it updates right away

plugins-make-sdk = Make a folder, and add the SDK
plugins-make-sdk-folder = Set up Rust to build WebAssembly, the format of the plugins, and make a folder.
plugins-make-sdk-add = Replace what’s in <code>Cargo.toml</code> with this. The SDK is downloaded when you build for the first time.
plugins-make-manifest = Set its name and permissions
plugins-make-manifest-permission = Create this in the same folder as <code>Cargo.toml</code>. The buttons send prompts, so add <code>session.input</code> to <code>permissions</code>. <a href="/docs/plugins/#2-gasho-pluginjson-を作成する">See what the other fields mean</a>
plugins-make-button = Write the code for the buttons
plugins-make-button-when = Replace what’s in <code>src/lib.rs</code> with this. <code>render</code> makes the buttons at the bottom of the conversation, and when you click one, <code>handle</code> sends its prompt.
plugins-make-install = Build it, and install it in Gasho
plugins-make-install-done = It’s done when you see <code>linked</code>. The first time takes longer, because the SDK is built too.
plugins-make-more = Add another button
plugins-make-more-line = Add one line with a prompt to <code>REQUESTS</code>.
plugins-make-more-again = Build it and copy it again, and the open screen has three buttons.
plugins-make-after = To uninstall it, run <code>gasho-hub plugin remove requests</code>.
plugins-make-next = See the other places you can add to, and what a plugin can use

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

plugins-make-wish = Make a Gasho plugin in this folder.
plugins-make-wish-does = What to make: buttons below the conversation for the prompts I send often. Clicking one sends its prompt to the open session.
plugins-make-wish-buttons = Prompts for the buttons: “{ $first }”, “{ $second }”, “{ $third }”
plugins-make-wish-read = Read these first:
plugins-make-wish-read-docs = https://gasho.app/en/docs/plugins.md (the finished code of a small plugin, and the steps to install it)
plugins-make-wish-read-guide = https://github.com/4rtofl/Gasho.Plugins/blob/main/docs/development.md (its section on Rust: the functions of the SDK, the parts of a screen, and the places to show them)
plugins-make-wish-read-parts = https://github.com/4rtofl/Gasho.Plugins/tree/main/sdk/gallery (a sample that uses every part)
plugins-make-wish-read-code = https://github.com/4rtofl/Gasho.Plugins/tree/main/session-list-rewind (the short code of a published plugin)
plugins-make-wish-manifest = In the permissions of gasho-plugin.json, write only the ones it uses.
plugins-make-wish-install = When it builds, copy gasho-plugin.json and daemon.wasm to dist/, and install it with gasho-hub plugin add --link dist.

plugins-make-birthday-says = Dates in the future can no longer be registered.
plugins-make-done = Done { $time } · { $count } min
plugins-make-testing = Running the tests.
plugins-make-tested = All 148 tests passed
plugins-make-tested-says = One of them is new: it checks that a date in the future is rejected.
