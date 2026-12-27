# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

docs-pages = Pages of the Docs
docs-group-begin = Get started
docs-group-use = How to use it
docs-group-manage = Setup and management
docs-group-develop = Internals and development
docs-parts = On this page
docs-parts-first = Read first
docs-previous = Previous page
docs-next = Next page
docs-footer = If you notice a mistake or something missing, let us know in an <a href="https://github.com/4rtofl/Gasho.Epic/issues/new/choose">issue</a>. Ask questions in the <a href="https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a">Q&amp;A</a>. <a href="{ $href }">This page in Markdown</a>
docs-picture = (There is a figure here: { $href })

docs-search = Search the Docs
docs-search-examples = accounts, notifications, Tailscale…
docs-search-none = Nothing found. Try other words, or see the <a href="/faq/">FAQ</a>.
docs-search-words = Words to search for
docs-search-close = Close
docs-search-list = Results
docs-search-found = { $count ->
    [one] { $count } result
   *[other] { $count } results
}
docs-search-found-none = Nothing found

docs-move-talk = Login error fix
docs-move-talk-answer = LoginForm read undefined, and that caused the crash. I made it show an error message instead, and the tests pass.
docs-move-talk-next = Add tests too, and open a PR
docs-move-talk-now = Running the new tests.
docs-move-talk-other = Login page check
docs-move-talk-older = List of error messages
docs-move-banner = 1 conversation is open outside Gasho
docs-move-banner-move = Move to Gasho
docs-move-banner-ended = Claude Code has quit in 1 conversation. You can reopen the conversation in Gasho from the past conversations to the left of the tabs.
docs-move-dialog = Move this worktree’s conversations to Gasho?
docs-move-dialog-ends = Quits Claude Code in the conversations below, which are open outside Gasho.
docs-move-dialog-stays = The conversations stay on mac-mini. You can reopen the ones you want in Gasho from the past conversations to the left of the tabs.
docs-move-dialog-end = Quit Claude Code
docs-move-past = Past conversations
docs-move-no-session = This worktree has no sessions.
docs-move-prompt = Turn 1 · You

docs-screen-memory = mac-mini memory
docs-screen-request = Add tests too, and open a PR
docs-screen-now = Running the new tests.

docs-answers-choose = Kind of request
docs-answers-says = Click a button to see what happens after it.
docs-answers-allow-says = It runs the command and keeps working.
docs-answers-always-says = It runs the command, and won’t ask again for commands that start with npm test.
docs-answers-deny-says = It stops working without running the command, and waits for your next prompt.
docs-answers-question = Question
docs-answers-error = Error
docs-answers-asks = Where should the error message be?
docs-answers-under = Below the field (recommended)
docs-answers-under-about = As the other input errors are shown.
docs-answers-over = At the top of the screen
docs-answers-over-about = It stays until the screen is closed.
docs-answers-count = <span data-count>0</span> of 1 answered
docs-answers-stop = Stop without answering
docs-answers-stop-says = It stops working without an answer, and waits for your next prompt.
docs-answers-send-says = It gets your answer and keeps working.
docs-answers-plan-asks = Claude has made a plan. Go ahead with it?
docs-answers-plan-name = Fix the login error
docs-answers-plan-first = Fix the cause of the crash
docs-answers-plan-second = Show an error message below the field
docs-answers-plan-third = Add tests for the same input
docs-answers-auto = Yes, in auto mode
docs-answers-auto-says = Claude Code switches to auto mode and starts working.
docs-answers-each = Yes, and approve each edit
docs-answers-each-says = It starts working, and asks you before every edit to a file.
docs-answers-change = Say what to change
docs-answers-change-says = A message box opens. Send what you want changed, and it makes a new plan.
docs-answers-end = Stop
docs-answers-end-says = It stops working, and waits for your next prompt.

docs-chart-request = Compare how long the tests take before and after the change
docs-chart-answer = The tests went from 3 min 21 sec to 1 min 5 sec
docs-chart-most = The login tests improved the most.
docs-chart-picture = A bar chart of the seconds that each group of tests takes, before and after the change
docs-chart-name = How long the tests take
docs-chart-unit = In seconds
docs-chart-login = Login
docs-chart-sign-up = Sign-up
docs-chart-search = Search
docs-chart-before = Before
docs-chart-after = After
docs-chart-source = Source:{ " " }
docs-chart-show = Show table
docs-chart-hide = Hide table
docs-chart-copy = Copy JSON
docs-chart-item = Item
docs-chart-seconds = { $count } sec

docs-messages = Search by error message
docs-messages-example = Example: This device isn’t registered.
docs-messages-none = No message matches. Choose what happens in the figure below, or report it with the message in an <a href="https://github.com/4rtofl/Gasho.Epic/issues/new/choose">issue</a>.
docs-messages-all = All messages and symptoms ({ $count })

docs-trouble-choose = What happens
docs-trouble-stops-here = (It stops here)
docs-trouble-cut-here = (The connection is cut after this)
docs-trouble-always-on = Always-on machine
docs-trouble-runs = Runs the agents
docs-trouble-same = Same machine as gasho-daemon
docs-trouble-shows = What you see
docs-trouble-do = What to do
docs-trouble-more = More ways to fix it
docs-trouble-doctor = Run on the machine with gasho-daemon
docs-trouble-app = The app can’t connect
docs-trouble-app-first = Open this URL in a browser on your computer
docs-trouble-app-run = http://<Gasho server>:{ $hubPort }/api/health
docs-trouble-app-ok = It can connect. Click “Reconnect” in the app
docs-trouble-app-forbidden = Allow the network of this computer
docs-trouble-app-none = It can’t connect
docs-trouble-app-none-so = Check the address and whether the server is running
docs-trouble-machine = A machine stays offline
docs-trouble-machine-unknown = ✗ Registration
docs-trouble-machine-unknown-so = Register it again with a new registration code
docs-trouble-machine-server = ✗ Gasho server
docs-trouble-machine-server-so = Check the address and the allowed networks
docs-trouble-machine-daemon = Start it with gasho-daemon service install
docs-trouble-session = A session doesn’t start
docs-trouble-session-claude = Install it and log in
docs-trouble-session-terminals = ! Terminal
docs-trouble-session-terminals-so = It can’t start. Follow the instructions after the →
docs-trouble-session-none = No ✗ and no !
docs-trouble-session-none-so = Start it again, and use the field above to search for the message
docs-trouble-notice = Requests or notifications don’t arrive
docs-trouble-notice-hooks = Run gasho-daemon hooks install
docs-trouble-notice-again = Set it up again with the same command
docs-trouble-notice-settings = Check “Notifications” in the settings of the app
docs-trouble-update = It can’t be updated
docs-trouble-update-first = See why on the “Devices” screen of the app
docs-trouble-update-run = Couldn’t update to … (…). Nothing was changed.
docs-trouble-update-left = still waiting to be sent
docs-trouble-update-left-so = Update again once the prompts are sent
docs-trouble-update-unread = Couldn’t read
docs-trouble-update-unread-so = Check the network of the machine
docs-trouble-update-back = went back automatically
docs-trouble-update-back-so = The earlier version is running. Check the log
