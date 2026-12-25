# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

plugins-git-back-issues = All issues
plugins-git-back-pulls = All pull requests
plugins-git-read-at = Loaded at { $time }
plugins-git-updated = Updated { $ago }
plugins-git-issue-by = mio opened 2 days ago
plugins-git-pull-by = you opened 6 min ago
plugins-git-files = { $count ->
    [one] { $count } file
   *[other] { $count } files
}
plugins-git-commits = { $count ->
    [one] { $count } commit
   *[other] { $count } commits
}
plugins-git-checks = Checks:
plugins-git-checks-passed = { $count } passed
plugins-git-approved = Approved
plugins-git-awaits-review = Awaiting review
plugins-git-approval = Approved

plugins-git-no-message = No message after sending
plugins-git-og-image = Give each page an OGP image
plugins-git-long-lead = Intro on the home page is too long
plugins-git-reply-number = Put a reference number in the reply
plugins-git-message-pull = Show a message after sending
plugins-git-field-size-pull = Make the text in fields larger
plugins-git-reply-number-pull = Add a reference number to the reply

plugins-git-no-message-says = I can’t tell if it was sent. It should say “We got your message”.
plugins-git-no-message-idea = Some people also send it twice. How about disabling the button while it sends?
plugins-git-card-says = Nothing changes when I click the send button, so I can’t tell if it was sent. It should say “We got your message”.
plugins-git-card-idea = Some people also send it twice. Disabling the button while it sends might help.
plugins-git-message-pull-says = Shows a reference number below the button after sending.
plugins-git-message-pull-review = I checked locally that it isn’t sent twice.

plugins-git-request = Fix #31, and use sora’s idea too
plugins-git-doing = Looking at the screen after sending
plugins-git-answer = It now shows a message after sending
plugins-git-answer-idea = As sora suggested, the button is disabled while it sends.
plugins-git-answer-pull = Opened PR #33.

plugins-git-card-request = Fix #31
plugins-git-card-answer = Retries up to 2 times after a failure
plugins-git-card-answer-says = The number stays the same, so it’s never registered twice.
