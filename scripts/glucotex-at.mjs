// Builds public/glucotex/at/index.html from the German page.
//
// Austria and Germany share a language, so a straight copy with a swapped
// affiliate link would put the same German text on two URLs and Google would
// index one and drop the other. Everything below is a real difference between
// the two markets, taken from the Austrian checkout (vivellify.com/de-at) and
// from Austrian law - not padding written to look different.
//
//  1. Affiliate link: the Austrian one. The German link also ships to Austria,
//     the reverse is not true, so these must not be mixed up.
//  2. Price notation: Austria writes "€ 49,95", Germany "49,95 €". The Austrian
//     checkout does exactly this. The amounts themselves are identical.
//  3. EPS: Austrian online banking, offered only on the Austrian checkout.
//  4. Rücktrittsrecht under the FAGG, not the German Widerrufsrecht - Austrian
//     law uses that term exclusively.
//  5. Sources: AGES, WKO and the Sozialministerium replace BfR and
//     Verbraucherzentrale, which are German bodies with no Austrian remit.
//  6. Delivery described as a shipment from Germany to Austria.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const DE = "public/glucotex/de/index.html";
const OUT = "public/glucotex/at/index.html";
const AFF_AT = "https://www.fasttrack39.com/PT7PBDZ4/317PDNQD/";
const AFF_DE = "https://www.fasttrack39.com/PT7PBDZ4/2ZF1D3NB/";

let s = readFileSync(DE, "utf8");
const nl = s.includes("\r\n") ? "\r\n" : "\n";

/** Replace `from` with `to`, failing loudly if it is not there. */
const sub = (from, to, { all = false, min = 1 } = {}) => {
  const n = s.split(from).length - 1;
  if (n < min) throw new Error(`not found (${n}/${min}): ${from.slice(0, 70)}`);
  if (!all && n !== 1) throw new Error(`expected 1, found ${n}: ${from.slice(0, 70)}`);
  s = s.split(from).join(to);
};

// --- 1. Affiliate link and self-referencing URLs -------------------------
sub(AFF_DE, AFF_AT, { all: true, min: 13 });
sub("/glucotex/de", "/glucotex/at", { all: true, min: 5 });

// --- 2. Austrian price notation: the symbol goes in front ----------------
s = s.replace(/(\d+,\d{2}) €/g, "€ $1");          // running text
s = s.replace(/(\d+,\d{2})<sup>€<\/sup>/g, "<sup>€</sup>$1"); // price blocks

// --- 3. Language and locale ---------------------------------------------
sub('<html lang="de-DE">', '<html lang="de-AT">');
sub('<meta property="og:locale" content="de_DE">', '<meta property="og:locale" content="de_AT">');
sub('"inLanguage": "de-DE"', '"inLanguage": "de-AT"');
sub(
  '<link rel="alternate" hreflang="de-de" href="https://www.thetruthreview.com/glucotex/at">' + nl +
  '<link rel="alternate" hreflang="x-default" href="https://www.thetruthreview.com/glucotex/at">',
  '<link rel="alternate" hreflang="de-at" href="https://www.thetruthreview.com/glucotex/at">' + nl +
  '<link rel="alternate" hreflang="de-de" href="https://www.thetruthreview.com/glucotex/de">' + nl +
  '<link rel="alternate" hreflang="x-default" href="https://www.thetruthreview.com/glucotex/de">',
);

// --- 4. Titles and descriptions -----------------------------------------
sub("Glucotex Test (2027): Inhaltsstoffe, Preise &amp; Erfahrungen",
    "Glucotex Test Österreich (2027): Inhaltsstoffe, Preise &amp; Lieferung",
    { all: true, min: 3 });
sub("Glucotex Test (2027): Inhaltsstoffe, Preise & Erfahrungen",
    "Glucotex Test Österreich (2027): Inhaltsstoffe, Preise & Lieferung");
sub("Glucotex im Test: Kapseln mit Chrom, Zink und Magnesium sowie f&uuml;nf Pflanzenextrakten. Zugelassene Angaben, offizielle Preise und die 60-Tage-Geld-zur&uuml;ck-Garantie.",
    "Glucotex im Test f&uuml;r Österreich: Kapseln mit Chrom, Zink und Magnesium. Preise in Euro, Lieferung nach Österreich, Zahlung per EPS und das Rücktrittsrecht nach dem FAGG.");
sub("Glucotex im Test: Kapseln mit Chrom, Zink und Magnesium sowie fünf Pflanzenextrakten. Zugelassene Angaben, offizielle Preise und die 60-Tage-Geld-zurück-Garantie.",
    "Glucotex im Test für Österreich: Kapseln mit Chrom, Zink und Magnesium. Preise in Euro, Lieferung nach Österreich, Zahlung per EPS und das Rücktrittsrecht nach dem FAGG.");
sub("Kapseln mit Chrom, Zink und Magnesium. Inhaltsstoffe, Preise und die 60-Tage-Garantie.",
    "Kapseln mit Chrom, Zink und Magnesium. Preise, Lieferung nach Österreich und die 60-Tage-Garantie.",
    { all: true, min: 2 });
sub('"name": "Glucotex Test", "item"', '"name": "Glucotex Test Österreich", "item"');
sub('"name": "Glucotex im Test von The Truth Review"',
    '"name": "Glucotex im Test von The Truth Review (Österreich)"');
// --- 5. Rücktrittsrecht (FAGG) replaces the German Widerrufsrecht --------
sub("Diese Garantie gilt <strong>zusätzlich</strong> zu Ihrem gesetzlichen Widerrufsrecht von 14 Tagen und schränkt es nicht ein.",
    "Diese Garantie gilt <strong>zusätzlich</strong> zu Ihrem gesetzlichen Rücktrittsrecht von 14 Tagen nach dem österreichischen Fern- und Auswärtsgeschäfte-Gesetz (FAGG) und schränkt es nicht ein.");
sub("<b>Ihr Widerrufsrecht bleibt bestehen</b> — die 60-Tage-Garantie des Anbieters kommt zu den gesetzlichen 14 Tagen hinzu und ersetzt sie nicht.",
    "<b>Ihr Rücktrittsrecht bleibt bestehen</b> — das FAGG gibt Ihnen in Österreich 14 Tage Zeit, vom Kauf zurückzutreten. Die 60-Tage-Garantie des Anbieters kommt obendrauf und ersetzt sie nicht.");
sub("Diese Garantie gilt zusätzlich zu Ihrem gesetzlichen Widerrufsrecht von 14 Tagen, das Ihnen als Verbraucherin oder Verbraucher in der EU ohnehin zusteht und das niemand einschränken kann.",
    "Diese Garantie gilt zusätzlich zu Ihrem gesetzlichen Rücktrittsrecht von 14 Tagen nach dem Fern- und Auswärtsgeschäfte-Gesetz (FAGG), das Ihnen in Österreich bei jeder Online-Bestellung zusteht und das niemand einschränken kann. Wurden Sie darüber nicht korrekt belehrt, verlängert sich diese Frist erheblich.",
    { all: true, min: 2 });

// --- 6. EPS, the Austrian bank transfer the AT checkout offers -----------
sub("<b>Übliche Zahlungswege</b> mit PayPal, Kreditkarte und Kauf auf Rechnung — beim Kauf auf Rechnung zahlen Sie erst nach Erhalt.",
    "<b>Österreichische Zahlungswege</b> mit EPS, PayPal, Kreditkarte und Kauf auf Rechnung — beim Kauf auf Rechnung über Riverty zahlen Sie erst nach Erhalt der Ware.");
sub("Bezahlt werden kann per PayPal, Kreditkarte oder Kauf auf Rechnung.",
    "Bezahlt werden kann per EPS, PayPal, Kreditkarte oder Kauf auf Rechnung über Riverty. EPS steht beim österreichischen Checkout zur Verfügung und führt Sie zur Bestätigung direkt in das Online-Banking Ihrer Bank.",
    { all: true, min: 2 });
sub("🔒 Einmalkauf · kein Abo · Kauf auf Rechnung möglich.",
    "🔒 Einmalkauf · kein Abo · Zahlung per EPS, PayPal, Kreditkarte oder Rechnung.");

// --- 7. Delivery to Austria ---------------------------------------------
sub("Der Anbieter gibt eine Lieferzeit von 3 bis 5 Tagen innerhalb der EU an.",
    "Der Anbieter versendet aus Deutschland und gibt für Österreich eine Lieferzeit von 3 bis 5 Tagen an. Zoll fällt nicht an, da die Sendung innerhalb des EU-Binnenmarkts bleibt.",
    { all: true, min: 2 });
sub("🔒 Einmalkauf · kein Abo · Lieferung in 3–5 Tagen innerhalb der EU",
    "🔒 Einmalkauf · kein Abo · Lieferung nach Österreich in 3–5 Tagen");
sub("<span>🚚 Versandfrei ab 2 Packungen</span>",
    "<span>🚚 Lieferung nach Österreich</span>");

// --- 8. Austrian framing in the hero and the buying section -------------
sub("Wir haben uns angesehen, was drinsteckt, was es kostet und wo der Hersteller schweigt.",
    "Wir haben uns angesehen, was drinsteckt, was es in Österreich kostet und wo der Hersteller schweigt.");
sub("<p>Angebote auf Marktplätzen oder nachgebaute Shop-Seiten stammen von Dritten. Dort ist weder gesichert, dass es sich um die Originalware handelt, noch greift die Garantie des Anbieters.</p>",
    "<p>Für Österreich führt der Anbieter einen eigenen Checkout mit Preisen in Euro, EPS als Zahlungsart und der Telefonvorwahl +43. Bestellt wird dort direkt nach Österreich, versandt wird aus Deutschland.</p>" + nl +
    "    <p>Angebote auf Marktplätzen oder nachgebaute Shop-Seiten stammen von Dritten. Dort ist weder gesichert, dass es sich um die Originalware handelt, noch greift die Garantie des Anbieters.</p>");
sub("<h2>Wo kann man Glucotex kaufen?</h2>", "<h2>Wo kann man Glucotex in Österreich kaufen?</h2>");
sub("Glucotex wird über den eigenen Shop des Anbieters verkauft.",
    "Glucotex wird in Österreich über den eigenen Shop des Anbieters verkauft.", { all: true, min: 3 });

// --- 9. Austrian authorities replace the German ones --------------------
sub(`      <li id="src-2">Bundesinstitut für Risikobewertung (BfR). Nahrungsergänzungsmittel — Fragen und Antworten. <a href="https://www.bfr.bund.de/de/nahrungsergaenzungsmittel-54355.html" rel="noopener" target="_blank">bfr.bund.de</a></li>`,
    `      <li id="src-2">Österreichische Agentur für Gesundheit und Ernährungssicherheit (AGES). Nahrungsergänzungsmittel. <a href="https://www.ages.at/themen/lebensmittelsicherheit/nahrungsergaenzungsmittel/" rel="noopener" target="_blank">ages.at</a></li>`);
sub(`      <li id="src-3">Verbraucherzentrale. Nahrungsergänzungsmittel: Was Sie wissen sollten. <a href="https://www.verbraucherzentrale.de/wissen/lebensmittel/nahrungsergaenzungsmittel" rel="noopener" target="_blank">verbraucherzentrale.de</a></li>`,
    `      <li id="src-3">Wirtschaftskammer Österreich (WKO). Rücktrittsrecht beim Warenkauf im Internet (FAGG). <a href="https://www.wko.at/oe/internetrecht/ruecktrittsrecht-bei-warenkauf-im-internet" rel="noopener" target="_blank">wko.at</a></li>` + nl +
    `      <li id="src-4">Bundesministerium für Soziales, Gesundheit, Pflege und Konsumentenschutz. <a href="https://www.sozialministerium.at/" rel="noopener" target="_blank">sozialministerium.at</a></li>`);

// --- 10. Footer: Austrian legal wording ---------------------------------
sub("Bei Erkrankungen oder Einnahme von Medikamenten — insbesondere bei Diabetes — vor der Verwendung ärztlichen Rat einholen.",
    "Bei Erkrankungen oder Einnahme von Medikamenten — insbesondere bei Diabetes — vor der Verwendung ärztlichen Rat einholen. In Österreich regelt die Nahrungsergänzungsmittelverordnung (NEMV) das Inverkehrbringen von Nahrungsergänzungsmitteln.");

mkdirSync("public/glucotex/at", { recursive: true });
writeFileSync(OUT, s);
console.log("glucotex AT page written:", s.length, "chars");
