# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

download-about = Download Gasho for macOS, Windows, or Linux. Choose your computer and where the agents run to see what you need and how to set it up.
download-says = Choose your setup, then follow the { $count } steps in order.

download-system = Your computer
download-place = Where agents run
download-place-here = This computer
download-place-there = Another machine, over SSH
download-here-macos = This Mac
download-here-windows = This Windows PC
download-here-linux = This Linux machine
download-other = Another machine
download-other-needs = <span class="phrase">A Mac with Apple silicon,</span> <span class="phrase">or Linux on x86_64</span>
download-sleep = When it sleeps, the agents stop working too.
download-get = Download it on this page
download-use = Start using the app
download-together = You need all { $count } of these
download-program-app = App
download-program-app-does = Sends your prompts
download-program-server = Gasho server
download-program-server-does = Relays the traffic
download-program-daemon-does = Manages the sessions
download-program-agent = Claude Code, etc.
download-program-agent-does = Does the work you ask for
download-needs-macos = For Macs with Apple silicon
download-needs-windows = For Windows on x64
download-needs-linux = For Linux on x86_64 with glibc { $glibc } or later (Ubuntu { $ubuntu } or later, Debian 12 or later)
download-app = Download the app
download-packages = You can also get a deb or an rpm from the <a href="{ $href }">release on GitHub</a>.
download-file = { $kind } · { $megabytes } MB
download-phone = Gasho doesn’t support phones or tablets. Open this page on a computer.

download-setup = Set up the rest in the app
download-open = Install the app
download-open-macos = Open <a href="{ $href }">the file you downloaded</a>, move <code>{ $app }.app</code> to the Applications folder, and open it.
download-open-windows = Open <a href="{ $href }">the file you downloaded</a> to install the app, then open <code>{ $app }</code> from the Start menu. It isn’t signed yet, so SmartScreen may show a warning. If it does, click “More info”, then “Run anyway”.
download-open-linux = Make <a href="{ $href }">the file you downloaded</a> executable and open it with these commands.
download-open-packages = Install a deb with <code>sudo apt install ~/Downloads/gasho-canary_*_amd64.deb</code>, or an rpm with <code>sudo dnf install ~/Downloads/gasho-canary-*.x86_64.rpm</code>. Then open <code>{ $app }</code> from your list of apps.
download-quick = Go through the quick setup
download-quick-choose = Click “{ $appSetupStart }”, and choose “{ $appSetupQuick }”. gasho-daemon is installed automatically.
download-quick-agent = Click “{ $appSetupInstall }” for Claude Code or another agent you use, then log in to it. If you’ve already installed one, you can use it as it is. You can set up Git and the GitHub CLI on the same screen.
download-quick-open = Click “{ $appSetupOpen }”. You’re done when “{ $appHome }” opens.
download-quick-more = To use plugins or screen control, or to connect from other devices, you need a Gasho server. You can add one later with “{ $appSetupServers }”.
download-other-ready = Get the other machine ready
download-other-ready-ssh = Make sure this computer can connect to it with <code>ssh</code>. Both a password and <a href="/docs/daemon-setup/#ssh-の鍵で接続できるようにする">an SSH key</a> work. On Linux, it also needs curl.
download-other-ready-sleep = <a href="/docs/daemon-setup/#マシンやプログラムが停止したとき">Set it to never sleep</a>, because work stops while it sleeps.
download-other-ready-vps = For a VPS or another machine outside your LAN, <a href="/docs/hub-setup/#vps-にインストールする">set up Tailscale first</a>.
download-servers = Go through the server setup
download-servers-choose = Click “{ $appSetupStart }”, and choose “{ $appSetupServers }”. Then go through these 3 screens.
download-servers-machines = Machines
download-servers-machines-does = Click “{ $appSetupAdd }”, and enter a display name, and <code class="one-word">user@address</code> as the host name. The first time you connect to a machine, check its fingerprint. Once it’s connected, click “{ $appSetupNext }”.
download-servers-relay = Relay server
download-servers-relay-does = Choose the machine to install the Gasho server on, and click “{ $appSetupInstall }”. If you have several, choose one that is always on.
download-servers-software = Other software
download-servers-software-does = Install Claude Code or another agent you use, and log in to it. You can set up Git and the GitHub CLI on the same screen. Then click “{ $appSetupOpen }”.
download-servers-connected = You’re done when “{ $appHome }” shows the machine’s name and “{ $appOnline }”.
download-servers-have = If you already have a Gasho server, click “{ $appSetupHaveServer }”, and enter its address and a registration code.
download-hooks = Get permission requests in the app
download-hooks-text = You’re done when you see a line starting with <code>installed Gasho hooks into</code>. This adds settings to <code>~/.claude/settings.json</code>, but <code>claude</code> in your terminal still asks you as before.
download-hooks-open = Open a terminal (PowerShell on Windows), and run this command. You don’t need it <a href="/docs/#codex-だけで使う場合">if you only use Codex</a>.
download-other-hooks = Connect to the other machine with <code>ssh</code>, and run this command. You don’t need it <a href="/docs/#codex-だけで使う場合">if you only use Codex</a>.

download-first = Start your first session
download-first-repository = Click “{ $appAddRepository }” { $icon } to the right of “worktree” in the sidebar, and choose one from the list. The list shows the repositories on the machine that runs the agents. If yours isn’t there, enter the path of its folder, or get it with “{ $appClone }” (needs the <a href="/docs/daemon-setup/#セットアップを確認する">GitHub CLI</a>).
download-first-session = Choose the worktree under the repository’s name, and click “+” to the right of the tabs. If asked to confirm, check what is in the folder, then click “{ $appTrust }”.
download-first-send = Write a prompt in the message box, and send it.
download-next-trouble = If something goes wrong
download-next-terminal = Continue a conversation from the terminal
download-next-away = Connect while you’re away
download-by-command = Install with commands
download-old-app = Earlier versions of the app
