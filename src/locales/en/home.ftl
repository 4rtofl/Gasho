# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

home-title = Gasho — The next-gen ADE you make your own
home-about = Gasho is a desktop app for running AI agents such as Claude Code and Codex in parallel. Choose the machines they run on, the automations, and the layout of the screens to fit how you develop. It’s free, open source software for macOS, Windows, and Linux.
home-heading = The next-gen ADE<br>you make your own
home-says = Run AI agents such as Claude Code and Codex <span class="phrase">in parallel, in one app.</span>
home-download = <span data-for="default">Download</span><span data-for="macos">Download for macOS</span><span data-for="windows">Download for Windows</span><span data-for="linux">Download for Linux</span>
home-free = Free, open source software.{ " " }
home-free-default = For macOS, Windows, and Linux.
home-free-macos = Also for Windows and Linux.
home-free-windows = You need a Mac or Linux machine to run the agents.
home-free-linux = Also for macOS and Windows.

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
home-triggers-says = Claude&nbsp;Code can start work on a review request, a CI failure, or a schedule.
home-triggers-link = See all triggers
home-day = A day of automations. At 9:00 one sums up the PRs, when CI fails one fixes it, and when a review is requested one sums up the diff
home-day-morning = 9:00 every morning
home-day-morning-asked = <span>“Every morning at 9,</span> <span>sum up the open PRs”</span>
home-day-morning-result = Summed up the 4 open PRs
home-day-ci = CI failure
home-day-ci-asked = <span>“When CI fails,</span> <span>find the cause and fix it”</span>
home-day-ci-result = Fixed the cause of the failed test and pushed
home-day-review = Review request
home-day-review-asked = <span>“When my review is requested,</span> <span>read the diff and sum it up”</span>
home-day-review-result = Read the diff and found one thing to check

home-agents = Use the right agent for each task
home-agents-says = When you get close to a Claude&nbsp;Code usage limit, you can switch to another account in the middle of a conversation.
home-agents-link = See how the agents differ
home-agents-pick = Choose an agent
home-agents-switch = Switch accounts
home-agents-pick-picture = The screen that starts a new session, with a choice of agents: { $agents }
home-agents-switch-picture = Switching accounts in the middle of a conversation. From { $from }, which has used { $before }% of its 5-hour limit, to { $to }, at { $after }%, and the same conversation goes on
home-agents-limit = 5-hour limit
home-agents-work = Work
home-agents-own = Personal

home-plugins = Add plugins
home-plugins-link = See all plugins
home-plugins-says = For now, { $inApp } of them work in the app, and all { $all } in the browser.
home-plugins-some = For now, { $inApp } of them work in the app, and all { $all } in <a href="/faq/#browser">Gasho in the browser</a>.
home-plugins-all = There are { $all } in the catalog.
home-plugins-away = For now, it works only in <a href="/faq/#browser">Gasho in the browser</a>.
home-browser-only = Browser only
home-plugins-switch = { $short }: { $does } ({ $name })
home-plugins-meaning = Word meanings
home-plugins-meaning-does = Shows the meaning of a word you select in a reply
home-plugins-theme = Color theme
home-plugins-theme-does = Changes the whole screen to the ayu colors
home-plugins-pulls = Issues and PRs
home-plugins-pulls-does = Shows issues and PRs in a tab
home-plugins-picture = A session in Gasho, with frames around the parts that the installed plugins add
home-plugins-answer = Fixed the login error and opened PR&nbsp;#42
home-plugins-cause = With a wrong password, LoginForm read { $word } and crashed.
home-plugins-word = The state of having no value assigned yet.
home-plugins-fix-shows = Shows the error below the field
home-plugins-fix-tests = Added 2 tests
home-plugins-suggests-ci = How did CI go?
home-plugins-suggests-merge = Merge the PR

home-board = Change the board columns
home-board-says = Send a prompt, and Claude rewrites the rules that put each worktree and PR in a column.
home-board-link = See the plugin
home-board-choices = Prompts for Claude
home-board-failed-ask = Put PRs with failed CI in “Your turn”
home-board-failed-answer = PRs with failed CI now go in “Your turn”
home-board-failed-why = CI failed
home-board-draft-ask = Put draft PRs in “Your turn”, too
home-board-draft-answer = Draft PRs now go in “Your turn”, too
home-board-to = Moved to { $column }
home-board-moved = { $count ->
    [one] { $count } card has moved to another column.
   *[other] { $count } cards have moved to other columns.
}
home-board-turn = Turn { $count } · You
home-board-next-turn = Next · You
home-board-rewrites = Rewriting the rules for the columns.
home-board-no-pull = No PR yet
home-board-agent-works = Claude is working
home-board-ci-runs = CI is running
home-board-waits = PR waiting for review
home-board-from = ← { $column }
home-board-form = Fix the wording of the form
home-board-steps = Add pictures to the steps
home-board-no-worktree = No worktree

home-machines = Choose the machines agents run on
home-machines-says = On another machine, work goes on after you close your own computer.
home-machines-link = See how to choose your machines
home-machines-open = Open on the MacBook
home-machines-close = Close the MacBook
home-machines-reopen = Open on Windows
home-machines-picture = { $sessions } sessions on { $machines } reach the list in the app through your own Gasho server. Work goes on while your MacBook is closed, and when you open the app on Windows at work, the finished reply is there to read
home-machines-meanwhile = Work goes on while it’s closed
home-machines-closed-at = closed at { $time }
home-machines-opened-at = opened at { $time }
home-machines-ask = Finish the sign-up page and open a PR
home-machines-step-fields = Lay out the fields
home-machines-step-sending = Implement submitting
home-machines-step-pull = Open a PR
home-machines-answer = Finished the sign-up page and opened PR&nbsp;#46
home-machines-answer-more = If the email address is already registered, it suggests logging in.

home-server = Choose the server location
home-server-says = The Gasho server runs on a Mac at home, or on a Linux VPS.
home-server-link = See where data goes
home-server-sends = Send a prompt
home-server-gets = Get a reply
home-server-picture = Prompts and replies travel between an AI service, such as Claude, and the app, through the Gasho server and the agents, all on your own machines. Gasho’s developers receive only the requests to check for updates and to download
home-server-own = Your own machines
home-server-app = App
home-server-hub = Gasho server
home-server-hub-where = Mac at home, or a VPS
home-server-agents = Agents
home-server-service = AI service
home-server-what = Prompts and replies
home-server-maker = Gasho’s developers
home-server-maker-gets = <span class="phrase">Update checks and</span> <span class="phrase">downloads only</span>
