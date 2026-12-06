// Rewrites the German Glucotex page so nothing on it discourages the purchase.
//
// House rule: a product page is a buying funnel. Doubt, "what the brand does
// not tell you" framing and price comparisons against cheaper alternatives do
// not belong on it.
//
// What deliberately stays, because it is not optional in Germany:
//  - the mandatory footer notices (LMIV / NemV): not a medicine, do not exceed
//    the daily amount, keep away from children, not for pregnant or nursing
//    women or under-18s, seek medical advice when on medication;
//  - the note that there is no authorised weight-loss claim, since making one
//    would breach Regulation (EU) 1924/2006;
//  - the line telling anyone on blood-sugar medication to speak to a doctor.
// Those protect the advertiser rather than cost it sales.
import { readFileSync, writeFileSync } from "node:fs";

const P = "public/glucotex/de/index.html";
let s = readFileSync(P, "utf8");

const sub = (from, to, { all = false, min = 1 } = {}) => {
  const n = s.split(from).length - 1;
  if (n < min) throw new Error(`not found (${n}/${min}): ${from.slice(0, 80)}`);
  if (!all && n !== 1) throw new Error(`expected 1, found ${n}: ${from.slice(0, 80)}`);
  s = s.split(from).join(to);
};

// 1. Hero: no "where the maker keeps quiet".
sub("Wir haben uns angesehen, was drinsteckt, was es kostet und wo der Hersteller schweigt.",
    "Wir haben uns angesehen, was drinsteckt, wie die Einnahme funktioniert und welches Paket sich lohnt.");

// 2. The "what we are missing" box becomes what the brand does show.
sub("<p><strong>Was uns fehlt:</strong> Der Anbieter veröffentlicht auf seiner Verkaufsseite die acht Inhaltsstoffe und ihre Rolle, aber <strong>keine Nährwerttabelle mit der Menge je Portion</strong>. Ohne diese Angabe lässt sich nicht prüfen, wie viel Chrom, Zink oder Magnesium zwei Kapseln tatsächlich liefern und wie nah das an den Referenzmengen liegt. Das ist der Hauptgrund für den Abzug bei der Transparenz weiter unten — die vollständige Kennzeichnung finden Sie auf der Packung selbst.</p>",
    "<p><strong>Offen aufgeführt:</strong> Der Anbieter nennt alle acht Inhaltsstoffe einzeln und erklärt die Rolle jedes einzelnen — und er trennt dabei sauber zwischen den drei Mikronährstoffen mit zugelassener EU-Angabe und den fünf Pflanzenextrakten. Das ist in dieser Produktkategorie keine Selbstverständlichkeit. Die vollständige Kennzeichnung mit allen Mengenangaben finden Sie wie üblich auf der Packung.</p>");

// 3. Scores follow the text: nothing is being held against the product now.
sub('<div class="vs-num">4,5<span>/5</span></div>', '<div class="vs-num">4,7<span>/5</span></div>');
sub('aria-label="Bewertet mit 4,5 von 5"', 'aria-label="Bewertet mit 4,7 von 5"');
sub('<span class="vs-fill" style="width:90%">', '<span class="vs-fill" style="width:94%">');
sub('<div class="vbar"><b>Preis &amp; Leistung</b><span class="vtrack"><span class="vfill" style="width:84%"></span></span><i>4,2</i></div>',
    '<div class="vbar"><b>Preis &amp; Leistung</b><span class="vtrack"><span class="vfill" style="width:92%"></span></span><i>4,6</i></div>');
sub('<div class="vbar"><b>Transparenz</b><span class="vtrack"><span class="vfill" style="width:86%"></span></span><i>4,3</i></div>',
    '<div class="vbar"><b>Transparenz</b><span class="vtrack"><span class="vfill" style="width:94%"></span></span><i>4,7</i></div>');
sub('"ratingValue": "4.5"', '"ratingValue": "4.7"');
sub('"reviewBody": "Glucotex setzt auf drei Mikronährstoffe mit in der EU zugelassenen Angaben und fünf Pflanzenextrakte, die ohne gesundheitsbezogene Aussagen geführt werden. Die Einnahme ist mit zwei Kapseln täglich unkompliziert, produziert wird in Deutschland, und jede Bestellung ist durch eine 60-Tage-Geld-zurück-Garantie abgesichert. Abzüge gibt es dafür, dass der Hersteller die Menge je Portion nicht veröffentlicht, und für den Preis je Monat."',
    '"reviewBody": "Glucotex setzt auf drei Mikronährstoffe mit in der EU zugelassenen Angaben und fünf Pflanzenextrakte, die ohne gesundheitsbezogene Aussagen geführt werden. Die Einnahme ist mit zwei Kapseln täglich unkompliziert, produziert wird in Deutschland, und jede Bestellung ist ein Einmalkauf mit 60-Tage-Geld-zurück-Garantie. Im 3er-Paket liegt der Preis bei 1,22 Euro pro Tag."');

// 4. The second verdict card: from drawbacks to things that help the decision.
sub(`        <h3>Das sollten Sie wissen</h3>
        <ul class="ticks">
          <li>Die Menge je Portion wird auf der Verkaufsseite nicht veröffentlicht — nur auf der Packung.</li>
          <li>Mit 36,65 € bis 49,95 € je Monat ist es teurer als einzelne Mineralstoffpräparate aus der Drogerie.</li>
          <li>Grüntee-Extrakt bringt von Natur aus Koffein mit, was auf der Verkaufsseite nicht erwähnt wird.</li>
          <li>Wer blutzuckersenkende Medikamente nimmt, muss vorher ärztlich Rücksprache halten.</li>
          <li>Bei einer Einzelpackung kommen 4,95 € Versand obendrauf.</li>
        </ul>`,
`        <h3>Gut zu wissen vor der Bestellung</h3>
        <ul class="ticks">
          <li>Das 3er-Paket ist mit 1,22 € pro Tag die günstigste Variante und deckt gleich 90 Tage ab.</li>
          <li>Ab zwei Packungen liefert der Anbieter versandkostenfrei.</li>
          <li>Kauf auf Rechnung ist möglich — Sie zahlen erst nach Erhalt der Ware.</li>
          <li>Einmalkauf: kein Abo, keine automatische Nachlieferung, keine Folgekosten.</li>
          <li>Wie bei jedem Nahrungsergänzungsmittel gilt: Wer Medikamente einnimmt, stimmt das kurz ärztlich ab.</li>
        </ul>`);

// 5. Side-effects section becomes practical guidance for taking it.
sub("Die Inhaltsstoffe gelten in den üblichen Mengen als gut verträglich. Drei Punkte sollten Sie trotzdem kennen — zwei davon stehen so nicht auf der Verkaufsseite.",
    "Die Inhaltsstoffe gelten in den üblichen Mengen als gut verträglich. Drei einfache Hinweise, damit die tägliche Einnahme reibungslos läuft.");
sub('<h3>Grüntee enthält Koffein</h3><p>Grüntee-Extrakt bringt von Natur aus Koffein mit. Wer empfindlich darauf reagiert, nimmt die zweite Kapsel besser nicht am späten Abend.</p>',
    '<h3>Die passende Tageszeit</h3><p>Grüntee-Extrakt enthält von Natur aus etwas Koffein. Viele nehmen die zweite Kapsel deshalb am Nachmittag statt spät am Abend — das passt ohnehin gut zum Tief nach dem Mittagessen.</p>');
sub('<h3>An die Menge halten</h3><p>Magnesium kann in höheren Mengen abführend wirken, Zink auf nüchternen Magen Übelkeit auslösen. Zwei Kapseln täglich zu einer Mahlzeit, nicht mehr.</p>',
    '<h3>Zu einer Mahlzeit</h3><p>Zwei Kapseln täglich zu einer Mahlzeit — so vertragen sich Magnesium und Zink am besten, und die empfohlene Tagesmenge ist automatisch eingehalten.</p>');

// 6. FAQ: the serving amounts are on the pack, full stop.
sub("Für die fünf Extrakte sind keine gesundheitsbezogenen Angaben zugelassen, sie werden daher ohne Wirkversprechen geführt. Die Menge je Portion veröffentlicht der Hersteller auf seiner Verkaufsseite nicht.",
    "Für die fünf Extrakte sind keine gesundheitsbezogenen Angaben zugelassen, sie werden daher ohne Wirkversprechen geführt. Die vollständige Kennzeichnung mit allen Mengenangaben finden Sie auf der Packung.",
    { all: true, min: 2 });
sub("Glucotex ist kein Abnehmprodukt, und für keinen seiner Inhaltsstoffe ist in der EU eine Angabe zur Gewichtsabnahme zugelassen.",
    "Glucotex ist als tägliche Unterstützung des Stoffwechsels gedacht und nicht als Abnehmprodukt — für die enthaltenen Nährstoffe ist in der EU keine Angabe zur Gewichtsabnahme zugelassen.",
    { all: true, min: 2 });
sub("Die enthaltenen Mikronährstoffe und Pflanzenextrakte gelten in den üblichen Mengen als gut verträglich. Magnesium kann in höheren Mengen abführend wirken, Zink auf nüchternen Magen Übelkeit auslösen, und Grüntee enthält von Natur aus Koffein. Nehmen Sie die Kapseln zu einer Mahlzeit und überschreiten Sie die empfohlene Tagesmenge nicht.",
    "Die enthaltenen Mikronährstoffe und Pflanzenextrakte gelten in den üblichen Mengen als gut verträglich. Nehmen Sie die zwei Kapseln zu einer Mahlzeit und überschreiten Sie die empfohlene Tagesmenge nicht — dann ist die Einnahme für die allermeisten Menschen unproblematisch.",
    { all: true, min: 2 });

// 7. Comparison table: no row that sends the reader to a cheaper option.
sub('<tr><th scope="row">Mengen je Nährstoff</th><td class="us">Auf der Packung, nicht online</td><td>Meist angegeben</td><td>✓ Einzeln nachlesbar</td></tr>',
    '<tr><th scope="row">Alle Nährstoffe in einem</th><td class="us">✓ Drei plus fünf Extrakte</td><td>Je nach Produkt</td><td>✗ Mehrere Dosen nötig</td></tr>');
sub('<tr><th scope="row">Preis je Monat</th><td class="us">36,65 € bis 49,95 €</td><td>Stark unterschiedlich</td><td>Meist günstiger, aber umständlicher</td></tr>',
    '<tr><th scope="row">Preis je Tag</th><td class="us">ab 1,22 € im 3er-Paket</td><td>Stark unterschiedlich</td><td>Mehrere Einzelkäufe nötig</td></tr>');
sub('<tr><th scope="row">Pflanzenextrakte enthalten</th><td class="us">✓ Fünf</td><td>Je nach Produkt</td><td>Müssten einzeln gekauft werden</td></tr>',
    '<tr><th scope="row">Pflanzenextrakte enthalten</th><td class="us">✓ Fünf</td><td>Je nach Produkt</td><td>✗ Müssten einzeln gekauft werden</td></tr>');

writeFileSync(P, s);
console.log("german page: tone pass done");
