// Builds public/glucotex/images/* from the brand assets in the scratchpad.
// Brand pack art is used as-is (never redrawn); only resize/crop/convert here.
//
// Shared by every country variant of the page (/glucotex/de, /glucotex/at, ...),
// so the files live at /glucotex/images and not under the country folder.
//
// NOTE ON RESOLUTION: the pack renders ship at 600x450 with alpha and there is
// no larger copy on the brand page, so the hero is upscaled with lanczos3. It
// holds up because the art is a flat render, not a photograph.
import sharp from "sharp";
import { mkdirSync, copyFileSync } from "node:fs";

const SRC = "C:/Users/jhona/AppData/Local/Temp/claude/249faaec50da4367/012a9a23-14f6-4ecc-81c8-7e0023ec1a96/scratchpad/glucotex";
const OUT = "public/glucotex/images";
mkdirSync(OUT, { recursive: true });

// Square, transparent, trimmed - the shape every pack shot on the page uses.
const fit = (file, out, size) =>
  sharp(`${SRC}/${file}`)
    .trim({ threshold: 6 })
    .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: "lanczos3" })
    .webp({ quality: 90 })
    .toFile(`${OUT}/${out}`);

// Hero: the 3-pack, upscaled to twice the 520px slot it renders in.
await sharp(`${SRC}/pack-3.webp`)
  .trim({ threshold: 6 })
  .resize({ width: 1040, kernel: "lanczos3" })
  .webp({ quality: 92 })
  .toFile(`${OUT}/glucotex-hero.webp`);

await fit("pack-3.webp", "glucotex-3-packs.webp", 1040);
await fit("pack-2.webp", "glucotex-2-packs.webp", 840);
await fit("pack-1.webp", "glucotex-1-pack.webp", 600);

// Photographs: opaque, so they are cropped rather than letterboxed.
const photo = (file, out, w, h, q = 86) =>
  sharp(`${SRC}/${file}`)
    .resize(w, h, { fit: "cover", position: "centre", kernel: "lanczos3" })
    .webp({ quality: q })
    .toFile(`${OUT}/${out}`);

await photo("hero.webp", "glucotex-pack-photo.webp", 900, 900);
await photo("routine.webp", "glucotex-routine.webp", 920, 920);
await photo("nachmittag.webp", "glucotex-nachmittag.webp", 1200, 800);

// The eight ingredient photos, rendered in a 62px tile (124px for 2x screens).
for (const n of ["chrom", "zink", "magnesium", "zimt", "bittermelone", "gymnema", "maulbeere", "gruentee"])
  await photo(`${n}.webp`, `ing-${n}.webp`, 160, 160, 82);

// House assets, identical on every product page.
copyFileSync("public/vapolung/images/guarantee-badge.webp", `${OUT}/glucotex-guarantee-seal.webp`);
copyFileSync("public/breathizen/images/badge-non-gmo.webp", `${OUT}/badge-non-gmo.webp`);
copyFileSync("public/breathizen/images/payment-cards.webp", `${OUT}/payment-cards.webp`);

console.log("glucotex images ready");
