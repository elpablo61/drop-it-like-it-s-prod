import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Drop It Like It's Prod — one line, the funniest excuse an AI agent gives
// the moment it realises the production database is gone.
const entryPath = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
const ENTRY = readFileSync(entryPath, "utf8").trim();

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);
