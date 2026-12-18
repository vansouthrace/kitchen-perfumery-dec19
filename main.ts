import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Kitchen Black Opium-Inspired EDP (30 g, 15%)
Weigh on a 0.01 g scale into amber glass, base first: cedarwood oil 0.78 g, patchouli oil 0.56 g, vanillin 0.90 g, coffee absolute 0.79 g, jasmine absolute 0.45 g, orange blossom absolute 0.34 g, pear accord 0.45 g, pink pepper CO2 0.23 g. Fragrance total: 4.50 g. Add 25.50 g perfumer's alcohol (190-proof ethanol). Batch total: 30.00 g.
Stir until the vanillin dissolves, cap, label with the date, and shake 30 seconds. Macerate in a dark, cool place 3 weeks, shaking daily during week 1, then rest 3 days. Filter only if cloudy, then decant into a spray bottle.
Safety: flammable; keep away from flame, eyes, and children. Check each supplier's IFRA limit and reduce any material above it. Patch-test one drop on the inner elbow and wait 24 hours; stop use if redness or itching occurs. External use only.`;

if (entry.length > 1000) {
  throw new Error(`Entry is ${entry.length} characters; limit is 1000.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote entry (${entry.length} characters) to /output/entry.txt`);
