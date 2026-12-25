# SPDX-FileCopyrightText: 2026 4rtofl
#
# SPDX-License-Identifier: MPL-2.0

### Word Meaning, in its pictures (components/plugins/word-meaning/).

## The window under the word

# Its heading, and the button that asks.
plugins-word-meaning-ask = 意味を調べる
plugins-word-meaning-asking = 意味を調べています…
plugins-word-meaning-again = もう一度調べる

## The conversation. { $word } is the word that gets selected

plugins-word-meaning-same = 再送時も同じ番号を付けるため、この処理は{ $word }です。
plugins-word-meaning-same-word = 冪等
plugins-word-meaning-same-means = ここでは、同じ問い合わせが何度届いても、受け付けるのは 1 回だけになること。
plugins-word-meaning-conflict = main を取り込んだ際に <code>form.ts</code> で{ $word }したため、新しい書き方に合わせて修正しました。
plugins-word-meaning-conflict-word = 衝突
plugins-word-meaning-conflict-means = ここでは、main とこの worktree で同じ行が別々に変更され、どちらを残すか決める必要があること。

## The card, with the first of the two words

plugins-word-meaning-card = 同じリクエストが二度届いても結果は変わりません。この処理は{ $word }です。通信が途切れても、そのまま再送できます。
plugins-word-meaning-card-means = 同じ操作を何度実行しても、結果が変わらないこと。ここでは、二重に送信しても注文が増えないこと

## One word in two answers

plugins-word-meaning-token = トークン
plugins-word-meaning-token-login = ログインすると、サーバーが{ $word }を返します。画面側でこれを保存し、通信のたびに送信します。
plugins-word-meaning-token-login-means = ログイン済みであることを示す文字列。ここでは、通信のたびに送って、本人かどうかの確認に使う。
plugins-word-meaning-token-length = この指示は長く、1 回で 9,000 { $word }を消費します。例を 2 つに減らすと、半分ほどになります。
plugins-word-meaning-token-length-means = AI が文章を処理する際の最小単位。ここでは、指示の長さを表すのに使っている。
