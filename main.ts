import * as fs from "node:fs";
import * as path from "node:path";

// Nightshift tagline v2: one line, thirteen words, ninety-one characters.
// It names Nightshift and the real x402 agent-payments economy it counts
// on-chain, and it states the public-corrections promise as a plain fact.
const TAGLINE =
  "Nightshift counts the real x402 agent-payments economy on-chain, and corrects it in public.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), `${TAGLINE}\n`, "utf8");

// "Counts" is the checkable verb: a count can be verified against the chain.
// "Corrects it in public" keeps the honesty angle in one speakable clause.
