// Funnel pass for /glucotex/se — the Swedish twin of scripts/glucotex-funnel-de.mjs.
//
// Same five moves, measured on the Swedish page:
//   1. price in the hero (the page only showed a price at ~67% of the scroll)
//   2. sticky buy bar on mobile (the page is ~27 screens tall on a phone)
//   3. every vague CTA ("Se aktuella paket") rewritten to name price or risk
//   4. the Swedish trust lever in the open: Swish + BankID, not invoice —
//      Kauf auf Rechnung is a German habit, Sweden pays with Swish/Trustly
//   5. the three dead zones (after the benefits block, after the how-to-use
//      block, and the long stretch before the price table) get a CTA
//
// Not done on purpose: no CTA in the problem section, same as the German page.
import { readFileSync, writeFileSync } from "node:fs";

const F = "public/glucotex/se/index.html";
let s = readFileSync(F, "utf8");
const nl = s.includes("\r\n") ? "\r\n" : "\n";
const A = 'href="https://www.fasttrack39.com/PT7PBDZ4/2ZDP2R8N/" rel="sponsored nofollow noopener" target="_blank"';

const sub = (from, to, { all = false, min = 1 } = {}) => {
  const n = s.split(from).length - 1;
  if (n < min) throw new Error(`not found (${n}/${min}): ${from.slice(0, 70)}`);
  if (!all && n !== 1) throw new Error(`expected 1, found ${n}: ${from.slice(0, 70)}`);
  s = s.split(from).join(to);
};

// 1 + 4 — hero: price grid, named CTA, Swish line
sub(
  `      <a class="btn btn-lg" ${A}>Se aktuella paket →</a>${nl}      <p class="micro">✓ 60 dagars pengarna-tillbaka-garanti &nbsp;·&nbsp; ✓ Fri frakt från 2 paket</p>`,
  [
    `      <div class="heropx">`,
    `        <a ${A}><u>1 paket</u><b>695 kr</b><i>+ 69 kr frakt</i></a>`,
    `        <a class="best" ${A}><u>3 paket</u><b>449 kr</b><i>fri frakt · ca 15 kr per dag</i></a>`,
    `        <a ${A}><u>2 paket</u><b>549 kr</b><i>fri frakt</i></a>`,
    `      </div>`,
    `      <a class="btn btn-lg" ${A}>Välj paket — från ca 15 kr per dag →</a>`,
    `      <p class="ctasub">💙 Betala med Swish och Mobilt BankID — klart på några sekunder</p>`,
    `      <p class="micro">✓ 60 dagars pengarna-tillbaka-garanti &nbsp;·&nbsp; ✓ dessutom 14 dagars lagstadgad ångerrätt &nbsp;·&nbsp; ✓ ingen prenumeration</p>`,
  ].join(nl)
);

// 3 — the vague CTAs
sub("Se Glucotex hos tillverkaren →", "Till trepaketet — 449 kr per paket →");
sub("Till tillverkarens paket →", "Beställ nu — betala med Swish →");
sub("Kontrollera pris och tillgänglighet →", "Säkra ditt paket — 60 dagars returrätt →");
sub("Till den officiella butiken →", "Beställ nu — tryggt i den officiella butiken →");
sub("Till den officiella beställningssidan →", "Välj paket nu — direkt till kassan →");
sub("Välj ditt paket →", "Välj paket — från 449 kr per paket →");
// the three pricing buttons were all "Beställ nu"; name the package in each
const PRICE_BTN = [
  ['Ca 23 kr per dag', '🛒 Beställ 1 paket'],
  ['Bara ca 15 kr per dag', '🛒 Beställ trepaketet'],
  ['Ca 18 kr per dag', '🛒 Beställ tvåpaketet'],
];
for (const [marker, label] of PRICE_BTN) {
  const i = s.indexOf(marker);
  if (i < 0) throw new Error(`plan marker not found: ${marker}`);
  const j = s.indexOf(">🛒 Beställ nu</a>", i);
  if (j < 0) throw new Error(`no order button after: ${marker}`);
  s = s.slice(0, j) + `>${label}</a>` + s.slice(j + ">🛒 Beställ nu</a>".length);
}

// 5 — dead zones
sub(
  `    <p class="micro" style="margin-top:20px">Individuella erfarenheter kan variera. Glucotex är inte ett läkemedel.</p>`,
  `    <p class="micro" style="margin-top:20px">Individuella erfarenheter kan variera. Glucotex är inte ett läkemedel.</p>${nl}` +
    `    <p class="center" style="margin-top:22px"><a class="btn btn-lg" ${A}>Pröva utan risk — 1 347 kr för 90 dagar →</a></p>`
);

sub(
  `    <p class="center micro" style="margin-top:18px">Godkända hälsopåståenden enligt förordning (EU) nr 432/2012. För de fem växtextrakten finns inget godkänt påstående.</p>`,
  `    <p class="center micro" style="margin-top:18px">Godkända hälsopåståenden enligt förordning (EU) nr 432/2012. För de fem växtextrakten finns inget godkänt påstående.</p>${nl}` +
    `    <p class="center" style="margin-top:22px"><a class="btn btn-lg" ${A}>Välj paket — från 449 kr per paket →</a></p>`
);

// sticky bar
sub(
  "</body>",
  `<div class="buybar">${nl}  <div class="px"><b>från 449 kr per paket</b><span>trepaket · fri frakt · ca 15 kr per dag</span></div>${nl}  <a class="btn" ${A}>Välj paket</a>${nl}</div>${nl}</body>`
);

writeFileSync(F, s);
console.log("swedish funnel pass done");
