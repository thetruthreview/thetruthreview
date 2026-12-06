// Hero photo test: the packshot on a wood block with mulberry leaves and
// cinnamon — the two plant extracts the label shows. The source is 2000x2000
// with the subject pushed into the lower right, so it is trimmed to the
// subject first, then capped to a height the tightened hero can take.
import sharp from "sharp";

const SRC = process.argv[2];
const OUT = "public/glucotex/images/glucotex-hero-photo.webp";

const img = sharp(SRC).trim({ threshold: 2 });
const { info } = await img.toBuffer({ resolveWithObject: true });
console.log(`trimmed to ${info.width}x${info.height}`);

await sharp(SRC)
  .trim({ threshold: 2 })
  .resize({ width: 900, kernel: "lanczos3" })
  .webp({ quality: 82 })
  .toFile(OUT);

const m = await sharp(OUT).metadata();
console.log(`${OUT}: ${m.width}x${m.height}`);
