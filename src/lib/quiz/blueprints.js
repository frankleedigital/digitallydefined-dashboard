// src/lib/quiz/blueprints.js — per-persona specific business blueprints
// Replaces the vague generic copy with concrete, actionable recommendations
// so each quiz result feels personally written for the user.

export const BLUEPRINTS = {
  creator: {
    businessRecommendation:
      "Build a private content library of 12 short how-to guides on one niche problem (e.g. 'email sequences for Gen X women starting a side hustle'), gated behind a $9–$29 checkout. Repurpose each guide into 3 short-form posts per week. No face, no camera, no audience required to start.",
    businessModel: "Content-driven micro-products with automated email delivery (low-ticket + upsell ladder).",
    trafficSource: "Pinterest + SEO blog posts (evergreen) + 1 weekly email. No paid ads until $1k/mo.",
    productType: "Checklist + template bundle ($19) → mini-course ($49) → full kit ($99).",
    actionPlan: [
      "Week 1: Pick one niche problem you can solve in 5 pages. Outline 12 guides.",
      "Week 2: Write 4 guides + 1 lead magnet (free checklist). Set up checkout (Gumroad) + email capture.",
      "Week 3: Publish 3 SEO/Pinterest posts driving to the lead magnet. Aim for 50 email subscribers.",
      "Week 4: Launch the $19 bundle to your list. Goal: 10 sales = $190 + feedback for v2.",
    ],
    riskFactors: [
      "Over-producing before validating demand.",
      "Perfectionism delaying launch past week 4.",
      "Relying on one platform's algorithm for traffic.",
    ],
    opportunityScore: 84,
    revenuePotential: "$300–$1,500/mo by day 90 if you ship weekly; $3k+/mo with a 3-product ladder.",
    monetizationPath: "Free lead magnet → $19 starter bundle → $49 mini-course → $99 full kit (email upsell sequence).",
  },
  builder: {
    businessRecommendation:
      "Build one rank-and-rent landing page in a low-competition local service niche (e.g. 'mobile notary [city]' or 'junk removal [city]') with a contact form + call tracking. You own the page; you rent the leads.",
    businessModel: "Faceless digital real estate — own the asset, rent the leads, repeat.",
    trafficSource: "Local SEO (Google Business Profile + on-page SEO) + 1 directory listing per week. No social media needed.",
    productType: "Rank-and-rent landing page (asset) → lead-gen retainer ($300–$800/mo per client).",
    actionPlan: [
      "Week 1: Use the Niche Scorecard to pick 3 local-service niches in 2 cities. Check competition (KD < 30).",
      "Week 2: Build 1 landing page (Carrd/Next.js) with form + call tracking. Submit to Google.",
      "Week 3: Add 5 supporting pages (FAQ, service areas, pricing). Get 1 backlink (local directory).",
      "Week 4: Pitch 3 local businesses to rent the leads. Goal: 1 paying client = $300–$500/mo.",
    ],
    riskFactors: [
      "Picking a niche with entrenched competitors.",
      "Google algorithm changes affecting local rankings.",
      "Slow local SEO ramp (60–90 days to first lead).",
    ],
    opportunityScore: 88,
    revenuePotential: "$300–$800/mo per rented page by month 3; 5 pages = $1,500–$4,000/mo.",
    monetizationPath: "Free asset build → rent leads monthly → add upsell (SEO maintenance retainer).",
  },
  educator: {
    businessRecommendation:
      "Turn one micro-system you already use (e.g. 'how I plan a week in 30 minutes') into a 7-page PDF guide + checklist, sell for $12, and upsell a Notion template bundle built from the same system.",
    businessModel: "Knowledge products — guides → templates → short course (evergreen).",
    trafficSource: "Pinterest pins + 1 SEO article per week + email newsletter; repurpose the guide into 5 pins.",
    productType: "PDF guide ($12) → Notion template bundle ($29) → email course ($49).",
    actionPlan: [
      "Week 1: Write the 7-page guide from a system you already use. Design in Canva.",
      "Week 2: Build the Notion template bundle. Set up Gumroad + email capture. Create 5 Pinterest pins.",
      "Week 3: Publish guide + pins. Post in 2 communities (value-first, no spam). Aim for 100 subscribers.",
      "Week 4: Launch $12 guide to your list; upsell $29 template. Goal: 20 sales = $240 + 5 upsells.",
    ],
    riskFactors: [
      "Teaching what you haven't actually done.",
      "Underpricing and never raising prices.",
      "Ignoring the email list (no owned audience).",
    ],
    opportunityScore: 82,
    revenuePotential: "$200–$1,000/mo by day 60; $2k+/mo with template + course ladder.",
    monetizationPath: "Free checklist → $12 guide → $29 template bundle → $49 email course.",
  },
  connector: {
    businessRecommendation:
      "Build a referral/intro system: create a simple 'partner match' Notion board, invite 20 creators in your niche, and earn 20–30% affiliate commission on referred tool sales. You monetize connections, not content.",
    businessModel: "Affiliate + referral ecosystem — earn on connections, not content.",
    trafficSource: "Direct outreach (DMs) + community posts + 1 weekly 'best tools' email to your list.",
    productType: "Affiliate review page + partner directory + email swipe files (as lead magnet).",
    actionPlan: [
      "Week 1: List 10 tools you genuinely use; sign up for their affiliate programs. Build a simple review page.",
      "Week 2: Create a 'tool stack' lead magnet (PDF). Set up email capture. Write 3 review posts.",
      "Week 3: DM 15 creators offering a collab/intro. Add 5 partners to your directory.",
      "Week 4: Send first 'best tools' email to list with affiliate links. Goal: 5 affiliate sales = $100–$300.",
    ],
    riskFactors: [
      "Promoting tools you don't actually use (trust loss).",
      "No owned audience to send offers to.",
      "Affiliate terms and commissions changing without notice.",
    ],
    opportunityScore: 78,
    revenuePotential: "$100–$500/mo by day 60; $1k+/mo with a 500-person list.",
    monetizationPath: "Free tool-stack guide → affiliate clicks → partner directory sponsorship → paid intro service.",
  },
  strategist: {
    businessRecommendation:
      "Build a portfolio of 3 small assets in parallel: (1) a niche scorecard PDF, (2) a rank-and-rent page, (3) a template bundle. Test each for 30 days, kill the losers fast, double down on the winner.",
    businessModel: "Portfolio of small digital assets — test, kill, scale.",
    trafficSource: "SEO + Pinterest for assets; direct outreach for services; 1 metrics dashboard reviewed weekly.",
    productType: "Scorecard PDF ($9) + rank-and-rent page (asset) + template bundle ($29).",
    actionPlan: [
      "Week 1: Score 3 niche ideas with the Niche Profitability Scorecard. Pick the top one.",
      "Week 2: Build asset #1 (scorecard PDF) and asset #2 (rank-and-rent page) in parallel.",
      "Week 3: Launch both. Track 1 metric each (leads, clicks). Add asset #3 (template bundle).",
      "Week 4: Kill any asset with zero traction. Double time on the winner. Goal: 1 asset making $100/mo.",
    ],
    riskFactors: [
      "Spreading too thin across 3 assets at once.",
      "Analysis paralysis — scoring forever, shipping never.",
      "Not killing losers fast enough.",
    ],
    opportunityScore: 86,
    revenuePotential: "$100–$600/mo by day 60; $2k+/mo once one asset hits product-market fit.",
    monetizationPath: "Free scorecard → $9 paid scorecard → $29 template → retainer service on the winner.",
  },
};

export function getBlueprint(key) {
  return BLUEPRINTS[key] || BLUEPRINTS.builder;
}
