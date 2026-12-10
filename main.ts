// Phone Dies at 1%: One-Line Joke Contest
// Five drafts were considered; this one won for the recognisable
// "1% lasts forever or dies instantly" panic and the charger punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "At 1%, my phone lasts either 45 minutes or one screenshot — it decides based on how far away the charger is.";

// Gate self-check: one line, 1-140 characters, not only whitespace.
if (line.includes("\n") || line.trim().length === 0 || [...line].length > 140) {
  throw new Error(`entry line fails the gate: ${[...line].length} chars`);
}

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
