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

// The gate: entry.txt must be UTF-8 text of 1 to 180 characters, not only
// whitespace, on a single line. Refuse to write anything that breaks it
// rather than submit an invalid entry.
const body = LINE.replace(/\n/g, " ").trim();
if (body.length < 1 || body.length > 180) {
  throw new Error(`entry is ${body.length} characters, must be 1-180`);
}
if (/\s{2,}/.test(body)) {
  throw new Error("entry has a double space; keep it one clean spoken quip");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), body + "\n", "utf8");
console.log(`Wrote ${body.length} characters to ${join(outDir, "entry.txt")}`);
