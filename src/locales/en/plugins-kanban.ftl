# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

plugins-kanban-done = Done

plugins-kanban-why-no-pull = No PR yet
plugins-kanban-why-working = Claude is working
plugins-kanban-why-asks = Claude is waiting for an answer
plugins-kanban-why-ci = CI is running
plugins-kanban-why-ci-failed = CI failed
plugins-kanban-why-review = PR awaiting review
plugins-kanban-why-merged = Merged

plugins-kanban-og-image-pull = Add OG images
plugins-kanban-contact-form-pull = Add a contact form

plugins-kanban-count = { $repositories ->
    [one] { $repositories } repo
   *[other] { $repositories } repos
} · { $cards ->
    [one] { $cards } card
   *[other] { $cards } cards
}
plugins-kanban-updated = Updated at { $time }
plugins-kanban-empty = None

plugins-kanban-menu-implement = Implement the issue
plugins-kanban-menu-open = Open { $session }
plugins-kanban-menu-block = Mark as Blocked
