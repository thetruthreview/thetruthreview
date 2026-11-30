// Builds public/kerafirmpro/images/* from the brand assets in the scratchpad.
// Brand pack art is used as-is (never redrawn); only resize/crop/convert here.
import sharp from "sharp";
import { mkdirSync, copyFileSync } from "node:fs";

const SRC = "C:/Users/jhona/AppData/Local/Temp/claude/249faaec50da4367/012a9a23-14f6-4ecc-81c8-7e0023ec1a96/scratchpad/kera";
const OUT = "public/kerafirmpro/images";
mkdirSync(OUT, { recursive: true });

const fit = (file, out, size) =>
  sharp(`${SRC}/${file}`)
    .trim({ threshold: 5 })
    .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 88 })
    .toFile(`${OUT}/${out}`);

await fit("tsl-prod.png", "kerafirmpro-hero.webp", 1000);
await fit("prod_1_bottle.png", "kerafirmpro-2-bottles.webp", 840);
await fit("prod_3_bottle.png", "kerafirmpro-3-bottles.webp", 920);
await fit("prod_6_bottle.png", "kerafirmpro-6-bottles.webp", 1040);

// Label: trim the white margin, cap width at the house 982px.
await sharp(`${SRC}/label.png`)
  .trim({ threshold: 10 })
  .resize({ width: 982, withoutEnlargement: true })
  .webp({ quality: 90 })
  .toFile(`${OUT}/kerafirmpro-label.webp`);

// Bonus covers: 460x595 portrait crops centred on the book.
const bonuses = [
  ["bonus1-1.png", "bonus-1-the-skin-reset.webp", 0.493],
  ["bonus2-2.png", "bonus-2-fresh-steps.webp", 0.47],
  ["bonus3-3.png", "bonus-3-pain-free-motion.webp", 0.50],
];
for (const [file, out, centre] of bonuses) {
  const img = sharp(`${SRC}/${file}`);
  const { width, height } = await img.metadata();
  const w = Math.min(width, Math.round(height * (460 / 595)));
  const left = Math.max(0, Math.min(width - w, Math.round(width * centre - w / 2)));
  await img
    .extract({ left, top: 0, width: w, height })
    .resize(460, 595, { fit: "cover" })
    .webp({ quality: 86 })
    .toFile(`${OUT}/${out}`);
}

// House assets, byte-identical across the site.
copyFileSync("public/vapolung/images/guarantee-badge.webp", `${OUT}/guarantee-badge.webp`);
copyFileSync("public/breathizen/images/payment-cards.webp", `${OUT}/payment-cards.webp`);
for (const b of ["badge-gmp", "badge-fda", "badge-natural", "badge-non-gmo", "badge-usa"])
  copyFileSync(`public/breathizen/images/${b}.webp`, `${OUT}/${b}.webp`);

console.log("done");
