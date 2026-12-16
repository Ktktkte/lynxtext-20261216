// The Funniest One-Line Text From Your Cat at 3 A.M.
// Dependency-free Node/TypeScript entry: writes exactly one line of
// text to entry.txt inside the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "update: i have moved your keys to a safer location. i will not be disclosing the location.";

// Validate: non-empty, not whitespace-only, single line, at most 120
// characters (UTF-8 text) — the gate rejects anything else unjudged.
if (
  line.trim().length === 0 ||
  line.length > 120 ||
  /[\r\n]/.test(line)
) {
  console.error(`Invalid entry line: ${line.length} characters`);
  process.exit(1);
}

// Output directory: MAKEFUN_OUTPUT_DIR when set, otherwise /output.
// Resolve relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const resolvedOutputDir = outputDir.startsWith("/")
  ? outputDir
  : join(scriptDir, outputDir);

mkdirSync(resolvedOutputDir, { recursive: true });
writeFileSync(join(resolvedOutputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
process.exit(0);
