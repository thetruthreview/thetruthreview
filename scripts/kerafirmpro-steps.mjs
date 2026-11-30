// Builds the three "As Easy as 1-2-3" photos for /kerafirmpro.
//
// Step 2's source photo has the brand misspelled on the bottle label
// ("Karafirm"). The bottle is a background element already slightly out of
// focus there, so the fix is a feathered blur over it: it reads as depth of
// field and the wrong word is no longer legible. Steps 1 and 3 are untouched.
import sharp from "sharp";

const SRC = "C:/Users/jhona/AppData/Local/Temp/claude/249faaec50da4367/012a9a23-14f6-4ecc-81c8-7e0023ec1a96/images";
const OUT = "public/kerafirmpro/images";

const W = 640, H = 800;

/** Feathered blur over one rectangle of an image. */
async function softBlur(file, box, sigma) {
  const base = sharp(file);
  const { width, height } = await base.metadata();
  const pad = 60;
  const left = Math.max(0, box.left - pad);
  const top = Math.max(0, box.top - pad);
  const w = Math.min(width - left, box.width + pad * 2);
  const h = Math.min(height - top, box.height + pad * 2);

  const patch = await sharp(file).extract({ left, top, width: w, height: h }).blur(sigma).png().toBuffer();
  // A white rect blurred at its edges becomes the patch's alpha channel.
  const mask = await sharp({ create: { width: w, height: h, channels: 3, background: "#000" } })
    .composite([
      {
        input: await sharp({ create: { width: w - pad * 2, height: h - pad * 2, channels: 3, background: "#fff" } }).png().toBuffer(),
        left: pad,
        top: pad,
      },
    ])
    .blur(pad / 2.2)
    .toColourspace("b-w")
    .png()
    .toBuffer();

  const feathered = await sharp(patch).ensureAlpha().joinChannel(mask).png().toBuffer();
  return sharp(file).composite([{ input: feathered, left, top }]).jpeg({ quality: 95 }).toBuffer();
}

const step2 = await softBlur(`${SRC}/122.jpg`, { left: 170, top: 1140, width: 480, height: 540 }, 14);

const steps = [
  [`${SRC}/123.jpg`, "step-1-brush.webp"],
  [step2, "step-2-swab.webp"],
  [`${SRC}/121.jpg`, "step-3-routine.webp"],
];

for (const [src, out] of steps) {
  await sharp(src).resize(W, H, { fit: "cover", position: "centre" }).webp({ quality: 84 }).toFile(`${OUT}/${out}`);
}

console.log("steps done");
