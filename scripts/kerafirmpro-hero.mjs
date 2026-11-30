// Composites a clean 6-bottle hero for /kerafirmpro from the brand's own
// single-bottle render. The brand's 6-pack art has a "BEST VALUE" badge burned
// in, which must not appear in the hero (the hero doubles as the /reviews
// thumbnail), so the pack is rebuilt here from the untouched bottle.
import sharp from "sharp";

const S = "C:/Users/jhona/AppData/Local/Temp/claude/249faaec50da4367/012a9a23-14f6-4ecc-81c8-7e0023ec1a96/scratchpad";

const cropped = await sharp(`${S}/kera/prod_1_bottle.png`)
  .extract({ left: 203, top: 0, width: 309, height: 720 })
  .png()
  .toBuffer();
const bottle = await sharp(cropped).trim({ threshold: 5 }).png().toBuffer();
const { width: bw, height: bh } = await sharp(bottle).metadata();

const W = 1040, H = 1040;
const MAX_H = Math.round(H * 0.92);

// Scales left→right; the tallest is the front bottle, drawn last.
const scales = [0.70, 0.76, 0.84, 1.0, 0.84, 0.76];
const FRONT = 3;
const STEP = 0.36; // horizontal advance as a fraction of each bottle's width

const sized = [];
for (const s of scales) {
  const h = Math.round(MAX_H * s);
  const w = Math.round((bw / bh) * h);
  sized.push({ w, h, buf: await sharp(bottle).resize({ height: h }).png().toBuffer() });
}

let x = 0;
for (const b of sized) {
  b.x = x;
  x += Math.round(b.w * STEP);
}
const span = sized[sized.length - 1].x + sized[sized.length - 1].w;
const shift = Math.round((W - span) / 2);

const base = H - Math.round(H * 0.03);
const order = [...sized.keys()].filter((i) => i !== FRONT).concat(FRONT);
const layers = order.map((i) => ({
  input: sized[i].buf,
  left: sized[i].x + shift,
  top: base - sized[i].h - Math.round((MAX_H - sized[i].h) * 0.45),
}));

await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite(layers)
  .webp({ quality: 90 })
  .toFile("public/kerafirmpro/images/kerafirmpro-hero.webp");

console.log("span", span, "shift", shift);
