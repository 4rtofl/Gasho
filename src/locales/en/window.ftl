# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

window-send = Send a prompt
window-change = Change the screen
window-automate = Set up an automation
window-parallel = Run in parallel

window-online = Connected
window-done = Done { $time } · { $minutes } min
window-working-since = Working · since { $time }
window-errors = { $count ->
    [one] { $count } error
   *[other] { $count } errors
}
window-steps = Steps
window-steps-done = { $done } of { $all } done
window-steps-tools = { $count ->
    [one] { $count } tool call
   *[other] { $count } tool calls
}
window-steps-tool = Tool call { $count } · { $tool }
window-steps-beside = Steps
window-steps-waits = Waiting for
window-steps-then = After that

window-launcher = Start a new session
window-launcher-agent = Agent
window-launcher-folder = Folder
window-launcher-launch = Start

window-login-check = Check that the login page works
window-login-found = The page crashes when the password is wrong
window-login-tried = I tried 3 cases on the login page.
window-login-case = Action
window-login-result = Result
window-login-right = Enter the right password
window-login-right-result = Logged in
window-login-empty = Submit with empty fields
window-login-empty-result = Error shown below the field
window-login-wrong = Enter a wrong password
window-login-wrong-result = The page crashes

window-login-ask = Fix the crash and open a PR
window-login-step-cause = Find the cause of the crash
window-login-step-fix = Fix the error
window-login-step-tests = Add tests
window-login-step-pull = Open a PR
window-login-step-ci = Wait for CI
window-login-cause = With a wrong password, <code>LoginForm</code> read <code>undefined</code> and crashed.
window-login-fix-shows = Shows an error message below the field
window-login-fix-tests = Added 2 tests for a wrong password
window-login-reports = I’ll report the result when CI finishes.
window-login-waits = CI for PR #42 to finish
window-login-then = Report the CI result

window-plugins-search = Search by name or feature
window-plugins-installed = Installed
window-plugins-updates = Updates
window-plugins-links = Integrations
window-plugins-work = Work management
window-plugins-watch = Monitoring
window-plugins-look = Appearance
window-plugins-tools = Developer tools
window-plugins-themes = Themes
window-plugins-others = Other
window-plugins-permissions = { $count ->
    [one] { $count } action
   *[other] { $count } actions
}

window-board-reloaded = Reloaded <b>my-board</b>. { $count ->
    [one] { $count } card has moved to another column.
   *[other] { $count } cards have moved to other columns.
}
window-board-make = Make a plugin
window-board-idea-failed = Put PRs with failed CI in “Your turn”
window-board-idea-draft = Put draft PRs in “Your turn”
window-board-placeholder = Write which cards go in which column

window-board-ask = Everything is in “Your turn”. Divide it into columns by progress
window-board-answer = Cards now go in columns by their progress

window-reaction-new = New Reaction
window-reaction-log = History
window-reaction-draft = Draft
window-reaction-on = Active
window-reaction-open = What it does and when isn’t decided yet. Decide it in the conversation below.
window-reaction-when = When a PR in sample-app is reviewed
window-reaction-if = Conditions: changes requested
window-reaction-where = Folder: the worktree of the PR’s branch
window-reaction-says = Prompt: Address the comments and reply
window-reaction-about = Decide in this conversation what it does and when. For example, write “When CI fails, find the cause and fix it”.
window-reaction-placeholder = Write what it should do, and when

window-reaction-ask = When a review requests changes, make them and reply
window-reaction-sets = Setting the trigger and the prompt to send.
window-reaction-answer = When a review requests changes, I’ll make them and reply
window-reaction-answer-when = When a review requests changes on a PR in sample-app, a session starts in the worktree of its branch.
window-reaction-answer-where = What was done, and the replies, are shown here.

window-reaction-ran = Turn { $count } · { $name } ran · { $time }
window-reaction-event = Event: <u>Review #42 { $pull } (changes requested)</u>
window-reaction-reads = Reading the review comments.
window-reaction-works = Addressing 2 comments.
window-reaction-done = Addressed 2 comments and replied
window-reaction-done-words = “The error message differs from the other pages”<br>Changed it to the wording of the other pages.
window-reaction-done-twice = “Clicking twice submits it twice”<br>Disabled the button while it submits.
window-reaction-done-tests = Added 2 tests, and all tests pass. I’ve replied to both comments with what I changed.

window-home-counts = { $machines } working servers • { $sessions } sessions
window-home-names = { $first }, { $second }, and { $count } more
window-home-none = None
window-home-sessions = Sessions
window-home-form = Form wording
window-home-waits = Waiting for an answer to a question
window-home-machine = { $system } • Connected • { $sessions ->
    [one] { $sessions } session
   *[other] { $sessions } sessions
}

window-form-placeholder = Write a prompt for the agent…
window-form-ask = Show a confirmation screen before submitting
window-form-reads = Reading the code of the form.
