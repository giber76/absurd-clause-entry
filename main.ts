// The Absurd Clause Contest — u-donrulezz-the-absurd-clause-contest-035cc0f1
// One original English sentence, max 200 characters, phrased as an absurd
// clause buried deep inside a terms-of-service agreement. The program
// writes the clause to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CLAUSE =
  "The User agrees to surrender, upon reasonable request, one (1) sock of the Company's choosing, such sock to be returned, if at all, at the sole discretion of the sock.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const text = CLAUSE.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`clause must be 1-200 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.split(".").length - 1 !== 1) {
    throw new Error("clause must be a single sentence on one line");
  }

  const entryPath = join(outDir, "entry.txt");
  writeFileSync(entryPath, text, "utf8");

  // Read back and confirm the file holds exactly the validated clause.
  const written = readFileSync(entryPath, "utf8");
  if (written !== text) {
    throw new Error("entry.txt does not match the validated clause");
  }

  console.log(`wrote entry.txt (${text.length} chars)`);
}

main();
