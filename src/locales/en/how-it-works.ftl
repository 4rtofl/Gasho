# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

how-it-works-about = Prompts, replies, and the code that agents read go between your own machines and AI services. See the route that data takes and where it’s saved, what leaves your machines, how many machines to use, and what happens when one stops.
how-it-works-heading = <span class="phrase">How it works</span> <span class="phrase">and where data goes</span>
how-it-works-says = Your prompts, replies, and code are never sent to Gasho’s developers.

how-it-works-choose-data = Data to show
how-it-works-figure = The app, the Gasho server, gasho-daemon, and the agents are all on your own machines. AI services, GitHub, and Gasho’s developers are outside of them
how-it-works-outside = External services
how-it-works-app-does = Shows the screens
how-it-works-server-does = Relays the traffic
how-it-works-daemon-does = Manages sessions
how-it-works-agents = Agents
how-it-works-agents-names = Claude Code, etc.
how-it-works-ai = AI services
how-it-works-ai-names = Anthropic, OpenAI, etc.
how-it-works-github-has = Code, PRs, plugins
how-it-works-maker-has = Update checks, downloads
how-it-works-never = Not sent
how-it-works-always-on = Always-on machine (Mac or Linux)
how-it-works-keeps-all = Saved: full text
how-it-works-keeps-first = Saved: first { $keptLetters } chars
how-it-works-keeps-repository = Saved: repository
how-it-works-keeps-login = Saved: login

how-it-works-goes = Route
how-it-works-kept = Where it’s saved
how-it-works-sent = Sent to
how-it-works-record-kept = Anthropic also keeps a record of Claude Code conversations.
how-it-works-prompt = Prompts
how-it-works-prompt-goes = App → Gasho server → gasho-daemon → agent → AI service
how-it-works-prompt-kept = In full on the machine that runs the agent
how-it-works-prompt-kept-more = The first { $keptLetters } characters of a prompt stay on the Gasho server for { $eventDays } days. A scheduled prompt is kept in full until it’s sent.
how-it-works-prompt-to = AI services
how-it-works-answer = Replies
how-it-works-answer-goes = AI service → agent → gasho-daemon → Gasho server → app
how-it-works-answer-kept = In full on the machine that runs the agent
how-it-works-answer-kept-more = The first { $keptLetters } characters of a reply stay in the notifications on the Gasho server for { $notificationDays } days.
how-it-works-answer-to = AI services, and Anthropic to write conversation headings
how-it-works-files = Code
how-it-works-files-goes = Agent → AI services and GitHub
how-it-works-files-kept = On the machine that runs the agent
how-it-works-files-kept-more = Only the parts shown in the app pass through the Gasho server.
how-it-works-files-to = AI services, and GitHub when you push
how-it-works-login = Login
how-it-works-login-goes = Agent → AI service
how-it-works-login-kept = On the machine that runs the agent
how-it-works-login-kept-more = Gasho never sends your saved login. Login codes and API keys you enter in the app pass through the Gasho server.
how-it-works-login-to = The AI service you log in to
how-it-works-updates = Update checks
how-it-works-updates-goes = App and Gasho server → Gasho’s developers and GitHub
how-it-works-updates-kept = Not saved
how-it-works-updates-to = Gasho’s developers and GitHub

how-it-works-services = What leaves your machines
how-it-works-services-says = Gasho’s developers receive only update checks and download requests.
how-it-works-data = What, and when
how-it-works-to = Sent to
how-it-works-stop = Can you turn it off?
how-it-works-can = Can be turned off
how-it-works-can-partly = Can be turned off in part
how-it-works-cannot = Can’t be turned off
how-it-works-anthropic = Anthropic
how-it-works-work = Prompts, replies, and the files agents read
how-it-works-work-when = While an agent works
how-it-works-work-stop = Agents need it to work
how-it-works-record = Conversation records, which Anthropic also keeps
how-it-works-record-when = While a Claude Code session is open
how-it-works-record-stop = <a href="/docs/iphone/#会話の記録の保存先">Turn it off in the settings of Claude Code</a>
how-it-works-title = Prompts and replies, to write a heading for each conversation
how-it-works-title-when = Each time a reply is done, with any agent
how-it-works-title-stop = <a href="/docs/usage/#会話の表示">Use the first line of the reply as the heading</a>
how-it-works-release = Update checks and downloads
how-it-works-release-when = While Gasho is running, and when you install or update it
how-it-works-release-to = Gasho’s developers and GitHub
how-it-works-release-stop = <a href="/docs/spec/#外部に送信されるデータ">Turn off the checks by the Gasho server</a>
how-it-works-others = Screenshots, image downloads, and plugin traffic
how-it-works-others-when = When each of these features runs
how-it-works-others-to = AI services, image hosts, and others
how-it-works-others-stop = <a href="/docs/spec/#外部に送信されるデータ">See where it all goes, and how to turn it off</a>

how-it-works-machines = Choose how many machines to use
how-it-works-machines-says = Data takes the same route, however many you use.
how-it-works-one = With 1 machine, work stops when you close your computer
how-it-works-one-machine = Your computer (Mac or Linux)
how-it-works-one-link = See how to install it on one machine
how-it-works-two = With 2 machines, work goes on after you close your computer
how-it-works-two-link = See how to install it on another machine
how-it-works-many = With 3 or more machines, you can pick one for each task
how-it-works-many-link = See how to add a machine

how-it-works-stops = What happens when a machine stops
how-it-works-stops-more = See every case
how-it-works-stops-before = Before
how-it-works-stops-while = While it’s stopped
how-it-works-stops-after = After it’s back
how-it-works-stops-goes-on = Goes on
how-it-works-stops-stopped = Stopped
how-it-works-stops-work = Work

how-it-works-stops-computer = You close the computer you’re using
how-it-works-stops-computer-short = With 2 or more machines, work goes on
how-it-works-stops-computer-while = You can open it on another computer
how-it-works-stops-computer-after = You can read the replies you missed
how-it-works-stops-sleep = The machine that runs the agents goes to sleep
how-it-works-stops-sleep-short = With 1 machine, closing your computer also stops the work
how-it-works-stops-away-while = You can’t send prompts
how-it-works-stops-away-after = Reconnects automatically
how-it-works-stops-restart = You restart the machine that runs the agents
how-it-works-stops-restart-short = Work in progress is interrupted
how-it-works-stops-restart-after = Open the conversation to resume it
