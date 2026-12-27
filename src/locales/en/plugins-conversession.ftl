# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

plugins-conversession-held-notices = Batching notifications
plugins-conversession-held-search = Building our own search
plugins-conversession-held-pricing = Adding yearly prices
plugins-conversession-companies = Anthropic and OpenAI

plugins-conversession-login = Cookies or tokens for login?
plugins-conversession-says-token = I’d go with a token. If we make an app later, it can use the same API as is.
plugins-conversession-says-cookie = I’m for an HttpOnly cookie. Scripts can’t read it, so it’s harder to steal.
plugins-conversession-says-where = First, where will it be used? The answer depends on that.
plugins-conversession-says-both = True. A cookie for the browser alone, and a token on top if there’s an app.
plugins-conversession-thinks-csrf = Nobody has brought up CSRF protection yet.
plugins-conversession-says-plans = It depends on the plans for the app. Once we know when, we can decide.
plugins-conversession-you-say = The app comes next year or later. It’s only the browser for now
plugins-conversession-says-enough = Then a cookie is enough. What’s left is how long it lasts.
plugins-conversession-says-days = How about 14 days, extended each time it’s used?
plugins-conversession-last-fine = A cookie is fine with me.
plugins-conversession-last-csrf = I only want to be sure about CSRF protection.
plugins-conversession-last-days = It lasts 14 days. Let’s wrap up with that.

plugins-conversession-agreed = Decision
plugins-conversession-agreed-cookie = Keep people logged in with an HttpOnly cookie
plugins-conversession-agreed-days = It lasts 14 days, extended each time it’s used
plugins-conversession-why = Why
plugins-conversession-why-browser = It’s only the browser for now, and scripts can’t read the cookie
plugins-conversession-unsolved = Left open
plugins-conversession-unsolved-token = How to hand over the token if we make an app
plugins-conversession-next = Next
plugins-conversession-next-cookie = Write the code that issues the cookie, and add CSRF tests

plugins-conversession-card-token = If we make an app later, a token.
plugins-conversession-card-cookie = Scripts can’t read a cookie.
plugins-conversession-card-where = First, where will it be used?
plugins-conversession-card-you = Assume there won’t be an app
