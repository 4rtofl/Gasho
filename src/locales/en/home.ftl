# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

home-title = Gasho — A next-gen ADE you can make your own
home-about = Gasho is a desktop app for running AI agents such as Claude Code and Codex in parallel. Choose the machines they run on, the automations, and the layout of the screens to fit how you develop. It’s free, open source software for macOS, Windows, and Linux.
home-heading = A next-gen ADE you can make your own
home-says = Run AI agents such as Claude Code and Codex in parallel, <span class="phrase">in one agentic development environment.</span>
home-download = <span data-for="default">Download</span><span data-for="macos">Download for macOS</span><span data-for="windows">Download for Windows</span><span data-for="linux">Download for Linux</span>
home-free = Free, open source software.{ " " }
home-free-default = The app runs on Mac, Windows, and Linux. Agents need Mac or Linux.
home-free-macos = The app also runs on Windows, but agents need Mac or Linux.
home-free-windows = You need a Mac or Linux machine to run the agents.
home-free-linux = The app also runs on Windows, but agents need Mac or Linux.

home-dial = What you can customize
home-dial-server = Server location
home-dial-machines = Machines
home-dial-board = Board columns
home-dial-plugins = Plugins
home-dial-agents = Agents
home-dial-triggers = Triggers

home-introduction = The home screen of Gasho. Three machines have 10 sessions: 5 are working, and 1 is waiting for you. That one, “Sign-up page”, is at the top of the list
home-introduction-later = Changes were requested in the review of PR #42

home-triggers = Choose what triggers an automation
home-triggers-says = A review request, a CI failure, or a schedule can start Claude&nbsp;Code.
home-triggers-link = See all triggers
home-day = Three examples of automations. At 9:00 every morning one sums up the PRs, when CI fails one fixes it, and when a review is requested one reads the diff
home-day-morning = 9:00 every morning
home-day-morning-result = Summed up the 4 open PRs
home-day-ci = CI failed
home-day-ci-result = Fixed the cause of the failed test and pushed
home-day-review = Review requested
home-day-review-result = Read the diff and found one thing to check

home-agents = Choose your agents and accounts
home-agents-says = Near a Claude&nbsp;Code usage limit? Switch accounts, and continue the same conversation.
home-agents-link = See how the agents differ
home-agents-pick = Choose an agent
home-agents-switch = Switch accounts
home-agents-pick-picture = The screen that starts a new session, with a choice of agents: { $agents }
home-agents-switch-picture = Switching accounts, from { $from }, which has used { $before }% of its 5-hour limit, to { $to }, at { $after }%, and continuing the same conversation
home-agents-limit = 5-hour limit
home-agents-work = Work
home-agents-own = Personal

home-plugins = Add plugins
home-plugins-link = See all plugins
home-plugins-some = { $inApp } of the { $all } plugins in the catalog are available now.
home-plugins-all = There are { $all } in the catalog.
home-plugins-switch = { $short }: { $does } ({ $name })
home-plugins-meaning = Word meanings
home-plugins-meaning-does = Shows the meaning of a word you select in a reply
home-plugins-chat = Chat
home-plugins-chat-does = Chats with AI without choosing a folder
home-plugins-sessions = Session list
home-plugins-sessions-does = Lists your sessions in the sidebar
home-plugins-picture = A session in Gasho, with frames around the parts that the installed plugins add
home-plugins-answer = Fixed the login error and opened PR&nbsp;#42
home-plugins-cause = With a wrong password, LoginForm read { $word } and crashed.
home-plugins-word = No value has been assigned yet.
home-plugins-fix-shows = Now shows an error
home-plugins-fix-tests = Added 2 tests

home-board = Change the board columns
home-board-not-yet = The board of worktrees and PRs isn’t available yet. Once it is, you can ask Claude to change its columns.
home-board-says = Send a prompt, and Claude rewrites the rules that put each worktree and PR in a column.
home-board-link = See the plugin
home-board-asks = Send a prompt
home-board-rewrites = The rules change
home-board-moves = The card moves
home-board-picture = Told where to put PRs with failed CI, Claude rewrites the rules, and the card moves from “{ $from }” to “{ $to }”
home-board-failed-ask = Put PRs with failed CI in “Your turn”
home-board-rewritten = Rewrote the rules
home-board-failed-why = CI failed
home-board-waits = Awaiting review

home-machines = Choose the machines agents run on
home-machines-says = On another machine, work continues after you close your computer.
home-machines-link = See how to choose your machines
home-machines-open = Open on the MacBook
home-machines-close = Close the MacBook
home-machines-reopen = Open on Windows
home-machines-picture = { $sessions } sessions on { $machines } reach the list in the app through your own Gasho server. Work continues while your MacBook is closed, and when you open the app on Windows at work, the finished reply is there to read
home-machines-meanwhile = Work continues while it’s closed
home-machines-closed-at = closed at { $time }
home-machines-opened-at = opened at { $time }
home-machines-ask = Finish the sign-up page and open a PR
home-machines-step-fields = Lay out the fields
home-machines-step-sending = Implement submitting
home-machines-step-pull = Open a PR
home-machines-answer = Finished the sign-up page and opened PR&nbsp;#46
home-machines-answer-more = If the email address is already registered, it suggests logging in.

home-server = Choose where the server runs
home-server-says = The server that connects your app and agents can run on a Mac at home or on a VPS.
home-server-link = See where data goes
home-server-at-home = On a Mac at home
home-server-on-vps = On a VPS
home-server-picture = The two places for the Gasho server: a Mac at home, or a VPS. The agents, the Gasho server, and the app all run on your own machines. Gasho’s developers receive only update checks and download requests, never prompts or replies
home-server-own = Your own machines
home-server-app = App
home-server-hub = Gasho server
home-server-agents = Agents
home-server-maker = Gasho’s developers
home-server-maker-gets = Receive no prompts or replies
