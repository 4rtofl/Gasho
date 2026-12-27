# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

automations-about = Start Claude Code sessions automatically on reviews, CI results, comments, or a schedule. See examples, how to make one, and how to make it ask before pushing.
automations-heading = Start Claude&nbsp;Code<br>from a review or CI
automations-starts = When something happens on GitHub, or at a time you set, Gasho sends a prompt you wrote in advance. The app calls this “Reactions”.

automations-runs-asked = Prompt you wrote
automations-runs-failed = CI failed
automations-runs-failed-asked = Find the cause and fix it
automations-runs-failed-result = Fixed the cause of the failed test and pushed
automations-runs-review = A review requested changes
automations-runs-review-asked = Address the comments and reply
automations-runs-review-result = Addressed 2 comments and replied
automations-runs-morning = It’s 9:00
automations-runs-morning-on = Weekdays
automations-runs-morning-asked = Summarize the PRs
automations-runs-morning-result = 2 PRs need a reply from you

automations-make = Make an automation in a conversation
automations-make-says = In “Reactions” in the app, click “{ $appReactionNew }”, name it, and create it. Then send something like this.
automations-make-link = See triggers, conditions, and how to turn it off
automations-make-before = To use events on GitHub, first run <code>gh auth login</code> on the machine that runs the agents.<br>If you don’t name whose reviews or comments count, anyone’s will start it, including your own replies.

automations-make-kinds = Trigger
automations-make-choices = Condition
automations-make-command = Make it with a command instead

automations-review = Review on a PR
automations-review-changes = Changes requested
automations-review-changes-text = When { $author } requests changes on a PR in { $repository },<br>open the PR’s worktree, read the comments, fix what needs fixing, and reply
automations-review-approved = Approved
automations-review-approved-text = When { $author } approves a PR in { $repository },<br>open the PR’s worktree, read the comments, and make any changes they suggest
automations-review-approved-prompt = Read the comments of the review that approved PR #{ $number }, and make any changes they suggest
automations-review-any = Any review
automations-review-any-text = When { $author } reviews a PR in { $repository },<br>open the PR’s worktree, read the comments, fix what needs fixing, and reply
automations-review-prompt = Read the review on PR #{ $number }, fix what needs fixing, and reply
automations-asked = Review request
automations-asked-me = For you
automations-asked-me-text = When my review is requested in { $repository },<br>read the diff in ~/my-app, and list what to check
automations-asked-anyone = For anyone
automations-asked-anyone-text = When anyone’s review is requested in { $repository },<br>read the diff in ~/my-app, and list what to check
automations-asked-prompt = Read the diff of PR #{ $number }, and list what to check
automations-checks = CI on a PR
automations-checks-failure = Failed
automations-checks-failure-text = When CI fails on a PR in { $repository },<br>open the PR’s worktree, find the cause, and fix it
automations-checks-success = Passed
automations-checks-success-text = When CI passes on a PR in { $repository },<br>open the PR’s worktree, sum up the changes, and write a message asking for a review
automations-checks-success-prompt = Sum up the changes in PR #{ $number }, and write a message asking for a review
automations-checks-title = CI result
automations-checks-prompt = Find out why CI failed on PR #{ $number }, and fix it
automations-comment = New comment
automations-comment-issue-text = When { $author } comments on an issue in { $repository },<br>read the comment in ~/my-app, and draft a reply
automations-comment-pull-text = When { $author } comments on a PR in { $repository },<br>read the comment in ~/my-app, and draft a reply
automations-comment-title = Reply to comments
automations-comment-prompt = Read the comment by { $author } on #{ $number }, and draft a reply: { $url }
automations-time = Time
automations-time-weekdays = Weekdays at 9:00
automations-time-weekdays-text = At 9:00 every weekday morning,<br>summarize the open issues and PRs in ~/my-app
automations-time-daily = Every day at 18:00
automations-time-daily-text = At 18:00 every day,<br>summarize the open issues and PRs in ~/my-app
automations-time-friday = Fridays at 17:00
automations-time-friday-text = At 17:00 on Fridays,<br>summarize the open issues and PRs in ~/my-app
automations-time-title = PR summary
automations-time-prompt = Summarize the open issues and PRs
automations-session = Session has a question
automations-session-question = Stopped at a question
automations-session-question-text = When a session in ~/my-app-worktrees stops at a question,<br>read the question in the same folder, decide on an answer, and send it
automations-session-title = Answer questions
automations-session-prompt = Session { $session } has stopped at a question. Read it with gasho-daemon session answer { $session }, decide on an answer, and send it

automations-ask = Make it ask before pushing
automations-ask-says = If you use Claude Code in auto mode, it pushes and opens PRs without asking you. With this setting, it stops before <code>git push</code> and <code>gh pr create</code>.
automations-ask-link = See how to set it up
automations-ask-hooks = To answer in the app, first run <code>gasho-daemon hooks install</code>.
