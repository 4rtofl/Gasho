# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

app-home = Home
app-terminals = Devices
app-plugins = Plugins
app-settings = Settings
app-account = Account
app-files = Files
app-shell = Shell
app-list = List
app-copy = Copy
app-close = Close
app-cancel = Cancel
app-send = Send
app-brief = Brief
app-working = Working
app-waiting = Waiting for you
app-idle = Idle
app-running = Running
app-done = Done
app-starting = Starting…
app-happening = Right now
app-sent = Prompts sent
app-past-day = Last 24 hours
app-default = Default
app-confirm = Question
app-permission = Permission request
app-allow = Allow
app-deny = Deny
app-permission-input = Input
app-question = Question from Claude
app-question-other = Other (answer in your own words)
app-plan = Plan approval
app-screen-permission = Screen permission
app-answer = Answer
app-continue = Send a follow-up prompt
app-interrupt = Send a prompt while it works
app-no-talk = No messages yet
app-open-session = Open session
app-new-session = New session
app-switch-account = Switch account
app-switch = Switch
app-just-now = just now
app-minutes-ago = { $count } min ago
app-hours-ago = { $count ->
    [one] { $count } hour ago
   *[other] { $count } hours ago
}
app-yesterday = yesterday
app-prompt = Turn { $count } · You · { $time }
app-board = Kanban
app-board-mine = Your turn
app-board-agent = Agent working
app-board-github = Waiting for GitHub
app-board-review = In review
app-board-repositories = Repositories to show
app-board-make = Make a plugin
app-board-refresh = Check again now
app-board-why-no-pull = No PR yet
app-board-why-working = Claude is working
app-board-why-asks = Claude is waiting for an answer
app-board-why-ci = CI is running
app-board-why-ci-failed = CI failed
app-board-why-review = PR awaiting review
app-board-why-merged = Merged
app-board-count = { $repositories ->
    [one] { $repositories } repo
   *[other] { $repositories } repos
} · { $cards ->
    [one] { $cards } card
   *[other] { $cards } cards
}
app-board-updated = Updated at { $time }
app-board-menu-implement = Implement the issue
app-board-menu-open = Open { $session }
app-board-menu-block = Mark as Blocked

app-meeting-new = New meeting
app-meeting-before = Earlier
app-meeting-topic = Topic
app-meeting-topic-hint = Write what you want to discuss, or a decision you’re unsure about…
app-meeting-repository = Repository (optional)
app-meeting-repository-none = None
app-meeting-repository-hint = If you pick one, the AIs read its code before they talk. { $sent }
app-meeting-repository-sent = Excerpts of the code go to the AI companies ({ $companies }).
app-meeting-minutes-limit = Time limit (min)
app-meeting-turns-limit = Message limit (all AIs together)
app-meeting-members = AIs taking part ({ $count } of { $most })
app-meeting-add = Add an AI
app-meeting-lead-by = Who runs it (router and minutes)
app-meeting-router = Router
app-meeting-writer = Minutes
app-meeting-start = Start the meeting
app-meeting-round = First round
app-meeting-early = Early
app-meeting-mid = Middle
app-meeting-late = Late
app-meeting-closing = Last round
app-meeting-minuting = Writing the minutes…
app-meeting-over = Ended
app-meeting-left = { $phase } · { $time } left
app-meeting-spoken = { $count } of { $most } messages
app-meeting-pause = Pause
app-meeting-resume = Resume
app-meeting-wrap = Wrap up
app-meeting-wrap-sure = End the discussion and wrap up?
app-meeting-wrap-go = Wrap up
app-meeting-hand = Raise hand
app-meeting-hand-up = Hand raised
app-meeting-stops = { $what } (the meeting and the timer pause after the current message…)
app-meeting-held = Paused, because you’re typing. Send your message or clear the box to resume.
app-meeting-types = Typing…
app-meeting-you = You
app-meeting-aside = Aside: { $thought }
app-meeting-sums-up = Summary
app-meeting-last-round = Wrapping up (last round).
app-meeting-minutes = Minutes
app-meeting-writing = Writing the minutes…
app-meeting-copy = Copy Markdown

app-code = Registration code
app-register = Register
app-setup-start = Get started
app-setup-quick = Quick setup
app-setup-servers = Server setup
app-setup-have-server = Already have a Gasho server?
app-setup-add = Add a machine
app-setup-next = Next
app-setup-install = Install
app-setup-open = Open Gasho
app-add-repository = Add repository
app-clone = Clone from GitHub…
app-trust = Trust and start
app-browse = Browse
app-put-in = Install
app-chat = Chat with Claude
app-orchestration = Orchestration
app-theme-light = Light

app-online = Connected
app-done-in = Done { $time } · { $minutes } min
app-working-since = Working · since { $time }
app-errors = { $count ->
    [one] { $count } error
   *[other] { $count } errors
}
app-steps = Steps
app-steps-done = { $done } of { $all } done
app-steps-tools = { $count ->
    [one] { $count } tool call
   *[other] { $count } tool calls
}
app-steps-tool = Tool call { $count } · { $tool }
app-steps-beside = Steps
app-steps-waits = Waiting for
app-steps-then = After that
app-agent-placeholder = Write a prompt for the agent…

app-launcher = Start a new session
app-launcher-agent = Agent
app-launcher-folder = Folder
app-launcher-launch = Start

app-reaction-new = New Reaction
app-reaction-log = History
app-reaction-draft = Draft
app-reaction-on = Active
app-reaction-about = Decide in this conversation what it does and when. For example, write “When a PR gets a review, address the comments in its worktree”.
app-reaction-placeholder = Write what it should do, and when
app-reaction-ran = Turn { $count } · { $name } ran · { $time }

app-home-counts = { $machines ->
    [one] { $machines } working server
   *[other] { $machines } working servers
} · { $sessions ->
    [one] { $sessions } session
   *[other] { $sessions } sessions
}
app-home-names = { $first }, { $second }, and { $count } more
app-home-none = None
app-home-sessions = Sessions
app-home-machine = Connected · { $sessions ->
    [one] { $sessions } session
   *[other] { $sessions } sessions
}
