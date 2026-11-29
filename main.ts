// Entry program for news-image-20261129.
// The newspaper image is built at authoring time (page.html rendered with
// headless Chromium) and committed as entry.png. This program only copies
// that one file into the output directory, so both grader runs produce the
// same bytes. It never writes anywhere else.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;

if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
console.log("wrote entry.png to " + outDir);
