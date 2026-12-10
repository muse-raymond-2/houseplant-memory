// The Houseplant's Long Memory — make.fun bounty entry.
//
// The program writes one line: the note the plant leaves for the
// person who forgot to water it. The line goes to stdout and to
// entry.txt in the output directory, so the judge can read it
// either way. Output is fixed: no clock, no randomness, no network,
// so two runs are byte-for-byte identical.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Polite on the surface, cutting underneath. One concrete detail
// of plant life (brown leaf tips), and it never explains itself.
// The plant remembers longer than the watering can does.
const NOTE =
  "No hard feelings — I just filed every missed Tuesday under my brown leaf tips.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const entryPath = join(outDir, "entry.txt");
  writeFileSync(entryPath, `${NOTE}\n`, "utf8");
  // The grader reads the output folder as another user.
  chmodSync(entryPath, 0o644);

  console.log(NOTE);
}

main();
