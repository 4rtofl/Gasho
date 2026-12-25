# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

plugins-ok-predicting = Predicting your next prompt…
plugins-ok-queue = { $count ->
    [one] { $count } prompt sent
   *[other] { $count } prompts sent
}
plugins-ok-sending = Sending…

plugins-ok-update = Update the dependencies
plugins-ok-update-doing = Running the tests after the update
plugins-ok-update-answer = Updated 6 dependencies
plugins-ok-update-says = There were 2 type errors, so I fixed them. All tests pass. Shall I commit the changes?
plugins-ok-offer-commit = Yes, commit them
plugins-ok-offer-changes = Show me the diff
plugins-ok-offer-tests-too = Add tests too

plugins-ok-commit-doing = Committing the changes
plugins-ok-commit-answer = Committed the changes
plugins-ok-commit-says = Committed 4 files to <code>chore/update-deps</code>.
plugins-ok-offer-pull = Open a PR
plugins-ok-offer-others = Update the other dependencies too
plugins-ok-offer-summary = List the changes

plugins-ok-pull-doing = Writing the PR description
plugins-ok-pull-answer = Opened a PR
plugins-ok-pull-says = It’s #44 “Update dependencies”. CI is running.
plugins-ok-offer-ci = Tell me when CI finishes
plugins-ok-offer-review = Request a review from mio
plugins-ok-offer-list = List the updates

plugins-ok-learn-answer = Fixed it. The tests pass too.
plugins-ok-offer-tests = Add tests
plugins-ok-sent-commit = Commit it, and open a draft PR
plugins-ok-sent-tests = Add tests for error cases, too
plugins-ok-sent-summary = Summarize the changes in 3 lines

plugins-ok-card-answer = Fixed the input check
plugins-ok-card-says = It now ignores spaces before and after the text. Added 1 test and updated PR #42.
plugins-ok-card-ci = How did CI go?
plugins-ok-card-merge = Merge it
plugins-ok-card-others = Fix the other pages too
