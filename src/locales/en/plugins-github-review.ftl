# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

plugins-github-review-name = Reviews
plugins-github-review-about = Pull requests you’re asked to review, your own, and those in the repositories you chose. When you make a worktree, a session starts in it (this page stays open).
plugins-github-review-repositories = Repositories
plugins-github-review-refresh = Refresh
plugins-github-review-mine = Pull requests to review, and your own
plugins-github-review-count = { $count }

plugins-github-review-opened-hours-ago = #{ $number } · { $by } opened { $count ->
    [one] { $count } hour ago
   *[other] { $count } hours ago
} · Review required
plugins-github-review-opened-yesterday = #{ $number } · { $by } opened yesterday · Review required
plugins-github-review-opened-before = #{ $number } · { $by } opened 2 days ago · Review required
plugins-github-review-make = Make worktree
plugins-github-review-open = Open
plugins-github-review-clear = Clean up
plugins-github-review-clears = Cleans up when done

plugins-github-review-reviewing = Reviewing
plugins-github-review-good = Ready to merge
plugins-github-review-bad = Needs changes
plugins-github-review-merge = Ask to merge
plugins-github-review-return = Request changes
plugins-github-review-returning = Requesting changes

plugins-github-review-pull-invite = Resend invites
plugins-github-review-pull-search = Paginate search
plugins-github-review-pull-pricing = Pricing on phones
plugins-github-review-pull-images = Delete unused images

plugins-github-review-batch = Review several
plugins-github-review-batch-send = Prompt for the 4 open ones without a worktree
plugins-github-review-template = Review
plugins-github-review-batch-sure = Review them all?
plugins-github-review-batch-sure-says = For each pull request you chose, makes a worktree, starts a session, and sends “Review”. It goes one by one, without opening the sessions.
plugins-github-review-batch-going = Starting the reviews
plugins-github-review-batch-going-says = Making a worktree, starting a session, and sending the prompt, one by one. It continues if you close this or go to another screen. Whether to trust a folder is asked on this page, so it waits until you come back here.
plugins-github-review-batch-done = The reviews have started
plugins-github-review-batch-done-says = Done. You can open the sessions from here or from the sidebar.
plugins-github-review-batch-start = Start 4 reviews

plugins-github-review-invite-state = Open · sora opened 3 hours ago
plugins-github-review-bad-why = Reviewed the current head, and found things to fix before the merge
plugins-github-review-result = Review result
plugins-github-review-by-agent = 🤖 Review by an agent
plugins-github-review-finding-expired = Expired invitations can be resent too. The link in the email doesn’t work, so the person can’t sign up.
plugins-github-review-finding-twice = Clicking several times in a row sends the same email several times.
plugins-github-review-finding-none = None

plugins-github-review-return-sure = Ask the agent to request changes?
plugins-github-review-return-says = Sends a prompt to the session in the worktree of #49 “Resend invites”. If the session is working, the prompt is entered once the work is done.
plugins-github-review-return-comment = Leaves a “Request changes” review, based on the comment with the result
plugins-github-review-return-only = Doesn’t fix anything itself, and doesn’t push
plugins-github-review-return-clear = Clean up the worktree when done
plugins-github-review-return-ask = Request changes
plugins-github-review-return-sent = Sent “Request changes” to the session.

plugins-github-review-template-says = Review pull request #{ $number } “{ $title }” at { $url }. The branch is { $branch }.
plugins-github-review-template-tests = Check the tests
plugins-github-review-template-tests-says = Read the tests in #{ $number }, and list the cases that are missing.
