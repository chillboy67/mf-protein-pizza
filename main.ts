import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pitch the 1 kg High-Protein Pizza: a pitch for a 1 kg pizza recipe
// with concrete ingredients and amounts, practical for a home oven,
// under 600 characters. The parts add up to a full kilo and 154 g of
// protein, and the crust is chicken mince, egg, oat flour and cheese.
const entry =
  "The 1 kg High-Protein Pizza: 250g chicken-breast mince crust (blended with 1 egg, 40g oat flour, 80g low-fat cottage cheese), 120g tomato passata, 150g light mozzarella, 100g sliced chicken breast, 60g turkey pepperoni, 100g mushrooms, 20g parmesan, handful of spinach. 38g protein per quarter, 154g in the whole kilo. Bake at 220C for 14 minutes until the cheese bubbles and the edges crisp. It eats like a real pizza — chewy crust, molten cheese, salty pepperoni — and the second slice is basically a gym session you can chew.";

// No trailing newline: the gate counts every character, and the
// pitch has to fit in one line with nothing extra attached.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry (${entry.length} chars) to ${join(outDir, "entry.txt")}`);
