# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

faq-about = Answers to common questions about Gasho: supported systems, pricing, where your data goes, how to uninstall it, and more.
faq-not-here = If something isn’t working, see <a href="/docs/troubleshooting/">Troubleshooting</a>. For anything else, ask in the <a href="https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a">Q&amp;A on GitHub</a>.

faq-os-question = Which operating systems does it run on?
faq-os-answer = The app runs on Mac, Windows, and Linux. If you have a Mac or Linux machine, it’s all you need. On Windows, you also need a Mac or Linux machine to run the agents.
faq-os-not = It doesn’t run on Intel Macs or on Linux on ARM. We haven’t tested it on WSL.
faq-os-more = <a href="/docs/">How to set it up on one machine</a>

faq-agents-question = Which agents does it support?
faq-agents-answer = Claude Code, Codex, Antigravity, and Qwen Code. Automations and phone access work with Claude Code only.
faq-agents-without-claude = You can also use it with Codex alone, but conversation headings (short titles) aren’t added automatically.
faq-agents-more = <a href="/agents/">See how the agents differ</a>

faq-browser-question = Can I use it in a browser?
faq-browser-answer = Not anymore. The browser version has been discontinued, so please use the app.
faq-browser-more = <a href="/docs/hub-setup/#以前のブラウザー版を止める">See how to stop the old browser version (gasho-web)</a>

faq-phone-question = Can I use it from my phone?
faq-phone-answer = Yes, you can continue Claude Code sessions in the Claude app on your phone. This needs a paid Claude plan. Gasho’s own iOS app is still a prototype.
faq-phone-more = <a href="/docs/iphone/">How to continue on your phone</a>

faq-language-question = Is it available in English?
faq-language-answer = Not yet. The app’s screens are in Japanese for now. You can write your prompts in any language.

faq-canary-question = What is Gasho Canary?
faq-canary-answer = { $editionAnswer } It also has features that are still being tested (Beta). { $editionLater }

faq-free-question = Is it free?
faq-free-answer = Yes, every feature is free. You don’t need a quote or a contract to use it at work. You pay for your agents’ plans or API usage separately.
faq-free-tokens = It adds a little to your agents’ usage: instructions that tell them to show steps and charts, and conversation headings written by Claude’s Haiku model.
faq-free-more = <a href="/pricing/">See pricing</a> · <a href="/docs/usage/#会話の表示">How to get headings without Haiku</a>

faq-team-question = Can a team share one Gasho server?
faq-team-answer = Yes, but you can’t set permissions for each person. Everyone who is registered can read the conversations of every session, and run shell commands. Pushes are made with the GitHub account on the machine that runs the agents.
faq-team-more = <a href="/docs/hub-setup/#アプリとマシンを登録する">What a registered device can do</a>

faq-privacy-question = Are my code and conversations sent to Gasho’s developers?
faq-privacy-answer = No. The only requests they receive are update checks and downloads. Your login details stay on the machine that runs the agents.
faq-privacy-agents = Conversations go to the AI service you use. Conversations with Codex and other agents also go to Anthropic, where Claude writes their headings.
faq-privacy-more = <a href="/how-it-works/#services">See everything that is sent, and how to turn it off</a>

faq-push-question = Can it push or delete something without asking me?
faq-push-answer = Yes, depending on your settings. In Claude Code’s auto mode, file changes in the working folder and ordinary pushes run without asking you. It blocks force pushes, and the permanent deletion of files that existed before the session, unless you ask for them. Antigravity asks only before it writes outside the working folder, and Qwen Code with its default settings doesn’t ask.
faq-push-more = <a href="/automations/#ask">How to make it ask before pushing</a>

faq-existing-question = Can I keep my Claude Code settings and conversations?
faq-existing-answer = Yes. Your settings, skills, and MCP servers work as they are, and you can continue conversations from the same machine. Options you add in the terminal and variables you <code>export</code> don’t carry over. If a conversation is open in a terminal, end it there before you open it in Gasho.
faq-existing-more = <a href="/docs/terminal/#ターミナルの会話を引き継ぐ">How to continue a conversation from the terminal</a>

faq-install-question = What does installing it change, and what is left if I stop using it?
faq-install-answer = It adds programs to your home folder. Your repositories, worktrees, and conversations stay if you stop using it. The programs start when you log in. Entries may be added to the settings files of your shell, Claude Code, and Antigravity.
faq-install-more = <a href="/docs/uninstall/">What is added where, and how to uninstall it</a>
