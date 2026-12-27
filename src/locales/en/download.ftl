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
download-installer = Download the installer
download-file = { $kind } · { $megabytes } MB
download-later = You’ll open it in step { $step }.
download-phone = Gasho doesn’t support phones or tablets. Open this page on a computer.

download-command = Set up the rest in the terminal
download-ready = Set up git and Claude Code
download-ready-claude = Install <a href="https://code.claude.com/docs/en/overview">Claude Code</a>, then run <code>claude</code> and log in. <a href="/docs/#codex-だけで使う場合">See what to do if you only use Codex</a>
download-ready-macos = If <code>git --version</code> shows a version, git is ready.
download-ready-linux = On Ubuntu, install git and curl with <code>sudo apt install git curl</code>.
download-hub = Install the Gasho server
download-hub-from = This script is from 4rtofl, the developers of Gasho.
download-hub-done = You’re done when you see <code>it answers on port { $hubPort }</code>.
download-daemon = Install gasho-daemon and register it with the server
download-pair-first = Use the Gasho server’s command (gasho-hub) to get a registration code for gasho-daemon.
download-pair-text = The code after <code>registration code:</code> works only once, within { $codeMinutes } minutes. If <code>gasho-hub</code> isn’t found, open a new terminal.
download-pair-paste = Paste the code here to add it to the next command
download-pair-wrong = A registration code has 8 letters and numbers. Copy it again.
download-daemon-text = You’re done when the list at the end has no <code>✗</code>. If there is one, follow the instructions after <code>→</code>.
download-hooks = Get permission requests in the app
download-hooks-text = You’re done when you see a line starting with <code>installed Gasho hooks into</code>. This adds settings to <code>~/.claude/settings.json</code>, but <code>claude</code> in your terminal still asks you as before.
download-connect = Register the app with the server
download-open-macos = Unzip <a href="{ $href }">the app</a>, move <code>{ $app }.app</code> to the Applications folder, and open it.
download-open-linux = Start <a href="{ $href }">the app</a> with these commands. The first line installs libraries it needs to draw its screen.
download-connect-again = In the terminal, get another code for the app.
download-connect-code = Enter it under “{ $appCode }” in the app, and click “{ $appRegister }”. You’re done when “{ $appHome }” opens.

download-remote = Set up the rest with the installer
download-other-ready = Get the other machine ready
download-other-ready-sleep = <a href="/docs/daemon-setup/#マシンやプログラムが停止したとき">Set it to never sleep</a>, because work stops while it sleeps.
download-other-ready-claude = Install git, curl, and <a href="https://code.claude.com/docs/en/overview">Claude Code</a>, then run <code>claude</code> and log in. <a href="/docs/#codex-だけで使う場合">See what to do if you only use Codex</a>
download-other-ready-more = If you used commands to install the Gasho you have now, <a href="/docs/daemon-setup/#マシンを追加する">add the second machine with commands, too</a>.
download-other-ready-vps = For a VPS or another machine outside your LAN, <a href="/docs/hub-setup/#vps-にインストールする">set up Tailscale first</a>.
download-ssh = Connect to it from this computer over SSH
download-ssh-who = user@address
download-ssh-text = You’re ready if it connects without asking for a password or passphrase. If it doesn’t, <a href="/docs/daemon-setup/#ssh-の鍵で接続できるようにする">set up an SSH key</a>.
download-run = Open the installer and follow it
download-run-macos = Unzip <a href="{ $href }">the installer</a>, open <code>Gasho Installer</code>, and go through these 4 screens.
download-run-windows = Unzip <a href="{ $href }">the installer</a>, open <code>gasho-installer.exe</code>, and go through these 4 screens. If SmartScreen shows a warning, click “More info”, then “Run anyway”.
download-run-linux = Extract <a href="{ $href }">the installer</a>, open <code>gasho-installer</code>, and go through these 4 screens.
download-run-daemon = With “+”, add the same <code class="one-word">user@address</code> as in step { $step }. In its row, click “{ $appConnect }”, then “{ $appInstall }”.
download-run-server = Install it on the same machine. If you have several, choose one that is always on.
download-run-app = Install the app on this computer. It’s registered with the Gasho server automatically.
download-run-screen = If you don’t want agents to <a href="/screen/">control a screen</a>, just click “{ $appDone }”.
download-other-hooks = Connect to the other machine with <code>ssh</code>, and run this command.
download-put = Open the app
download-put-macos = Open <code>{ $app }</code> in the Applications folder.
download-put-windows = Enter <code>%LOCALAPPDATA%\Programs\gasho-gpui</code> in the address bar of File Explorer, and open <code>gasho-gpui.exe</code>. It isn’t in the Start menu.
download-put-linux = Open <code>Gasho</code> from your list of apps.
download-put-connected = You’re connected when “{ $appHome }” shows the machine’s name and “{ $appOnline }”.

download-first = Start your first session
download-first-repository = Click “{ $appAddRepository }” { $icon } to the right of “worktree” in the sidebar, and choose one from the list. The list shows the repositories on the machine that runs the agents. If yours isn’t there, enter the path of its folder, or get it with “{ $appClone }” (needs the <a href="/docs/daemon-setup/#セットアップを確認する">GitHub CLI</a>).
download-first-session = Choose the worktree under the repository’s name, and click “+” to the right of the tabs. If asked to confirm, check what is in the folder, then click “{ $appTrust }”.
download-first-send = Write a prompt in the message box, and send it.
download-next-trouble = If something goes wrong
download-next-terminal = Continue a conversation from the terminal
download-next-away = Connect while you’re away
download-only-app = Download only the app
download-old-app = Earlier versions of the app
download-old-installer = Earlier versions of the installer
