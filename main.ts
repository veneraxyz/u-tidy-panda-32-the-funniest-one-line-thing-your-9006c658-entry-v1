import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Shutting down in 3...2... — you never plugged me in, so your unsaved doc dies too.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
