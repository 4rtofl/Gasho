# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

plugins-word-meaning-ask = Look up the meaning
plugins-word-meaning-asking = Looking up the meaning…
plugins-word-meaning-again = Look it up again

plugins-word-meaning-same = A retry has the same request number, so this step is { $word }.
plugins-word-meaning-same-word = idempotent
plugins-word-meaning-same-means = Here, however many times the same message arrives, it’s accepted only once.
plugins-word-meaning-conflict = Merging main caused a { $word } in <code>form.ts</code>, so I changed it to match the new style.
plugins-word-meaning-conflict-word = conflict
plugins-word-meaning-conflict-means = Here, the same line was changed in main and in this worktree, and one of the two has to be chosen.

plugins-word-meaning-card = The result is the same even if a request arrives twice. This step is { $word }. If the connection drops, you can just send it again.
plugins-word-meaning-card-means = Doing it many times gives the same result as doing it once. Here, sending it twice doesn’t add a second order.

plugins-word-meaning-token = token
plugins-word-meaning-token-login = When you log in, the server returns a { $word }. The page saves it, and sends it with every request.
plugins-word-meaning-token-login-means = A string that shows you’re logged in. Here, it’s sent with every request to check who you are.
plugins-word-meaning-token-length = This prompt is long: one run uses 9,000 { $word }s. With only 2 examples, it would be about half.
plugins-word-meaning-token-length-means = The smallest unit of text that an AI works with. Here, it measures how long the prompt is.
