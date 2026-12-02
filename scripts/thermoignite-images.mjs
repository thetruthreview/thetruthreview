// Builds public/thermoignite/images/* from the brand assets in the scratchpad.
// Brand pack art is used as-is (never redrawn); only resize/crop/convert here.
//
// NOTE ON RESOLUTION: Thermo Ignite ships its pack art small — the 6-bottle
// render is only 503x433 and there is no larger copy on either the main site or
// /dtc-b. The hero is therefore upscaled with lanczos3. It holds up because the
// art is a flat render (smooth gradients, no photographic detail), but if the
// brand ever supplies larger files, re-run this script against them.
import sharp from "sharp";
import { mkdirSync, copyFileSync } from "node:fs";

const SRC = "C:/Users/jhona/AppData/Local/Temp/claude/249faaec50da4367/012a9a23-14f6-4ecc-81c8-7e0023ec1a96/scratchpad/thermo";
const OUT = "public/thermoignite/images";
mkdirSync(OUT, { recursive: true });

// Square, transparent, trimmed — the shape every pack shot on the page uses.
const fit = (file, out, size) =>
  sharp(`${SRC}/${file}`)
    .trim({ threshold: 6 })
    .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: "lanczos3" })
    .webp({ quality: 90 })
    .toFile(`${OUT}/${out}`);

// Hero: the 6-bottle pack, upscaled to twice the 520px slot it renders in.
await sharp(`${SRC}/6.webp`)
  .trim({ threshold: 6 })
  .resize({ width: 1040, kernel: "lanczos3" })
  .webp({ quality: 92 })
  .toFile(`${OUT}/thermoignite-hero.webp`);

await fit("6.webp", "thermoignite-6-bottles.webp", 1040);
await fit("3.webp", "thermoignite-3-bottles.webp", 920);
await fit("2.webp", "thermoignite-2-bottles.webp", 840);
await fit("1.webp", "thermoignite-bottle.webp", 600);

// Bonus covers: the brand mockups are 662x860 (0.770), the page slot is
// 460x595 (0.773) — near-identical, so a plain resize needs no crop.
const bonuses = [
  ["mockup_ebook_gut_detox.webp", "bonus-1-gut-detox.webp"],
  ["mockup_ebook_20_ways_to_turbocharge.webp", "bonus-2-turbocharge-metabolism.webp"],
  ["mockup_ebook_bariatric_hydration.webp", "bonus-3-bariatric-hydration.webp"],
];
for (const [src, out] of bonuses) {
  await sharp(`${SRC}/${src}`)
    .resize(460, 595, { fit: "cover", position: "centre", kernel: "lanczos3" })
    .webp({ quality: 86 })
    .toFile(`${OUT}/${out}`);
}

// House assets, identical on every product page.
copyFileSync("public/vapolung/images/guarantee-badge.webp", `${OUT}/thermoignite-guarantee-seal.webp`);
copyFileSync("public/breathizen/images/payment-cards.webp", `${OUT}/payment-cards.webp`);
for (const b of ["badge-gmp", "badge-fda", "badge-natural", "badge-non-gmo", "badge-usa"])
  copyFileSync(`public/breathizen/images/${b}.webp`, `${OUT}/${b}.webp`);

console.log("thermoignite images ready");
