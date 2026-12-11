import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText = "Battery at 1%. Sending your Incognito history to the printer — paper outlives us both.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, `${entryText}\n`, "utf8");
chmodSync(entryPath, 0o644);
