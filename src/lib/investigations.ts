import { bestBrain } from "@/lib/best-brain";

export interface Investigation {
  href: string;
  /** The product on its own, for card and list labels. */
  name: string;
  /**
   * The heading on the /reviews card: the brand plus the question an organic
   * visitor types. Deliberately NOT the page's own H1 or title, and every
   * question is one the page it links to actually answers.
   */
  headline: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
}

/**
 * The product pages currently published on the site, newest first.
 * Listed on /reviews and used by the home page "Latest Investigation".
 */
export const investigations: Investigation[] = [
  {
    href: "/glucotex",
    name: "Glucotex",
    headline: "Glucotex Review: What Is in the Chromium, Zinc and Magnesium Capsules?",
    title: "Glucotex Review: Ingredients, Price & Where to Buy",
    category: "Blood Sugar Support",
    summary:
      "A European blood-sugar-support supplement built on chromium picolinate, zinc and magnesium plus five plant extracts. Our review covers what each of the eight ingredients is there for, the EU-authorised health claims the brand may and may not make, the twice-daily routine, the caffeine and blood-sugar cautions the sales page leaves out, and the official prices. Written for its markets: German for Germany and Austria, Swedish for Sweden.",
    image: "/glucotex/images/glucotex-hero-photo.webp",
    imageAlt: "Glucotex capsules, three-pack",
  },
  {
    href: "/thermoignite",
    name: "Thermo Ignite",
    headline: "Thermo Ignite Review: Do Weight-Loss Drops Beat Capsules?",
    title: "Thermo Ignite Review: Ingredients, Price & How to Use",
    category: "Weight Management",
    summary:
      "A weight-management formula taken as liquid drops instead of capsules, built on chromium picolinate, L-carnitine HCL, green tea extract, Gymnema sylvestre and African mango seed. We go through what each of the five ingredients is there to do, the twice-daily routine, the caffeine and blood-sugar cautions the sales page never mentions, the official prices, the three bonuses and the 60-day guarantee.",
    image: "/thermoignite/images/thermoignite-hero.webp",
    imageAlt: "Thermo Ignite weight management drops bottles",
  },
  {
    href: "/memodyne",
    name: "Memodyne",
    headline: "Memodyne Review: Can One Capsule Support Focus and Clarity?",
    title: "Memodyne Review: Ingredients, Price & Does It Work?",
    category: "Brain & Memory",
    summary:
      "A once-daily cognitive support capsule made in the USA with ginkgo biloba, turmeric, marigold lutein, green tea, D-glucosamine and bamboo extracts. We go through every amount on the label, who should check with a doctor first, the official prices, the five bonuses and the 60-day guarantee.",
    image: "/memodyne/images/memodyne-hero.webp",
    imageAlt: "Memodyne cognitive support formula bottles",
  },
  {
    href: "/neweraprotect",
    name: "NewEra Protect",
    headline: "NewEra Protect Review: Can a Capsule Support Bladder Control?",
    title: "NewEra Protect Review: Ingredients, Price & Where to Buy",
    category: "Women's Health",
    summary:
      "A non-hormonal 2-capsule daily formula for women with varuna, horsetail, boswellia, resveratrol, zinc and vitamin D3 for bladder comfort and pelvic floor strength. We go through every dose on the label, the official prices, the two bonus programs and the 60-day guarantee.",
    image: "/neweraprotect/images/neweraprotect-hero.webp",
    imageAlt: "NewEra Protect advanced female support bottles",
  },
  {
    href: "/kerafirmpro",
    name: "KerafirmPro",
    headline: "KerafirmPro Review: Does a Brush-On Beat a Nail Spray?",
    title: "KerafirmPro Review: Ingredients, Price & Where to Buy",
    category: "Nail & Foot Care",
    summary:
      "A topical nail solution with a brush built into the cap, carrying undecylenic acid USP at a stated 5% plus tea tree, aloe, flaxseed, almond, lemongrass and lavender. We go through all nine ingredients printed on the bottle, the four-times-a-day routine, the official prices, the three bonuses and exactly what the 60-day guarantee asks you to send back.",
    image: "/kerafirmpro/images/kerafirmpro-hero.webp",
    imageAlt: "KerafirmPro brush-on nail solution bottles",
  },
  {
    href: "/dermaessential",
    name: "DermaEssential",
    headline: "DermaEssential Review: Is Biotin Alone Enough for Nails?",
    title: "DermaEssential Review: Ingredients, Price & Where to Buy",
    category: "Hair, Skin & Nails",
    summary:
      "A made-in-USA capsule for skin, hair and nails with eight named nutrients: biotin, vitamin C, B3, B5, B6, zinc, calcium and horsetail extract, a plant source of silicon. We go through the label, the official prices, the six bonuses, the 60-day guarantee and the one thing to tell your doctor before a blood test.",
    image: "/dermaessential/images/dermaessential-hero.webp",
    imageAlt: "DermaEssential skin, hair and nail supplement bottles",
  },
  {
    href: "/phytomemone",
    name: "PhytomemOne",
    headline: "PhytomemOne Review: Are Ten Ingredients Better Than Three?",
    title: "PhytomemOne Review: Ingredients, Price & Where to Buy",
    category: "Brain & Memory",
    summary:
      "A once-daily brain support tablet with ten named ingredients, including trademarked Morosil red orange extract and true Ceylon cinnamon named down to the species. We go through the full list, the official prices, the three guides that come with every package and the 60-day guarantee.",
    image: "/phytomemone/images/phytomemone-hero.webp",
    imageAlt: "PhytomemOne brain support tablet bottles",
  },
  {
    href: "/manforcex",
    name: "ManForceX",
    headline: "ManForceX Review: Does the Six-Herb Formula Hold Up?",
    title: "ManForceX Review: Ingredients, Price & Where to Buy",
    category: "Men's Health",
    summary:
      "A made-in-USA men's capsule built on a 1000 mg blend of nine botanicals printed on the Supplement Facts panel — four of which the sales page never mentions. We go through the label, the official prices, the five bonuses and the 60-day guarantee.",
    image: "/manforcex/images/manforcex-hero.webp",
    imageAlt: "ManForceX natural male support formula bottles",
  },
  {
    href: "/villora",
    name: "Villora",
    headline: "Villora Review: Can One Capsule Really Replace Three Bottles?",
    title: "Villora Review: Ingredients, Price & Where to Buy",
    category: "Digestive Health",
    summary:
      "A made-in-USA vegan capsule with eight gut actives: six gel-forming fibers, green black walnut hull and 1.5 billion CFU of Lactobacillus acidophilus, guaranteed at manufacture. We go through the label, the launch prices, the two free guides and the 60-day guarantee.",
    image: "/villora/images/villora-hero.webp",
    imageAlt: "Villora daily gut support complex capsule bottles",
  },
  {
    href: "/vapolung",
    name: "VapoLung",
    headline: "VapoLung Review: Does the Five-Botanical Spray Really Work?",
    title: "VapoLung Review: Ingredients, Price & Where to Buy",
    category: "Respiratory Health",
    summary:
      "A made-in-USA herbal oral spray with a 154 mg blend of mullein, ginger, bromelain, organic lemon and cordyceps militaris — five botanicals where most sprays carry three. We go through the label, the prices, the five bonuses and the 60-day guarantee.",
    image: "/vapolung/images/vapolung-hero.webp",
    imageAlt: "VapoLung herbal lung support spray bottles",
  },
  {
    href: "/honeyharmony",
    name: "HoneyHarmony",
    headline: "HoneyHarmony Review: Is It Worth It, and What Does a Bottle Cost?",
    title: "HoneyHarmony Review: Ingredients, Price & Where to Buy",
    category: "Blood Sugar Support",
    summary:
      "A made-in-USA liquid drop with 7 mcg of chromium — 20% of the Daily Value, printed on its own line rather than pooled — plus a botanical blend of maca, gymnema, green tea and ginseng. We go through the label, the prices, the six bonuses and the 60-day guarantee.",
    image: "/honeyharmony/images/honeyharmony-hero.webp",
    imageAlt: "HoneyHarmony blood sugar support drop bottles",
  },
  {
    href: "/klaronail",
    name: "KlaroNail",
    headline: "KlaroNail Review: Ingredients, Side Effects and How to Use It",
    title: "KlaroNail Review: Ingredients, Price & Where to Buy",
    category: "Nail & Foot Care",
    summary:
      "A made-in-USA topical nail and skin spray with 5% undecylenic acid, tea tree, clove and manuka oils. We go through the full label, how to use it, the official prices, the bonuses and the 60-day guarantee.",
    image: "/klaronail/images/klaronail-hero.webp",
    imageAlt: "KlaroNail nail and skin spray bottles",
  },
  {
    href: "/audifort",
    name: "Audifort",
    headline: "Audifort Review: Does It Work, and What Does the 90-Day Guarantee Cover?",
    title: "Audifort Review: Ingredients, Price & Where to Buy",
    category: "Hearing Health",
    summary:
      "A made-in-USA liquid drop sold as healthy hearing support, with chromium and a 200 mg botanical blend — and a 90-day guarantee, the longest we have reviewed. We read the label, including what it says about how hearing-specific this formula really is.",
    image: "/audifort/images/audifort-hero.webp",
    imageAlt: "Audifort healthy hearing support drop bottles",
  },
  {
    href: "/gelatinesculpt",
    name: "GelatineSculpt",
    headline: "GelatineSculpt Review: Honest Prices, Bonuses and Refund Terms",
    title: "GelatineSculpt Review: Ingredients, Price & Where to Buy",
    category: "Weight Management",
    summary:
      "A made-in-USA liquid drop with chromium and a 200 mg blend of maca, green tea, gymnema and African mango. We read the Supplement Facts panel line by line — including the three featured ingredients that are not on it — and go through the prices, the six bonuses and the 60-day guarantee.",
    image: "/gelatinesculpt/images/gelatinesculpt-hero.webp",
    imageAlt: "GelatineSculpt metabolism support drop bottles",
  },
  {
    href: "/nervealive",
    name: "NerveAlive",
    headline: "NerveAlive Review: What's in Each Capsule, and Any Side Effects?",
    title: "NerveAlive Review: Ingredients, Price & Where to Buy",
    category: "Nerve Health",
    summary:
      "A daily nerve support capsule with passion flower, marshmallow root, corydalis, prickly pear and California poppy — every active printed with its own amount, no proprietary blend. We go through the label, the prices, the bonuses and the 60-day guarantee.",
    image: "/nervealive/images/nervealive-hero.webp",
    imageAlt: "NerveAlive nerve support capsule bottles",
  },
  {
    href: "/sugardefender",
    name: "SugarDefender",
    headline: "SugarDefender Review: Does the Chromium Formula Hold Up?",
    title: "SugarDefender Review: Ingredients, Price & Where to Buy",
    category: "Blood Sugar Support",
    summary:
      "A made-in-USA liquid drop with chromium and a 200 mg herbal blend of maca, gymnema, ginseng and African mango. We go through the label, how to take it, the official prices, the bonuses and the 60-day guarantee.",
    image: "/sugardefender/images/sugardefender-hero.webp",
    imageAlt: "SugarDefender blood sugar support drop bottles",
  },
  {
    href: "/dentavive",
    name: "DentaVive",
    headline: "DentaVive Review: Is a Chewable Oral Probiotic Worth Trying?",
    title: "DentaVive Review: Ingredients, Price & Where to Buy",
    category: "Oral Health",
    summary:
      "A once-daily chewable oral probiotic with five strains, including L. reuteri and S. salivarius K12, plus tricalcium phosphate for gums, breath and teeth. We go through the formula, how to take it, the official prices, the bonuses and the 60-day guarantee.",
    image: "/dentavive/images/dentavive-hero.webp",
    imageAlt: "DentaVive oral probiotic bottles",
  },
  {
    href: "/gelagen",
    name: "Gelagen",
    headline: "Gelagen Review: How Long Before Biotin Gummies Show Results?",
    title: "Gelagen Review: Ingredients, Price & Where to Buy",
    category: "Hair, Skin & Nails",
    summary:
      "Made-in-USA daily beauty gummies with 5,000 mcg biotin, B vitamins and vitamins A, C and E for skin, hair and nails. We go through the label, how to take them, the official prices, the bonuses and the 60-day guarantee.",
    image: "/gelagen/images/gelagen-hero.webp",
    imageAlt: "Gelagen skin, hair and nail gummy bottles",
  },
  {
    href: "/slimtide",
    name: "SlimTide",
    headline: "SlimTide Review: Is Akkermansia Worth the Price?",
    title: "SlimTide Review: Ingredients, Price & Where to Buy",
    category: "Metabolism & Digestion",
    summary:
      "A made-in-USA once-daily synbiotic capsule with chicory root inulin, potato resistant starch and three probiotic strains, including Akkermansia muciniphila. We go through the label, how to take it, the official prices, the bonuses and the 60-day guarantee.",
    image: "/slimtide/images/slimtide-hero.webp",
    imageAlt: "SlimTide metabolic and digestive support capsule bottles",
  },
  {
    href: "/memohoney",
    name: "MemoHoney",
    headline: "MemoHoney Review: Does It Help Memory, and Is It Safe to Take?",
    title: "MemoHoney Review: Ingredients, Price & Where to Buy",
    category: "Brain & Memory",
    summary:
      "A made-in-USA once-daily vegetable capsule with L-arginine, L-citrulline, niacin and beta-alanine for memory and focus. We go through the label, how to take it, the official prices, the bonuses and the 60-day guarantee.",
    image: "/memohoney/images/memohoney-hero.webp",
    imageAlt: "MemoHoney advanced memory support capsule bottles",
  },
  {
    href: "/vapocept",
    name: "VapoCept",
    headline: "VapoCept Review: Does Ginkgo Really Sharpen Focus?",
    title: "VapoCept Review: Ingredients, Price & Where to Buy",
    category: "Brain & Memory",
    summary:
      "A made-in-USA once-daily capsule with ginkgo biloba, turmeric, lutein and green tea for focus and mental clarity. We go through the label, how to take it, the official prices and the 60-day guarantee.",
    image: "/vapocept/images/vapocept-hero.webp",
    imageAlt: "VapoCept focus and mental clarity capsule bottles",
  },
  {
    href: "/sodatide",
    name: "SodaTide",
    headline: "SodaTide Review: How Long Does a Synbiotic Take to Work?",
    title: "SodaTide Review: Ingredients, Price & Where to Buy",
    category: "Digestive Health",
    summary:
      "A made-in-USA synbiotic capsule with chicory root inulin, potato resistant starch and three probiotic strains, Akkermansia muciniphila among them. We go through the label, how to take it, the official prices and the 60-day guarantee.",
    image: "/sodatide/images/sodatide-hero.webp",
    imageAlt: "SodaTide metabolic and digestive support capsule bottles",
  },
  {
    href: "/sodapeak",
    name: "SodaPeak",
    headline: "SodaPeak Review: Do the Nine Botanicals Really Deliver?",
    title: "SodaPeak Review: Ingredients, Price & Where to Buy",
    category: "Men's Health",
    summary:
      "A made-in-USA daily gummy built on a 9-botanical blend with Muira Puama, Maca, Catuaba and Ashwagandha. We go through the label, how to take it, the official prices and the 60-day guarantee.",
    image: "/sodapeak/images/sodapeak-hero.webp",
    imageAlt: "SodaPeak male wellness gummy bottles",
  },
  {
    href: "/breathizen",
    name: "BreathiZen",
    headline: "BreathiZen Review: Price, Guarantee and Where to Order Safely",
    title: "BreathiZen Review: Ingredients, Price & Where to Buy",
    category: "Respiratory Health",
    summary:
      "A made-in-USA herbal oral spray with mullein, ginger and organic lemon. We go through the label, how to use it, the official prices and the 60-day guarantee.",
    image: "/breathizen/images/breathizen-hero.webp",
    imageAlt: "BreathiZen herbal oral spray bottles",
  },
  {
    href: "/best-brain-supplement",
    name: "Prevagen",
    headline: "Prevagen vs MemoHoney and NooCube: Which Memory Formula Wins?",
    title: bestBrain.title,
    category: "Brain & Memory",
    summary:
      "What Prevagen's studies and the FTC case really show, and how it compares with the top memory supplements on dosing and evidence.",
    image: "/products/prevagen.png",
    imageAlt: "Prevagen memory supplement",
  },
];
