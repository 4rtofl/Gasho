# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### カンバン, in its pictures (components/plugins/kanban/). Its columns are in app.ftl, as the app's other pictures have them.

plugins-kanban-done = 完了

# Why a card is in its column.
plugins-kanban-why-no-pull = PR がまだない
plugins-kanban-why-working = Claude が作業している
plugins-kanban-why-asks = Claude が答えを待っている
plugins-kanban-why-ci = CI が動いている
plugins-kanban-why-ci-failed = CI が落ちた
plugins-kanban-why-review = PR がレビュー待ち
plugins-kanban-why-merged = マージ済み

# Pull requests.
plugins-kanban-og-image-pull = OGP 画像を追加
plugins-kanban-contact-form-pull = お問い合わせフォームを追加

plugins-kanban-count = { $repositories } 個の repo・{ $cards } 枚のカード
plugins-kanban-updated = { $time } 更新
# A column without cards.
plugins-kanban-empty = なし

# The menu of a card.
plugins-kanban-menu-implement = Issue を実装する
plugins-kanban-menu-open = { $session } を開く
plugins-kanban-menu-block = Blocked にする
