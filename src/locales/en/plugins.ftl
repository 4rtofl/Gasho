# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

plugins-about = Plugins that add features to Gasho, change the list in its sidebar, and more. You can also make your own in TypeScript or Rust.
plugins-lead = Plugins add screens and features to Gasho.{ " " }

plugins-group-pulls = Work with issues and PRs
plugins-group-beside = Use during a conversation
plugins-group-ask = Ask AI
plugins-group-looks = Change the sidebar and the colors

plugins-in-app = Works in the app
plugins-not-in-app = Not in the app yet

plugins-own = Make your own plugin
plugins-own-says = In { $lines } lines of code, you can add buttons below the conversation for the prompts you send often.
plugins-own-how = See how to make one

plugins-title = { $name } — Gasho plugin
plugins-back = All plugins
plugins-install = Install
plugins-works-in-both = Works in the app and in the browser version.
plugins-details = See usage and settings
plugins-source = See the source code
plugins-app-soon = Track app support on GitHub
plugins-needs = What you need
plugins-need-gasho = <a href="/docs/">Gasho</a> installed on at least one machine
plugins-need-gh = <a href="https://cli.github.com/">GitHub CLI</a> logged in (on the machine that runs the Gasho server, to download the plugin)
plugins-need-gh-everywhere = <a href="https://cli.github.com/">GitHub CLI</a> logged in (on the machines that run the Gasho server and the agents)
plugins-steps = Steps
plugins-step-browser = <a href="/docs/hub-setup/#アプリとマシンを登録する">Open the browser version of Gasho</a>
plugins-step-add = Open “{ $appPlugins }” in the sidebar, choose the “{ $name }” plugin under “{ $appBrowse }”, and click “{ $appPutIn }”
plugins-permissions = Permissions
plugins-no-permissions = None.
plugins-agents = Supported agents

plugins-theme-wear = Use these colors
plugins-theme-app-says = In the app, just pick the theme in “{ $appSettings }”.
plugins-theme-browser-says = In the browser version, install the plugin.
plugins-theme-app = App
plugins-theme-app-open = Open “{ $appSettings }” in the sidebar, and choose “{ $pluginsKitSettingsDisplay }”
plugins-theme-app-pick = Choose “{ $name }” under “{ $pluginsKitSettingsTheme }”
plugins-theme-app-device = This changes the theme on this device only.
plugins-theme-browser = Browser version of Gasho

plugins-neighbors = Previous and next plugins

plugins-mark-panel = New panel
plugins-mark-screen = New screen
plugins-mark-tab = New tab
plugins-mark-buttons = New buttons
plugins-mark-meaning = Word meaning
plugins-mark-list = New list
plugins-mark-colors = New colors

plugins-may-input = Send messages to sessions
plugins-may-launch = Start sessions
plugins-may-remove-session = Delete sessions
plugins-may-remove-worktree = Delete worktrees
plugins-may-notification = Receive session notifications
plugins-may-terminal = Open terminals
plugins-may-process = Run commands
plugins-may-github-read = Read from GitHub
plugins-may-github-write = Write to GitHub
plugins-may-files-read = Read files in repositories
plugins-may-session-read = Read session conversations
plugins-may-session-ask = Ask a copy of a session

plugins-kanban-use = See which worktrees need you
plugins-kanban-lead = Sorts worktrees and PRs into columns by who acts next: you, the agent, or GitHub.
plugins-kanban-does = Shows your worktrees and pull requests in the columns of a board
plugins-kanban-film = The Kanban board. When the agent in readme waits for an answer, its card goes back to “Your turn”. Sending “Implement the issue” from the card of og-image moves it to “Agent working”, and once a PR is open, it moves to “Waiting for GitHub”
plugins-kanban-film-waits = Cards waiting for you move to “Your turn”
plugins-kanban-film-send = Send a prompt from a card
plugins-kanban-notice = Every card is in “Your turn” until you choose the rules that sort them.
plugins-kanban-rules = Rewrite the column rules
plugins-kanban-rules-says = A short piece of code decides which column a card goes in. Edit and save it, and the open board changes.
plugins-kanban-rules-ask = Have Claude write them (Beta)
plugins-kanban-rules-where = See how to choose the rules
plugins-kanban-step-repositories = Open “{ $appBoard }” in the sidebar, and add repositories under “{ $appBoardRepositories }” (you can choose GitHub repositories you have opened in Claude Code before)
plugins-kanban-step-rules = For each repository, change the rules to the sample named “example”
plugins-kanban-may-send = Sends the prompt you choose from the menu of a card.
plugins-kanban-may-launch = Used to send a prompt to a worktree without a session, and to write the column rules in a conversation.
plugins-kanban-may-run = Runs the commands in the column rules (git, gasho-daemon, ps, and lsof).

plugins-github-implement-use = Take your PRs all the way to merge
plugins-github-implement-lead = In a tab next to the conversation, read the review comments, merge the PR, and delete the worktree you no longer need.
plugins-github-implement-does = Reads the issue and pull request of a worktree, and acts on them
plugins-github-implement-film = Opening the PR in tab #42 next to the session shows the comment that mio left on a line of code, with the diff. Back in the conversation, a prompt asks for the fix. Then mio approves it, and the tab shows a 1. After the merge, “Delete worktree and sessions” appears, and deleting them removes login-error from the sidebar
plugins-github-implement-film-fix = Read the comment, and ask for a fix in the conversation
plugins-github-implement-film-merge = Merge it right there once it’s approved
plugins-github-implement-film-remove = Delete the worktree you no longer need
plugins-github-implement-step-tab = Choose a worktree in the sidebar, and open its PR tab at the top
plugins-github-implement-may-remove = Used for “Delete worktree and sessions” after a merge, and for automatic deletion (off by default).
plugins-github-implement-may-read = Reads issues and PRs, their comments, and the results of checks.
plugins-github-implement-may-write = Sends what you do on the screen, such as commenting and merging, to GitHub.
plugins-github-implement-may-run = Runs git to read the branch and commits of a worktree.

plugins-github-review-use = Have an agent review PRs for you
plugins-github-review-lead = Choose a PR, and an agent reviews it and posts the result on the PR.
plugins-github-review-does = Makes a worktree and a session for a pull request you review
plugins-github-review-film = Starting the reviews of several PRs at once makes a worktree and a session for each, one by one. When a review is done, you can read the verdict and the reasons. After you ask to request changes, that PR leaves the list, and its worktree is deleted
plugins-github-review-film-start = Start the reviews of several PRs at once
plugins-github-review-film-read = Read the verdict and the reasons
plugins-github-review-film-return = Request changes from the same screen
plugins-github-review-notice = The comments are posted from your GitHub account.
plugins-github-review-prompts = Save your review prompts
plugins-github-review-prompts-says = Save them in Gasho’s settings, and choose one when you make a worktree.
plugins-github-review-prompts-saved = Saved prompt
plugins-github-review-prompts-sent = Prompt sent to the session
plugins-github-review-prompts-default = Default
plugins-github-review-step-start = Open “{ $pluginsGithubReviewName }” in the sidebar, click “{ $pluginsGithubReviewMake }” on a PR, and choose “{ $pluginsGithubReviewTemplate }”
plugins-github-review-may-sessions = Starts a session for the review, sends the prompt, and deletes the session once the result is posted on the PR. Adds the verdict to the notification when it’s done.
plugins-github-review-may-worktrees = Makes a worktree for the review with git, and deletes it if you chose “Clean up the worktree when done”.
plugins-github-review-may-read = Reads the list of PRs, their contents, and the results of reviews.

plugins-github-use = Read the log to see why CI failed
plugins-github-lead = Read the log of a failed GitHub Actions job beside the conversation.
plugins-github-does = Reads the Actions, Projects, and Packages of a repository
plugins-github-film = The GitHub Actions runs are shown beside the conversation, and the end of a failed job’s log shows the cause. A prompt sent right there asks for a fix, and the next run passes
plugins-github-film-log = Find the cause at the end of the log
plugins-github-film-fix = Ask for a fix, and watch until it passes
plugins-github-more = See Projects and Packages too
plugins-github-more-says = If GitHub CLI doesn’t have the permission it needs, the panel shows the command to add it.
plugins-github-projects = A board of Projects, with cards of issues and PRs in the columns Todo, In Progress, and Done
plugins-github-packages = A package in Packages, with the command to install it and a list of its versions
plugins-github-step-open = Open a session, and click “Actions” under its title

plugins-git-use = Read issues and PRs with their comments
plugins-git-lead = With the conversation still open, read GitHub issues and PRs with their comments in the panel on the right.
plugins-git-does = Reads the open issues and pull requests of a repository
plugins-git-film = The list of issues opens beside the conversation. After reading #31 and its comments, you ask “Fix #31, and use sora’s idea too”. The PR that comes of it is in the same panel, with its checks and review
plugins-git-film-issue = Read an issue while you write the prompt
plugins-git-film-pull = Read the finished PR in the same panel
plugins-git-which = How the four GitHub plugins differ
plugins-git-which-says = You can also install all four together.
plugins-git-which-want = What you want to do
plugins-git-which-git = Pick issues and PRs from a list and read them
plugins-git-which-github = See CI results, Projects, and Packages
plugins-git-which-implement = Comment on your own PRs, and merge them
plugins-git-which-review = Have an agent review PRs for you
plugins-git-step-open = Open a session, and click “Issues” or “Pull requests” under its title

plugins-kaimami-use = Ask how it’s going without stopping the work
plugins-kaimami-lead = Ask a session how it’s going while it works, without stopping it or leaving anything in the conversation.
plugins-kaimami-does = Forks a working session to show how it’s going in the right panel, and leaves nothing in the conversation
plugins-kaimami-film = Clicking “Peek” in a working session shows what it’s doing now, what is finished, and what comes next in the panel beside the conversation. When you ask why a test fails, the answer is added at the top. Nothing is added to the conversation
plugins-kaimami-film-now = Ask what it’s doing, and what is left
plugins-kaimami-film-ask = Ask your own question
plugins-kaimami-fork = A copy of the conversation answers you
plugins-kaimami-fork-says = The copied session (a fork) doesn’t change any files.
plugins-kaimami-fork-figure = The original conversation goes on working, and only the fork made along the way answers the question and ends
plugins-kaimami-fork-original = Original conversation
plugins-kaimami-fork-copy = Fork
plugins-kaimami-fork-gone = Deleted
plugins-kaimami-step-open = Open a working session, and click “{ $pluginsKaimamiPeek }” under its title
plugins-kaimami-step-ask = Click “{ $pluginsKaimamiPeek }” in the panel that opens on the right (you don’t have to write a question)
plugins-kaimami-agents = Claude Code, Codex, and Antigravity
plugins-kaimami-may-ask = Copies the conversation, and asks the copied session how it’s going.
plugins-kaimami-notice = Each peek adds to your AI usage, because it reads the whole conversation.

plugins-ok-use = Send your next prompt with a click
plugins-ok-lead = When a reply is done, buttons suggest what to send next. Click one to send it.
plugins-ok-does = Suggests your next prompts as buttons, and sends one with a click
plugins-ok-film = When a reply is done, three prompts you’re likely to send next appear. Clicking one sends it, and the next work starts. Holding down a number key sends one too. Once the PR is open, three more appear
plugins-ok-film-press = Choose a suggestion and send it
plugins-ok-film-hold = Hold down a number key to send
plugins-ok-learn = It learns from the prompts you send
plugins-ok-learn-says = The prompts you send are recorded on the machine that runs the agents, and used for the next suggestions. You can turn this off in the settings.
plugins-ok-learn-first = Suggestions at first
plugins-ok-learn-sent = Prompts you wrote and sent
plugins-ok-learn-later = Suggestions after that
plugins-ok-step-send = Send a prompt to a Claude Code session, as you always do
plugins-ok-agents = Claude Code (only sessions started from Gasho)
plugins-ok-notice = Every reply runs Claude Code one more time (with the Haiku model).
plugins-ok-may-send = Sends the suggestion you click to that session.
plugins-ok-may-read = Reads recent prompts and replies to make suggestions.
plugins-ok-may-run = Runs claude to make suggestions.

plugins-word-meaning-use = Look up words in a reply
plugins-word-meaning-lead = Select a word in a reply to see what it means in that context.
plugins-word-meaning-does = Explains a word you select in a reply, in a few words that fit its context
plugins-word-meaning-film = Selecting “idempotent” in a reply and clicking “Look up the meaning” shows what it means here, right below. Selecting “conflict” next shows that the same line was changed in two places
plugins-word-meaning-film-ask = Look up a word
plugins-word-meaning-film-another = Look up another word
plugins-word-meaning-fits = What “token” means depends on the context
plugins-word-meaning-fits-says = The word and the text around it, up to 600 characters in all, are sent to Claude Code.
plugins-word-meaning-step-select = Select a word in a reply, and click “{ $pluginsWordMeaningAsk }” right below it
plugins-word-meaning-need-claude = Claude Code logged in (on the machine that runs the agents)
plugins-word-meaning-notice = Claude Code runs once for every word you look up (with the Haiku model).
plugins-word-meaning-may-run = Runs claude to look up the meaning.

plugins-remote-control-shell-use = Use a terminal beside the conversation
plugins-remote-control-shell-lead = Open a terminal in the session’s folder, in the panel beside the conversation.
plugins-remote-control-shell-does = Opens a terminal in the session’s folder, in a panel
plugins-remote-control-shell-film = A development server is started in the shell beside a working conversation, and its log gets a line each time the agent edits a file. It keeps running with the panel closed, and when you open the panel again, the lines from the meantime are there
plugins-remote-control-shell-film-serve = Run a development server beside the conversation
plugins-remote-control-shell-film-close = It keeps running with the panel closed
plugins-remote-control-shell-step-open = Open a session, and click “{ $appShell }” under its title
plugins-remote-control-shell-may-open = Starts your usual login shell on the same machine as the session, in the same folder.

plugins-conversession-use = Have AIs debate, and read the minutes
plugins-conversession-lead = Two to five AIs discuss a topic as if in a meeting, and write up the conclusion as minutes.
plugins-conversession-does = Several AIs and people discuss a topic within a time limit, like a meeting, and end with the minutes
plugins-conversession-film = After you enter a topic, three AIs start a discussion, each with a different opinion. When a person starts typing, their hand goes up and the meeting pauses. At the end, the conclusion is in the minutes
plugins-conversession-film-start = Enter a topic to start the discussion
plugins-conversession-film-speak = Join in during the meeting
plugins-conversession-film-read = Read the conclusion in the minutes
plugins-conversession-time = How a 15-minute meeting goes
plugins-conversession-time-says = You can change the time limit. The meeting goes on to the end even if you close the screen.
plugins-conversession-first = Early
plugins-conversession-first-does = Everyone answers separately, then they share issues and ideas
plugins-conversession-middle = Middle
plugins-conversession-middle-does = They dig into the points they disagree on
plugins-conversession-late = Late
plugins-conversession-late-does = They work out what they can agree on
plugins-conversession-round = Last round
plugins-conversession-round-does = Each AI sums up once
plugins-conversession-minutes = Minutes
plugins-conversession-minutes-does = What was agreed on, and what is left open, is written down
plugins-conversession-after = After time is up
plugins-conversession-step-start = Open “Conversession” in the sidebar, enter a topic, and click “{ $pluginsConversessionStart }”
plugins-conversession-need-login = Claude Code or Codex logged in, whichever takes part (on the machine that runs the agents)
plugins-conversession-notice = Claude Code or Codex runs twice for every message from an AI.
plugins-conversession-may-run = Runs the commands of the AIs you choose (claude, codex, and agy) to write the messages and the minutes.

plugins-just-chat-use = Chat with AI without choosing a folder
plugins-just-chat-lead = Start a chat with Claude, GPT, or Gemini without choosing a folder.
plugins-just-chat-does = Chats with Claude, GPT, and Gemini without choosing a folder
plugins-just-chat-film = Claude asks how to write a date. You open “Chat”, click “Chat with Claude”, and ask there. After reading the answer, you go back to the first conversation and send only what you decided
plugins-just-chat-film-ask = Ask in a separate chat
plugins-just-chat-film-send = Send only the decision to your session
plugins-just-chat-which = For questions that don’t need your code
plugins-just-chat-which-says = Its only tools are web search and reading web pages. It can’t read what is in your folders.
plugins-just-chat-which-asked = Example questions
plugins-just-chat-which-session = Session
plugins-just-chat-which-regex = What does this regular expression match?
plugins-just-chat-which-cookie = How do cookies and tokens differ?
plugins-just-chat-which-login = Fix the login error
plugins-just-chat-which-test = Find out why the test fails
plugins-just-chat-step-start = Open “Chat” in the sidebar, and click the button for the AI you want, such as “{ $appChat }”
plugins-just-chat-need-login = The AI you use, logged in (Claude Code for Claude, Codex for GPT, Antigravity for Gemini)
plugins-just-chat-may-launch = Starts one session of its own for each chat.
plugins-just-chat-may-send = Sends what you write to that session.
plugins-just-chat-may-end = Deletes that session when you delete the chat.

plugins-session-list-rewind-use = Show your sessions in the sidebar
plugins-session-list-rewind-lead = The sidebar lists sessions instead of worktrees, and choosing one opens its conversation.
plugins-session-list-rewind-does = Lists the sessions in the sidebar by repository
plugins-session-list-rewind-film = Conversations that took choosing a worktree and then a tab are now listed in the sidebar by repository, and open with one click. A session that waits for you is marked “Question”, and the mark goes away once you open it and allow the command
plugins-session-list-rewind-film-open = Open a conversation straight from the sidebar
plugins-session-list-rewind-film-waits = Find the session that is waiting for you
plugins-session-list-rewind-which = Which list to use
plugins-session-list-rewind-which-says = While it’s installed, the tabs above a session are hidden. Uninstall it to bring them back.
plugins-session-list-rewind-which-spread = Many worktrees: the default list
plugins-session-list-rewind-which-gathered = Many conversations in one worktree: Session List Rewind

plugins-ayu-dark-use = Use ayu’s colors in Gasho
plugins-ayu-dark-lead = Changes the whole Gasho screen to the colors of the ayu Dark theme: yellow buttons on a navy background.
plugins-ayu-dark-does = Gives the screen the dark colors of ayu
plugins-ayu-dark-film = Choosing ayu Dark under “Theme” in “Settings” turns the black screen navy. With the default colors on the left and ayu Dark on the right, the buttons to allow and to send have changed from white to yellow
plugins-ayu-dark-film-change = Pick it in “Settings”, and the whole screen changes
plugins-ayu-dark-film-compare = Compare it with the default colors

plugins-vscode-dark-2026-use = Use VS Code’s colors in Gasho
plugins-vscode-dark-2026-lead = Changes the whole Gasho screen to the colors of VS Code’s Dark 2026 theme.
plugins-vscode-dark-2026-does = Gives the screen the colors of Dark 2026 in VS Code
plugins-vscode-dark-2026-film = VS Code is on the left, and Gasho on the right. Choosing VS Code Dark 2026 under “Theme” in Gasho’s “Settings” gives it the same background, and the same blue on the buttons to commit and to send
plugins-vscode-dark-2026-film-pick = Pick it in “Settings” to match VS Code
plugins-vscode-dark-2026-film-same = The buttons and the background match VS Code
plugins-vscode-dark-2026-json = The plugin is a single JSON file
plugins-vscode-dark-2026-json-says = In the browser version of Gasho, you can also make your own theme by changing the values.
plugins-vscode-dark-2026-json-make = See how to make a theme
plugins-vscode-dark-2026-json-sidebar = Sidebar
plugins-vscode-dark-2026-json-background = Conversation
plugins-vscode-dark-2026-json-card = Cards
plugins-vscode-dark-2026-json-foreground = Text
plugins-vscode-dark-2026-json-primary = Buttons
