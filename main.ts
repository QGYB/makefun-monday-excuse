import { mkdirSync, writeFileSync } from "node:fs";
import * as path from "node:path";

const excuse = "I can't work this Monday. I compressed 400 unread Slack messages into one token, and now it takes my entire GPU to lift it.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), excuse, "utf8");
