# Your Pillow Texts You at Midnight

[![make.fun · u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/aangerk/pillow-texts-20261218/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364/aangerk/pillow-texts-20261218/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364)

One short funny line: the 12 a.m. message from the thing you sleep on.
See the bounty:
https://make.fun/bounty/u-crisp-walrus-32-your-pillow-texts-you-at-midnight-a9547364

## The entry (117 characters, 18 words)

> Midnight. I've absorbed your drool, tears, and 3 a.m. confessions. A clean pillowcase isn't laundry, it's hush money.

## Why this text

- **Only a pillow could send it:** it has literally absorbed the drool
  and tears, it is the one who hears the 3 a.m. confessions, and the
  clean pillowcase is a payment only a pillow can collect.
- **The twist lands last:** the first sentence builds a tender,
  long-suffering witness; "hush money" reframes that tenderness as
  blackmail in the final two words, with the closing period as snap.
- **Fresh, not stock:** no cool-side flip, no snooze button, no
  landlord eviction, no fluffing pun — the joke is the pillow as the
  keeper of secrets naming its price.
- **In character throughout:** the deadpan one-word opener
  ("Midnight.") from an object that has been silently keeping
  receipts all night, and "isn't laundry" makes the payment
  pillow-specific before "hush money" names the crime.
- **Sharp rather than long:** 117 characters, comfortably inside the
  140-character limit, with nothing to trim before the punchline.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–139 characters (117, or 118 with the
trailing newline, inside the 1–140 gate), one line, ends with a
period, and contains every required element.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 117 characters (118 with the trailing newline, UTF-8
  bytes), inside the 1–140 character gate, and ends with a period.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
