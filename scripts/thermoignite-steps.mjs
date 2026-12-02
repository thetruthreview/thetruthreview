// Builds the three "As Easy as 1-2-3" photos for /thermoignite.
//
// The sources are 1493x2000 (3:4) and the page slot is 4:5, so each one is
// cover-cropped on the centre — about 134px of height — and scaled to 640x800.
//
// LABEL CHECK (done before wiring these in): the brand name reads "THERMO
// IGNITE" correctly on all three bottles. The small "WEIGHT LOSS SUPPORT"
// sub-line is correct only in 125; in 124 and 126 the generator garbled it, and
// the leaf emblem differs slightly between the three. Neither is touched up:
// at the rendered size the label is about 86px wide and that sub-line roughly
// 5px tall, so it is well below legibility. Re-check if these are ever reused
// larger.
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const SRC = "C:/Users/jhona/AppData/Local/Temp/claude/249faaec50da4367/012a9a23-14f6-4ecc-81c8-7e0023ec1a96/scratchpad/thermo/steps";
const OUT = "public/thermoignite/images";
mkdirSync(OUT, { recursive: true });

const W = 640, H = 800;

// 125 = filling the dropper, 124 = the drops, 126 = the bottle on the counter.
const steps = [
  ["125.jpg", "step-1-squeeze.webp"],
  ["124.jpg", "step-2-take-it.webp"],
  ["126.jpg", "step-3-twice-a-day.webp"],
];

for (const [src, out] of steps) {
  await sharp(`${SRC}/${src}`)
    .resize(W, H, { fit: "cover", position: "centre", kernel: "lanczos3" })
    .webp({ quality: 84 })
    .toFile(`${OUT}/${out}`);
}

console.log("thermoignite steps ready");
