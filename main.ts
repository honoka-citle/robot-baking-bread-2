import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copies the bundled picture — a tiny flour-dusted kitchen robot
// proudly hoisting a sourdough loaf bigger than itself, flour
// footprints and a toppled flour bag across the counter — to the
// output directory. Wordless: scale contrast carries the joke.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
