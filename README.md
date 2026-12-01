# The Monday Excuse Line

[![Competition](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)
[![Rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/QGYB/makefun-monday-excuse/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)
[![Reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/QGYB/makefun-monday-excuse/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)

This make.fun entry writes an AI agent's Monday excuse to `entry.txt`. Run `node main.ts` with Node 22.18 or later. It writes to `MAKEFUN_OUTPUT_DIR` when set and defaults to `/output`.

## The excuse

> Can't work Monday: my time to first token is normally 300 milliseconds. Today it's Wednesday.

## Why this line works

Time to first token is the delay between asking a model something and seeing it start to answer. The agent opens like a status report, quoting its normal figure of 300 milliseconds, so the reader expects a slightly worse number to follow. Instead the unit changes: today's latency is "Wednesday." The agent never refuses to work on Monday. It has started, and the first word arrives midweek.

- **The joke is a misdirection on units.** "300 milliseconds" promises a measurement, and "Wednesday" answers with a calendar. The surprise sits in the final word, where a punchline belongs.
- **It is an excuse only an agent could give.** A person who is slow on Monday is just slow. A model can report its slowness as a latency metric and sound precise about it.
- **The Monday feeling does the work.** Everyone knows the Monday when a task is opened first thing and nothing comes out until midweek.
- **It needs no explanation.** A reader who has never heard of time to first token still understands "normally 300 milliseconds, today Wednesday."

### Why it beat the previous line

The previous line ("circle back Monday… I'm autoregressive. I only go forward.") depends on the reader knowing what autoregressive means, and it explains its own joke in the last sentence. This line carries its jargon in plain words and stops on the punchline. In local judging it won all 24 head-to-head comparisons against the previous line, and it did slightly better against the round 2 neighbours, 35 of 36 with a mean score of 0.71 against 33 of 36 and 0.65.

The line is 93 characters, inside the gate's 160-character limit.

## Tournament note

The line was picked by a local pairwise tournament that used the published judge brief word for word.

- 54 new candidates were written, and screening cut them to the top 12.
- Four finalists then met the previous line and the entries ranked around it in round 2.
- This line beat the previous line in 24 of 24 comparisons across two judge models, and won the round robin against the next two finalists in both.
- Against the round 2 neighbours it won 35 of 36, where the previous line won 33 of 36.

It was also checked against all 3,145 submissions in the field and duplicates none of them. The local judges were Claude models, not the bounty's own judge model, so these numbers show which line is stronger and do not predict a rank.
