# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

screen-about = An agent views and controls a computer’s screen to check the app you’re building. Figures show how you allow it, how you stop it, and what is left in the records.
screen-heading = Let an agent<br>check your app
screen-senju = Install Gasho Senju, the program for screen control, on the computer that the agent controls.
screen-beta = Beta

screen-policy = How much to allow on test-pc
screen-policy-off = Don’t allow
screen-policy-off-says = It can’t view or control the screen
screen-policy-ask = Always ask
screen-policy-ask-says = Asks for permission to view and to control
screen-policy-view = Allow viewing
screen-policy-view-says = Asks for permission only to control
screen-policy-operate = Allow control
screen-policy-operate-says = Controls the screen without asking
screen-asks-view = It asks for permission before it views the screen.
screen-asks-operate = It asks for permission before it controls the screen.
screen-asks-again = You chose “Just this once”, so it asks for permission again.
screen-goes-free = It goes on without asking.
screen-goes-granted = You allowed it, so it goes on.
screen-through = { $asked ->
    [0] It finished without asking.
    [one] It asked for permission { $asked } time, and finished.
   *[other] It asked for permission { $asked } times, and finished.
}
screen-denied-view = You denied it. It won’t ask for permission again in this session.
screen-denied-operate = You denied it. It won’t ask to control the screen again in this session.
screen-off = Even if it tries to view the screen, it’s refused.
screen-check-request = Check on test-pc that a wrong password doesn’t crash the app
screen-check-answered = Claude’s reply · { $time }
screen-check-answer = A wrong password doesn’t crash it. An error message appears below the field.
screen-wants-view = View the screen of test-pc
screen-wants-operate = Control the screen of test-pc
screen-permission-note = Control includes viewing.
screen-answer-once = Just this once
screen-answer-always = For this session
screen-answer-deny = Deny
screen-computer = Computer the agent controls
screen-computer-says = The screen of test-pc, with the login page of sample-app open
screen-locked-asks = Waiting for permission
screen-locked-refused = Denied
screen-login = Log in
screen-login-mail = Email address
screen-login-password = Password
screen-login-wrong = Wrong password. Enter it again.
screen-login-wrong-short = Wrong password.

screen-stop = Stop it from the keyboard
screen-stop-says = On the computer the agent controls, press these four keys at the same time. Press them again to resume.
screen-stop-link = See how each OS differs

screen-stop-choose = OS of the computer the agent controls
screen-stopped = Stopped
screen-touch-stops = Just touching the mouse stops it, too. Press the four keys to resume.
screen-touch-linux = Which keys you can use and what else stops it depend on the desktop environment.

screen-shots = See where screenshots and text are kept
screen-shots-says = Screenshots show the whole screen. Close anything you don’t want seen, and use a test password.
screen-shots-link = See how to leave no records

screen-left-choose = Data to show
screen-left-shot = Screenshots
screen-left-typed = Typed text
screen-left-call = Type “wrong”
screen-left-nothing = Not kept
screen-left-whole = Kept in full
screen-left-letters = Up to { $typedLetters } characters kept
screen-left-record = Kept in the conversation record
screen-left-sent = Sent here
screen-left-made = Written here
screen-left-computer-shot = Only takes and sends them.
screen-left-computer-typed = Recorded in <code>senju.jsonl</code>. When it goes over { $recordMegabytes } MB, the oldest entries are deleted.
screen-left-server-shot = Only relays them.
screen-left-server-typed = Stays in the record of actions for { $eventDays } days.
screen-left-machine = Machine that runs the agent
screen-left-machine-program = Claude Code, etc.
screen-left-machine-shot = Claude Code saves them in <code>~/.claude/<wbr>projects/</code>.
screen-left-machine-typed = Everything typed is kept.
screen-left-provider = AI service
screen-left-provider-program = Anthropic, OpenAI, etc.
screen-left-provider-shot = The AI model reads the screen.
screen-left-provider-typed = The AI model writes the text to type.

screen-install = Install Gasho Senju
screen-install-says = Get a registration code with “+” on the “{ $appTerminals }” screen of the app, and run this command on the computer the agent controls.
screen-install-link = See the steps for each OS
screen-install-differs = On a Mac, allow Screen Recording and Accessibility, and then reopen Gasho Senju.<br>On Windows, instead of running the command, open the <a href="https://github.com/4rtofl/Gasho.Senju/releases">zip file</a> and enter the URL of the Gasho server and the registration code.<br>It works with Claude Code, Codex, and Antigravity, in sessions you start after installing it.
screen-download = Download Gasho
