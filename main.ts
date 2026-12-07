// Astral Age Sprint — entry program.
// Copies the keyframes sheet (keyframes.jpg) next to this file to the
// make.fun output directory as entry.png and prints the output path.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "keyframes.jpg");
if (!existsSync(source)) {
  throw new Error(`keyframes sheet not found next to main.ts: ${source}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const out = join(outDir, "entry.png");
copyFileSync(source, out);
console.log(out);
