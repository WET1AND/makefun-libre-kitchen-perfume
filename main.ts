// Revision after check: 598/800, grams sum to 30.00, kept.
// Entry: inspired-by Libre DIY perfume recipe, cap 800 chars.
// Every ingredient is listed in grams for one 30.00g bottle,
// following the public note pyramid from the brief: lavender,
// mandarin, blackcurrant and petitgrain on top; lavender,
// orange blossom and jasmine in the heart; musk, vanilla,
// cedar and an ambergris-style base underneath.
// Lavender appears twice in the pyramid, so it carries the
// largest oil share at 1.20g; citrus and green notes stay
// small so the floral heart is not drowned at kitchen scale.
// The gram amounts sum to exactly 30.00g, guarded in code,
// because a recipe whose numbers do not add up reads fake.
// Steps cover mixing order, 14-day maceration, and one
// patch-test safety note, as the brief requires.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const parts: Array<[string, number]> = [
  ["perfumer's alcohol", 24.6],
  ["lavender oil", 1.2],
  ["orange blossom absolute", 0.75],
  ["mandarin oil", 0.6],
  ["jasmine absolute", 0.6],
  ["white musk oil", 0.6],
  ["petitgrain oil", 0.45],
  ["vanilla oleoresin", 0.45],
  ["cedarwood oil", 0.45],
  ["blackcurrant bud absolute", 0.3],
];
const total = parts.reduce((s, [, g]) => s + g, 0);
if (Math.abs(total - 30) > 0.001) {
  throw new Error(`grams do not sum to 30.00: ${total.toFixed(2)}`);
}

const text = [
  "Inspired-by Libre, one 30.00g bottle: perfumer's alcohol 24.60g, lavender oil 1.20g, orange blossom absolute 0.75g, mandarin oil 0.60g, jasmine absolute 0.60g, white musk oil 0.60g, petitgrain oil 0.45g, vanilla oleoresin 0.45g, cedarwood oil 0.45g, blackcurrant bud absolute 0.30g.",
  "Mix the oils and absolutes in a clean glass vial, swirl 1 minute, add the alcohol, cap and shake 30 seconds.",
  "Macerate 14 days in a dark cupboard, shaking once daily; rest 24h, then decant into a spray bottle.",
  "Safety: patch-test 1 spray on the inner elbow and wait 24h before wearing; keep away from eyes and flames.",
].join(" ");
const CAP = 800;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} total=${total.toFixed(2)}g`);
