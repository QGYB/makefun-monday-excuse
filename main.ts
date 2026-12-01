import { mkdirSync, writeFileSync } from "node:fs";
import * as path from "node:path";

const excuse = "I can't work this Monday. My browser tool signed in as me, saw my 8 a.m. standup, and clicked 'This wasn't me.'";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), excuse, "utf8");
