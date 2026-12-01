import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse = "Can't work Monday: my time to first token is normally 300 milliseconds. Today it's Wednesday.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
