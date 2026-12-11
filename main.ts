const line = "Battery at 1%. Sending your Incognito history to the printer — paper outlives us both.";
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const p = join(outDir, "entry.txt");
writeFileSync(p, line + "\n", "utf8");
chmodSync(p, 0o644);
