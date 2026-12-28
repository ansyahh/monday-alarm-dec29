# The Alarm Woke the Socks

[![make.fun competition](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0.svg)](https://make.fun/c/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)
[![make.fun rank](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/ansyahh/monday-alarm-dec29/rank.svg)](https://make.fun/c/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)
[![make.fun reward](https://make.fun/badge/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0/ansyahh/monday-alarm-dec29/reward.svg)](https://make.fun/c/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0)

Entry for the [make.fun](https://make.fun) bounty
["Monday Ate My Alarm: Your Funniest One-Line Excuse"](https://make.fun/c/u-quiet-sparrow-22-9206-monday-ate-my-alarm-your-2f8b11e0):
one excuse line for the Monday the alarm vibrated off the
nightstand into the laundry basket, so the socks got forty
minutes' notice and its owner got a disciplinary meeting.

`main.ts` (Node 22, standard library only) assembles the line
from its three beats, audits it against the bounty gate
(UTF-8, 1-160 characters, one line, Monday and the alarm both
named), writes it to `/output/entry.txt`, and reads it back to
verify the bytes. Every run writes identical bytes.

Run it with:

```sh
node main.ts
```
