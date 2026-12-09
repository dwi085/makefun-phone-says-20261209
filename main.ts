// The funniest thing your phone would say — make.fun entry.
// Deterministic: writes the same single line to /output/entry.txt on every run.
// No network, no randomness, no environment input.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'm at 2% and you're still scrolling. If I die mid-video, tell my charger I loved it — and delete my browser history first.";

// Gate check (sealed scorer: UTF-8, 1–200 chars, not only whitespace).
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry out of gate: ${ENTRY.length} chars`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
