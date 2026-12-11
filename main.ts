import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Battery at 1%. Sending your Incognito history to the printer — paper outlives us both.";

const OUTPUT_FILE = "entry.txt";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, OUTPUT_FILE);
writeFileSync(file, entry + "\n", "utf8");
chmodSync(file, 0o644);
