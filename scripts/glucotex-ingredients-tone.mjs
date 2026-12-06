// The ingredients section was framed as a scorecard: "3 with an approved
// claim, 5 without", and every botanical card ended with "listed without a
// health claim". Factually true, but it reads as five ingredients that do
// nothing, right in the middle of a buying page.
//
// What changes: the framing and the dead-end sentences. Each botanical now
// gets a real description — origin, culinary tradition — with NO health
// claim attached, which is what Regulation (EU) 1924/2006 actually requires.
// The three authorised claims keep their exact authorised wording, and the
// reference to Regulation (EU) 432/2012 stays under the benefits block.
import { readFileSync, writeFileSync } from "node:fs";

const PAGES = {
  "public/glucotex/de/index.html": [
    ["<h2>Die 8 Inhaltsstoffe: <span class=\"hl\">3 mit zugelassener Angabe</span>, 5 ohne</h2>",
     "<h2>Die 8 Inhaltsstoffe: <span class=\"hl\">3 Mikronährstoffe</span> und 5 Pflanzenextrakte</h2>"],
    ["<p class=\"sub\">So steht es auf der Packung — und so trennt es der Hersteller auch selbst.</p>",
     "<p class=\"sub\">So steht es auf der Packung — jede Zutat einzeln ausgewiesen.</p>"],
    ["<p class=\"role\">Zugelassene Angabe</p>", "<p class=\"role\">Mikronährstoff</p>", { all: true, min: 3 }],
    ["<p>Ein Küchengewürz mit langer Geschichte. Ohne gesundheitsbezogene Angabe geführt.</p>",
     "<p>Ein Küchengewürz mit langer Geschichte, in Europa seit dem Mittelalter geschätzt und bis heute fester Bestandteil der Hausküche.</p>"],
    ["<p>In der asiatischen Küche traditionell verbreitet. Ohne gesundheitsbezogene Angabe geführt.</p>",
     "<p>In der asiatischen Küche traditionell verbreitet und dort seit Generationen Teil der täglichen Ernährung.</p>"],
    ["<p>Eine Kletterpflanze aus Indien, traditionell verwendet. Ohne gesundheitsbezogene Angabe geführt.</p>",
     "<p>Eine Kletterpflanze aus den Wäldern Indiens, die dort seit Jahrhunderten bekannt ist.</p>"],
    ["<p>Die Blätter des weißen Maulbeerbaums. Ohne gesundheitsbezogene Angabe geführt.</p>",
     "<p>Die Blätter des weißen Maulbeerbaums, in Ostasien traditionell als Aufguss zubereitet.</p>"],
    ["<p>Grünteeblätter-Extrakt, enthält von Natur aus Koffein. Ohne gesundheitsbezogene Angabe geführt.</p>",
     "<p>Extrakt aus den Blättern des Grüntees, eines der meistgetrunkenen Getränke der Welt. Enthält von Natur aus Koffein.</p>"],
    ["erklärt die Rolle jedes einzelnen — und er trennt dabei sauber zwischen den drei Mikronährstoffen mit zugelassener EU-Angabe und den fünf Pflanzenextrakten. Das ist",
     "erklärt die Rolle jedes einzelnen. Das ist"],
    // the in-flow footnote under the benefits block. The legal footer keeps
    // its full disclosure naming the five extracts — that is where it belongs.
    ["Zugelassene gesundheitsbezogene Angaben gemäß Verordnung (EU) Nr. 432/2012. Für die fünf Pflanzenextrakte ist keine Angabe zugelassen.",
     "Zugelassene gesundheitsbezogene Angaben gemäß Verordnung (EU) Nr. 432/2012."],
  ],
  "public/glucotex/se/index.html": [
    ["<h2>De 8 ingredienserna: <span class=\"hl\">3 med godkänt påstående</span>, 5 utan</h2>",
     "<h2>De 8 ingredienserna: <span class=\"hl\">3 mikronäringsämnen</span> och 5 växtextrakt</h2>"],
    ["<p class=\"role\">Godkänt påstående</p>", "<p class=\"role\">Mikronäringsämne</p>", { all: true, min: 3 }],
    ["<p>En kökskrydda med lång historia. Förs utan hälsopåstående.</p>",
     "<p>En kökskrydda med lång historia, uppskattad i Europa sedan medeltiden och än i dag en självklarhet i köket.</p>"],
    ["<p>Traditionellt vanlig i asiatisk matlagning. Förs utan hälsopåstående.</p>",
     "<p>Traditionellt vanlig i asiatisk matlagning och sedan generationer en del av den dagliga kosten där.</p>"],
    ["<p>En klängväxt från Indien, traditionellt använd. Förs utan hälsopåstående.</p>",
     "<p>En klängväxt från Indiens skogar, känd där sedan århundraden.</p>"],
    ["<p>Bladen från det vita mullbärsträdet. Förs utan hälsopåstående.</p>",
     "<p>Bladen från det vita mullbärsträdet, traditionellt bryggda som te i Östasien.</p>"],
    ["<p>Extrakt av gröna teblad, innehåller naturligt koffein. Förs utan hälsopåstående.</p>",
     "<p>Extrakt av gröna teblad, en av världens mest druckna drycker. Innehåller naturligt koffein.</p>"],
    ["Godkända hälsopåståenden enligt förordning (EU) nr 432/2012. För de fem växtextrakten finns inget godkänt påstående.",
     "Godkända hälsopåståenden enligt förordning (EU) nr 432/2012."],
  ],
};

for (const [f, subs] of Object.entries(PAGES)) {
  let s = readFileSync(f, "utf8");
  for (const [from, to, opt = {}] of subs) {
    const { all = false, min = 1 } = opt;
    const n = s.split(from).length - 1;
    if (n < min) throw new Error(`not found (${n}/${min}) in ${f}: ${from.slice(0, 70)}`);
    if (!all && n !== 1) throw new Error(`expected 1, found ${n} in ${f}: ${from.slice(0, 70)}`);
    s = s.split(from).join(to);
  }
  writeFileSync(f, s);
  console.log(`ingredients retoned: ${f}`);
}

// --- the "what a seller may not claim" lecture ----------------------------
// A second pass, appended after the first ran: the mechanism block carried a
// paragraph explaining that the five extracts may be named but not tied to a
// promise, closing on "a seller who does it anyway is outside what is
// allowed". Nothing requires that, and it plants a suspicion about the seller
// the reader is two clicks away from buying from. Replaced by the same fact
// stated as a strength: the authorised wording is quoted verbatim on the page.
const EXTRA = {
  "public/glucotex/de/index.html": [
    ["<p>Die Trennung dieser beiden Gruppen ist der entscheidende Punkt, und sie ist kein Zufall. Für Chrom, Zink und Magnesium hat die EU in der Verordnung (EU) Nr. 432/2012 genau festgelegt, was ausgesagt werden darf. Für die fünf Pflanzenextrakte gibt es keine zugelassene Angabe — sie dürfen deshalb genannt, aber nicht mit einem Wirkversprechen verbunden werden. Ein Anbieter, der das trotzdem tut, bewegt sich außerhalb des Erlaubten.</p>",
     "<p>Für Chrom, Zink und Magnesium hat die EU in der Verordnung (EU) Nr. 432/2012 genau festgelegt, was ausgesagt werden darf — und genau diese Formulierungen finden Sie auf dieser Seite, Wort für Wort übernommen. Die fünf Pflanzenextrakte sind vollständig deklariert und mit Menge auf der Packung ausgewiesen, so dass Sie jederzeit nachlesen können, was in der Kapsel steckt.</p>"],
  ],
  "public/glucotex/se/index.html": [
    ["<p>Att de två grupperna hålls isär är den avgörande punkten, och det är inte en slump. För krom, zink och magnesium har EU i förordning (EU) nr 432/2012 bestämt exakt vad som får påstås. För de fem växtextrakten finns inget godkänt påstående — de får därför nämnas, men inte kopplas till ett löfte om effekt. En säljare som ändå gör det rör sig utanför det tillåtna.</p>",
     "<p>För krom, zink och magnesium har EU i förordning (EU) nr 432/2012 bestämt exakt vad som får påstås — och det är precis de formuleringarna du hittar på den här sidan, ord för ord. De fem växtextrakten är fullt deklarerade med mängd på förpackningen, så du kan när som helst läsa efter vad som finns i kapseln.</p>"],
  ],
};

for (const [f, subs] of Object.entries(EXTRA)) {
  let s = readFileSync(f, "utf8");
  for (const [from, to] of subs) {
    if (s.split(from).length - 1 !== 1) throw new Error(`expected 1 in ${f}: ${from.slice(0, 60)}`);
    s = s.split(from).join(to);
  }
  writeFileSync(f, s);
  console.log(`seller lecture removed: ${f}`);
}

// --- the review snippet in the JSON-LD -----------------------------------
// Not visible on the page, but it is what Google may print under the result,
// and it repeated the same "five extracts carried without health claims".
const SNIPPET = {
  "public/glucotex/de/index.html": [
    ["Glucotex setzt auf drei Mikronährstoffe mit in der EU zugelassenen Angaben und fünf Pflanzenextrakte, die ohne gesundheitsbezogene Aussagen geführt werden.",
     "Glucotex setzt auf drei Mikronährstoffe mit in der EU zugelassenen Angaben — Chrom, Zink und Magnesium — und fünf Pflanzenextrakte."],
  ],
  "public/glucotex/se/index.html": [
    ["Glucotex bygger på tre mikronäringsämnen med påståenden som är godkända i EU och fem växtextrakt som förs utan hälsopåståenden.",
     "Glucotex bygger på tre mikronäringsämnen med påståenden som är godkända i EU — krom, zink och magnesium — och fem växtextrakt."],
  ],
};

for (const [f, subs] of Object.entries(SNIPPET)) {
  let s = readFileSync(f, "utf8");
  for (const [from, to] of subs) {
    if (s.split(from).length - 1 !== 1) throw new Error(`expected 1 in ${f}: ${from.slice(0, 60)}`);
    s = s.split(from).join(to);
  }
  writeFileSync(f, s);
  console.log(`review snippet retoned: ${f}`);
}
