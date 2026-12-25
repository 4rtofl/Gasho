# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

plugins-kit-home-servers = { $servers ->
    [one] { $servers } working server
   *[other] { $servers } working servers
} • { $sessions ->
    [one] { $sessions } session
   *[other] { $sessions } sessions
}
plugins-kit-home-sessions = Sessions
plugins-kit-home-others = { $name } and { $count } more
plugins-kit-home-none = None

plugins-kit-settings-back = Back
plugins-kit-settings-find = Search settings
plugins-kit-settings-general = General
plugins-kit-settings-general-is = Send with Ctrl+Enter: off
plugins-kit-settings-display = Display
plugins-kit-settings-display-is = Conversation text 14px
plugins-kit-settings-notices = Notifications
plugins-kit-settings-notices-is = Off
plugins-kit-settings-agents = Defaults for new sessions
plugins-kit-settings-agent-is = { $agent } default
plugins-kit-settings-sidebar = Sidebar
plugins-kit-settings-sidebar-is = 4 items, 0 hidden
plugins-kit-settings-version = Version
plugins-kit-settings-theme = Theme
plugins-kit-settings-theme-own = Gasho (default)

plugins-kit-took-minutes = { $time } · { $count } min
plugins-kit-took-seconds = { $time } · { $count } sec
plugins-kit-prompt = Turn { $count } · You · { $time }
plugins-kit-permission-input = Input

plugins-kit-own-window = Open in a new window
plugins-kit-runs-on = Runs on { $machine }
plugins-kit-runs-on-change = Change in Settings
plugins-kit-message = Write a message…
plugins-kit-cancel = Cancel
plugins-kit-today = Today
plugins-kit-yesterday = Yesterday
plugins-kit-day-before-yesterday = 2 days ago
plugins-kit-days-ago = { $count ->
    [one] { $count } day ago
   *[other] { $count } days ago
}

plugins-kit-types-request = Put the types for the order API in one place
plugins-kit-types-answer = Moved the types into api/order.ts
plugins-kit-types-removed = Removed the types that were repeated in 3 files. <code>npm run typecheck</code> passes too.{ " " }
plugins-kit-types-open = I haven’t committed it yet.
plugins-kit-types-pull = Opened PR <u>#38</u>.
plugins-kit-types-merged = Merged the types
plugins-kit-types-merged-says = Removed repeats.

plugins-kit-birthday-request = Check the date of birth on the sign-up page too
plugins-kit-birthday-answer = Added a check for the date of birth

plugins-kit-resend-request = Send it again if sending fails
plugins-kit-resend-answer = It now retries up to 2 times after a failure
plugins-kit-resend-tests = Added 3 tests, and all of them pass.

plugins-kit-login-request = Show an error on the login page when the password is wrong
plugins-kit-login-answer = An error now shows below the field
plugins-kit-login-issue = No error for a wrong password

plugins-kit-readme-request = Rewrite the README for beginners

plugins-kit-strength-request = Show the password strength on the sign-up page
plugins-kit-strength-doing = Showing the strength below the field

plugins-kit-tests = More tests
