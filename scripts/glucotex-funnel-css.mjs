// Adds the conversion-funnel furniture to a Glucotex page's stylesheet:
// the three-package price block in the hero and the sticky buy bar that
// follows the reader on phones, where the page runs to 27 screens.
import { readFileSync, writeFileSync } from "node:fs";

const CSS = `/* Funnel: hero price block, CTA sub-lines and the sticky mobile buy bar. */
.heropx{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 20px;max-width:460px}
.heropx a{display:block;text-align:center;text-decoration:none;background:rgba(255,255,255,.12);border:1.5px solid rgba(255,255,255,.3);border-radius:12px;padding:11px 6px;color:#fff;transition:transform .1s,background .2s}
.heropx a:hover{background:rgba(255,255,255,.22);transform:translateY(-2px)}
.heropx a.best{background:#fff;border-color:var(--y1);color:var(--ink)}
.heropx a.best:hover{background:#fff}
.heropx u{display:block;text-decoration:none;font-size:.67rem;font-weight:800;text-transform:uppercase;letter-spacing:.04em;opacity:.85}
.heropx b{display:block;font-size:1.12rem;font-weight:900;margin:3px 0 0;line-height:1.1}
.heropx i{display:block;font-style:normal;font-size:.66rem;opacity:.8;margin-top:2px}
.heropx a.best u{color:var(--blue2);opacity:1}
@media(max-width:880px){.heropx{max-width:none}}
.ctasub{font-size:.82rem;color:var(--muted);margin:9px 0 0;font-weight:700}
.hero .ctasub,section.blue .ctasub,.cta-band .ctasub{color:#F6E0DE}
.buybar{position:fixed;left:0;right:0;bottom:0;z-index:60;display:none;align-items:center;gap:12px;padding:9px 13px calc(9px + env(safe-area-inset-bottom));background:rgba(255,255,255,.97);backdrop-filter:blur(6px);border-top:1px solid var(--line);box-shadow:0 -6px 20px rgba(42,20,22,.16)}
.buybar .px{flex:1;min-width:0;line-height:1.2}
.buybar .px b{display:block;font-size:1.02rem;font-weight:900;color:var(--blue2)}
.buybar .px span{display:block;font-size:.7rem;color:var(--muted);font-weight:700}
.buybar .btn{padding:13px 15px;font-size:.84rem;box-shadow:0 3px 0 #A8832B;white-space:nowrap}
@media(max-width:880px){.buybar{display:flex}body{padding-bottom:78px}}
`;

for (const p of process.argv.slice(2)) {
  let s = readFileSync(p, "utf8");
  if (s.includes(".buybar{")) { console.log("already has funnel css:", p); continue; }
  if (!s.includes("</style>")) throw new Error("no </style> in " + p);
  s = s.replace("</style>", CSS + "</style>");
  writeFileSync(p, s);
  console.log("funnel css added:", p);
}
