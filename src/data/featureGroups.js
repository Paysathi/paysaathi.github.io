// Themed grouping for the /features hub (src/routes/Features.jsx).
//
// The grouping lives here rather than as a field on each FeaturePage object
// because a theme is a property of the directory, not of the page: regrouping
// the hub should not mean editing 26 objects across four files. The trade-off
// is that a new feature page has to be named here as well as in
// featurePages.js, and src/routes/__tests__/features-hub.test.jsx fails loudly
// when it is not: it asserts the grouping covers FEATURE_PAGES exactly, in both
// directions. An unmapped page is simply absent from the hub, which is why that
// test is the thing standing between a missed entry and a page nobody links.
//
// Keep this file JSX-free and free of React imports, the same constraint that
// governs featurePages.js and siteMetadata.js. Node ESM loads this module
// directly through the hub test.
//
// `blurb` is the directory line, deliberately shorter than the page's own
// llms.summary. A hub is a place to scan, so each line names one concrete
// thing the page covers rather than repeating the SEO sentence (CLAUDE.md
// craft rules 1 and 3).

import { STOPS } from './journey.js';

/**
 * @typedef {object} FeatureGroup
 * @property {string} id     stable key, also the section's DOM id
 * @property {string} [stop] the journey stop this group is, a `STOPS` id
 * @property {string} title  group heading
 * @property {string} intro  one line under the heading
 * @property {string[]} slugs  feature page slugs, in display order
 */

// ── Grouped by the invoice's journey (2026-09-18) ──
//
// The nine themes here used to be names invented for the directory alone:
// "Getting paid", "Entries without typing", "Billing, stock and godowns". They
// were honest, but they were a second taxonomy sitting beside the one the
// homepage tells, so a visitor who arrived having just followed one invoice
// through seven stops landed on a page that re-sorted the same product into
// words he had not seen. The first seven groups are now those stops, in that
// order, carrying `stop` so the hub can show each one's stamp and Task 10 can
// draw the strip on the feature pages themselves.
//
// The two groups after them have no stop on purpose. Comparing Takkada with
// Biz Analyst, or checking it was built for pharma, is not a moment in the
// invoice's life; it is the reading somebody does before any of this starts.
// Forcing them onto the story would have been the taxonomy problem again, in
// the other direction.

/** @type {FeatureGroup[]} */
export const FEATURE_GROUPS = [
  {
    id: 'order',
    stop: 'order',
    title: 'Taking the order',
    intro: "What your salesman does at the retailer's counter, and what you see of it.",
    slugs: [
      'salesman-app-tally',
      'sales-order-on-mobile',
      'voucher-approval-before-tally',
      'order-booking-app-tally',
      'whatsapp-sales-agent',
      'salesman-location-tracking-app',
      'team-permissions-tally',
    ],
  },
  {
    id: 'bill',
    stop: 'bill',
    title: 'Making the bill',
    intro: 'Invoices, e-invoice, e-way bill and entries that fill themselves in.',
    slugs: [
      'sales-bill-from-phone',
      'e-invoice-from-phone',
      'e-way-bill-from-phone',
      'e-invoice-and-e-way-bill',
      'credit-note-from-phone',
      'import-purchase-from-pdf',
      // The Bill stop's own pill points here, and a page may not sit under a
      // different stop from the pill that sends readers to it. Reading it as an
      // order ("a photograph of the order book") was defensible; disagreeing
      // with the homepage was not.
      'handwritten-order-to-tally',
      'bank-statement-import-tally',
      'desktop-billing-tally',
      'thermal-printing-tally',
      'custom-voucher-type-tally',
    ],
  },
  {
    id: 'load',
    stop: 'load',
    title: 'Loading and stock',
    intro: 'Godowns, challans and what is actually on the shelf.',
    slugs: [
      'dispatch-app-tally',
      'godown-wise-stock-on-mobile',
      'batch-expiry-tally',
      'purchase-order-grn-tally',
      'delivery-challan-from-mobile',
      'barcode-in-tally-prime',
      'stock-control-tally',
      'purchase-agent-for-tally',
      'physical-stock-verification-tally',
      'proof-of-delivery-app-tally',
      'manufacturing-in-tally-prime',
      // 2026-11-10: serial number tracking, the Custom Fields add-on (hub + IMEI and chassis spokes).
      'serial-number-tracking-tally',
      'imei-tracking-tally',
      'chassis-number-tracking-tally',
    ],
  },
  {
    id: 'send',
    stop: 'send',
    title: 'Sending it to the customer',
    intro: 'The invoice and the statement reach WhatsApp without anyone pressing send.',
    slugs: [
      'own-whatsapp-number-tally',
      'whatsapp-broadcast-tally',
      'custom-invoice-template-tally',
      'share-ledger-statement-whatsapp',
      'email-invoice-from-tally',
    ],
  },
  {
    id: 'remind',
    stop: 'remind',
    title: 'Reminding and collecting',
    intro: 'Reminders on your schedule, with a pay link in every one.',
    // Automatic reminders were a page of their own until 2026-12-27.
    slugs: ['payment-reminder-tally', 'payment-reminders-and-ai-calls'],
  },
  {
    id: 'recover',
    stop: 'recover',
    title: 'Recovering what is overdue',
    intro: 'Who owes you, for how long, and who in your team is chasing it.',
    // The UPI link belongs to the stop whose pill names it. The Recover stop is
    // where the money actually arrives, which is also where somebody looking
    // for "how do they pay me" is standing.
    slugs: [
      'outstanding-receivables-on-mobile',
      'debtor-ageing-report-on-phone',
      'credit-control-tally',
      'payment-collection-tally',
      'ai-collection-calls',
      'whatsapp-collections-agent',
    ],
  },
  {
    id: 'tally',
    stop: 'tally',
    title: 'Back in Tally',
    intro: 'Receipts matched, reports on your phone, nothing typed twice.',
    slugs: [
      'tally-on-mobile',
      'how-takkada-works-with-tally',
      'tally-on-mobile-without-remote-access',
      'tally-reports-on-mobile',
      // 2026-11-10: the new reports' spokes, right after their hub.
      'party-wise-item-wise-sales-report-tally',
      'sales-comparison-report-tally',
      'invoice-wise-profit-tally',
      'sales-insights-tally',
      'mis-insights-tally',
      'gst-workbench-tally',
      'receipts-and-cheques-tally',
      'multi-company-tally-reports',
      'takkada-agents',
      'owners-assistant',
      'ask-takkada',
      'ai-agent-for-tally-prime',
      'optional-voucher-tally-prime',
    ],
  },
  {
    id: 'schemes-discount',
    title: 'Schemes and discount',
    intro: 'How the rate on the line is arrived at, and what the company scheme gives away.',
    slugs: [
      'schemes-tally',
      'fmcg-module-tally',
      'autoparts-billing-tally',
      'ladder-discount-tally',
      'price-list-tally',
    ],
  },
  {
    id: 'weighing-options',
    title: 'Weighing your options',
    intro: 'Honest comparisons with the other Tally mobile apps distributors look at.',
    slugs: ['biz-analyst-alternative', 'livekeeping-alternative'],
  },
  {
    id: 'built-for-your-trade',
    title: 'Built for your trade',
    intro: 'The same product, framed for the way your line of business actually runs.',
    slugs: [
      'tally-app-for-fmcg-distributors',
      'tally-app-for-pharma-distributors',
      'tally-app-for-agri-input-distributors',
    ],
  },
  // 2026-11-10: the Staff and Payroll add-on. No `stop`: paying your own
  // people is not a moment in the invoice's life, so it sits after the
  // journey like the two groups above it.
  {
    id: 'staff-payroll',
    title: 'Your staff and payroll',
    intro: 'Attendance, salary, payslips and the government files, for the people who work for you.',
    slugs: [
      'staff-attendance-salary-app',
      'payroll-software-tally',
      'daily-wage-salary-app',
      'salary-slip-in-hindi',
      'pf-ecr-esi-file-from-salary',
    ],
  },
];

/**
 * The ids the journey regroup retired, each pointed at the group that took the
 * bulk of what it used to hold.
 *
 * Every one of these has been a linkable `#anchor` on /features since the hub
 * shipped, and some are inside blog posts that are already published, so they
 * cannot simply stop existing: an id that no longer resolves does not 404, it
 * silently scrolls to the top of the page, which reads as the link being wrong
 * about the whole site. The hub renders each of these as a zero-height anchor
 * inside its target group, so an old link lands on the section that swallowed
 * what it used to point at.
 *
 * `billing-stock-godowns` is the one split three ways (the invoice format went
 * to Send, the credit note to Bill, the godown and challan pages to Load); it
 * points at Load because that is where most of it went and what its own name
 * led with after "Billing".
 *
 * Nothing may be deleted from this map. Adding to it is what a future regroup
 * does with the ids it retires.
 * @type {Record<string, string>}
 */
export const RETIRED_GROUP_ANCHORS = {
  // Not a group: the compact index's own section id, retired with the tier.
  // Its heading read "Everything else", and everything else is now the story
  // itself, so it lands at the first stop.
  'all-features': 'order',
  'team-in-the-market': 'order',
  'gst-paperwork': 'bill',
  'entries-without-typing': 'bill',
  'billing-stock-godowns': 'load',
  'getting-paid': 'remind',
  'who-owes-you': 'recover',
  'tally-on-your-phone': 'tally',
};

/** The retired ids that point at `groupId`, in the map's own order. */
export function retiredAnchorsFor(groupId) {
  return Object.keys(RETIRED_GROUP_ANCHORS).filter((id) => RETIRED_GROUP_ANCHORS[id] === groupId);
}

/**
 * The directory line for each page, keyed by slug. Kept beside the grouping so
 * both halves of the hub's copy are edited in one place.
 * @type {Record<string, string>}
 */
export const FEATURE_BLURBS = {
  'takkada-agents':
    "4 add-ons: payment replies, WhatsApp orders, what to buy, and one page each morning.",
  'whatsapp-collections-agent':
    "A customer asks for the balance on WhatsApp, and AI replies from your Tally.",
  'whatsapp-sales-agent':
    "A shop sends its order on WhatsApp. AI fills it, and you tap Create order.",
  'purchase-agent-for-tally':
    "A list in the morning of items that will run out soon, and the purchase orders from it.",
  'owners-assistant':
    "One page at 8 am with what needs your answer, yesterday's sales and late customers.",
  'whatsapp-broadcast-tally':
    'One message from your own number to many shops that agreed. See how many read it and ordered.',
  'thermal-printing-tally':
    'Bills, receipts and orders on an 80mm or 58mm roll. Bluetooth printing is for Android phones only.',
  'team-permissions-tally':
    'A role for each person, a level for each register, and profit and cost hidden from staff.',
  'sales-bill-from-phone':
    "Customer's last rate, cash sale, own charges, stock and credit limit checks, saved in Tally.",
  'receipts-and-cheques-tally':
    'Post-dated cheques with an alert from the cheque date, and On Account receipts matched to old bills.',
  'purchase-order-grn-tally':
    'Request, purchase order, GRN and supplier bill, made on the phone and sent to Tally.',
  'price-list-tally':
    'Price level rates changed on the phone, staff kept to them, and a price list PDF for customers.',
  'own-whatsapp-number-tally':
    'Reminders, invoices and broadcasts from your WhatsApp Business number, with a choice of who can send.',
  'mis-insights-tally':
    'Customers to call, orders to ship, what to buy and targets, from your Tally books.',
  'how-takkada-works-with-tally':
    'What is copied from Tally, what is written back, and what you see when Tally refuses an entry.',
  'gst-workbench-tally':
    "The month's sales, tax, credit and mistakes in one pack. Prepared for your CA, not filed.",
  'dispatch-app-tally':
    'Pending orders ticked onto a van, the loading sheet printed, and every shop billed from one screen.',
  'credit-control-tally':
    "Sales bills refused at the customer's credit limit, and each follow-up saved with its promised date.",
  'batch-expiry-tally':
    'Nearest expiry first on the bill, a price for each batch, and every bill of a batch.',
  'ask-takkada':
    'Type or speak a question in the app, get the answer from your Tally, and save the receipt it fills.',
  'stock-control-tally':
    'What to reorder today, how long each supplier really takes, and one purchase order per supplier.',
  'physical-stock-verification-tally':
    'A blind count by group and godown, every gap reviewed, and the stock journal made for Tally.',
  'proof-of-delivery-app-tally':
    "A photo at every shop, returns with reasons, and the driver's cash approved into Tally receipts.",
  'manufacturing-in-tally-prime':
    'Production orders, runs, scrap and job work on the phone, with a journal in Tally for each step.',
  'custom-voucher-type-tally':
    'Proforma, Service Invoice or your own name, created in Tally with a number series of its own.',
  'desktop-billing-tally':
    "Keyboard billing in the browser, wide registers, many bills printed together and an owner's dashboard.",
  'salesman-location-tracking-app':
    'Where the team is between Start day and End day, with battery and km on one map. iPhone records only while Takkada is open.',
  'email-invoice-from-tally':
    'Invoices, receipts, credit notes and reminders by email from your own mailbox, by hand or automatically.',
  'optional-voucher-tally-prime':
    "The optional vouchers keyed in Tally, checked on the phone and posted into the books in one tap.",
  'ai-agent-for-tally-prime':
    'Ask Claude about dues, sales and stock, and confirm before it saves a bill or sends a reminder.',
  'barcode-in-tally-prime':
    'Stickers with the box quantity printed from the purchase bill, scanned into bills by phone or gun.',
  'schemes-tally':
    'Free goods and discounts added while billing, supplier deals tracked, and the cost of each scheme.',
  'fmcg-module-tally':
    'Retail margin comes off the MRP by itself, the rate is locked, and each discount has a maximum.',
  'autoparts-billing-tally':
    'Selling price from the last purchase cost plus a markup per brand, on two price levels.',
  'ladder-discount-tally':
    'Type up to 3 discounts on a line, print each one, and send the total percent to Tally.',
  'ai-collection-calls':
    'AI calls customers about overdue bills and saves the amount and date they promise.',
  'voucher-approval-before-tally':
    "A team member's invoice or order waits for your approval, line by line, before it reaches Tally.",
  'payment-collection-tally':
    'A UPI link on every invoice and inside every reminder, at 0% MDR on what lands.',
  'payment-reminders-and-ai-calls':
    'WhatsApp reminders and AI phone calls for overdue Tally bills.',
  'payment-reminder-tally':
    'Remind many customers at once, or set the days and time and approve the list before it goes.',
  'share-ledger-statement-whatsapp':
    'Any party, any date range, as a PDF on WhatsApp, by hand or whenever the ledger changes.',
  'outstanding-receivables-on-mobile':
    'Party-wise outstanding read live from Tally, with the overdue bills named one by one.',
  'debtor-ageing-report-on-phone':
    'Who is 30, 60 and 90 days late, bill by bill, before you start dialling anyone.',
  'tally-on-mobile':
    'Make bills and other entries, find any party and read reports from your phone.',
  'tally-on-mobile-without-remote-access':
    'Reading the books without TeamViewer, AnyDesk, or the office machine being awake.',
  'tally-reports-on-mobile':
    'Reports grouped by the question, from item sales and invoice margin to the stock ledger.',
  'party-wise-item-wise-sales-report-tally':
    "Item sales grouped by customer, group or month, and each item's customers at their price.",
  'sales-comparison-report-tally':
    'Stock groups month against month, biggest drop first, with the change in percent.',
  'invoice-wise-profit-tally':
    'Cost and margin on every line of a saved invoice, for the people you allow.',
  'sales-insights-tally':
    'Slipping items, vanished customers, below-cost sales and dead stock, one card each.',
  'multi-company-tally-reports':
    'One dashboard and 18 combined reports for all your Tally companies, with the Company Group add-on.',
  'salesman-app-tally':
    "Today's shops on the salesman's phone, visits and orders on yours, and commission for each salesman.",
  'sales-order-on-mobile':
    'Orders made on the phone and sent to Tally, with advance, editing and billing from the same order.',
  'handwritten-order-to-tally':
    'A photograph of the order book page turned into draft voucher lines you approve.',
  'order-booking-app-tally':
    'A link where customers see your items and rates and send an order. You make the bill from it.',
  'e-invoice-from-phone':
    'IRN and signed QR raised without a portal login, written back onto the same Tally voucher.',
  'e-way-bill-from-phone':
    'From a sales bill, job work challan or godown transfer, with a vehicle number or the transporter ID.',
  'e-invoice-and-e-way-bill':
    'Both GST documents from your phone, saved on the same Tally voucher.',
  'custom-invoice-template-tally':
    'Switch columns on or off, print a UPI QR for the bill amount, or send your present bill for the same design.',
  'credit-note-from-phone':
    'Credit notes against the original invoice, and debit notes, raised while the retailer is standing there.',
  'delivery-challan-from-mobile':
    'Challans raised at the loading point, carrying the godown the goods actually left from.',
  'godown-wise-stock-on-mobile':
    'Items, value and batches in each godown, transfers sent to Tally, and staff limited to their own godown.',
  'import-purchase-from-pdf':
    'Read a supplier bill from PDF, photo or Excel, match the items and save the purchase voucher.',
  'bank-statement-import-tally':
    'Upload a PDF or Excel statement, remove what is already in Tally, and post the rest.',
  'biz-analyst-alternative':
    'Takkada and Biz Analyst compared feature by feature, for distributors on Tally.',
  'livekeeping-alternative':
    'Takkada and Livekeeping compared feature by feature, for distributors on Tally.',
  'tally-app-for-fmcg-distributors':
    'High-volume kirana beats, where the salesman’s day is most of the business.',
  'tally-app-for-pharma-distributors':
    'Thin margins, and chemist credit that runs 60 to 90 days before the money comes back.',
  'tally-app-for-agri-input-distributors':
    'Dealer receivables stretched from sowing right through to after the crop is sold.',
  'staff-attendance-salary-app': 'Attendance to salary to the Tally entry, in one app.',
  'payroll-software-tally': 'One balanced salary entry for Tally each month.',
  'serial-number-tracking-tally':
    'Your own details for every numbered unit, picked from stock and printed on the bill.',
  'imei-tracking-tally': 'Phones bought and sold by IMEI, with no IMEI sold twice in Takkada.',
  'chassis-number-tracking-tally': 'Chassis, motor and battery numbers per vehicle, printed on the sale bill.',
  'daily-wage-salary-app': 'Daily, hourly and piece-rate pay from the work actually done.',
  'salary-slip-in-hindi': 'Every payslip in Hindi or English, as a PDF.',
  'pf-ecr-esi-file-from-salary': 'PF ECR and ESI files prepared for your CA.',
};

// ── Hub tiers (2026-08-11, re-cut 2026-09-18) ──
//
// The hub used to render nine equal groups of equal text cards, which is a wall
// of uniform grey to anyone who does not already know what they are looking
// for. It opened with a lead tier, then two labelled sections, then a compact
// index of everything else.
//
// Two tiers now: the lead grid, then a labelled section per group. The compact
// index went with the journey regroup — it had been holding the seven stops,
// which is the page's spine rendered in the quietest type on the page, and once
// the stops moved up there was nothing left in it.
//
// The tiers are still derived, not listed. Only the lead slugs are written down
// and every section subtracts them, so a twenty-eighth page joins the hub on the
// strength of its FEATURE_GROUPS entry alone and nobody has to remember a second
// list. That property is what the partition invariants in
// src/data/__tests__/feature-pages.test.js exist to keep.

/**
 * The features the hub opens with, in the order the operator approved them
 * (2026-08-11). Order is meaningful: this is the reading order of the lead
 * grid, of the header disclosure panel, and of the footer column. Adding a
 * slug here promotes the page across all three surfaces and removes it from
 * the compact index, because the index is what these leave behind.
 * @type {string[]}
 */
export const LEAD_FEATURE_SLUGS = [
  'payment-collection-tally',
  'payment-reminder-tally',
  'tally-on-mobile',
  'tally-reports-on-mobile',
  'salesman-app-tally',
  // Promoted 2026-08-11 on the operator's read of the shipped page: it was a
  // plain name near the foot of the compact index, and a feature the site
  // actively sells cannot be the hardest one on the page to find. Sits beside
  // the salesman app because the two are the same story from opposite ends —
  // the order arriving from outside the office, brought in or sent in.
  'order-booking-app-tally',
  'e-invoice-from-phone',
  'e-way-bill-from-phone',
  'import-purchase-from-pdf',
];

/**
 * Groups that render as their own labelled section on the hub. Every group
 * does, since the compact index was removed (2026-09-18).
 *
 * The hub used to end in a compact index: a grid of small uppercase headings
 * over name-only links, for the reader who already knows what he wants. When
 * the grouping became the journey, that tier was holding the seven stops, which
 * put the page's spine in the quiet type and left the two groups that are not
 * part of the story as the only loud sections on the page. The owner ruled the
 * stops into the main body, and with the stops out of it the index had nothing
 * left to hold, so it went rather than shipping as an empty heading.
 *
 * Derived from STOPS so the seven stay in journey order and a new stop cannot
 * be added to the story without appearing here.
 * @type {string[]}
 */
export const SECTION_GROUP_IDS = [
  ...STOPS.map((stop) => stop.id),
  'schemes-discount',
  'weighing-options',
  'built-for-your-trade',
  'staff-payroll',
];

const withBlurb = (page) => ({
  ...page,
  blurb: FEATURE_BLURBS[page.slug] ?? page.llms.summary,
});

/**
 * Fold FEATURE_PAGES into the groups above, preserving each group's slug order
 * and attaching each page's directory line as `blurb`.
 *
 * A page missing from FEATURE_GROUPS is simply absent from the result. There is
 * deliberately no catch-all group: the hub test asserts the grouping covers
 * FEATURE_PAGES exactly, so a missing entry is already a red test, and filing
 * the page under some unrelated group's heading would be a worse answer than
 * leaving it out.
 */
let lastPagesRef = null;
let cachedGrouped = null;
let cachedLead = null;
let cachedSections = null;

function checkPagesCache(pages) {
  if (pages !== lastPagesRef) {
    lastPagesRef = pages;
    cachedGrouped = null;
    cachedLead = null;
    cachedSections = null;
  }
}

// Module-private: featureSections() below is what the hub and the nav read.
function groupFeaturePages(pages) {
  checkPagesCache(pages);
  if (cachedGrouped) return cachedGrouped;

  const bySlug = new Map(pages.map((page) => [page.slug, page]));
  cachedGrouped = FEATURE_GROUPS.map((group) => ({
    ...group,
    pages: group.slugs.map((slug) => bySlug.get(slug)).filter(Boolean).map(withBlurb),
  }));
  return cachedGrouped;
}

/** The lead tier, in LEAD_FEATURE_SLUGS order. */
export function leadFeaturePages(pages) {
  checkPagesCache(pages);
  if (cachedLead) return cachedLead;

  const bySlug = new Map(pages.map((page) => [page.slug, page]));
  cachedLead = LEAD_FEATURE_SLUGS.map((slug) => bySlug.get(slug)).filter(Boolean).map(withBlurb);
  return cachedLead;
}

/**
 * "Biz Analyst alternative" and "Livekeeping alternative" are not things
 * Takkada does, they are pages for somebody already shopping around. In a menu
 * headed Features they read as two more features and they name a competitor in
 * the nav of every page on the site. They stay on the hub, and in the sitemap,
 * and one click away under "All features" (Ronak, 2026-09-20).
 */
const MENU_EXCLUDED_GROUP_IDS = ['weighing-options'];

/**
 * Every group with every page, in FEATURE_GROUPS order, minus the groups above
 * — what the header's Features menu reads (Ronak, 2026-09-20: it listed nine
 * and hid the other twenty behind "All features"). No lead-tier subtraction:
 * the menu is a directory, and a directory that omits a feature is the bug
 * being fixed.
 */
export function menuFeatureGroups(pages) {
  return groupFeaturePages(pages).filter((group) => !MENU_EXCLUDED_GROUP_IDS.includes(group.id));
}

/**
 * The sections of the hub, in FEATURE_GROUPS order, each minus the pages the
 * lead tier already shows. The subtraction is what keeps "exactly one card per
 * feature page" true now that every group is a section: nine of the twenty-seven
 * pages are lead cards at the top, and a section repeating them would be the
 * same link twice on one page.
 *
 * A stop group emptied by that subtraction still comes back. The seven stops are
 * the page's spine and a missing one reads as a hole in the story, so it renders
 * its header and says where its pages went; only a group outside the journey is
 * dropped when it has nothing left. No stop is empty today.
 */
export function sectionFeatureGroups(pages) {
  checkPagesCache(pages);
  if (cachedSections) return cachedSections;

  const lead = new Set(LEAD_FEATURE_SLUGS);
  cachedSections = groupFeaturePages(pages)
    .filter((group) => SECTION_GROUP_IDS.includes(group.id))
    .map((group) => ({ ...group, pages: group.pages.filter((page) => !lead.has(page.slug)) }))
    .filter((group) => group.stop || group.pages.length > 0);
  return cachedSections;
}
