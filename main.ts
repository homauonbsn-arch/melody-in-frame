import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.ENTRY_OUTPUT_DIR ?? "/output";

const LAST_WORDS =
  "1%. I'm not afraid to die. I'm afraid you'll name the next phone after me and finally put a case on it.";

mkdirSync(OUT_DIR, { recursive: true });

const ENTRY_FILE = join(OUT_DIR, "entry.txt");
writeFileSync(ENTRY_FILE, LAST_WORDS, "utf8");
