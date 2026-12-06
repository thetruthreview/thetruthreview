// Conversion-funnel pass on the German page.
//
// Measured before the change: the price first appeared at 68% of the page,
// the page ran 27 screens on a phone, and 10 of the 13 CTAs invited the
// reader to "have a look" rather than to order.
//
// German-market reasoning behind the wording:
//  - price and shipping up front; German buyers are used to the PAngV and read
//    a hidden total as evasion, and surprise shipping is the top cart-abandon
//    cause here;
//  - "Kauf auf Rechnung" (Riverty) is the strongest objection-killer in this
//    market - you pay only once the parcel has arrived - so it sits under the
//    main CTAs instead of in a footnote;
//  - risk reversal is stated as law plus guarantee (14 days Widerrufsrecht on
//    top of the 60-day guarantee), because the statutory half cannot be taken
//    away and reads as harder currency than a promise;
//  - the tone stays plain. Superlatives cost trust in this market.
//
// Not done on purpose: no CTA is added to the problem section (#alltag). The
// house method in AGENTS.md keeps the close below the mechanism and keeps the
// product out of the problem section; the sticky bar covers that stretch
// instead.
import { readFileSync, writeFileSync } from "node:fs";

const P = "public/glucotex/de/index.html";
const A = 'href="https://www.fasttrack39.com/PT7PBDZ4/2ZF1D3NB/" rel="sponsored nofollow noopener" target="_blank"';
let s = readFileSync(P, "utf8");

const sub = (from, to, { all = false, min = 1 } = {}) => {
  const n = s.split(from).length - 1;
  if (n < min) throw new Error(`not found (${n}/${min}): ${from.slice(0, 80)}`);
  if (!all && n !== 1) throw new Error(`expected 1, found ${n}: ${from.slice(0, 80)}`);
  s = s.split(from).join(to);
};

// 1. The offer moves into the hero: three packages, the day rate, invoice pay.
sub(`      <a class="btn btn-lg" ${A}>Aktuelle Pakete ansehen →</a>
      <p class="micro">✓ 60 Tage Geld-zurück-Garantie &nbsp;·&nbsp; ✓ Versandkostenfrei ab 2 Packungen</p>`,
`      <div class="heropx">
        <a ${A}><u>1 Packung</u><b>49,95 €</b><i>+ 4,95 € Versand</i></a>
        <a class="best" ${A}><u>3 Packungen</u><b>36,65 €</b><i>versandfrei · 1,22 € pro Tag</i></a>
        <a ${A}><u>2 Packungen</u><b>39,97 €</b><i>versandfrei</i></a>
      </div>
      <a class="btn btn-lg" ${A}>Paket wählen — ab 1,22 € pro Tag →</a>
      <p class="ctasub">🧾 Kauf auf Rechnung möglich — Sie zahlen erst nach Erhalt der Ware</p>
      <p class="micro">✓ 60 Tage Geld-zurück-Garantie &nbsp;·&nbsp; ✓ zusätzlich 14 Tage gesetzliches Widerrufsrecht &nbsp;·&nbsp; ✓ kein Abo</p>`);

// 2. Every remaining CTA names the package, the price or the protection.
sub(`<a class="btn" ${A}>Glucotex beim Anbieter ansehen →</a>`,
    `<a class="btn" ${A}>Zum 3er-Paket — 36,65 € pro Packung →</a>
        <p class="ctasub">90 Tage Vorrat · versandkostenfrei · Einmalkauf ohne Abo</p>`);
sub(`<a class="btn" ${A}>Zu den Paketen des Anbieters →</a>`,
    `<a class="btn" ${A}>Jetzt bestellen — zahlen Sie erst nach Erhalt →</a>
    <p class="ctasub" style="text-align:center">Kauf auf Rechnung über Riverty · PayPal · Kreditkarte</p>`);
sub(`<a class="btn" ${A}>Verfügbarkeit und Preise prüfen →</a>`,
    `<a class="btn" ${A}>Paket sichern — 60 Tage Rückgaberecht →</a>
    <p class="ctasub" style="text-align:center">Plus 14 Tage gesetzliches Widerrufsrecht. Sie gehen kein Risiko ein.</p>`);
sub(`<a class="btn" ${A}>Zum offiziellen Shop →</a>`,
    `<a class="btn" ${A}>Jetzt bestellen — sicher über den offiziellen Shop →</a>
        <p class="ctasub">SSL-verschlüsselt · PayPal, Kreditkarte oder Kauf auf Rechnung</p>`);
sub(`<a class="btn" ${A}>Zur offiziellen Bestellseite →</a>`,
    `<a class="btn" ${A}>Jetzt Paket wählen — direkt zur Kasse →</a>`);

// 3. The three price buttons say which package they buy.
sub(`<a class="btn btn-grey" ${A}>🛒 Jetzt bestellen</a>
          <p class="total">Gesamt: <b>54,90 €</b> inkl. 4,95 € Versand</p>`,
    `<a class="btn btn-grey" ${A}>🛒 1 Packung bestellen</a>
          <p class="total">Gesamt: <b>54,90 €</b> inkl. 4,95 € Versand</p>`);
sub(`<a class="btn btn-lg" ${A}>🛒 Jetzt bestellen</a>
          <p class="total">Gesamt: <b>109,95 €</b> · versandfrei</p>`,
    `<a class="btn btn-lg" ${A}>🛒 3er-Paket bestellen</a>
          <p class="total">Gesamt: <b>109,95 €</b> · versandfrei</p>`);
sub(`<a class="btn btn-grey" ${A}>🛒 Jetzt bestellen</a>
          <p class="total">Gesamt: <b>79,95 €</b> · versandfrei</p>`,
    `<a class="btn btn-grey" ${A}>🛒 2er-Paket bestellen</a>
          <p class="total">Gesamt: <b>79,95 €</b> · versandfrei</p>`);

// 4. The two dead stretches below the mechanism get a close of their own.
sub(`    <p class="center micro" style="margin-top:18px">Zugelassene gesundheitsbezogene Angaben gemäß Verordnung (EU) Nr. 432/2012. Für die fünf Pflanzenextrakte ist keine Angabe zugelassen.</p>`,
`    <p class="center micro" style="margin-top:18px">Zugelassene gesundheitsbezogene Angaben gemäß Verordnung (EU) Nr. 432/2012. Für die fünf Pflanzenextrakte ist keine Angabe zugelassen.</p>
    <div class="center" style="margin-top:26px">
      <a class="btn" ${A}>Paket wählen — ab 36,65 € pro Packung →</a>
      <p class="ctasub">Versandkostenfrei ab 2 Packungen · Kauf auf Rechnung möglich</p>
    </div>`);
sub(`    <p class="micro" style="margin-top:20px">Individuelle Erfahrungen können variieren. Glucotex ist kein Arzneimittel.</p>`,
`    <div style="margin-top:26px">
      <a class="btn btn-lg" ${A}>Risikofrei testen — 109,95 € für 90 Tage →</a>
      <p class="ctasub">Einmalkauf ohne Abo · versandkostenfrei · 60 Tage Geld-zurück-Garantie</p>
    </div>
    <p class="micro" style="margin-top:20px">Individuelle Erfahrungen können variieren. Glucotex ist kein Arzneimittel.</p>`);

// 5. The sticky bar: on a 27-screen phone page the offer must never be
//    more than a thumb away.
sub("</body>",
`<div class="buybar">
  <div class="px"><b>ab 36,65 € pro Packung</b><span>3er-Paket · versandfrei · 1,22 € pro Tag</span></div>
  <a class="btn" ${A}>Paket wählen</a>
</div>

</body>`);

writeFileSync(P, s);
console.log("german funnel pass done");
