import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Language Roast — Fortran.
// Fortran was declared "legacy" in 1977, yet it still runs the weather
// forecast, nuclear stockpile codes and pension mainframes — in ALL CAPS,
// from source older than your grandfather. That is the roast: it refuses
// to die, and it refuses to lowercase.
const roast =
  "Fortran was declared 'legacy' in 1977 and still runs your weather, your nukes and your pension — in ALL CAPS, on code older than your grandfather.";

// The bounty caps entries at 160 characters; refuse anything outside 1-160.
// This line is 146 characters, safely inside the cap.
if (roast.length < 1 || roast.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${roast.length}`);
}

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, roast + "\n", "utf8");

console.log(`Wrote ${roast.length} characters to ${outFile}`);
