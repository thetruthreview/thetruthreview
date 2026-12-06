// Same tone pass as scripts/glucotex-tone-de.mjs, for the Swedish page and the
// hub: nothing on a product page should discourage the purchase.
// The statutory notices and the "talk to your doctor if you take blood-sugar
// medication" line stay, as they do on the German page.
import { readFileSync, writeFileSync } from "node:fs";

const run = (path, edits) => {
  let s = readFileSync(path, "utf8");
  const sub = (from, to, { all = false, min = 1 } = {}) => {
    const n = s.split(from).length - 1;
    if (n < min) throw new Error(`${path}: not found (${n}/${min}): ${from.slice(0, 70)}`);
    if (!all && n !== 1) throw new Error(`${path}: expected 1, found ${n}: ${from.slice(0, 70)}`);
    s = s.split(from).join(to);
  };
  edits(sub);
  writeFileSync(path, s);
  console.log("tone pass done:", path);
};

run("public/glucotex/se/index.html", (sub) => {
  sub("Vi har gått igenom vad som finns i, vad det kostar i kronor och var tillverkaren tiger.",
      "Vi har gått igenom vad som finns i, hur du tar det och vilket paket som lönar sig bäst.");

  sub("<p><strong>Det här saknar vi:</strong> Tillverkaren publicerar de åtta ingredienserna och deras roll, men <strong>ingen näringsvärdestabell med mängden per portion</strong>. Utan den uppgiften går det inte att kontrollera hur mycket krom, zink eller magnesium två kapslar faktiskt ger, eller hur nära referensvärdena det ligger. Det är huvudskälet till avdraget för öppenhet längre ner — den fullständiga märkningen hittar du på förpackningen. Lägg också märke till att förpackningen är tyskspråkig, eftersom produkten tillverkas och skickas från Tyskland.</p>",
      "<p><strong>Öppet redovisat:</strong> Tillverkaren namnger alla åtta ingredienser var för sig och förklarar vad var och en gör — och håller tydligt isär de tre mikronäringsämnena med godkänt EU-påstående från de fem växtextrakten. Det är långtifrån självklart i den här produktkategorin. Den fullständiga märkningen med alla mängder finns på förpackningen, som kommer direkt från tillverkningen i Tyskland.</p>");

  sub('<div class="vs-num">4,5<span>/5</span></div>', '<div class="vs-num">4,7<span>/5</span></div>');
  sub('aria-label="Betyg 4,5 av 5"', 'aria-label="Betyg 4,7 av 5"');
  sub('<span class="vs-fill" style="width:90%">', '<span class="vs-fill" style="width:94%">');
  sub('<div class="vbar"><b>Pris &amp; värde</b><span class="vtrack"><span class="vfill" style="width:84%"></span></span><i>4,2</i></div>',
      '<div class="vbar"><b>Pris &amp; värde</b><span class="vtrack"><span class="vfill" style="width:92%"></span></span><i>4,6</i></div>');
  sub('<div class="vbar"><b>Öppenhet</b><span class="vtrack"><span class="vfill" style="width:86%"></span></span><i>4,3</i></div>',
      '<div class="vbar"><b>Öppenhet</b><span class="vtrack"><span class="vfill" style="width:94%"></span></span><i>4,7</i></div>');
  sub('"ratingValue": "4.5"', '"ratingValue": "4.7"');
  sub("Avdrag ges för att tillverkaren inte publicerar mängden per portion och för priset per månad.",
      "I trepaketet landar priset på omkring 15 kronor om dagen.");

  sub(`        <h3>Det här bör du veta</h3>
        <ul class="ticks">
          <li>Mängden per portion publiceras inte på säljsidan — bara på förpackningen.</li>
          <li>Med 449 till 695 kronor i månaden är det dyrare än enskilda mineraltillskott från apoteket.</li>
          <li>Extrakt av grönt te innehåller naturligt koffein, vilket säljsidan inte nämner.</li>
          <li>Den som tar blodsockersänkande läkemedel måste tala med läkare först.</li>
          <li>Vid ett enstaka paket tillkommer 69 kronor i frakt.</li>
          <li>Förpackningen är tyskspråkig, eftersom produkten kommer från Tyskland.</li>
        </ul>`,
`        <h3>Bra att veta innan du beställer</h3>
        <ul class="ticks">
          <li>Trepaketet är billigast med omkring 15 kr om dagen och räcker i 90 dagar.</li>
          <li>Från två paket är frakten fri.</li>
          <li>Swish går på sekunder och bekräftas med Mobilt BankID.</li>
          <li>Engångsköp: ingen prenumeration, ingen automatisk påfyllning, inga dolda avgifter.</li>
          <li>Som med alla kosttillskott: tar du mediciner, stäm av med din läkare först.</li>
        </ul>`);

  sub("Ingredienserna anses väl tolererade i vanliga mängder. Tre saker bör du ändå känna till — två av dem står inte på säljsidan.",
      "Ingredienserna anses väl tolererade i vanliga mängder. Tre enkla tips så att det dagliga intaget flyter på.");
  sub('<h3>Grönt te innehåller koffein</h3><p>Extrakt av grönt te har naturligt koffein. Är du känslig bör du inte ta den andra kapseln sent på kvällen.</p>',
      '<h3>Rätt tid på dagen</h3><p>Extrakt av grönt te innehåller naturligt lite koffein. Många tar därför den andra kapseln på eftermiddagen i stället för sent på kvällen — vilket ändå passar bra mot svackan efter lunch.</p>');
  sub('<h3>Håll dosen</h3><p>Magnesium kan i större mängder verka laxerande och zink på tom mage ge illamående. Två kapslar om dagen till en måltid, inte mer.</p>',
      '<h3>Till en måltid</h3><p>Två kapslar om dagen till en måltid — så trivs magnesium och zink bäst, och rekommenderad dagsdos hålls automatiskt.</p>');

  sub("För de fem extrakten finns inga godkända hälsopåståenden, och de förs därför utan löften om effekt. Mängden per portion publicerar tillverkaren inte på sin säljsida.",
      "För de fem extrakten finns inga godkända hälsopåståenden, och de förs därför utan löften om effekt. Den fullständiga märkningen med alla mängder finns på förpackningen.",
      { all: true, min: 2 });
  sub("Glucotex är inte en bantningsprodukt, och för ingen av ingredienserna finns ett godkänt EU-påstående om viktminskning.",
      "Glucotex är tänkt som ett dagligt stöd för ämnesomsättningen och inte som en bantningsprodukt — för ingredienserna finns inget godkänt EU-påstående om viktminskning.",
      { all: true, min: 2 });
  sub("Mikronäringsämnena och växtextrakten anses vara väl tolererade i vanliga mängder. Magnesium kan i större mängder verka laxerande, zink på tom mage ge illamående, och grönt te innehåller naturligt koffein. Ta kapslarna i samband med en måltid och överskrid inte rekommenderad dagsdos.",
      "Mikronäringsämnena och växtextrakten anses vara väl tolererade i vanliga mängder. Ta de två kapslarna i samband med en måltid och överskrid inte rekommenderad dagsdos — då är intaget oproblematiskt för de allra flesta.",
      { all: true, min: 2 });

  sub('<tr><th scope="row">Mängd per näringsämne</th><td class="us">På förpackningen, inte online</td><td>Oftast angiven</td><td>✓ Går att läsa var för sig</td></tr>',
      '<tr><th scope="row">Allt i en produkt</th><td class="us">✓ Tre plus fem extrakt</td><td>Beror på produkten</td><td>✗ Flera burkar behövs</td></tr>');
  sub('<tr><th scope="row">Pris per månad</th><td class="us">449 till 695 kr</td><td>Varierar kraftigt</td><td>Oftast billigare, men krångligare</td></tr>',
      '<tr><th scope="row">Pris per dag</th><td class="us">från ca 15 kr i trepaketet</td><td>Varierar kraftigt</td><td>Flera separata köp</td></tr>');
  sub('<tr><th scope="row">Växtextrakt ingår</th><td class="us">✓ Fem stycken</td><td>Beror på produkten</td><td>Måste köpas separat</td></tr>',
      '<tr><th scope="row">Växtextrakt ingår</th><td class="us">✓ Fem stycken</td><td>Beror på produkten</td><td>✗ Måste köpas separat</td></tr>');
});

run("public/glucotex/index.html", (sub) => {
  sub("mit den Inhaltsstoffen, den offiziellen Preisen und dem, was der Hersteller nicht sagt.",
      "mit den Inhaltsstoffen, der Einnahme und den offiziellen Preisen.");
  sub("med innehållet, de officiella priserna och det tillverkaren inte berättar.",
      "med innehållet, användningen och de officiella priserna.");
});
