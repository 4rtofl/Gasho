# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

changelog-about = The changes in every version of Gasho, one line for each version. You can also see who made each change, and its issues and PRs.
changelog-lead = Click a line to see all of its changes.

changelog-search = Search the changes
changelog-found = { $count ->
    [one] Found in { $count } version
   *[other] Found in { $count } versions
}
changelog-not-found = Nothing found. Try other words.
changelog-major = Show only the main changes

changelog-words = What the words mean
changelog-word-app = App
changelog-word-app-is = The desktop app for macOS, Linux, and Windows
changelog-word-web = Web version
changelog-word-web-is = The old browser version (discontinued)
changelog-word-server = Server
changelog-word-server-is = The program that relays the traffic between the app or the web version and the daemon on each machine (gasho-hub)
changelog-word-daemon-is = The program you install on the machines that run agents (gasho-daemon)
changelog-word-senju-is = The program that lets agents control the screen of a computer
changelog-word-plugin = Plugins
changelog-word-installer = Installer
changelog-word-terminals = Devices
changelog-word-terminals-is = The computers and machines registered with Gasho. They’re listed on the “Devices” screen
changelog-word-reactions-is = Starts sessions automatically when something happens on GitHub, or at a time you set
changelog-word-chat-is = A plugin for chatting with AI without choosing a folder

changelog-authors = Made by
changelog-day = { $month ->
    [1] January
    [2] February
    [3] March
    [4] April
    [5] May
    [6] June
    [7] July
    [8] August
    [9] September
    [10] October
    [11] November
   *[12] December
} { $day }, { $year }
changelog-more = and { $count } more
changelog-added = Added and improved
changelog-fixed = Fixed
changelog-internal = { $count ->
    [one] { $count } change to how Gasho is developed ({ $names })
   *[other] { $count } changes to how Gasho is developed ({ $names })
}
changelog-internal-more = { $count ->
    [one] and { $count } change to how Gasho is developed ({ $names })
   *[other] and { $count } changes to how Gasho is developed ({ $names })
}

changelog-hub = The server and the web version before 1.0
changelog-hub-note = Before 1.0, the server and the daemon had separate version numbers. The web version was part of the server. The 0.x versions of the daemon continue until December 5 (0.42), after 1.0 was released.
changelog-daemon = The daemon before 1.0

changelog-feed = Changes in new versions of Gasho
changelog-feed-title = { $version }: { $summary }
