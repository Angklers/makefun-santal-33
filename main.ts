import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A beginner's Santal 33-inspired recipe, weighed at the kitchen table.
const entry = `Santal 33-inspired kitchen-table perfume (100 g, ~20% strength): dry sandalwood, powdery iris, soft leather.
Weigh (0.1 g scale) into a clean glass bottle: perfumer's alcohol 80.0 g; sandalwood oil 7.0 g; cedarwood oil 3.0 g; ambroxan 2.5 g; iris accord 2.0 g; leather accord 1.8 g; papyrus (cypriol) oil 1.5 g; cardamom oil 1.2 g; violet (alpha-ionone) 1.0 g. Total 100.0 g.
1) Add ambroxan and iris to the alcohol first; swirl and stand in warm water 10 minutes until dissolved, cap loose (pressure). No flame: alcohol is flammable.
2) Add sandalwood, cedar, papyrus and leather, then violet and cardamom last. Cap and shake 1 minute.
3) Macerate in a cool, dark cupboard 14 days, shaking daily for the first week. Test on a paper strip on days 7 and 14; cure 2 more weeks if the leather still bites, then decant to a spray bottle.
Patch test first: dab a little on the inner elbow, wait 48-72 hours, and do not use it if skin itches or reddens. Avoid eyes, broken skin and children.`;

console.log(entry);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
} catch {
  // Printing the recipe is the entry; the file copy is best-effort.
}
