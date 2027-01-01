// Feature landing pages — the content layer behind src/components/FeaturePage.jsx.
//
// One object in FEATURE_PAGES is one live page. Adding an object registers the
// route, the sitemap entry, the llms.txt line and the footer "Features" link,
// because src/data/siteMetadata.js spreads `featureRouteMetadata` and
// src/routes/index.jsx builds its elements from this same array.
//
// Two follow-ups, both test-enforced, so a new page is three edits and not one:
//   - `node scripts/generate-llms-txt.mjs` refreshes the committed
//     public/llms.txt.
//   - src/data/featureGroups.js needs the slug in a group and a one-line blurb,
//     or the page is absent from the /features hub. features-hub.test.jsx names
//     the omission; nothing else will.
// Folding `group` and `blurb` onto the page object would restore the
// one-object-registers-everything property. It was left out of the hub change
// because it means editing all 26 objects across four files, and the tests fail
// loudly enough in the meantime.
//
// This file must stay JSX-free and import-free of React. The sitemap and
// llms.txt generators load it through Node ESM (same constraint that governs
// siteMetadata.js). Icons are therefore named as strings and resolved to
// lucide components inside FeaturePage.jsx.
//
// Claims discipline: every capability sentence here traces to the operator-
// approved product deck (pitch-deck/takkada-product-deck-2026-08.html) or to
// the verified competitor grid (pitch-deck/competitor-analysis-2026-08.md).
// Rupee figures are never written here. `planPointer.plan` names a plan and
// FeaturePage derives the price through planPricing() so the rate card cannot
// drift out of a landing page (CLAUDE.md §3).

/**
 * @typedef {object} FeaturePage
 * @property {string} slug                     URL path without the leading slash
 * @property {string} searchPhrase             the exact query the page targets; must appear in h1 and title
 * @property {string} overline                 small uppercase label above the h1
 * @property {string} headline                 the h1. Must contain searchPhrase verbatim.
 * @property {string} subheadline              one distributor-framed sentence under the h1
 * @property {string} answer                   the front-loaded answer block, 40-60 words
 * @property {string} waContext                analytics context passed to the WhatsApp/calendar CTAs
 * @property {string} waMessage                pre-filled WhatsApp message for that context
 * @property {{title: string, description: string}} seo
 * @property {{section: string, title: string, summary: string}} llms
 * @property {string} footerLabel              link text in the footer Features column
 * @property {{image: string, alt: string, width: number, height: number}} hero  the hero mockup; this page's LCP element
 * @property {string} author                   key into src/data/authors.js
 * @property {string} datePublished            ISO date
 * @property {string} updated                  ISO date; bump on a real edit (recency is a citation signal)
 * @property {string} walkthroughHeading
 * @property {Array<{icon: string, title: string, body: string, image?: string, alt?: string, width?: number, height?: number}>} walkthrough
 * @property {{heading: string, othersLabel: string, takkadaLabel?: string, rows: Array<{feature: string, takkada: string, others: string}>, disclaimer: string}} comparison
 * @property {{heading: string, cases: Array<{who: string, today: string, with: string}>, stops: string[]}} [useCases]  Who it's for: three situations, today vs with Takkada, and the work that stops
 * @property {{plan: string, note: string}} planPointer
 * @property {Array<{q: string, a: string}>} faqs
 * @property {Array<{slug: string, title: string}>} relatedPosts
 * @property {Array<{slug: string, label: string}>} [relatedPages]  other pages of this site, linked after the FAQ
 * @property {number} priority                 sitemap priority
 */

// Why relatedPosts carries the title instead of looking it up: src/lib/blogPosts.js
// uses an eager import.meta.glob over content/blog/*.md, so importing it here
// would compile all 170 posts into the feature-page chunk and undo the bundle
// split that took homepage LCP from 3.1s to 2.4s. The titles are duplicated on
// purpose and pinned by src/data/__tests__/feature-pages.test.js, which reads
// the real frontmatter off disk and fails on a drifted title or a dead slug.

// The extension is load-bearing. siteMetadata.js and the sitemap / llms.txt
// generators load this module through Node ESM, which does not resolve
// extensionless specifiers.
import { screen } from './screens.js';
import { SECOND_BATCH } from './featurePagesSecondBatch.js';
import { ALTERNATIVES } from './featurePagesAlternatives.js';
import { PERSONAS } from './featurePagesPersonas.js';
import { SCHEMES_DISCOUNT } from './featurePagesSchemesDiscount.js';
import { BARCODE } from './featurePagesBarcode.js';
import { AI_AGENT } from './featurePagesAiAgent.js';
import { ROUND_THREE } from './featurePagesRoundThree.js';
import { HRMS_PAGES } from './featurePagesHrms.js';
import { STOCK_COUNT_PAGES } from './featurePagesStockCount.js';
import { CUSTOM_FIELDS_PAGES } from './featurePagesCustomFields.js';
import { REPORTS_PAGES } from './featurePagesReports.js';
import { DECEMBER_PAGES } from './featurePagesDecember.js';
import { AGENT_PAGES } from './featurePagesAgents.js';

/** @type {FeaturePage[]} */
const FIRST_BATCH = [
  {
    slug: 'salesman-app-tally',
    searchPhrase: 'Salesman app for Tally',
    overline: 'TEAM SALES',
    headline: 'Give each salesman a route and check the visits.',
    subheadline:
      "Your salesman sees today's shops, what each one owes and a Take order button. You see the day's visits, orders and receipts for each salesman on one page.",
    answerPoints: [
      'Make beats and pick a salesman for each day',
      'Check in at each shop with a camera photo',
      'See shops visited, shops missed and overdue amounts',
      'Set monthly targets for sales and for collection',
      'Work out commission on orders or on invoices',
    ],
    answer:
      "Takkada is a salesman app for Tally. Your salesman opens today's route, checks in at each shop with a camera photo, takes orders and records payments. The orders and receipts go to your Tally. You open one page to see each salesman's day, and Team Sales shows targets and commission. It comes with the Pro plan.",
    waContext: 'feature-salesman-app-tally',
    waMessage:
      'Hi, I use Tally and have salesmen in the market. Please show me the route, the visit photos and the commission report in Takkada.',
    seo: {
      title: 'Salesman App for Tally: Route, Orders, Visits | Takkada',
      description:
        "Salesman app for Tally: today's shops with dues on the phone, visit photos, orders and receipts into Tally, monthly targets, and commission per salesman.",
    },
    llms: {
      section: 'Features',
      title: 'Salesman app for Tally',
      summary:
        "Field sales module for distributors on Tally. Shops are grouped into beats, with a salesman for each weekday. The salesman's phone lists today's shops with outstanding, overdue, last visit and last order, and Call, Navigate and Take order buttons. Check-in needs a live camera photo with time and location. The owner opens one page per salesman per day. Team Sales ranks salesmen on orders or invoices, with sales and collection targets and commission before GST. Included in Pro.",
    },
    footerLabel: 'Salesman app',
    hero: { screen: 'field-team-results' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    tour: {
      overline: 'One day on a beat',
      heading: 'How the salesman app works',
      intro:
        'These are the screens your salesman uses during the day, and the ones you open to check the work.',
      stations: [
        {
          title: 'Make a beat and assign it',
          body:
            'Group your shops into beats, tick the days each beat runs and pick a salesman for each day. You can also add a Tally group, and shops that join the group later join the beat too. Week view shows who runs which beat.',
          screen: 'beats',
        },
        {
          title: "Open today's route",
          body:
            "Field Visits lists today's shops with the outstanding and overdue amount, last visit and last order. Your salesman can tap Call, Navigate or Take order beside a shop. Navigate shows once the shop's location is saved.",
          screen: 'salesman-route-today',
        },
        {
          title: 'Check in at the shop',
          body:
            "Tap Check In and the camera opens. The photo is saved with the time and location. A gallery picture can't be used. If there is no signal, the visit stays on the phone and goes up later.",
          screen: 'field-visit-day-photo',
        },
        {
          title: 'Take the order or the payment',
          body:
            'Take order opens a sales order for that shop. Orders and receipts go to your Tally. In Settings, you can switch on Orders only after check-in, and Salesman receipts need approval if an Admin or Manager should check them first.',
          screen: 'add-items',
        },
        {
          title: "See the salesman's day",
          body:
            "Open a salesman's day to see each shop visited, how long the visit took, and the orders and receipts from those shops. Missed shops are listed with their overdue amount. A check-out more than 50 metres from the check-in shows in red.",
          screen: 'salesman-day-visits',
        },
        {
          title: 'Check targets and commission',
          body:
            'In Team Sales, choose Orders or Invoices and see salesmen ranked by amount. Set a monthly sales target, a monthly collection target and a commission percent for each one. Commission is counted before GST and after discount.',
          screen: 'salesman-summary',
        },
      ],
      footnote:
        'You set view and create rights per register, for each person. A salesman can also be limited to certain customers, ledger groups and stock groups.',
    },
    sheet: {
      screen: 'sheet-salesman',
      overline: 'THE SHEET',
      heading: 'Team Sales report in Excel or PDF',
      body:
        'Pick a period and tap Export. The report has separate parts for summary, sales, receipts and items sold by each salesman. You get it as an Excel file or as an A4 PDF.',
    },
    comparison: {
      heading: 'Running salesmen with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: "Today's shops",
          takkada: "On the salesman's phone, with dues and last order",
          others: 'Your staff keeps the route list',
        },
        {
          feature: 'Checking a visit',
          takkada: 'Camera photo with time and location',
          others: 'Your salesman tells you',
        },
        {
          feature: 'Taking the order',
          takkada: 'Made at the shop and sent to Tally',
          others: 'Written down, then typed at the office',
        },
        {
          feature: 'Shops missed',
          takkada: 'Listed by name with the overdue amount',
          others: 'Your staff checks by phone',
        },
        {
          feature: 'Commission',
          takkada: 'Counted on orders or invoices, before GST',
          others: 'Your staff works it out in Excel',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Pro',
      note:
        'Beats, Team Sales and visit check-in come with the Pro plan. Each extra salesman login is charged per year.',
    },
    faqs: [
      {
        q: 'Can I stop a salesman from seeing my whole ledger?',
        a:
          'Yes. For each person, you choose which registers they can view or create in. You can also limit them to certain customers, ledger groups and stock groups. In Team Sales, a salesman can be set to see only their own sales.',
      },
      {
        q: 'Does it work when the shop has no network?',
        a:
          'Check-in and check-out are saved on the phone and go up when the signal is back. A new sales invoice is also kept and sent later. Orders and receipts need internet, so your salesman has to save those where there is signal.',
      },
      {
        q: 'How is commission worked out?',
        a:
          'You set a percent for each salesman, on orders or on invoices. It is counted on the value before GST and after discount. Money collected has its own target but earns no commission. To set a different percent for each item, you need the FMCG module, which is an add-on.',
      },
      {
        q: 'Do bills made in Tally count for the salesman?',
        a:
          "Yes. Open Customers beside the salesman's name in Team Sales and add their customers, or a whole Tally group. Bills, receipts and returns made in Tally for those customers then count for that salesman. If an entry is on the wrong name, someone with full access can move it to another salesman.",
      },
      {
        q: "Are returns taken off a salesman's sales?",
        a:
          'Yes. When Team Sales is set to Invoices, returns come off the sales. Rank and target progress use the figure after returns. You can tap Returns beside a salesman to see each one.',
      },
      {
        q: 'Can I see where my salesmen are during the day?',
        a:
          "Yes, on the Pro plan. Android phones share location from Start day to End day, even when Takkada isn't open on the screen. An iPhone shares it only while Takkada is open. You see the map on the Field team screen, on a phone or a computer.",
      },
      {
        q: 'Does each salesman need a Tally licence?',
        a:
          'No. Tally stays on your office computer, and your salesman uses only the Takkada app on Android or iPhone. Each plan comes with 1 user, and every salesman you add is an extra user, charged per year.',
      },
    ],
    relatedPosts: [
      {
        slug: 'best-salesman-management-app-india',
        title: 'Best Salesman Management App in India for 2027',
      },
      {
        slug: 'salesman-app-tally-india',
        title: 'What Field Teams Actually Need From a Tally App in India',
      },
      {
        slug: 'salesman-visit-tracking-photo-proof',
        title: 'Salesman Visit Tracking App: What Actually Proves He Went',
      },
      {
        slug: 'restrict-salesman-access-tally',
        title: 'How to Restrict Salesman Access in Tally Without Locking Him Out of His Job',
      },
      {
        slug: 'salesman-order-to-tally-without-reentry',
        title: 'Salesman Order Taking Without Re-Entry: Punch It Once, Into Tally',
      },
      {
        slug: 'salesman-targets-and-commission-from-tally',
        title: 'Salesman Targets and Commission Computed from Tally Sales',
      },
    ],
    relatedPages: [
      {
        slug: 'salesman-location-tracking-app',
        label: 'Live tracking',
      },
      {
        slug: 'sales-order-on-mobile',
        label: 'Sales orders',
      },
      {
        slug: 'dispatch-app-tally',
        label: 'Dispatch',
      },
      {
        slug: 'order-booking-app-tally',
        label: 'Customer order link',
      },
    ],
    priority: 0.9,
  },

  {
    slug: 'payment-collection-tally',
    searchPhrase: 'Payment collection on Tally',
    overline: 'PAYMENT COLLECTION',
    headline: 'Collect customer payments faster with easy payment options.',
    subheadline:
      'Make it easier for customers to clear their outstanding dues. Share payment details and track collections to stay updated on the money received.',
    answerPoints: [
      'Share payment requests with customers',
      'Make it easier for customers to pay outstanding dues',
      'Show a UPI QR for an unpaid bill',
      'Keep payment records updated in Tally',
    ],
    // 46 words. Carries the locked pricing sentence verbatim.
    answer:
      'Takkada adds payment collection on Tally without changing how you bill. Every invoice carries a UPI link at 0% MDR on UPI collections, no transaction cap, no monthly fee. The retailer pays from WhatsApp, and the receipt posts itself against the right invoice in your Tally.',
    waContext: 'feature-payment-collection-tally',
    waMessage:
      'Hi, I want to collect payments against my Tally invoices on UPI and have the receipts match themselves. Can you show me how the collection side works?',
    seo: {
      title: 'Payment Collection on Tally | 0% MDR UPI | Takkada',
      description:
        'Payment collection on Tally with a UPI link on every invoice at 0% MDR, no transaction cap and no monthly fee. Receipts match themselves back to the bill.',
    },
    llms: {
      section: 'Features',
      title: 'Payment collection on Tally',
      summary:
        'UPI collection for distributors running Tally: a payment link on every invoice and inside every reminder at 0% MDR with no transaction cap, money landing straight in the business bank account, and receipts auto-matched against the invoices they settle, including one payment split across several bills.',
    },
    footerLabel: 'Payment collection',
    hero: { screen: 'settlements' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How payment collection works',
    walkthrough: [
      {
        icon: 'Link2',
        title: 'Send a UPI link with the invoice',
        body:
          'With the UPI payment collection add-on, each invoice has its own UPI link. You do not make the link separately.',
        screen: 'email-inbox-invoice',
      },
      {
        icon: 'Send',
        title: 'The customer pays from WhatsApp',
        body:
          'The customer gets the invoice PDF and the link on WhatsApp, and pays with any UPI app. There is no app to install and no account to make.',
        screen: 'customer-pay-page',
      },
      {
        icon: 'Wallet',
        title: 'The money comes to your bank account',
        body:
          'Payments are settled to your own current account. Takkada does not hold the money. UPI collections are at 0% MDR.',
        screen: 'settlement-detail',
      },
      {
        icon: 'BookOpen',
        title: 'The receipt is entered in Tally',
        body:
          'Takkada makes the receipt against the bill that was paid. If one payment covers 3 bills, it is divided across the 3.',
        screen: 'receipt-bills-split',
      },
      {
        icon: 'QrCode',
        title: 'Show a QR for an unpaid bill',
        body:
          'Add your UPI ID to a bank account and switch on UPI QR on unpaid invoices. Tap the QR icon on the bill, and the customer scans your phone. The money goes to your bank. Takkada cannot see this payment, so tap Record receipt when it comes.',
        screen: 'collect-via-upi',
      },
    ],
    comparison: {
      heading: 'What collecting actually costs you',
      othersLabel: 'Other Tally mobile apps',
      rows: [
        {
          feature: 'What you pay on the money collected',
          takkada: '0% MDR on UPI collections, no transaction cap, no monthly fee',
          others: 'A percentage of every rupee, or a gateway plan on top of the app',
        },
        {
          feature: 'Where the payment link lives',
          takkada: 'On the invoice itself, and inside every reminder',
          others: 'A link you generate separately and paste into the chat',
        },
        {
          feature: 'Where the money lands',
          takkada: 'Your own current account',
          others: 'Often a held balance you withdraw from',
        },
        {
          feature: 'After the retailer pays',
          takkada: 'The receipt posts against that invoice in Tally on its own',
          others: 'You match it by hand at the end of the day',
        },
        {
          feature: 'One payment covering several bills',
          takkada: 'Splits across the invoices it settles',
          others: 'Lands as a single amount somebody has to allocate',
        },
      ],
      disclaimer:
        'Checked on 8 August 2026 against the two Tally mobile apps distributors most often weigh against Takkada. Their products change, so check their current pages too.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'UPI payment collection is an add-on that works on every plan, including Growth. You do not have to move up a tier to start collecting.',
    },
    faqs: [
      {
        q: 'What does 0% MDR actually mean for a distributor?',
        a: 'It means the amount your retailer pays is the amount that reaches your bank. Card and gateway routes take a percentage of every transaction, which on a large receivable book adds up to real money over a year. UPI collection through Takkada carries 0% MDR on UPI collections, no transaction cap, and no monthly fee, so a large payment costs you the same as a small one.',
      },
      {
        q: 'Does the retailer need to install anything?',
        a: 'No. He gets a link on WhatsApp and pays from whichever UPI app is already on his phone. There is no account to create, no app to download, and no registration on our side. From his point of view it is the same two taps he already uses to pay anyone else.',
      },
      {
        q: 'How does a payment find the right invoice in Tally?',
        a: 'The link is raised against a specific bill, so the receipt already knows which invoice it belongs to and posts against it in Tally. When a retailer clears several bills with one transfer, the amount is split across the invoices it settles rather than sitting in the ledger as one unallocated lump for somebody to sort out later.',
      },
      {
        q: 'Where does the money actually go?',
        a: 'Straight into your own current account, the one your business already runs on. Takkada does not hold your collections in a balance that you then withdraw from, so there is no float sitting with anyone else and nothing extra to reconcile between a wallet and your bank.',
      },
      {
        q: 'Can I collect by UPI without the payment add-on?',
        a: 'Yes. Add your own UPI ID to a bank account in Takkada and show the QR for an unpaid bill. The customer pays your bank directly. You then record the receipt yourself. With the add-on, the customer gets a link and the receipt is entered for you.',
      },
      {
        q: 'What does the customer see on the payment page?',
        a: 'The page shows the bills, any returns or advances taken off, and the amount to pay. With the MIS Insights add-on, it also shows your logo, address and GSTIN. We share the price of MIS Insights on the demo call.',
      },
      {
        q: 'What if a retailer pays by cash or a direct bank transfer instead?',
        a: 'That still works the way it always has. You record the receipt in the app or in Tally and it behaves like any other entry. The collection link is there for the retailers who would rather pay from their phone, and it does not force everyone onto one method.',
      },
    ],
    relatedPosts: [
      {
        slug: 'payment-collection-app-for-distributors-india',
        title: 'Payment Collection App for Distributors India: The 2027 Reality',
      },
      {
        slug: 'nil-mdr-upi-collection-on-tally-invoices',
        title: 'Nil MDR UPI Collection on Tally Invoices',
      },
      {
        slug: 'collect-payment-against-tally-invoice-whatsapp',
        title: 'Collect Payment Against Tally Invoice on WhatsApp',
      },
      {
        slug: 'how-to-split-upi-payment-across-tally-invoices',
        title: 'How to Split One UPI Payment Across Multiple Tally Invoices',
      },
    ],
    priority: 0.9,
  },

  {
    slug: 'payment-reminder-tally',
    searchPhrase: 'Payment reminder from Tally',
    overline: 'SMART REMINDERS',
    headline: 'Send payment reminders by hand or automatically.',
    subheadline:
      'Tick overdue customers and send reminders now, or set the days and time and Takkada sends them. Once a payment is entered in Tally, reminders for that bill stop.',
    answerPoints: [
      'Tick many customers and remind them together',
      'Set a gap of 1 to 90 days',
      'Pick a time between 10:30 am and 8 pm',
      "Approve the day's list before it goes",
      'Remind for only the bills you tick',
    ],
    answer:
      'A payment reminder from Tally tells the customer the amount due, on WhatsApp or email. You can send it yourself, or Takkada can send it on the days and time you set. A customer gets at most 1 automatic reminder a day. Automatic WhatsApp reminders need the Own WhatsApp number add-on. Sending by hand is free.',
    waContext: 'feature-payment-reminder-tally',
    waMessage:
      'Hi, I use Tally and want to send payment reminders to my overdue customers, by hand and automatically. Please show me how it works.',
    seo: {
      title: 'Payment Reminder From Tally on WhatsApp | Takkada',
      description:
        "Send a payment reminder from Tally by hand, or set the days and time and let it go automatically. Approve the day's list first. Paid bills are left out.",
    },
    llms: {
      section: 'Features',
      title: 'Payment reminders from Tally',
      summary:
        'Payment reminders by hand or on a schedule, from the outstanding in Tally. By hand: tick many customers, a Tally group or an age group, or only some bills of one customer. Automatic: a gap of 1 to 90 days, a send time from 10:30 am to 8 pm, no Sundays if switched on, a smallest amount, and approval of the list before it goes. At most 1 automatic reminder a day per customer. Automatic WhatsApp reminders need the Own WhatsApp number add-on.',
    },
    footerLabel: 'Payment reminders',
    hero: { screen: 'collect-customers' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How payment reminders work',
    walkthrough: [
      {
        icon: 'Send',
        title: 'Remind many customers at once',
        body:
          'In Collect, open Remind many. Tick customers or a whole Tally group, or pick an age such as 60-90 days. Check the total overdue and the PDF that will be attached, then tap WhatsApp.',
        screen: 'remind-many',
      },
      {
        icon: 'CalendarClock',
        title: 'Set the days and time',
        body:
          'In Collect settings, switch on Smart Reminders. Choose every day, every 2, 3 or 7 days, or your own gap up to 90 days. Then pick the send time. In Who gets chased, switch reminders on for the customers you want.',
        screen: 'reminder-schedule',
      },
      {
        icon: 'CheckCheck',
        title: 'Approve the list first',
        body:
          "Switch on Ask me before sending. Each day's list then waits for you until the send time. Untick anyone you want to leave out and tap Approve & send. A reminder you do not approve is not sent.",
        screen: 'reminder-when-settings',
      },
      {
        icon: 'ListChecks',
        title: 'Remind for some bills only',
        body:
          "Open the customer's bills and tick the ones you want. Tap Send on WhatsApp to send from your business number, or Send from my WhatsApp to use your phone. The reminder is for those bills only.",
        screen: 'party-bills-ticked',
      },
      {
        icon: 'BookOpen',
        title: 'See what was sent',
        body:
          'History in Collect lists reminders sent by WhatsApp, by email and by hand, day by day. A failed reminder shows the reason, such as a wrong number, and a button to fix it.',
        screen: 'reminders',
      },
    ],
    comparison: {
      heading: 'Payment reminders with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Sending to many customers',
          takkada: 'Tick them on the phone and send once',
          others: 'Your staff sends from the computer',
        },
        {
          feature: 'Sending on fixed days',
          takkada: 'Takkada sends at the time you set',
          others: 'Your staff remembers and sends',
        },
        {
          feature: 'Checking the list first',
          takkada: 'Untick customers, then Approve & send',
          others: 'Your staff picks whom to send to',
        },
        {
          feature: 'Leaving out small amounts',
          takkada: "Enter an amount in Don't remind below",
          others: 'Your staff leaves them out',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Sending by hand from your own WhatsApp is free on Growth and Pro. Automatic WhatsApp reminders, and WhatsApp from Remind many, need the Own WhatsApp number add-on.',
    },
    faqs: [
      {
        q: 'Can Takkada send payment reminders automatically?',
        a:
          'Yes. Switch on Smart Reminders, set the days and time, and choose the customers. They get a reminder before the due date, on the due date, and again until the bill is paid. You need the Own WhatsApp number add-on.',
      },
      {
        q: 'Can I send reminders without the add-on?',
        a:
          'Yes, by hand. Tap Send from my WhatsApp, and your WhatsApp opens with the message typed. You tap send. This works for one customer at a time, and it is free on Growth and Pro.',
      },
      {
        q: 'How often will one customer get a reminder?',
        a:
          'Not more than 1 automatic reminder a day, even if many bills are due. The gap you set is the same for all customers. To leave a customer out, switch off their reminders in Who gets chased.',
      },
      {
        q: 'What does the customer receive?',
        a:
          'A message with the amount due and the due date. You can attach a PDF of the full ledger or of unpaid bills only. With the UPI payment collection add-on, the message also has a link to pay.',
      },
      {
        q: 'Will a customer who has paid still get a reminder?',
        a:
          'Not after the receipt is in Tally and Takkada has synced. If the money has come but nobody has entered the receipt, the customer can still get a reminder. Ask me before sending helps you catch such customers.',
      },
      {
        q: 'Can I leave out small amounts?',
        a:
          "Yes. Enter an amount in Don't remind below, and customers who owe less get no automatic reminder. You can also stop reminders on Sundays, or before the due date. Reminders you send yourself still go.",
      },
      {
        q: 'Can reminders go by email?',
        a:
          'Yes, with the Email dispatch add-on. They can go automatically, or you can tap Email in Remind many. The PDF is attached. An email address must be saved for the customer.',
      },
    ],
    relatedPosts: [
      {
        slug: 'automate-payment-reminders-tally',
        title: 'How to Automate Payment Reminders in Tally (Smart Reminders)',
      },
      {
        slug: 'how-to-send-payment-reminder-from-tally-whatsapp',
        title: 'How to Send a Payment Reminder From Tally on WhatsApp',
      },
      {
        slug: 'send-reminders-from-your-own-whatsapp-number',
        title:
          'Payment Reminder From Your Own WhatsApp Number: Why the Sender Decides If It Gets Read',
      },
      {
        slug: 'whatsapp-payment-reminder-for-distributors',
        title: 'WhatsApp Payment Reminder for Distributors: A Cadence That Actually Collects',
      },
    ],
    relatedPages: [
      {
        slug: 'own-whatsapp-number-tally',
        label: 'Own WhatsApp number',
      },
      {
        slug: 'outstanding-receivables-on-mobile',
        label: 'Outstanding receivables',
      },
      {
        slug: 'ai-collection-calls',
        label: 'AI collection calls',
      },
      {
        slug: 'payment-collection-tally',
        label: 'Payment collection',
      },
    ],
    priority: 0.9,
  },

  {
    slug: 'e-invoice-from-phone',
    searchPhrase: 'GST e-invoices',
    overline: 'E-INVOICING',
    headline: 'Generate GST e-invoices directly from Tally.',
    subheadline:
      'Create and generate GST-compliant e-invoices directly from your phone. Get the IRN and signed QR added instantly.',
    answerPoints: [
      'Generate one e-invoice, or a whole van’s together on Pro',
      'Add a different delivery or dispatch address',
      'Download and share invoice PDFs',
      'Cancel a wrong e-invoice within 24 hours',
      'Download GSTR-1 JSON for your CA from GST Workbench',
    ],
    answer:
      'You can generate GST e-invoices from your phone, and the IRN and signed QR are saved on the same Tally voucher. You enter your e-invoice portal login once. If a bill is a duplicate or has a mistake, cancel its e-invoice from the app within 24 hours. Growth includes 300 free e-invoices and e-way bills a year, and Pro 600.',
    waContext: 'feature-e-invoice-from-phone',
    waMessage:
      'Hi, I want to generate e-invoices with IRN from my phone and have them written back into Tally. Can you show me how that works?',
    seo: {
      title: 'GST E-Invoices From Your Phone, Into Tally | Takkada',
      description:
        'Generate an e-invoice from the phone with IRN and signed QR, written back onto the same Tally voucher. No portal login, and cancel from the app in the window.',
    },
    llms: {
      section: 'Features',
      title: 'GST e-invoices from your phone',
      summary:
        'GST e-invoicing for Tally users from a mobile phone: IRN and signed QR generated without a portal login, written back onto the same Tally voucher rather than a duplicate, cancellation from the app inside the government window, and the finished invoice dispatched on WhatsApp.',
    },
    footerLabel: 'E-invoice from phone',
    // einvoice-eway.webp was the obvious hero and is deliberately not used:
    // it shows a real customer's party name and a real brand. Flagged for
    // removal from the homepage too, where it is currently live.
    hero: { screen: 'invoice-summary-send' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How to make an e-invoice on your phone',
    walkthrough: [
      {
        icon: 'ListChecks',
        title: 'Make the sales bill',
        body:
          'Pick the customer and add the items with quantity, rate and GST. The bill takes the next number in your own series. If the bill is already made, open it and tap E-Invoice.',
        screen: 'godown-stock',
      },
      {
        icon: 'QrCode',
        title: 'Log in to the e-invoice portal once',
        body:
          'On Invoice Summary, switch on Generate E-Invoice under Send bill and tap Create Invoice. The first time, enter your e-invoice portal username and password and tick Remember. The IRN and signed QR are saved on the bill and print on its PDF.',
        screen: 'e-invoice-login',
      },
      {
        icon: 'Truck',
        title: 'Generate e-invoices for a whole van',
        body:
          'On Pro, make the bills for a loaded van in Dispatch. If your e-invoice portal login is saved in Takkada, one button on the same screen then generates their e-invoices. Bills still waiting for Tally are left out. If the GST portal refuses one, you see that bill number and the reason.',
        screen: 'review-invoices',
      },
      {
        icon: 'Send',
        title: 'Send the bill to the customer',
        body:
          'Tap Share and send the PDF from your own WhatsApp, free. To send bills automatically, you need Pro and the Own WhatsApp number add-on. Switch on Only after e-invoice or e-way bill, and each bill waits until its e-invoice is made.',
        screen: 'whatsapp-auto-send-invoice',
      },
    ],
    comparison: {
      heading: 'E-invoices with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Where you make it',
          takkada: 'On your phone, from a new or saved bill',
          others: 'At a computer with Tally',
        },
        {
          feature: 'Bills loaded on one van',
          takkada: 'One button in Dispatch, on Pro',
          others: 'Many bills together, at that computer',
        },
        {
          feature: 'Cancelling within 24 hours',
          takkada: 'From the bill, on your phone',
          others: 'From that computer or the portal',
        },
        {
          feature: 'If the GST portal refuses a bill',
          takkada: 'You see the reason on your phone',
          others: 'You see the reason on that computer',
        },
        {
          feature: 'Sending the bill',
          takkada: 'Share the PDF from your phone',
          others: 'Printed, emailed or sent on WhatsApp from Tally',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'E-invoice with IRN and QR from the phone starts on the Growth plan (300/year free in Growth, 600/year free in Pro), together with e-way bills.',
    },
    faqs: [
      {
        q: 'Do I need the government portal login on my phone?',
        a: 'You enter the e-invoice portal username and password once and tick Remember. Takkada uses them for the next bills, so your staff do not open the portal. If you don\'t have these details, tap View e-Invoicing Guide on the form to see how to get them.',
      },
      {
        q: 'Does the IRN come back into Tally, and does my bill number change?',
        a: 'The IRN is saved on the same voucher in Tally, so you do not enter it again. The e-invoice uses the number already on the bill. Your series and prefix stay the same, and no second voucher is made.',
      },
      {
        q: 'Can I cancel an e-invoice from the app?',
        a: 'Yes, within 24 hours. Open the bill, tap Cancel GST doc and choose Duplicate or Data entry mistake. These are the only 2 reasons for an e-invoice. The bill is then marked cancelled too, in Takkada and in Tally, so make a new bill if the sale is still on.',
      },
      {
        q: 'Why does the bill say Waiting for Tally to record this invoice?',
        a: 'Some businesses have this check on. The E-Invoice button then works only after the bill has reached Tally. Keep the Tally computer and the Takkada connector on, and open the bill again once it is in Tally.',
      },
      {
        q: 'Can I make e-invoices for many bills at once?',
        a: 'Yes, for the bills of one van. Make the bills from the van in Dispatch, then tap the Generate button on the same screen. The button shows only when your e-invoice portal login is saved in Takkada. From the invoice list, you make e-invoices one bill at a time. Dispatch comes with the Pro plan.',
      },
      {
        q: 'Can I send the goods to a different address from the bill?',
        a: 'Yes. On Invoice Summary, open the menu and tick Deliver to a different address. Enter the name, address, state and PIN code. For goods sent from a branch or warehouse, tick Dispatch from a different address. Switch that on first in Settings, Invoices, under Dispatch From on invoices.',
      },
      {
        q: 'What if my turnover has not crossed the e-invoicing threshold yet?',
        a: 'Leave Generate E-Invoice switched off. Bills, PDFs and e-way bills work without it. When your turnover crosses the limit, switch it on when you make a bill and enter your e-invoice portal details once.',
      },
    ],
    relatedPosts: [
      {
        slug: 'e-invoice-on-phone-tally',
        title:
          'E-Invoice on Phone Tally: How Distributors Generate an IRN Without Going Back to the Office',
      },
      {
        slug: 'e-way-bill-with-e-invoice-auto-population',
        title: 'E-Way Bill Auto Generation With E-Invoice: What the IRN Actually Carries Across',
      },
      {
        slug: 'gst-compliance-on-mobile-for-distributors',
        title:
          "GST Compliance on Mobile for Distributors: What's Possible, What's Not, and Where Phones Beat Desktops",
      },
      {
        slug: 'tally-whatsapp-invoice-dispatch',
        title: 'Auto-Dispatching Invoices on WhatsApp from Tally: What It Is and What It Changes',
      },
    ],
    priority: 0.9,
  },

  {
    slug: 'e-way-bill-from-phone',
    searchPhrase: 'E-way bills from your phone',
    overline: 'E-WAY BILLS',
    headline: 'Make e-way bills from your phone, even without a vehicle number.',
    subheadline:
      "Open a sales bill above 50,000 rupees and tap E-Way Bill. If you don't know the vehicle yet, give the transporter's ID, and the transporter adds the vehicle later.",
    answerPoints: [
      "Give the transporter's ID when the vehicle isn't known",
      'Send goods for job work with an e-way bill',
      'Make an e-way bill for stock between your godowns',
      'Leave the distance blank for the portal to fill',
      'Cancel it from the app within 24 hours',
    ],
    answer:
      "E-way bills from your phone are made on the e-way bill portal through Takkada. Each one starts from a sales bill, a job work challan or a godown transfer, so the items and value are already filled. You add the vehicle number or the transporter's ID. Growth includes 300 free e-invoices and e-way bills a year, and Pro includes 600.",
    waContext: 'feature-e-way-bill-from-phone',
    waMessage:
      'Hi, I use Tally and want to make e-way bills from my phone. Please show me how it works.',
    seo: {
      title: 'E-Way Bills From Your Phone for Tally Bills | Takkada',
      description:
        'Make e-way bills from your phone from a Tally sales bill, job work challan or godown transfer. Works without a vehicle number, on the transporter ID.',
    },
    llms: {
      section: 'Features',
      title: 'E-way bills from your phone',
      summary:
        "E-way bills made in the Takkada app from a sales bill above 50,000 rupees, a Material Out or Material In challan for job work, or a transfer between your own godowns (For Own Use). Give the vehicle number, or the transporter's ID and let the transporter add the vehicle on the portal. Distance can be left blank. Cancel from the app within 24 hours. Changing the vehicle and extending validity are done on the portal. Growth has 300 free e-invoices and e-way bills a year, Pro 600.",
    },
    footerLabel: 'E-way bill from phone',
    hero: { screen: 'eway-bill-form' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How to make an e-way bill on your phone',
    walkthrough: [
      {
        icon: 'FileCheck2',
        title: 'Start from the sales bill',
        body:
          'Open a sales bill above 50,000 rupees and tap E-Way Bill. The pincodes come from your business and the customer. If the customer has no address, type the delivery address on the form. It goes on this e-way bill only.',
        screen: 'sales-bill-eway-button',
      },
      {
        icon: 'Truck',
        title: "Give the vehicle or the transporter's ID",
        body:
          "Choose Vehicle number known, or Via transporter. With Via transporter, the bill is made without a vehicle (Part A). The transporter adds the vehicle on the portal before the goods move. Takkada remembers each transporter's ID for the next bill.",
        screen: 'eway-bill-via-transporter',
      },
      {
        icon: 'CheckCheck',
        title: 'Or make it while saving the bill',
        body:
          'On a new goods bill above 50,000 rupees, switch on Generate E-Way Bill under Send bill. If you switch on Generate E-Invoice, the e-way bill is made along with it.',
        screen: 'invoice-summary-eway',
      },
      {
        icon: 'PackageCheck',
        title: 'Send job work and move godown stock',
        body:
          'Open a job work challan (Material Out or Material In) of 50,000 rupees or more and tap Generate E-Way Bill. The button is also on a stock journal that moves goods between 2 of your godowns. That one is filed as For Own Use, and Takkada saves both addresses.',
        screen: 'job-work-challan-eway',
      },
    ],
    comparison: {
      heading: 'Making an e-way bill with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Where you make it',
          takkada: 'On your phone, from the saved bill',
          others: 'At a computer with Tally',
        },
        {
          feature: 'Cancelling within 24 hours',
          takkada: 'From the bill, on your phone',
          others: 'From that computer or the portal',
        },
        {
          feature: 'Goods moving between your godowns',
          takkada: 'From the stock journal, on your phone',
          others: 'At a computer with Tally',
        },
        {
          feature: 'Printing it for the driver',
          takkada: 'Comes as a page with the sales bill PDF',
          others: 'Printed at that computer',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'E-way bills are in Growth and Pro. Growth has 300 free e-invoices and e-way bills a year, and Pro has 600.',
    },
    faqs: [
      {
        q: 'Can I make an e-way bill without a vehicle number?',
        a:
          "Yes. Choose Via transporter and enter the transporter's GST number or e-way bill enrolment number. The bill is made as Part A. Before the goods move, the transporter must add the vehicle on the e-way bill portal. This choice is on sales bills. A stock journal or job work challan needs the vehicle number for road.",
      },
      {
        q: 'What happens if the vehicle changes after the bill is made?',
        a:
          'Change it on the e-way bill portal. Takkada cannot change the vehicle on a bill already made. If you are not sure of the vehicle, make the bill with Via transporter, and the transporter adds the vehicle number on the portal.',
      },
      {
        q: 'Do I have to log in to the portal every time?',
        a:
          "No. Enter your e-way bill portal username and password once and tick Remember. Takkada uses them for the next bills. If you don't have these details, tap View e-WayBill Guide on the form to see how to get them.",
      },
      {
        q: 'Do I have to know the distance?',
        a:
          'No. Leave the box blank, and the portal works out the distance from the 2 pincodes. If the portal does not have it, Takkada uses your earlier bills on that route or the road distance. The form asks you only when both are missing.',
      },
      {
        q: 'Can I make one from a delivery challan?',
        a:
          'An ordinary delivery challan cannot make an e-way bill in Takkada. Use a sales bill above 50,000 rupees, or a job work challan (Material Out or Material In) of 50,000 rupees or more. A stock journal that moves goods between 2 of your godowns also works.',
      },
      {
        q: 'Where do I see the number and how long it is valid?',
        a:
          'Open the sales bill. It shows the e-way bill number, Valid Until, the vehicle and the transporter, and marks it Valid, Expired or Cancelled. The number is also saved on the same voucher in Tally. Takkada cannot extend an e-way bill, so do that on the portal.',
      },
      {
        q: 'Can I close an e-way bill from the app?',
        a:
          'No. The closure facility is not in force. It was due on 1 August 2026, but GSTN Advisory No. 668, dated 29 July 2026, put it in abeyance, which means on hold, until further notice. Making and cancelling e-way bills works as before.',
      },
    ],
    relatedPosts: [
      {
        slug: 'e-way-bill-on-phone',
        title: 'E-Way Bill on Phone: How Distributors Clear ₹50,000+ Shipments Without the Office',
      },
      {
        slug: 'e-way-bill-closure-rule-2026',
        title: 'E Way Bill Closure: What Is Paused and What to Get Ready For',
      },
      {
        slug: 'e-way-bill-expiry-extension-penalty',
        title: 'E-Way Bill Expired Penalty: The Law, the 8-Hour Window and What to Do',
      },
      {
        slug: 'e-way-bill-180-day-rule',
        title: 'E Way Bill 180 Days Rule: The Two Deadlines That Stop a Late Dispatch',
      },
    ],
    relatedPages: [
      {
        slug: 'e-invoice-from-phone',
        label: 'E-invoice from phone',
      },
      {
        slug: 'delivery-challan-from-mobile',
        label: 'Delivery challans',
      },
      {
        slug: 'sales-bill-from-phone',
        label: 'Sales bill from phone',
      },
      {
        slug: 'godown-wise-stock-on-mobile',
        label: 'Godown wise stock',
      },
    ],
    priority: 0.9,
  },

  {
    // Rebuilt 2026-11-10 as the showcase of the reports added since September
    // (the four spokes live in featurePagesReports.js). Claims trace to
    // docs/seo/feature-pages-reports/tally-reports-on-mobile-claims.md. The
    // comparison rows are unchanged from 2026-08-08.
    slug: 'tally-reports-on-mobile',
    searchPhrase: 'Tally reports on mobile',
    overline: 'REPORTS',
    headline: 'Your Tally reports on the phone, grouped by the question you are asking.',
    subheadline:
      'Read sales, stock, dues and profit from your Tally on the phone. Open a total to see the bills behind it, and send the report in Excel or PDF.',
    answerPoints: [
      'Find a report by name and pin it with a star',
      'Group item sales by customer, stock group or month',
      'See slipping items, vanished customers and sales below cost',
      'Check cost and margin on each invoice line',
      'Print up to 100 register entries as one PDF',
    ],
    // 55 words.
    answer:
      'Tally reports on mobile means the reports you open in Tally, read on your phone from the books Takkada syncs. The Reports tab groups them by question: Sales, Customers & orders, Purchase, Stock, Money and Accounts. There are 18 reports on every plan, and 33 when you count add-ons.',
    waContext: 'feature-tally-reports-on-mobile',
    waMessage:
      'Hi, I want to read my Tally reports on my phone instead of waiting to get to the office. Can you show me which reports are covered?',
    seo: {
      title: 'Tally Reports on Mobile: Item, Profit and Stock Reports',
      description:
        'Tally reports on mobile: Sales by Item, Insights, Sales Comparison, margin on each invoice and the stock ledger, grouped by the question you are asking.',
    },
    llms: {
      section: 'Features',
      title: 'Tally reports on mobile',
      // 18 and 33 are tiles on the Reports tab (2026-12-27,
      // reports_hub_screen.dart in app 2.1.380): 18 on every plan, 33 with the
      // MIS Insights, Schemes, Stock Control and Custom Fields add-ons.
      summary:
        "18 reports on every plan, and 33 counting add-ons, from a business's Tally books on the phone and web app, grouped by the question asked: Sales, Customers & orders, Purchase, Stock, Money and Accounts, with a Find box on the phone. Added September to November 2026 and on for every company: Sales by Item and Purchases by Item with one-tap grouping, the Insights cards (slipping items, vanished customers, selling below cost, what's carrying me, cost creep, over-buying, supplier rate gap, dead stock), Sales Comparison by stock group, cost and margin on each sales invoice, Customers waiting, the stock ledger (PDF laid out like Tally's stock item register, or Excel), godown stock by item, group or category, Excel and PDF export of the registers, and Monthly P&L & Balance Sheet with each month's closing stock. Also receivables and payables by age, trial balance, P&L, balance sheet and daybook. Each report can be shared as PDF or Excel. Sales by Item takes customer returns (credit notes) off and shows them in a Returns column; cost on the invoice is the item's cost for that financial year as the company's Tally values it.",
    },
    footerLabel: 'Reports on mobile',
    // reports-screen.webp is the more literal hero but its purchase, payments
    // and note tiles all read zero on that capture, which makes a page about
    // twenty reports look like an empty product. The sales register carries
    // real volume and no identifying name, so it leads instead.
    hero: { screen: 'reports-hub-doors' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    useCases: {
      heading: 'Made for owners who read the business from the phone',
      cases: [
        {
          who: 'A distributor on Monday morning before the purchase order',
          today: 'Opens the stock summary and the sales register and compares them by eye.',
          with: 'Reads the purchase Insights for items that cost more than last time and stock with no sale in 60 days.',
        },
        {
          who: 'An owner whose salesman says a shop has gone quiet',
          today: "Searches the customer's ledger for the last bill of each item.",
          with: 'Opens Vanished customers and sends that shop a ready message from their own WhatsApp.',
        },
        {
          who: 'A partner asked by the CA for an item\'s stock register',
          today: 'Waits to reach the office computer to export it.',
          with: "Opens the item's stock ledger on the phone and shares the PDF laid out like Tally's register.",
        },
      ],
      stops: [
        'Exporting registers to Excel to sort them',
        'Scanning profit columns for minus signs',
        'Comparing two months of a group by hand',
        'Waiting for the office computer to send a report',
      ],
    },
    walkthroughHeading: 'From the question to the voucher',
    walkthrough: [
      {
        icon: 'LayoutGrid',
        title: 'Reports grouped by the question',
        body:
          'Business overview, Targets & tasks, Sales, Customers & orders, Purchase, Stock, Money and Accounts, each with one line on what it answers. Type in the search box to jump to a report. Tap the star to keep one on top. With no star, your last 5 opened reports show there.',
        screen: 'reports-hub-pinned',
      },
      {
        icon: 'BarChart3',
        title: 'Who bought what, grouped in one tap',
        body:
          "Sales by Item by item, stock group, customer or month, then an item's customers at their average price. Customer returns (credit notes) are taken off and shown in a Returns column.",
        screen: 'sales-by-item-grouped',
      },
      {
        icon: 'Target',
        title: 'Questions answered before the table',
        body:
          'Slipping items, vanished customers, selling below cost and the few items that make 80% of sales, plus four cards on the buying side.',
        screen: 'insights-sales',
      },
      {
        icon: 'Activity',
        title: 'Which stock groups are falling',
        body:
          'Sales Comparison, month by month or quarter by quarter, biggest drop first, with the change in percent.',
        screen: 'sales-comparison',
      },
      {
        icon: 'Wallet',
        title: 'What each invoice made',
        body:
          "Cost and margin on every line of a saved sales invoice, once the owner turns on Show margin on invoice. Cost is the item's cost for that financial year as your Tally values it.",
        screen: 'invoice-margin',
      },
      {
        icon: 'BookOpen',
        title: "An item's stock ledger",
        body:
          "Every voucher that moved it, opening and closing, all godowns or one, and its batches on the end date. Download a PDF laid out like Tally's stock item register, or Excel.",
        screen: 'stock-ledger',
      },
      {
        icon: 'Share2',
        title: 'Send or print a register',
        body:
          'See the Excel sheet or PDF on screen, then share it on WhatsApp or email. In a register, tick up to 100 entries and print them or share them as one PDF.',
        screen: 'report-export',
      },
    ],
    // Every report there is a screen of (Ronak, 2026-09-20), the twelve added
    // since September first (2026-11-10, drawn screens until a demo capture).
    gallery: {
      overline: 'THE REPORTS',
      heading: 'Every report on the phone, the new ones first',
      intro: 'The first twelve were added between September and November 2026. Tap any figure in the app and it opens into the vouchers behind it.',
      items: [
        { screen: 'reports-hub-doors', title: 'Reports by question', body: 'Reports in groups, with a search box. Open the group that matches what you are asking.' },
        { screen: 'sales-by-item-grouped', title: 'Grouped item sales', body: 'Item, group, customer or month in one tap. Open it before a scheme review.' },
        { screen: 'sales-by-item-customers', title: 'Who bought each item', body: 'Every customer of one item at their average price. Use it before a rate revision.' },
        { screen: 'insights-sales', title: 'Sales insights', body: 'Slipping items, vanished customers, below-cost sales and the items that make 80%.' },
        { screen: 'insights-vanished', title: 'Vanished customers', body: 'Bought an item last period, none of it this period. Message each from your own WhatsApp.' },
        { screen: 'insights-below-cost', title: 'Selling below cost', body: 'Items sold under purchase price, and the amount given away. Check it weekly.' },
        { screen: 'insights-purchase', title: 'Purchase insights', body: 'Cost creep, over-buying, supplier rate gaps and dead stock. Read it before ordering.' },
        { screen: 'sales-comparison', title: 'Sales Comparison', body: 'Stock groups month by month, biggest drop first. Open it for the month-end review.' },
        { screen: 'invoice-margin', title: 'Margin on each invoice', body: 'Cost and margin on every line of a saved invoice, for the people you allow.' },
        { screen: 'customers-waiting', title: 'Customers waiting', body: 'Item by item, who has a pending sales order, against the stock you hold.' },
        { screen: 'stock-ledger', title: 'Stock ledger', body: "Every voucher that moved an item, by godown, laid out like Tally's register." },
        { screen: 'monthly-pl-bs', title: 'Month-by-month P&L', body: "Twelve months side by side, with each month's closing stock in its profit." },
        { screen: 'total-fy', title: 'This financial year', body: 'Sales, receipts, purchase, payments, credit and debit notes, one figure each.' },
        { screen: 'sales-analytics', title: 'Sales analytics', body: 'The monthly trend for the year and how much of it sits with your top customers.' },
        { screen: 'sales-by-item', title: 'Item sales by period', body: 'Quantity, amount, average price and the spread against purchase, by month, quarter or year.' },
        { screen: 'customer-analytics', title: 'Went quiet', body: 'Customers who stopped ordering, the value at risk, and how long each has been silent.' },
        { screen: 'purchase-analytics', title: 'Purchase analytics', body: 'The monthly purchase trend and how concentrated your spend is across suppliers.' },
        { screen: 'purchases-by-item', title: 'Purchases by item', body: 'Quantity bought, amount, average cost and the spread against your selling price.' },
        { screen: 'receivables-report', title: "A party's receivables", body: 'Total due in ageing buckets, the open bills, and Share PDF or Send on WhatsApp.' },
        { screen: 'collections-outstanding', title: 'Outstanding by party', body: "Every party's dues by age, with the collector assigned to each." },
        { screen: 'payment-behaviour', title: 'Payment behaviour', body: 'What was collected this year and how many days each customer takes to pay.' },
        { screen: 'godown-list', title: 'Stock by godown', body: 'Item count, value and quantity per godown, as on any date.' },
        { screen: 'godown-items', title: "One godown's items", body: "Each item in a godown with its quantity and value at today's rate." },
        { screen: 'report-export', title: 'Any report, out', body: 'Excel or PDF from the report itself, onto WhatsApp or email.' },
      ],
    },
    comparison: {
      heading: 'What you can actually read on the phone',
      othersLabel: 'Other Tally mobile apps',
      rows: [
        {
          feature: 'How many reports',
          takkada: '18 on every plan, 33 counting add-ons',
          others: 'A shorter list built around outstanding',
        },
        {
          feature: 'Drilling from a total to the voucher',
          takkada: 'Month to invoice to line item',
          others: 'Usually a summary you cannot open further',
        },
        {
          feature: 'Reading them when the Tally machine is off',
          takkada: 'Yes, the last synced position stays readable',
          others: 'Often needs the office computer running',
        },
        {
          feature: 'Sending a report onward',
          takkada: 'PDF or Excel on WhatsApp from the report itself',
          others: 'Export from the desktop and mail it',
        },
        {
          feature: 'More than one company',
          takkada: 'Up to 4 companies, more on request',
          others: 'Frequently one company per licence',
        },
      ],
      disclaimer:
        'Checked on 8 August 2026 against the two Tally mobile apps distributors most often weigh against Takkada. Their products change, so check their current pages too.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Reports are in every plan, starting with Growth, with up to 4 companies, more on request.',
    },
    faqs: [
      {
        q: 'Which Tally reports can I actually read on my phone?',
        a: "The Reports tab has six doors. Sales holds Sales by Item, Sales Analytics and Sales Comparison; Customers & orders holds Customer Analytics, Cross-sell Gaps and Customers waiting; Purchase holds Purchases by Item and Purchase Analytics; Stock holds Godown stock and Reorder & slow stock; Money holds Collections, Bills Receivable and Bills Payable; Accounts holds Trial Balance, Profit & Loss, Balance Sheet, Monthly P&L & Balance Sheet and the Daybook.",
      },
      {
        q: 'How many reports are there?',
        a: 'There are 18 on every plan, listed in the answer above. Add-ons take it to 33. MIS Insights adds 11 of them. The other 4 come with the Schemes, Stock Control and Custom Fields add-ons. A report you do not have is not shown in the list.',
      },
      {
        q: 'Can I see all my registers in one place?',
        a: 'Yes. On the phone, up to 18 registers sit on one page, from Sales Invoice and Receipts to Journal, Contra and Expenses. Swipe from one to the next, and the dates you pick stay for all of them. All except Goods Receipts and Purchase Requests can go out in Excel or PDF.',
      },
      {
        q: 'Do the reports work when the office computer is switched off?',
        a: 'Yes. Your books sync from the machine running Tally, and the last synced position stays readable on your phone whether or not that machine is on right now. What you see is your Tally as of the last sync, so a bill entered after it shows once Tally is open and syncs again.',
      },
      {
        q: 'Can I see sales by item and by customer together?',
        a: 'Yes. Open Sales by Item and group it by Customer to see each customer\'s sales, or tap an item to see every customer who bought it at their average price, then the invoices. Sales by Item takes customer returns (credit notes) off and shows them in a Returns column.',
      },
      {
        q: 'Who in my team can see item-wise sales and profit?',
        a: 'Owners and full-access team members see item-wise sales and profit; you choose who else sees reports. Cost and margin on an invoice also need the owner to turn on Show margin on invoice, and then show only to members allowed to see profit.',
      },
      {
        q: 'Can I open a total to see what is inside it?',
        a: 'Yes. A month in the sales register opens into the invoices raised that month, and an invoice opens into its item lines with quantity, rate and GST. The same holds on the party side, where an outstanding figure opens into the individual bills that make it up.',
      },
      {
        q: 'Can I send a report to my CA from the phone?',
        a: 'Yes, as PDF or Excel, from the report screen itself onto WhatsApp or email. Distributors mostly use this at month end for the registers their accountant asks for, and through the month for sending a party his ledger without going back to the office to export it.',
      },
      {
        q: 'Does it handle more than one company?',
        a: 'Yes, up to 4 companies, more on request, and you switch between them inside the app. Family businesses that run three or four entities in Tally see each one separately rather than needing a different licence or a different login for each.',
      },
      {
        q: 'What is the MIS Insights add-on?',
        a: 'MIS Insights adds 11 pages to Reports, such as Customers to call, Stock health, Gross profit, Trend and Day view, and two doors at the top: Business overview, and Targets & tasks. Part of the MIS Insights add-on. Ask us to switch it on for your business. We share the price on the demo call.',
      },
    ],
    relatedPosts: [
      {
        slug: 'view-tally-reports-on-mobile',
        title: 'The Five Reports an Owner Actually Opens on a Phone',
      },
      {
        slug: 'item-wise-profit-in-tally-prime',
        title: 'Item Wise Profit in Tally Prime: F7 Steps, the Gaps and a Faster Check',
      },
      {
        slug: 'stock-register-in-tally-prime',
        title: 'Stock Register in Tally Prime: Item Vouchers, Monthly Summary and Export',
      },
      {
        slug: 'stock-ageing-report-tally-prime',
        title: 'Stock Ageing Report in Tally Prime: Slabs, Batches and What to Do Next',
      },
      {
        slug: 'sales-order-pending-report-tally-prime',
        title: 'Sales Order Pending Report in Tally Prime: Who Is Waiting for Which Item',
      },
      {
        slug: 'month-wise-profit-and-loss-tally-prime',
        title: 'Month Wise Profit and Loss in Tally Prime, and Why One Month Looks Like a Loss',
      },
    ],
    priority: 0.9,
  },

  {
    slug: 'import-purchase-from-pdf',
    searchPhrase: 'Import purchase bills from PDF',
    overline: 'AI ENTRY',
    headline: 'Import purchase bills from PDF, photo or Excel.',
    subheadline:
      "Upload the supplier's bill and Takkada reads the items, quantities, rates and GST. Check the lines, then save it as a purchase voucher in Tally.",
    answerPoints: [
      'Upload a PDF, photo, Excel or CSV bill',
      'Match each line to your own stock item',
      'Check GST, freight and godown before saving',
      "Turn a supplier's credit note into a debit note",
      'Import your own sales bills and purchase orders',
    ],
    answer:
      'To import purchase bills from PDF into Tally, upload the bill in Takkada or take a photo of it. Takkada reads the supplier, items, quantities, rates and GST. You match the lines to your stock items, check the total and tap Save Purchase Voucher. Excel and CSV bills work too. Nothing is saved until you check it.',
    waContext: 'feature-import-purchase-from-pdf',
    waMessage:
      'Hi, I want to stop typing supplier bills into Tally by hand. Can you show me how the PDF, photo and Excel import works?',
    seo: {
      title: 'Import Purchase Bills From PDF Into Tally | Takkada',
      description:
        'Import purchase bills from PDF, photo, Excel or CSV into Tally. Match items, check GST and freight, and save the voucher. Credit notes and sales bills too.',
    },
    llms: {
      section: 'Features',
      title: 'Import purchase bills from PDF',
      summary:
        "Purchase bill entry for Tally from a PDF, photo, Excel or CSV file up to 5 MB. Supplier, items, quantities, rates, GST, freight, batch and IMEI numbers are read, and each line is matched to your own stock items from this supplier's past bills. The app warns when the total does not match or the bill is already saved. A supplier's credit note opens as a filled debit note. Reverse charge bills are booked that way. Sales bills and purchase orders can be imported from a PDF or photo. Nothing is saved until a person checks it. One document at a time in the app.",
    },
    footerLabel: 'Import purchase from PDF',
    hero: { screen: 'import-purchase-items' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How to import a supplier bill',
    walkthrough: [
      {
        icon: 'Camera',
        title: 'Upload the bill',
        body:
          'Tap + and scan the bill with the camera, or choose a photo or a PDF, up to 5 MB. For an Excel or CSV bill, open your purchase bills and tap Import from PDF, photo or Excel.',
        screen: 'import-purchase-menu',
      },
      {
        icon: 'FileCheck2',
        title: 'Confirm what it is',
        body:
          "Takkada shows what it read, such as a purchase invoice, with the supplier's name, invoice number and number of items. Tap Yes, continue. If it is wrong, tap No, it's something else and pick the right type.",
        screen: 'import-detect',
      },
      {
        icon: 'ListChecks',
        title: 'Match the items',
        body:
          "Takkada looks at what you bought from this supplier before and fills the item. If it is only a guess, the line says Check. Approve the guesses together, or pick another item. Your choice is remembered for this supplier's next bill.",
        screen: 'import-item-match',
      },
      {
        icon: 'ShieldCheck',
        title: 'Check the bill and save it',
        body:
          'Check the rates, GST, freight and godown. Takkada warns you if the total does not match the bill, or if you have already saved this bill. Then tap Save Purchase Voucher and it goes to Tally.',
        screen: 'purchase-review',
      },
      {
        icon: 'BookOpen',
        title: 'Finish half-done imports later',
        body:
          'The Imports list shows every bill, order, note and bank statement you have uploaded. Open one you left in between and continue from there.',
        screen: 'document-import',
      },
    ],
    comparison: {
      heading: 'A supplier bill typed by hand and imported',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Typing by hand',
      rows: [
        {
          feature: 'Items, quantities and rates',
          takkada: 'Read from the PDF, photo or Excel',
          others: 'Typed line by line',
        },
        {
          feature: "Supplier's item name differs from yours",
          takkada: 'Matched once, remembered for the next bill',
          others: 'Found in your item list each time',
        },
        {
          feature: 'Bill already entered',
          takkada: 'Shows the voucher number before you save',
          others: 'Your staff has to check',
        },
        {
          feature: 'Total does not match the bill',
          takkada: 'Shows both totals before you save',
          others: 'Found when you compare them yourself',
        },
        {
          feature: 'Supplier sends a credit note',
          takkada: 'Opens a debit note with the details filled',
          others: 'Debit note typed separately',
        },
      ],
      disclaimer:
        'Typing by hand means entering the bill in TallyPrime line by line, without an import.',
    },
    planPointer: {
      plan: 'Growth',
      note: 'Growth has 50 free supplier bill imports a year, and Pro has 300.',
    },
    faqs: [
      {
        q: 'Can I import an Excel bill?',
        a:
          'Yes, for supplier bills. You can upload an .xls, .xlsx or .csv file up to 5 MB, and the numbers are read straight from the cells. Customer orders, sales bills and purchase orders need a PDF or a photo.',
      },
      {
        q: 'What if a quantity or rate is read wrong?',
        a:
          'Open the line and tap Edit item details. You can correct the quantity, unit, rate, GST and HSN there. If a line has no quantity or rate, Takkada asks you to enter it before you can continue. Nothing goes to Tally until you save the voucher.',
      },
      {
        q: 'What happens when a supplier sends a credit note?',
        a:
          'Takkada sees that it is a credit note and opens a debit note with the details filled. Enter the old bill number to set it against that bill, or leave it empty to save it on account. A debit note from a customer opens as your credit note.',
      },
      {
        q: 'Can I import my own sales bills?',
        a:
          'Yes, from a PDF or photo. This helps if you made bills in other software and want them in Tally. The bill keeps its own number and date, and your customer does not get a message. You can import a purchase order you placed with a supplier too.',
      },
      {
        q: 'How are reverse charge bills handled?',
        a:
          'If the bill says tax is on reverse charge, it is booked that way. For a supplier with no GST number, you see a Reverse charge (RCM) switch and can turn it on yourself. The GST you have to pay is shown, and it is not added to the bill. Set your RCM ledgers once in Ledger Settings.',
      },
      {
        q: 'Does it read batch, expiry and IMEI numbers?',
        a:
          'Yes. For items you keep batch wise in Tally, the batch printed on the bill is filled in, with making and expiry dates if the item uses them. IMEI numbers on a handset bill are read and go to Tally under the item.',
      },
      {
        q: 'Can I upload many bills together?',
        a:
          'In the app you import one document at a time, up to 15 in an hour. If you use Claude, connect it to Takkada and attach several supplier bills in one chat. Each one becomes its own voucher after you confirm.',
      },
    ],
    relatedPosts: [
      {
        slug: 'import-purchase-from-pdf-tally',
        title: 'Turn Supplier PDFs into Tally Purchase Entries Automatically',
      },
      {
        slug: 'how-to-photograph-supplier-bill-review-entry',
        title: 'How to Photograph a Supplier Bill and Review the Entry Before It Reaches Tally',
      },
      {
        slug: 'typing-purchase-bills-vs-importing',
        title: 'Typing Purchase Bills by Hand vs Importing Them',
      },
      {
        slug: 'customer-invoice-import-moving-to-tally',
        title: 'Customer Invoice Import for Businesses Moving to Tally',
      },
    ],
    relatedPages: [
      {
        slug: 'bank-statement-import-tally',
        label: 'Bank statement import',
      },
      {
        slug: 'handwritten-order-to-tally',
        label: 'Order from a photo',
      },
      {
        slug: 'ai-agent-for-tally-prime',
        label: 'AI agent for Tally',
      },
      {
        slug: 'credit-note-from-phone',
        label: 'Credit and debit notes',
      },
    ],
    priority: 0.9,
  },
  {
    slug: 'tally-on-mobile',
    searchPhrase: 'Tally on mobile',
    overline: 'TALLY ON MOBILE',
    headline: 'Make Tally bills and check dues on your phone.',
    subheadline:
      'Make 16 kinds of Tally entry, find any bill or party, and read your reports. Your figures open even when the office computer is off.',
    answerPoints: [
      'Make bills, orders, receipts, expenses and journals',
      'Find a party, item or bill by name or number',
      'Check what a party owes and send the statement',
      'Read trial balance, stock and profit reports',
      "Get the day's sales and money every evening",
    ],
    answer:
      'Tally on mobile with Takkada means you make entries and read reports on your phone, and the books stay in Tally. Your Tally stays on your computer. Takkada keeps a synced copy, so your phone works even when the computer is off. Entries you make go to Tally the next time it is open.',
    waContext: 'feature-tally-on-mobile',
    waMessage:
      'Hi, I want to make bills and check dues on my phone with my Tally. Please show me what Takkada can do.',
    seo: {
      title: 'Tally on Mobile: Bills, Dues and Reports | Takkada',
      description:
        'Tally on mobile with Takkada. Make bills, orders, receipts and expenses, find any party or bill, and read reports when the office computer is off.',
    },
    llms: {
      section: 'Features',
      title: 'Tally on mobile',
      summary:
        "What a business can do with its Tally from a phone: make 16 kinds of Tally entry in the existing number series, from sales invoices to expenses, contra and journals; search parties, items, ledgers and 11 kinds of entry; check a party's dues and send the statement; read 18 reports on every plan, 33 counting add-ons; and choose phone alerts. Tally stays on the computer and Takkada keeps a synced copy, so the phone works when the computer is off.",
    },
    footerLabel: 'Tally on mobile',
    hero: { screen: 'home' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'What you can do on the phone',
    walkthrough: [
      {
        icon: 'ListChecks',
        title: 'Make an entry from the + button',
        body:
          'Tap + and pick Sales Invoice, Purchase Invoice, Receipt, Payment, Sales Order, Expense or Contra. Under More are purchase orders, credit and debit notes, journals, stock journals, delivery challans, goods receipts, and material in and out. Each one goes to Tally as a voucher.',
        screen: 'create-sheet',
      },
      {
        icon: 'BookOpen',
        title: 'Find a party, item or bill',
        body:
          'Type in the search box on Home. It looks through parties, items, ledgers and 11 kinds of entry, by name or number. Tap a result to open it.',
        screen: 'home-search',
      },
      {
        icon: 'Wallet',
        title: 'Check what a party owes',
        body:
          'Open a party to see the balance, bills by age, last sale, last receipt and average payment days. Send the statement on WhatsApp from the same page.',
        screen: 'party-detail',
      },
      {
        icon: 'BarChart3',
        title: 'Read your reports',
        body:
          'Reports has 18 reports on every plan, including Sales by Item, Bills Receivable, Godown stock, Trial Balance and Profit & Loss. Add-ons take it to 33. Tap the star on a report to keep it on top.',
        screen: 'reports-hub-doors',
      },
    ],
    comparison: {
      heading: 'Using Tally away from the office',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Making a bill from outside',
          takkada: 'Tap + on the phone',
          others: 'Go to the Tally computer or use remote access',
        },
        {
          feature: 'Checking dues when the computer is off',
          takkada: 'The last synced figures open',
          others: 'The computer with Tally has to be on',
        },
        {
          feature: 'Finding an old bill',
          takkada: 'One search box for parties, items and bills',
          others: 'Open the register in Tally',
        },
        {
          feature: "Knowing the day's sales",
          takkada: 'An alert on your phone every evening',
          others: 'Open the Day Book in Tally',
        },
        {
          feature: 'Giving staff access',
          takkada: 'Own login on their phone, with a level for each register',
          others: 'A Tally user name, with a role',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Making entries and reading reports from the phone both start on Growth. UPI payment collection is an add-on on either plan.',
    },
    faqs: [
      {
        q: 'Is there an official Tally mobile app?',
        a:
          'No. Tally Solutions does not have a mobile app. TallyPrime can show reports in a phone browser while it is open on your computer. Takkada is a separate app that connects to the Tally you have. Your Tally licence, company and data stay as they are.',
      },
      {
        q: 'Do I need my office computer switched on?',
        a:
          'Not for reading. The last synced figures open on your phone with the computer off. Entries you make while it is off wait, and go to Tally when it is next open. New entries made in Tally show on the phone after the next sync.',
      },
      {
        q: 'What does Takkada change in my Tally?',
        a:
          'Only what you or your staff do in the app: new entries, parties and items, credit limits, price level rates, and entries you edit, cancel or delete. If you switch on online payments, their receipts also go in by themselves. Tally Sync lists each entry as waiting, sent or refused, with the reason.',
      },
      {
        q: 'Can I make a bill with no internet?',
        a:
          'Yes, a new sales bill. It stays on the phone and is sent by itself when internet is back and Takkada is open. The bill number is given then. Orders, receipts and other entries need internet.',
      },
      {
        q: 'Can I enter expenses with a cost centre?',
        a:
          'Yes. Tap + and then Expense, pick the expense ledger and the cash or bank account, and choose a cost centre. You can also pick one on bills, orders, receipts, payments, notes and journals. The cost centres come from your Tally.',
      },
      {
        q: 'Which alerts will I get on my phone?',
        a:
          "At about 6:37 pm you get the day's sales, money collected and money paid. At about 8:07 am you get the supplier bills that are due. There are also alerts for team orders, customer orders and approvals. Switch each one on or off in Settings, under Notifications.",
      },
      {
        q: 'Which Tally versions does it work with?',
        a:
          'Takkada works with TallyPrime and Tally.ERP 9 Release 6 onwards, on a Windows computer. You install a small program on that computer once. The app runs on Android phones and iPhones. Each staff member gets their own login, charged as an extra user.',
      },
    ],
    relatedPosts: [
      {
        slug: 'tally-on-mobile',
        title: 'The Four Bridges From Your Phone to Tally, and What Each One Costs',
      },
      {
        slug: 'how-to-access-tally-on-mobile-step-by-step',
        title: 'How to Access Tally on Mobile: A Step-by-Step Guide',
      },
      {
        slug: 'is-there-an-official-tally-mobile-app',
        title: 'Is There an Official Tally Mobile App? The Honest Answer',
      },
      {
        slug: 'how-to-check-party-outstanding-tally-mobile',
        title: 'How to Check Party Outstanding in Tally on Mobile',
      },
    ],
    relatedPages: [
      {
        slug: 'tally-on-mobile-without-remote-access',
        label: 'Without remote access',
      },
      {
        slug: 'tally-reports-on-mobile',
        label: 'Reports on mobile',
      },
      {
        slug: 'team-permissions-tally',
        label: 'Staff permissions',
      },
      {
        slug: 'sales-order-on-mobile',
        label: 'Sales orders',
      },
    ],
    priority: 0.9,
  },
];

/**
 * Every live feature landing page, in the order they were shipped. The split
 * across two modules is only about file size; nothing downstream knows or cares
 * which batch a page came from.
 * @type {FeaturePage[]}
 */
// One page for both GST documents. Steps, table rows and FAQs are picked from
// the two single pages, so a correction there reaches this page too.
const single = (slug) => FIRST_BATCH.find((page) => page.slug === slug);
const EINV = single('e-invoice-from-phone');
const EWAY = single('e-way-bill-from-phone');

const COMBINED = {
  slug: 'e-invoice-and-e-way-bill',
  searchPhrase: 'E-Invoice and E-Way Bill',
  overline: 'E-INVOICE AND E-WAY BILL',
  headline: 'Generate GST e-invoices and e-way bills from your phone.',
  subheadline:
    'Create GST-compliant e-invoices and e-way bills directly from your phone. If you switch on Generate E-Invoice, the e-way bill is made along with it.',
  answerPoints: [...EINV.answerPoints.slice(0, 3), ...EWAY.answerPoints.slice(0, 2), 'Cancel either one from the app within 24 hours'],
  answer:
    "You can make a GST e-invoice and e-way bill from your phone. The IRN and signed QR are saved on the same Tally voucher, and each e-way bill starts with the items and value already filled. Growth includes 300 free e-invoices and e-way bills a year, and Pro 600.",
  waContext: 'feature-e-invoice-and-e-way-bill',
  waMessage: 'Hi, I use Tally and want to make e-invoices and e-way bills from my phone. Please show me how it works.',
  seo: {
    title: 'E-Invoice and E-Way Bill From Your Phone | Takkada',
    description:
      'Generate GST e-invoices and e-way bills from your phone for Tally bills. IRN and signed QR on the same voucher, and cancel from the app within 24 hours.',
  },
  llms: {
    section: 'Features',
    title: 'E-invoice and e-way bill from your phone',
    summary:
      'GST e-invoices and e-way bills made in the Takkada app, with the IRN and signed QR saved on the same Tally voucher. Growth has 300 free a year, Pro 600.',
  },
  footerLabel: 'E-invoice and e-way bill',
  hero: EINV.hero,
  author: 'founder',
  datePublished: '2027-01-01',
  updated: '2027-01-01',
  walkthroughHeading: 'How to make an e-invoice and e-way bill on your phone',
  walkthrough: [...EINV.walkthrough.slice(0, 2), ...EWAY.walkthrough.slice(0, 2)],
  comparison: {
    ...EINV.comparison,
    heading: 'E-invoices and e-way bills with Tally and with Takkada',
    rows: [...EINV.comparison.rows.slice(0, 3), ...EWAY.comparison.rows.slice(2)],
  },
  planPointer: EINV.planPointer,
  faqs: [...EINV.faqs.slice(0, 3), ...EWAY.faqs.slice(0, 4)],
  relatedPosts: [...EINV.relatedPosts.slice(0, 2), ...EWAY.relatedPosts.slice(0, 2)],
  relatedPages: [
    { slug: 'e-invoice-from-phone', label: 'E-invoice from phone' },
    { slug: 'e-way-bill-from-phone', label: 'E-way bill from phone' },
    { slug: 'sales-bill-from-phone', label: 'Sales bill from phone' },
    { slug: 'gst-workbench-tally', label: 'GST workbench' },
  ],
  priority: 0.9,
};
FIRST_BATCH.push(COMBINED);

// One page for reminders and AI calls, the landing page for the ad on both.
// Steps, table rows and FAQs are picked from the two single pages.
const anyPage = (slug) =>
  [...FIRST_BATCH, ...SECOND_BATCH, ...ROUND_THREE, ...DECEMBER_PAGES].find((page) => page.slug === slug);
const REMIND = anyPage('payment-reminder-tally');
const CALLS = anyPage('ai-collection-calls');

FIRST_BATCH.push({
  slug: 'payment-reminders-and-ai-calls',
  searchPhrase: 'Payment reminders and AI calls',
  overline: 'REMINDERS AND AI CALLS',
  headline: 'Send payment reminders on WhatsApp and let AI call overdue customers.',
  subheadline:
    'Tick overdue customers, then send a WhatsApp reminder or tap AI call. If they promise an amount and a date on the call, Takkada saves both.',
  answerPoints: [...REMIND.answerPoints.slice(0, 3), ...CALLS.answerPoints.slice(0, 2), CALLS.answerPoints[3]],
  answer:
    'Payment reminders and AI calls follow up with customers who have overdue bills in Tally. Send reminders on WhatsApp yourself or on a schedule, and have AI call the customers you tick. Automatic WhatsApp reminders need the Own WhatsApp number add-on. AI calling is an add-on to Growth or Pro.',
  waContext: 'feature-payment-reminders-and-ai-calls',
  waMessage: 'Hi, I use Tally and want to send payment reminders and AI calls to my overdue customers. Please show me how it works.',
  seo: {
    title: 'Payment Reminders and AI Calls for Tally | Takkada',
    description:
      'Send payment reminders on WhatsApp by hand or on a schedule, and let AI call customers with overdue Tally bills. Promised amounts and dates are saved.',
  },
  llms: {
    section: 'Features',
    title: 'Payment reminders and AI calls',
    summary:
      'WhatsApp payment reminders by hand or on a schedule, and AI phone calls to customers with overdue Tally bills. Automatic WhatsApp reminders and AI calling are add-ons.',
  },
  footerLabel: 'Reminders and AI calls',
  hero: REMIND.hero,
  author: 'founder',
  datePublished: '2027-01-01',
  updated: '2027-01-01',
  walkthroughHeading: 'How payment reminders and AI calls work',
  walkthrough: [...REMIND.walkthrough.slice(0, 2), CALLS.walkthrough[0], CALLS.walkthrough[2]],
  comparison: {
    ...REMIND.comparison,
    heading: 'Following up with Tally and with Takkada',
    rows: [...REMIND.comparison.rows.slice(0, 2), ...CALLS.comparison.rows.slice(0, 2)],
  },
  planPointer: {
    plan: 'Growth',
    note: `${REMIND.planPointer.note} ${CALLS.planPointer.note}`,
  },
  faqs: [REMIND.faqs[0], REMIND.faqs[1], REMIND.faqs[4], CALLS.faqs[0], CALLS.faqs[1], CALLS.faqs[2], CALLS.faqs[6]],
  relatedPosts: [...REMIND.relatedPosts.slice(0, 2), ...CALLS.relatedPosts.slice(0, 2)],
  relatedPages: [
    { slug: 'payment-reminder-tally', label: 'Payment reminders' },
    { slug: 'ai-collection-calls', label: 'AI collection calls' },
    { slug: 'own-whatsapp-number-tally', label: 'Own WhatsApp number' },
    { slug: 'payment-collection-tally', label: 'Payment collection' },
  ],
  priority: 0.9,
});

export const FEATURE_PAGES = [...FIRST_BATCH, ...SECOND_BATCH, ...ALTERNATIVES, ...PERSONAS, ...SCHEMES_DISCOUNT, ...BARCODE, ...AI_AGENT, ...ROUND_THREE, ...HRMS_PAGES, ...STOCK_COUNT_PAGES, ...CUSTOM_FIELDS_PAGES, ...REPORTS_PAGES, ...DECEMBER_PAGES, ...AGENT_PAGES];

// Which module a page's copy lives in, so the sitemap's <lastmod> tracks the
// file that actually changes when the page is edited.
const SOURCE_FILES = new Map([
  ...FIRST_BATCH.map((page) => [page.slug, 'src/data/featurePages.js']),
  ...SECOND_BATCH.map((page) => [page.slug, 'src/data/featurePagesSecondBatch.js']),
  ...ALTERNATIVES.map((page) => [page.slug, 'src/data/featurePagesAlternatives.js']),
  ...PERSONAS.map((page) => [page.slug, 'src/data/featurePagesPersonas.js']),
  ...ROUND_THREE.map((page) => [page.slug, 'src/data/featurePagesRoundThree.js']),
  ...HRMS_PAGES.map((page) => [page.slug, 'src/data/featurePagesHrms.js']),
  ...STOCK_COUNT_PAGES.map((page) => [page.slug, 'src/data/featurePagesStockCount.js']),
  ...CUSTOM_FIELDS_PAGES.map((page) => [page.slug, 'src/data/featurePagesCustomFields.js']),
  ...REPORTS_PAGES.map((page) => [page.slug, 'src/data/featurePagesReports.js']),
  ...DECEMBER_PAGES.map((page) => [page.slug, 'src/data/featurePagesDecember.js']),
  ...AGENT_PAGES.map((page) => [page.slug, 'src/data/featurePagesAgents.js']),
]);

/** Path with the leading slash, e.g. '/salesman-app-tally'. */
export function featurePagePath(page) {
  return `/${page.slug}`;
}

const featurePageMap = new Map(FEATURE_PAGES.map((p) => [p.slug, p]));

/** Look one page up by slug. Returns undefined when the slug is unknown. */
export function getFeaturePage(slug) {
  return featurePageMap.get(slug);
}

// Spread into routeMetadata by src/data/siteMetadata.js. `sourceFile` points at
// this file so the sitemap's <lastmod> moves whenever a page's content is
// edited, which is the honest signal (the template component barely changes).
export const featureRouteMetadata = FEATURE_PAGES.map((page) => ({
  path: featurePagePath(page),
  llms: page.llms,
  sourceFile: SOURCE_FILES.get(page.slug),
  // The page's own edit date, so the sitemap lastmod moves only when this
  // page's copy does, not whenever a sibling in the same data file changes.
  lastmod: page.updated ?? page.datePublished,
  changefreq: 'monthly',
  priority: page.priority,
}));

// One hero, two shapes. A page written before the screen registry carries its
// own `{ image, alt, width, height }`; a page pointed at a real app screen
// carries `{ screen: '<slug>' }` and everything else - both widths, the alt
// text somebody wrote after opening the PNG, the provenance record - travels
// with the registry entry. Every reader goes through here, because the schema
// image, the feature-page LCP img and the hub's lead cards each used to reach
// into `hero.image` on their own and would each have gone blank on the new
// shape.
export function heroShot(page) {
  if (!page?.hero) return null;
  if (page.hero.screen) return screen(page.hero.screen);
  // Normalised to the registry's own shape - `src`, not `image` - so callers
  // never branch. A legacy hero has one width, hence no srcSet.
  const { image, alt, width, height } = page.hero;
  return { src: image, srcSet: undefined, alt, width, height };
}

// A walkthrough step or tour station names its screen by registry slug, like
// the hero. Until Ronak's remaining captures land (WhatsApp chat, permissions,
// beats, visit photo, order link; 2026-09-20) a step may still carry the old
// `image` or `screenshot` shape, which renders as a placeholder through the
// same return shape so the card markup never branches.
export function stepShot(step) {
  if (!step) return null;
  if (step.screen) return screen(step.screen);
  if (step.image) {
    const { image, alt, width, height } = step;
    return { src: image, srcSet: undefined, alt, width, height };
  }
  if (step.screenshot) {
    return {
      src: step.screenshot,
      srcSet: undefined,
      alt: step.screenshotAlt,
      width: 600,
      height: 1242,
    };
  }
  return null;
}

// Consumed by the footer "Features" column in src/data/siteContent.js.
export const featureFooterLinks = FEATURE_PAGES.map((page) => ({
  label: page.footerLabel,
  page: page.slug,
}));
