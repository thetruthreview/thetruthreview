// Builds the 1200x630 Open Graph card for /thermoignite, same layout as the
// other product pages: headline on the left, pack art on the right, logo below.
import sharp from "sharp";

const W = 1200, H = 630;
const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#D5321B"/><stop offset="0.55" stop-color="#B51218"/><stop offset="1" stop-color="#3C0A07"/>
</linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#g)"/>
<text x="64" y="92" font-family="Nunito,Arial,sans-serif" font-size="25" font-weight="800" letter-spacing="2.5" fill="#FFC9A3">INDEPENDENT REVIEW · 2027</text>
<text x="64" y="176" font-family="Nunito,Arial,sans-serif" font-size="64" font-weight="900" fill="#ffffff">Thermo Ignite</text>
<text x="64" y="248" font-family="Nunito,Arial,sans-serif" font-size="44" font-weight="900" fill="#FFCC00">Ingredients, Price</text>
<text x="64" y="304" font-family="Nunito,Arial,sans-serif" font-size="44" font-weight="900" fill="#FFCC00">&amp; How to Use</text>
<text x="64" y="382" font-family="Nunito,Arial,sans-serif" font-size="27" font-weight="800" fill="#FFEDE4">Chromium · L-Carnitine · Green Tea</text>
<text x="64" y="424" font-family="Nunito,Arial,sans-serif" font-size="27" font-weight="800" fill="#FFEDE4">60-day money-back guarantee</text>
</svg>`);

const art = await sharp("public/thermoignite/images/thermoignite-hero.webp")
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
  .toFile("public/thermoignite/images/thermoignite-og.jpg");

console.log("og done");
