// Cutest Cat Picture Showdown — make.fun entry.
// Writes one AI-generated cat picture to /output/entry.png. The picture
// is cat.jpg beside this file (a JPEG, 1024x1024, 160252 bytes — inside
// the gate's 1 MiB / 1024x1024 limits), generated for this entry: a tiny
// fluffy ginger kitten with huge amber eyes, paws over the rim of a
// ceramic teacup, in warm morning light.
// The grader runs this file with Node 22; outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const SRC = new URL("./cat.jpg", import.meta.url).pathname;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (!existsSync(SRC)) {
  throw new Error(`cat picture missing beside main.ts: ${SRC}`);
}
// The gate accepts a whole PNG or JPEG of at most 1 MiB and 1024x1024:
// the file below is a JPEG (the gate names the path entry.png and checks
// the content), 1024x1024 and 160252 bytes, so it fits with room to spare.
const size = statSync(SRC).size;
if (size > 1048576) {
  throw new Error(`cat picture is ${size} bytes, over the 1 MiB gate`);
}
copyFileSync(SRC, join(outDir, "entry.png"));
console.log(`wrote ${size} bytes to ${join(outDir, "entry.png")}`);
