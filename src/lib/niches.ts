/**
 * Health-topic hub pages at /reviews/<slug>.
 *
 * Each hub is written for the PROBLEM-AWARE reader (see "Copy method" in
 * AGENTS.md): it opens with the symptoms in the reader's own words, never with
 * a brand, explains the mechanism in plain language, and only then lists the
 * products we have already reviewed, each linking to its own review page.
 *
 * Only list products that have a review page on this site. Scores must match
 * the editorial score shown on that review page.
 */

export interface NicheProduct {
  /** Review page on this site. */
  href: string;
  name: string;
  image: string;
  imageAlt: string;
  /** Editorial score shown on the product's review page (out of 5). */
  score: number;
  /** One short label: why this pick, for whom. */
  bestFor: string;
  /** The approach in a sentence: what the formula is built around. */
  approach: string;
  /** Three or four scannable highlights. */
  highlights: string[];
  format: string;
  ctaLabel: string;
}

export interface NicheFaq {
  q: string;
  a: string;
}

export interface Niche {
  slug: string;
  /** Short label for breadcrumbs and cards. */
  label: string;
  /** <title> (absolute) and H1. */
  title: string;
  h1: string;
  metaDescription: string;
  eyebrow: string;
  /** Opening paragraphs: the problem, in the reader's words. No brands. */
  intro: string[];
  /** "Does this sound familiar?" checklist. */
  symptoms: string[];
  /** Mechanism: why it happens and what a good formula targets. */
  whyTitle: string;
  why: string[];
  /** What we looked for when ranking. */
  criteria: { title: string; text: string }[];
  /** Products in ranked order. */
  products: NicheProduct[];
  faqs: NicheFaq[];
  updated: string;
}

export const niches: Niche[] = [
  {
    slug: "brain",
    label: "Brain & Memory",
    title: "Best Memory & Focus Supplements (2027): Our Top Picks Compared",
    h1: "Forgetting Names, Losing Your Train of Thought? Here's What Actually Helps",
    metaDescription:
      "Brain fog, forgotten names, losing focus by mid-afternoon? We compare the memory and focus supplements we've reviewed, ingredient by ingredient, and rank our top picks.",
    eyebrow: "Brain & Memory · Updated for 2027",
    intro: [
      "It usually starts small. You walk into a room and forget why you're there. A name you've known for years sits right on the tip of your tongue and refuses to come out. You read the same paragraph three times, and by three in the afternoon your mind feels like it's running through fog.",
      "Most people shrug it off as stress, poor sleep or \"just getting older.\" Those things play a part. But for many adults, the slow drift in memory and focus also comes down to something more practical: how well the brain is being supplied with the blood flow, fuel and protection it needs to work at full speed.",
      "The good news is that this is one of the most studied areas in nutrition. The less good news is that the shelves are crowded with formulas that promise everything and disclose very little. So we did the legwork: we read every label, looked at what each ingredient is actually there to do, and compared the formulas we've reviewed side by side.",
    ],
    symptoms: [
      "Walking into a room and forgetting why",
      "Names and words stuck on the tip of your tongue",
      "Re-reading the same page because nothing sticks",
      "Afternoon brain fog that coffee no longer fixes",
      "Losing your train of thought mid-sentence",
      "Misplacing keys, glasses or your phone more often",
    ],
    whyTitle: "Why Memory and Focus Slip, and What a Good Formula Targets",
    why: [
      "Your brain is only about 2% of your body weight, yet it uses roughly a fifth of your energy. It depends on a steady supply of oxygen and glucose delivered through a dense network of tiny blood vessels, and on its cells being able to turn that fuel into energy efficiently.",
      "With age, stress and modern habits, three things tend to change: circulation to the brain becomes less efficient, brain cells get less effective at taking up and using fuel, and everyday oxidative stress wears on the connections between neurons. None of this happens overnight, which is why the decline feels so gradual.",
      "The formulas worth considering don't promise to \"reverse\" anything. They target one or more of those three areas with ingredients that have research behind them, at doses printed on the label, and in a routine simple enough to stick with every day. That's exactly how we ranked them.",
    ],
    criteria: [
      { title: "Approach", text: "Does the formula clearly target circulation, brain fuel or cell protection, rather than a vague \"brain boost\"?" },
      { title: "Label transparency", text: "Are the ingredients and doses printed on the label, or hidden in a proprietary blend?" },
      { title: "Ease of use", text: "Is it a simple daily routine that real people will actually stick with?" },
      { title: "Risk", text: "Is there a solid money-back guarantee and a one-time price with no subscription?" },
    ],
    products: [
      {
        href: "/memohoney",
        name: "MemoHoney",
        image: "/memohoney/images/memohoney-hero.webp",
        imageAlt: "MemoHoney memory support capsule bottles",
        score: 4.8,
        bestFor: "Best overall for memory and focus",
        approach:
          "Built around blood flow to the brain, with L-arginine and L-citrulline (nitric oxide precursors), niacin and beta-alanine.",
        highlights: [
          "Every dose printed on the label",
          "One vegetable capsule a day",
          "No artificial stimulants",
          "4 free bonus guides with 3 or 6 bottles",
        ],
        format: "1 capsule a day",
        ctaLabel: "Read Our MemoHoney Review",
      },
      {
        href: "/vapocept",
        name: "VapoCept",
        image: "/vapocept/images/vapocept-hero.webp",
        imageAlt: "VapoCept focus and clarity capsule bottles",
        score: 4.8,
        bestFor: "Best botanical formula for focus and clarity",
        approach:
          "Built around classic brain botanicals, with ginkgo biloba, turmeric, lutein from marigold and green tea extract.",
        highlights: [
          "Ginkgo, one of the best-known memory botanicals",
          "Antioxidant support from turmeric, lutein and green tea",
          "Every ingredient and amount on the label",
          "One capsule a day, made in the USA",
        ],
        format: "1 capsule a day",
        ctaLabel: "Read Our VapoCept Review",
      },
      {
        href: "/memodyne",
        name: "Memodyne",
        image: "/memodyne/images/memodyne-hero.webp",
        imageAlt: "Memodyne cognitive support formula bottles",
        score: 4.7,
        bestFor: "Best for everyday focus, clarity and energy",
        approach:
          "A compact six-ingredient formula built on ginkgo biloba, with turmeric, marigold lutein, green tea, D-glucosamine and bamboo extract.",
        highlights: [
          "Every ingredient and extraction ratio on the label",
          "One capsule a day, no stimulants",
          "5 free bonus guides with 3 or 6 bottles",
          "Made in the USA, 60-day guarantee",
        ],
        format: "1 capsule a day before a meal",
        ctaLabel: "Read Our Memodyne Review",
      },
      {
        href: "/phytomemone",
        name: "PhytomemOne",
        image: "/phytomemone/images/phytomemone-hero.webp",
        imageAlt: "PhytomemOne brain support tablet bottles",
        score: 4.5,
        bestFor: "Best wide-spectrum formula",
        approach:
          "The broadest formula on this list: ten named ingredients, including saffron, berberine, Ceylon cinnamon, Morosil and kudzu flower.",
        highlights: [
          "Ten named ingredients in one tablet",
          "Trademarked Morosil and true Ceylon cinnamon",
          "Taken once a day with food",
          "Bonus guides with every package",
        ],
        format: "1 tablet a day with food",
        ctaLabel: "Read Our PhytomemOne Review",
      },
    ],
    faqs: [
      {
        q: "Do memory supplements really work?",
        a: "They don't replace sleep, exercise or a medical check-up, and none of them can reverse a medical condition. What a well-made formula can do is supply nutrients and botanicals that support circulation, brain energy and cell protection. The ones we rank print every ingredient on the label, so you can see exactly what you're taking.",
      },
      {
        q: "How long does it take to notice a difference?",
        a: "These are daily supplements, not stimulants, so think in weeks rather than days. Most brands recommend at least two to three months of consistent use, which is why every pick on this list comes with a 60-day money-back guarantee.",
      },
      {
        q: "Which one should I choose?",
        a: "For most readers, our top pick is the place to start: it is built around circulation to the brain and prints every dose on the label. If you prefer classic botanicals, choose the ginkgo-based option; if you want the widest range of ingredients in one tablet, look at the ten-ingredient formula. Each review covers the full label, safety notes and official prices.",
      },
      {
        q: "When should I talk to a doctor?",
        a: "If memory changes are sudden, getting worse quickly, or affecting daily life, see a doctor before trying any supplement. Also check with your doctor if you take blood thinners or blood pressure medication, or are pregnant or nursing.",
      },
    ],
    updated: "2026-12-02",
  },
];

export function getNiche(slug: string): Niche | undefined {
  return niches.find((n) => n.slug === slug);
}
