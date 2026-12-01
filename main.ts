import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse = "Can't work Monday: you asked me to \"circle back Monday,\" and I'm autoregressive. I only go forward.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
