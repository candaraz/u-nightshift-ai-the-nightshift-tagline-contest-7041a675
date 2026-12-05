# Run log — The Nightshift Tagline Contest

## Selection

- Brainstormed 16 candidates across 5 angles (measurement, trust/honesty,
  memorable phrase, developer voice, short/punchy), then ran a pairwise
  tournament (groups, both orderings, winners round-robin, punch-up, final
  3-way). Every candidate kept the criterion-1 cue: names Nightshift and the
  real x402 agent-payments economy measured on-chain.
- Winner: "Nightshift measures the real x402 agent-payments economy on-chain
  — corrections in public."
- Finalists it beat: "Nightshift: the x402 agent-payments economy, measured
  on-chain, corrected in public." (84 chars, 10 words) and "Nightshift
  measures the x402 agent-payments economy on-chain. Corrections included."
  (83 chars, 9 words). The winner won on the active verb "measures", the
  word "real", and the explicit "corrections in public" honesty angle.

## Counts (verified with node)

- Characters: 90 (limit: 100)
- Words: 12 (limit: under 15)
- Rejected in the tournament for exceeding the cap: "Nightshift measures the
  real x402 agent-payments economy on-chain — every payment counted, every
  correction published." (118 chars, 15 words).

## Verification

- Ran `main.ts` twice with node 24.22.1, each time with MAKEFUN_OUTPUT_DIR
  pointed at a different temp dir. Both runs exited 0 and produced
  byte-identical `entry.txt` files matching the chosen line exactly (line +
  trailing newline); file is 93 bytes (90 chars + em dash 2 bytes + newline).
