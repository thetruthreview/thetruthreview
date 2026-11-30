// Builds the 1200x630 Open Graph card for /kerafirmpro, same layout as the
// other product pages: headline on the left, pack art on the right, logo below.
import sharp from "sharp";

const W = 1200, H = 630;
const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#0E5A68"/><stop offset="0.55" stop-color="#0A4450"/><stop offset="1" stop-color="#062A34"/>
</linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#g)"/>
<text x="64" y="92" font-family="Nunito,Arial,sans-serif" font-size="25" font-weight="800" letter-spacing="2.5" fill="#9ECFD3">INDEPENDENT REVIEW · 2027</text>
<text x="64" y="176" font-family="Nunito,Arial,sans-serif" font-size="64" font-weight="900" fill="#ffffff">KerafirmPro</text>
<text x="64" y="248" font-family="Nunito,Arial,sans-serif" font-size="44" font-weight="900" fill="#6FD39A">Ingredients, Price</text>
<text x="64" y="304" font-family="Nunito,Arial,sans-serif" font-size="44" font-weight="900" fill="#6FD39A">&amp; How to Use</text>
<text x="64" y="382" font-family="Nunito,Arial,sans-serif" font-size="27" font-weight="800" fill="#EAF5F5">Undecylenic Acid 5% · Tea Tree · Aloe</text>
<text x="64" y="424" font-family="Nunito,Arial,sans-serif" font-size="27" font-weight="800" fill="#EAF5F5">60-day money-back guarantee</text>
</svg>`);

const art = await sharp("public/kerafirmpro/images/kerafirmpro-hero.webp")
  .resize({ height: 500 })
  .png()
  .toBuffer();
const { width: aw } = await sharp(art).metadata();

const logo = await sharp("public/logo.png").resize({ width: 250 }).png().toBuffer();
const { height: lh } = await sharp(logo).metadata();

await sharp(bg)
  .composite([
    { input: art, left: W - aw + 30, top: 70 },
    { input: logo, left: 64, top: H - lh - 44 },
  ])
  .jpeg({ quality: 86 })
  .toFile("public/kerafirmpro/images/kerafirmpro-og.jpg");

console.log("og done");
