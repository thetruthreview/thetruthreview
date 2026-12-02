import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { absoluteUrl, breadcrumbSchema, pageMetadata, webPageSchema } from "@/lib/seo";
import { getNiche, niches } from "@/lib/niches";

const serif = { fontFamily: "var(--font-playfair), Georgia, serif" };

export function generateStaticParams() {
  return niches.map((n) => ({ category: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const niche = getNiche(category);
  if (!niche) return {};
  return pageMetadata({
    title: niche.title,
    description: niche.metaDescription,
    path: `/reviews/${niche.slug}`,
    image: niche.products[0]?.image,
    type: "article",
    publishedTime: niche.updated,
    modifiedTime: niche.updated,
    section: niche.label,
    absoluteTitle: true,
  });
}

function Stars({ score }: { score: number }) {
  const pct = Math.max(0, Math.min(100, (score / 5) * 100));
  const row = (cls: string) => (
    <div className={`flex gap-0.5 w-max ${cls}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
  return (
    <div className="relative inline-block w-max" role="img" aria-label={`Rated ${score.toFixed(1)} out of 5`}>
      {row("text-gray-200")}
      <div className="absolute left-0 top-0 h-full overflow-hidden" style={{ width: `${pct}%` }}>
        {row("text-[var(--brand-gold)]")}
      </div>
    </div>
  );
}

export default async function NichePage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const niche = getNiche(category);
  if (!niche) notFound();

  const path = `/reviews/${niche.slug}`;
  const url = absoluteUrl(path);

  return (
    <>
      <JsonLd
        graph={[
          webPageSchema({ type: "CollectionPage", path, name: niche.title, description: niche.metaDescription }),
          breadcrumbSchema([
            ["Reviews", "/reviews"],
            [niche.label, path],
          ]),
          {
            "@type": "ItemList",
            "@id": `${url}#ranking`,
            name: `Top ${niche.label} supplements`,
            itemListOrder: "https://schema.org/ItemListOrderAscending",
            numberOfItems: niche.products.length,
            itemListElement: niche.products.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.name,
              url: absoluteUrl(p.href),
              image: absoluteUrl(p.image),
            })),
          },
          {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            mainEntity: niche.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />

      {/* Problem: in the reader's own words, no brands */}
      <section className="bg-[var(--brand-navy)] text-white">
        <Container className="py-12 sm:py-16">
          <nav className="text-xs text-white/60 mb-5" aria-label="Breadcrumb">
            <Link href="/reviews" className="hover:text-[var(--brand-gold)]">Reviews</Link>
            <span className="mx-2">/</span>
            <span className="text-white/90">{niche.label}</span>
          </nav>
          <span className="text-[11px] font-bold tracking-widest uppercase text-[var(--brand-gold)]">
            {niche.eyebrow}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black leading-tight mt-2 mb-6 max-w-3xl" style={serif}>
            {niche.h1}
          </h1>
          <div className="space-y-4 text-white/85 text-lg leading-relaxed max-w-3xl">
            {niche.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <p className="text-sm text-white/60 mt-6">
            By The Truth Review Editorial Team · Updated{" "}
            <time dateTime={niche.updated}>
              {new Date(niche.updated + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </time>
          </p>
        </Container>
      </section>

      <Container className="py-12">
        {/* Symptom checklist */}
        <section className="mb-14">
          <h2 className="text-2xl font-black text-[var(--brand-navy)] mb-5" style={serif}>
            Does Any of This Sound Familiar?
          </h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {niche.symptoms.map((s) => (
              <li key={s} className="flex gap-3 items-start bg-white border rounded-lg p-4">
                <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full bg-[var(--brand-gold)] text-white text-xs font-bold flex items-center justify-center" aria-hidden="true">✓</span>
                <span className="text-[var(--brand-navy)]">{s}</span>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground mt-5">
            If you nodded along to two or more, you&apos;re far from alone, and it&apos;s worth understanding what&apos;s going on.
          </p>
        </section>

        {/* Mechanism */}
        <section className="mb-14 max-w-3xl">
          <h2 className="text-2xl font-black text-[var(--brand-navy)] mb-5" style={serif}>
            {niche.whyTitle}
          </h2>
          <div className="space-y-4 text-lg leading-relaxed text-foreground/90">
            {niche.why.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {/* How we ranked */}
        <section className="mb-14">
          <h2 className="text-2xl font-black text-[var(--brand-navy)] mb-5" style={serif}>
            How We Ranked Them
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {niche.criteria.map((c) => (
              <div key={c.title} className="bg-[var(--brand-navy)]/[0.04] border rounded-lg p-5">
                <h3 className="font-bold text-[var(--brand-navy)] mb-1">{c.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Ranking */}
        <section id="top-picks" className="mb-14 scroll-mt-24">
          <h2 className="text-2xl sm:text-3xl font-black text-[var(--brand-navy)] mb-2" style={serif}>
            Our Top {niche.products.length} {niche.label} Supplements
          </h2>
          <p className="text-muted-foreground mb-8">
            Only formulas we have reviewed in full. Each one links to its complete review: label, safety notes, official prices and guarantee.
          </p>

          <ol className="space-y-6">
            {niche.products.map((p, i) => (
              <li
                key={p.href}
                className={`rounded-xl border bg-white overflow-hidden ${i === 0 ? "border-[var(--brand-gold)] border-2 shadow-lg" : ""}`}
              >
                <div className={`px-5 py-2 text-sm font-bold ${i === 0 ? "bg-[var(--brand-gold)] text-white" : "bg-[var(--brand-navy)] text-white"}`}>
                  #{i + 1} · {p.bestFor}
                </div>
                <div className="grid sm:grid-cols-[200px_1fr] gap-6 p-5 sm:p-6">
                  <a href={p.href} className="flex items-center justify-center bg-[var(--brand-navy)]/[0.03] rounded-lg p-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={p.imageAlt} width={200} height={200} loading="lazy" className="h-40 w-auto object-contain" />
                  </a>
                  <div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-2">
                      <h3 className="text-2xl font-black text-[var(--brand-navy)]" style={serif}>
                        {p.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <Stars score={p.score} />
                        <span className="text-sm font-bold text-[var(--brand-navy)]">{p.score.toFixed(1)} / 5</span>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-[var(--brand-gold)] mb-3">{p.format}</p>
                    <p className="text-foreground/90 mb-4">{p.approach}</p>
                    <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-1.5 mb-5">
                      {p.highlights.map((h) => (
                        <li key={h} className="flex gap-2 text-sm text-foreground/80">
                          <span className="text-green-600 font-bold" aria-hidden="true">✓</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={p.href}
                      className={`inline-block font-bold text-sm px-6 py-3 rounded transition-colors ${
                        i === 0
                          ? "bg-[var(--brand-gold)] text-white hover:bg-[var(--brand-gold-light)]"
                          : "bg-[var(--brand-navy)] text-white hover:bg-[var(--brand-navy-mid)]"
                      }`}
                    >
                      {p.ctaLabel} →
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section className="max-w-3xl">
          <h2 className="text-2xl font-black text-[var(--brand-navy)] mb-5" style={serif}>
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {niche.faqs.map((f) => (
              <details key={f.q} className="group bg-white border rounded-lg p-4">
                <summary className="cursor-pointer font-bold text-[var(--brand-navy)] list-none flex justify-between gap-4">
                  {f.q}
                  <span className="text-[var(--brand-gold)] group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-foreground/80 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-8 leading-relaxed">
            This page contains links to our own reviews; those reviews contain affiliate links, and we may earn a commission at no extra cost to you. Content is informational and is not medical advice. Dietary supplements are not intended to diagnose, treat, cure or prevent any disease. Consult a healthcare professional before starting any supplement.
          </p>
        </section>
      </Container>
    </>
  );
}
