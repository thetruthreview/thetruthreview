// Fit the whole hero — including the package picker and the CTA — into the
// first screen, and drop the "TEST" tag from the logo.
//
// Measured before: on a 1900x900 desktop the hero ran past the fold and cut
// the three price boxes in half, so the one thing the funnel pass added was
// the one thing nobody saw. The cuts are vertical only; nothing is removed
// but the fourth checklist item, which repeated word for word the guarantee
// line that already sits under the CTA.
//
// usage: node scripts/glucotex-hero-tight.mjs public/glucotex/de/index.html ...
import { readFileSync, writeFileSync } from "node:fs";

// the duplicated checklist item, per page
const DUPE = {
  de: "Einmalkauf ohne Abo · 60 Tage Geld-zurück-Garantie",
  se: "Engångsköp utan prenumeration · 60 dagars garanti",
};

for (const f of process.argv.slice(2)) {
  let s = readFileSync(f, "utf8");
  if (s.includes(".hero{background:radial-gradient(circle at 70% 40%,var(--sky) 0%,var(--deep) 45%,var(--navy) 100%);color:#E6F5FC;padding:24px 0 26px}")) {
    console.log(`already tight: ${f}`);
    continue;
  }
  const n0 = s.length;
  const sub = (from, to) => {
    const n = s.split(from).length - 1;
    if (n !== 1) throw new Error(`expected 1, found ${n} in ${f}: ${from.slice(0, 60)}`);
    s = s.split(from).join(to);
  };

  // the logo tag
  sub(' <span style="font-size:.62rem;color:var(--muted);font-weight:800">TEST</span>', "");

  // hero padding: 46/40 -> 24/26
  sub(".hero{background:radial-gradient(circle at 70% 40%,var(--sky) 0%,var(--deep) 45%,var(--navy) 100%);color:#E6F5FC;padding:46px 0 40px}",
      ".hero{background:radial-gradient(circle at 70% 40%,var(--sky) 0%,var(--deep) 45%,var(--navy) 100%);color:#E6F5FC;padding:24px 0 26px}");

  // headline: smaller cap and a tighter leading inside the hero only
  sub("h1{font-size:clamp(1.95rem,4.6vw,3rem);color:#fff}",
      "h1{font-size:clamp(1.95rem,4.6vw,3rem);color:#fff}.hero h1{font-size:clamp(1.8rem,3.4vw,2.35rem);line-height:1.1;margin-bottom:.4em}");

  // pill, lead and checklist
  sub("padding:6px 14px;border-radius:999px;margin-bottom:14px}", "padding:5px 13px;border-radius:999px;margin-bottom:9px}");
  sub(".lead{font-size:1.1rem;color:#FBEAE8}", ".lead{font-size:1.1rem;color:#FBEAE8}.hero .lead{font-size:1rem;line-height:1.45;margin:0 0 14px}");
  sub(".checks{list-style:none;padding:0;margin:0 0 22px;display:grid;gap:8px}",
      ".checks{list-style:none;padding:0;margin:0 0 22px;display:grid;gap:8px}.hero .checks{margin-bottom:14px;gap:6px;font-size:.95rem}");

  // the picker, the sub-line and the byline
  sub(".heropx{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 20px;max-width:460px}",
      ".heropx{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 14px;max-width:460px}");
  sub(".heropx a{display:block;text-align:center;text-decoration:none;background:rgba(255,255,255,.12);border:1.5px solid rgba(255,255,255,.3);border-radius:12px;padding:11px 6px;",
      ".heropx a{display:block;text-align:center;text-decoration:none;background:rgba(255,255,255,.12);border:1.5px solid rgba(255,255,255,.3);border-radius:12px;padding:9px 6px;");
  sub(".ctasub{font-size:.82rem;color:var(--muted);margin:9px 0 0;font-weight:700}",
      ".ctasub{font-size:.82rem;color:var(--muted);margin:9px 0 0;font-weight:700}.hero .ctasub{margin-top:7px}");
  sub(".hero .micro{color:#EFC9C6;margin-top:12px}",
      ".hero .micro{color:#EFC9C6;margin-top:8px;font-size:.8rem}.hero .byline{margin-top:6px;font-size:.76rem;opacity:.85}");

  // the repeated checklist item
  const key = /\/se\//.test(f) ? "se" : "de";
  sub(`        <li>${DUPE[key]}</li>\n`.replace(/\n/, s.includes("\r\n") ? "\r\n" : "\n"), "");

  writeFileSync(f, s);
  console.log(`hero tightened: ${f} (${n0 - s.length} chars off)`);
}
