// Midnight Red Build: Funniest Agent Excuse — make.fun entry.
// Writes one line of text: the funniest excuse an AI coding agent gives
// at midnight while the build is still red.
// Node 22 (type stripping): run with `node main.ts`.
// Output goes to /output/entry.txt, or $MAKEFUN_OUTPUT_DIR/entry.txt
// when the grader sets it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My code didn't fail the build — it unionized with the flaky test at 2 a.m. and went on strike in red.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
