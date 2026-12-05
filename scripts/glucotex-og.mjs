// Builds the 1200x630 Open Graph card for /glucotex/de, same layout as the
// other product pages but in German, in the brand's wine palette.
import sharp from "sharp";

const W = 1200, H = 630;
const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#B3202A"/><stop offset="0.55" stop-color="#7A1A20"/><stop offset="1" stop-color="#2A1416"/>
</linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#g)"/>
<text x="64" y="92" font-family="Nunito,Arial,sans-serif" font-size="25" font-weight="800" letter-spacing="2.5" fill="#F1DAD8">UNABH&#xC4;NGIGER TEST &#xB7; 2027</text>
<text x="64" y="176" font-family="Nunito,Arial,sans-serif" font-size="64" font-weight="900" fill="#ffffff">Glucotex</text>
<text x="64" y="248" font-family="Nunito,Arial,sans-serif" font-size="42" font-weight="900" fill="#F6D35E">Inhaltsstoffe, Preise</text>
<text x="64" y="304" font-family="Nunito,Arial,sans-serif" font-size="42" font-weight="900" fill="#F6D35E">&amp; Einnahme</text>
<text x="64" y="382" font-family="Nunito,Arial,sans-serif" font-size="27" font-weight="800" fill="#FBF3F2">Chrom &#xB7; Zink &#xB7; Magnesium</text>
<text x="64" y="424" font-family="Nunito,Arial,sans-serif" font-size="27" font-weight="800" fill="#FBF3F2">60 Tage Geld-zur&#xFC;ck-Garantie</text>
</svg>`);

const art = await sharp("public/glucotex/images/glucotex-hero.webp").resize({ width: 580 }).png().toBuffer();
const { width: aw, height: ah } = await sharp(art).metadata();

const logo = await sharp("public/logo.png").resize({ width: 250 }).png().toBuffer();
const { height: lh } = await sharp(logo).metadata();

await sharp(bg)
  .composite([
    { input: art, left: W - aw + 8, top: Math.round((H - ah) / 2) },
    { input: logo, left: 64, top: H - lh - 44 },
  ])
  .jpeg({ quality: 86 })
  .toFile("public/glucotex/images/glucotex-og.jpg");

console.log("og done");
