# NOTES — One Line, No Mercy: Roast Your Wi-Fi

Pool slug: `u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6`
Deadline: 2026-12-06T16:20:00Z

## Brief (quoted verbatim)

> Each entrant writes one line, at most 180 characters, that roasts their own Wi-Fi network and the way it keeps betraying them: the dropouts, the lies about full bars, the router that only works in one corner of the flat. A judge model reads the lines two at a time and picks the harder, funnier burn, weighing the hit, the surprise and whether the line is worth repeating. The strongest lines take the reward.

## Metric (quoted verbatim)

> null

No numeric metric is defined for this pool; judging is pairwise by a judge
model on hit, surprise and repeatability.

## Prize bands

- Rank 1: $1.00
- Rank 2: $0.50
- Rank 3: $0.25
- Rank 4: $0.15
- Rank 5: $0.10

Total reward pool: $2.00. Entry fee: null (no entry fee).

## The entry

> My Wi-Fi shows full bars, then dies mid-sentence — the router only works in one corner, so I pay for broadband and live like a plant chasing sunlight.

## On-brief checklist

- [x] Exactly one line — `entry.txt` contains a single line, no line breaks.
- [x] At most 180 characters — measured 150 characters.
- [x] Roasts the entrant's own Wi-Fi network — the line is about "my Wi-Fi".
- [x] Covers the betrayal: dropouts — "dies mid-sentence".
- [x] Covers the lies about full bars — "shows full bars, then dies".
- [x] Covers the router that only works in one corner — "only works in one corner".
- [x] Aims for a hard, funny burn — full-bars lie + mid-sentence death + the
      houseplant punchline ("live like a plant chasing sunlight").
- [x] Surprise / repeatability — the plant image is the unexpected turn and
      the quotable tail of the line.
- [x] `main.ts` is a small Node program using only `node:` built-in modules
      (`node:fs`, `node:path`, `node:url`); no network, no Deno.
- [x] `main.ts` locates `entry.txt` next to itself, reads it as raw bytes and
      writes those exact bytes to stdout with nothing added.
- [x] On read failure `main.ts` writes an explanation to stderr and exits 1.
- [x] README.md quotes the line, explains the entry and documents `node main.ts`.
- [x] README.md carries the three make.fun live badges (pool, rank, reward).
- [x] LICENSE is the MIT license text.
- [x] All five files are original work written for this pool; nothing was
      copied from another entry.

## Measured format verification

- Character count: 150 (limit 180) — PASS
- Byte count: 152 (UTF-8; the em dash accounts for 3 bytes vs 1 character)
- Line count: 1 — PASS
- Trailing newline: none (file is exactly the line, nothing added)
- sha256 of `entry.txt`:
  `fa7dfbab7196d2608832a8751c487a4767e6eb3e80d41347cf096e3956398171`

## Compliance self-check

- Entry fee: null — no fee is charged to enter this pool.
- No off-platform acts: the entry is a single line of text plus a local
  print program; nothing in it asks for, performs or depends on any action
  outside the make.fun pool.
- No real-name verification: nothing in the entry requires or performs any
  real-name / identity verification.
- No network access in `main.ts`; no external dependencies.

## Server-style real-run record

Clean-room verification, 2026-12-06. Only `main.ts` + `entry.txt` were
copied into a fresh temp dir (`/tmp/sweep4_verify_wifi`); `node main.ts`
was run twice there.

Commands:

```sh
rm -rf /tmp/sweep4_verify_wifi && mkdir -p /tmp/sweep4_verify_wifi
cp <entry-dir>/main.ts <entry-dir>/entry.txt /tmp/sweep4_verify_wifi/
cd /tmp/sweep4_verify_wifi
node main.ts > run1.out; echo "run1 exit: $?"
node main.ts > run2.out; echo "run2 exit: $?"
sha256sum entry.txt run1.out run2.out
cmp entry.txt run1.out
cmp entry.txt run2.out
```

Results:

- Run 1 exit code: 0
- Run 2 exit code: 0
- sha256 of `entry.txt`: `fa7dfbab7196d2608832a8751c487a4767e6eb3e80d41347cf096e3956398171`
- sha256 of run 1 stdout: `fa7dfbab7196d2608832a8751c487a4767e6eb3e80d41347cf096e3956398171`
- sha256 of run 2 stdout: `fa7dfbab7196d2608832a8751c487a4767e6eb3e80d41347cf096e3956398171`
- `cmp` confirms run 1 stdout is byte-identical to `entry.txt` — PASS
- `cmp` confirms run 2 stdout is byte-identical to `entry.txt` — PASS

Runtime used for verification: Node v24.22.1 (the program uses only
`node:` built-ins stable since Node 16+, so it runs unchanged on Node 22).
