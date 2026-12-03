import { writeFileSync, mkdirSync } from "node:fs";

// One Good Line: The Night Market — a single sentence about a night market
// at closing time. Gate: /output/entry.txt, UTF-8, 1-200 characters.
// Sensory detail per the judge brief: grills hissing, coins, fried garlic.
const LINE =
  "At closing time the night market exhales \u2014 grills hiss their last, a vendor counts coins by thumb, and the smell of fried garlic follows you home like a stray dog.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
