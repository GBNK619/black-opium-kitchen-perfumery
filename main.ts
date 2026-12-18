/**
 * Midnight Coffee, Kitchen Batch — entry writer.
 *
 * A tiny deterministic Node program: it checks the recipe text against
 * the competition gate and writes it, byte for byte, as UTF-8
 * entry.txt in MAKEFUN_OUTPUT_DIR (or /output when that is unset).
 * No trailing newline is added, so repeated runs match exactly.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RECIPE: string = "Midnight Coffee, Kitchen Batch — an original inspired-by 10 g spray (20% concentrate), not the proprietary formula. Weigh on a 0.01 g scale: perfumer's alcohol 8.00 g, vanilla oleoresin 0.45 g, coffee CO2 extract 0.40 g, jasmine absolute 10% 0.30 g, orange blossom absolute 10% 0.25 g, patchouli oil 0.20 g, cedarwood oil 0.20 g, pear fragrance oil 0.15 g, pink pepper oil 0.05 g (total 10.00 g). In dark glass, add vanilla, coffee, patchouli and cedar to the alcohol; swirl 30 seconds. Add jasmine and orange blossom, then pear and pink pepper last; cap and shake gently. Macerate cool and dark 14 days, shaking daily for week one, then cure undisturbed 2 days. Decant into a spray bottle labelled (date, ingredients); if cloudy, filter through a coffee filter. Patch-test a drop inside the elbow, wait 24 hours, and do not use if it itches or reddens. Keep from eyes, broken skin, children and flames. Bright pear-pepper, white flowers, then coffee-vanilla on patchouli-cedar.";

function checkGate(candidate: string): void {
  if (candidate.length < 1 || candidate.length > 1000) {
    throw new Error(
      "entry must be between 1 and 1000 characters, got " + candidate.length,
    );
  }
  if (candidate.startsWith(" ") || candidate.endsWith(" ") || candidate.trim() !== candidate) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (candidate.length !== 978) {
    throw new Error(
      "this entry is locked at exactly 978 characters, but it is " +
        candidate.length +
        " characters long",
    );
  }
}

function main(): void {
  const here: string = dirname(fileURLToPath(import.meta.url));
  void here;
  checkGate(RECIPE);
  const targetDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), RECIPE, { encoding: "utf8" });
}

main();
