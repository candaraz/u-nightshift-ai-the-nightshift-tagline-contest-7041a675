import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Nightshift Tagline Contest — one tagline, under 15 words, max 100 chars.
const ENTRY_TEXT = "Nightshift measures the real x402 agent-payments economy on-chain — corrections in public.";

// The tagline: names Nightshift and the real x402 agent-payments economy
// it measures on-chain, makes the concrete claim of on-chain measurement,
// and carries the honesty angle — corrections in public.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
