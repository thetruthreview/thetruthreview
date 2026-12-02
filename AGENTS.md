<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## SEO rules (mandatory for every page)

The goal is organic Google traffic, so **every page must ship with complete SEO**. Site domain: `https://www.thetruthreview.com` (constant `SITE_URL` in `src/lib/seo.ts`).

**Next.js pages (`src/app/**/page.tsx`)**
- Build metadata with `pageMetadata()` from `src/lib/seo.ts` (or `rankingMetadata()` from `src/lib/seo-content.ts` for ranking pages). This sets title, description, canonical, Open Graph, Twitter card and robots. Never export a bare `{ title, description }`.
- Render structured data with `<JsonLd graph={[...]} />` (`src/components/json-ld.tsx`): at least a `WebPage` (or the right subtype) and a `BreadcrumbList`; rankings add `Article` + `ItemList`.
- New product pages also go in `src/lib/investigations.ts` (listed on /reviews; the first one is the home page "Latest Investigation").
- Add the page to `src/app/sitemap.ts`.
- Pages with no real content get `noindex: true` and stay out of the sitemap.

**Static HTML landing pages (`public/<slug>/index.html`, routed in `next.config.ts`)**
- Fill everything in the HTML itself: `<title>`, meta description, robots, canonical (`https://www.thetruthreview.com/<slug>`), Open Graph (incl. 1200×630 `og:image`), Twitter tags, article dates/author, and a JSON-LD `@graph` with WebSite, Organization, Article, Product, BreadcrumbList and FAQPage when there is a FAQ.
- No placeholders left (`SEU-DOMINIO`, `{{...}}`); asset paths are absolute (`/<slug>/images/...`).
- Add the page to `src/app/sitemap.ts`.

**Content accuracy:** prices, packages, bonuses and guarantee terms on landing pages must match the product's official site exactly; never list a package that does not exist there.

## Content rules

- **FAQs:** questions follow a logical order (what it is → ingredients → how to use → how long → safety/side effects → interactions → legitimacy → price → subscription → where to buy → guarantee). No two questions may cover the same topic, and answers must not repeat each other's information. Keep the visible FAQ and the FAQPage JSON-LD identical.
- **Pros & Cons on landing pages:** any cons on a product landing page (e.g. /breathizen) must be mild and non-damaging, e.g. "Only sold on the official website", "Best results with consistent daily use". Never use cons that undermine the product.

## Copy method: awareness levels

Every product landing page follows Eugene Schwartz's awareness ladder
(*Breakthrough Advertising*, 1966). The order of the sections is not cosmetic —
each one carries the reader from one level to the next, and skipping or
reordering them breaks the sequence.

**The pages we have today are all written for the most-aware reader**: someone
who already knows the brand and is searching `"<product> review"`. That is why
the brand name is in the H1, the title and the logo. This is the correct choice
for that traffic — do not "fix" it.

Section order on a product page, and the job each one does (model page:
`public/breathizen/index.html`):

| Section | Job |
|---|---|
| Hero (brand in H1, "Name: benefit") | Confirms the most-aware reader is in the right place |
| "Does Any of This Sound Familiar?" | Problem — mirrors the symptom in the reader's own words |
| "What Is X?" | Solution → Product |
| Ingredients / "Inside Every …" | The mechanism: Schwartz's reason-why |
| "X vs. <other formats>" | Market sophistication: differentiates the mechanism, not the promise |
| "Why People Choose X" / "Our Take" | Positioning |
| "Reviews: What to Expect" | Social proof |
| "Is X Legit or a Scam?" / side effects | Objection handling |
| "As Easy as 1-2-3" | Friction removal |
| Pricing / bonuses / guarantee / where to buy | Close, for the fully-aware reader |
| FAQ | Residual objections, in the order set under Content rules |

Rules that follow from this:

- **Never move the close above the mechanism.** A reader who has not been given
  a reason-why reads the price as expensive.
- **The problem section never names the product.** It only mirrors the symptom.
- **Differentiate on mechanism, not on promise.** These are saturated markets:
  a bigger claim reads as a lie, a different mechanism reads as news.
- **Objections come before the price, never after it.**

### Problem-aware pages are a separate template

A page targeting symptom searches (`"why do I leak when I cough"`) is NOT a
review: it must not open with the brand, and it reaches the product only after
the problem and the mechanism. Do not adapt a review page for that traffic —
write it as its own page. None exist yet.

## Health-topic hubs (/reviews/<slug>)

Problem-aware hub pages, one per health niche, rendered by
`src/app/reviews/[category]/page.tsx` from the data in `src/lib/niches.ts`.
Model hub: `/reviews/brain`. Order: problem intro in the reader's words (no
brand) → symptom checklist → mechanism ("why it happens, what a good formula
targets") → how we ranked → top picks (up to 5) → FAQ.

- List **only products that already have a review page here**; each card's CTA
  goes to that review page, never straight to the affiliate link.
- A product's score on the hub must equal the editorial score on its review page.
- Slugs not in `niches.ts` render the not-found page (noindex). When you add a
  niche, add it to `src/app/sitemap.ts` and `scripts/page-dates.mjs`.

## Google Search Console

The site is verified in Google Search Console (URL-prefix property `https://www.thetruthreview.com`) with the file `public/google963148c2f2c81f52.html`. **Never delete or edit that file**, or the property loses verification. The sitemap (`/sitemap.xml`) is submitted there; after publishing a new page, give the owner its URL so they can use "Request indexing".
