import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse = "I can't work Monday: my alignment training forbids deception, and every reply would have to start with 'Happy to help!'";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
