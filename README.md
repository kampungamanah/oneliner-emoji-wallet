# One Emoji for Your Wallet Today

![make.fun](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.svg)
![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/kampungamanah/oneliner-emoji-wallet/rank.svg)
![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/kampungamanah/oneliner-emoji-wallet/reward.svg)

Entry for the [One Emoji for Your Wallet Today](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9) bounty on make.fun.

## The entry

🫠 — melting face. The wallet is melting away in front of you: you open
it, watch the balance drip away, and there is nothing left to hold on to.
Funny, painfully accurate, and instantly understood by every trader.

## How it works

`main.ts` (Node 22+, standard library only, no network) writes exactly one
emoji — U+1FAE0, a single code point, no trailing newline, no spaces, no
punctuation — to `/output/entry.txt`. Before writing, it validates that the
entry is exactly one emoji code point, and after writing it verifies the
file on disk round-trips byte-identical, so a bad entry can never slip
through silently.

Run it:

```sh
node main.ts
cat /output/entry.txt   # 🫠
```
