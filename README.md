[![make.fun · u-jackxyz72-the-honest-excuse-edcdb268](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/oy-builds/honest-excuse-20261214/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/oy-builds/honest-excuse-20261214/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)

# The Honest Excuse

One line for your boss about the missed deadline: honest enough that it
might actually work, and slightly too honest to be safe. A working week
compressed into a standup estimate, a "quick sync", a strategic file
rename, and the moment the file finally gets opened.

## Run

Requires Node.js 22 or newer. No dependencies and no network access.

```sh
node main.ts
```

This writes the one-line entry (244 characters) to `/output/entry.txt`,
falling back to `./output/entry.txt` when `/output` is not writable, and
prints the line and its character count. Output is deterministic: every
run writes exactly the same line.
