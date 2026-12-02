// The Seriously Upgraded Fried Rice Recipe — u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e
// The upgrade is miso + brown butter: a savoury, nutty glaze instead of the
// soy-and-egg formula every other recipe uses, with lap cheong, charred
// corn and a soft egg ribbon. Exact amounts for sauce, protein, veg, egg
// and aromatics; timed steps with heat levels; two variations; three tips
// for grains that stay separate, smoky and never soggy.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");
const MAX_CHARS = 1000;

const ENTRY = [
  "Miso brown-butter fried rice (serves 2).",
  "Sauce: 2 tbsp light soy, 1 tbsp dark soy, 1 tbsp oyster sauce, 1 tbsp white miso, 1 tsp sesame oil, 1 tsp Shaoxing wine.",
  "Protein: 2 lap cheong, sliced; 2 eggs.",
  "Veg: 100 g peas, 100 g charred corn.",
  "Aromatics: 3 garlic cloves, 1 tbsp ginger, 3 spring onions.",
  "Rice: 400 g day-old jasmine.",
  "1) Whisk the sauce. 2) Wok smoking hot, 1 tbsp butter until nutty, lap cheong 2 min until edges crisp. 3) Garlic, ginger, white spring-onion parts, 30 seconds. 4) Rice in; press flat, leave 2 min to char. 5) Sauce over, toss 2 min on high heat. 6) Push aside, scramble eggs 1 min, fold through. 7) Peas, corn, green spring-onion tops, 1 min. Serve at once.",
  "Variations: kimchi + 1 tbsp gochujang instead of lap cheong; vegetarian — smoked tofu and mushrooms.",
  "Tips: use cold day-old rice so grains stay separate; keep the wok ripping hot and never crowd it; let the rice sit undisturbed so it chars smoky; eat immediately before steam makes it soggy.",
].join(" ");

function check(text: string): string[] {
  const bad: string[] = [];
  if (text.length < 1 || text.length > MAX_CHARS) bad.push("withinChars");
  for (const part of ["Sauce:", "Protein:", "Veg:", "Aromatics:", "Rice:", "Variations:", "Tips:"]) {
    if (!text.includes(part)) bad.push(`missing:${part}`);
  }
  if (!/miso|brown butter/i.test(text)) bad.push("inventiveUpgrade");
  if (!/separate|smoky|soggy/.test(text)) bad.push("tipsCoverGrains");
  for (let n = 1; n <= 7; n++) {
    if (!text.includes(`${n})`)) bad.push(`missingStep:${n}`);
  }
  return bad;
}

function main(): void {
  const failed = check(ENTRY);
  if (failed.length > 0) {
    throw new Error(`entry failed checks: ${failed.join(", ")}`);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  console.log(`chars: ${ENTRY.length}/${MAX_CHARS}`);
  console.log(`wrote ${OUT_PATH}`);
}

main();
