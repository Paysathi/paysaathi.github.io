// Physical Stock Count (2026-11-10): the physical_stock_count add-on, live on
// prod since app 2.1.321 (2026-11-04) and switched on per company. One hub page
// for the Tally-side search and one spoke for the app-side search. Same engine
// and same contract as the other batches; read the header of
// src/data/featurePages.js first.
//
// Every capability sentence traces to a claims sheet under
// docs/seo/feature-pages-stock-count/<slug>-claims.md, copied from the stock
// count claims table compiled 2026-11-10 against takkada origin/main 73ac89bbd
// (2.1.326+351) and prod (SELECT only). Anything a sheet lists under "Cannot
// say" stays off these pages: no "Accept all" and no count of journals (both
// stage only), no barcode or batch counting, no offline counting, no alerts to
// the counter. No stock-count journal has been proven in a real Tally yet, so
// every Tally sentence says the stock journal is made for Tally and sent through
// Takkada's Tally connector, never that it is posted in Tally; wherever the full
// approve sentence appears, the batch-wise line appears on the same page. The
// add-on price is not decided and never prints, so each planPointer names the
// entry plan and the note sends the reader to a partner or to us.
//
// Screens: drawn from the Takkada app's own wording, not app captures, under an
// operator exception (see their manifest rows): trials and demo co143 do not get
// the add-on, and app captures are night-only. A stage co7088 capture replaces
// them later.
//
// Copy angle: /stock-control-tally/ is the reorder page and says "without
// counting shelves". These pages are the count itself, the check that the shelf
// and Tally agree, and do not repeat its claims.

const BATCH_SENTENCE =
  'Batch-wise items are counted but left out of the journal; adjust those in Tally by batch.';

const PLAN_POINTER = {
  plan: 'Growth',
  note: 'Physical Stock Count is an add-on. We share its price on the demo call. The price below is for the Growth plan alone.',
};

const SHARED = {
  author: 'founder',
  datePublished: '2026-11-10',
  updated: '2026-12-27',
  planPointer: PLAN_POINTER,
  priority: 0.8,
};

const POST = {
  checklist: {
    slug: 'physical-stock-verification-checklist',
    title: 'Physical Stock Verification Checklist for Your Own Godown (2027)',
  },
  entry: {
    slug: 'physical-stock-entry-in-tally-prime',
    title: 'Physical Stock Entry in Tally Prime: Steps, Register and Stock Journal',
  },
  shortage: {
    slug: 'stock-shortage-excess-entry-in-tally',
    title: 'Stock Shortage and Excess Entry in Tally, with the GST Side',
  },
  format: {
    slug: 'physical-stock-verification-format',
    title: 'Physical Stock Verification Format: A Blind Count Sheet for Each Godown',
  },
  hinglish: {
    slug: 'tally-me-physical-stock-kaise-kare',
    title: 'Tally Me Physical Stock Kaise Kare: Entry, Register Aur Staff Se Ginti',
  },
};

/** @type {import('./featurePages').FeaturePage[]} */
export const STOCK_COUNT_PAGES = [
  {
    ...SHARED,
    slug: 'physical-stock-verification-tally',
    searchPhrase: 'Physical stock verification for Tally',
    overline: 'PHYSICAL STOCK COUNT',
    headline:
      'Count godown stock on the phone and approve every difference.',
    subheadline:
      'Staff type what is on the shelf without seeing the book stock. You check each difference, and Takkada makes the stock journal for Tally.',
    answerPoints: [
      'Give stock groups in one godown to one person',
      'Hide the book stock from the person counting',
      'Count cartons and loose pieces in separate boxes',
      'Tap Accept all, or send one item back',
      'Approve and make the stock journal for Tally',
    ],
    answer:
      "Physical stock verification for Tally means counting what is really in each godown and correcting Tally's book stock where the two differ. With Takkada's Physical Stock Count add-on, one person counts the stock groups you tick, on the phone, without seeing the book figure. You review every difference, and approval makes the stock journal for Tally at cost rate.",
    waContext: 'feature-physical-stock-verification-tally',
    waMessage:
      'Hi, our godown count never matches Tally and the staff count with the stock summary in hand. Can you show me the Physical Stock Count add-on and switch it on for our company?',
    seo: {
      title: 'Physical Stock Verification for Tally: Blind Count on Phone',
      description:
        'Physical stock verification for Tally: staff count each godown on the phone without seeing book stock, you review the gaps, approval makes the stock journal.',
    },
    llms: {
      section: 'Features',
      title: 'Physical stock verification for Tally',
      summary:
        'Physical Stock Count add-on for businesses on Tally: assign any number of stock groups or subgroups in one godown to one team member (up to 500 items in all, zero-stock items included); the counter sees item names and units but not book stock, which is hidden from them in Takkada while the count is open; book stock is frozen when they submit and items that move afterwards are marked Moved after count; the owner reviews book stock, counted, difference and rate, accepts each line or sends one item back for a blind recount; the person who counted cannot approve; approval makes the stock journal for Tally (shortages out, extra stock in) at cost rate; batch-wise items are counted but left out of the journal.',
    },
    footerLabel: 'Physical stock count',
    hero: { screen: 'stock-count-review' },
    useCases: {
      heading: 'Made for owners who want the shelf and Tally to agree',
      cases: [
        {
          who: 'A distributor with two godowns and a year-end count',
          today:
            'The stock summary is printed, the staff tick it off, and where a shelf is hard to reach they write the book figure.',
          with: 'Each group in each godown goes to one person who sees no book figure, and you see only the items that differ.',
        },
        {
          who: 'An auto parts trader with a thousand small items',
          today: 'One big count a year over a Sunday, and it never quite finishes.',
          with: 'A few groups at a time, up to 500 items in a count, spread through the year.',
        },
        {
          who: 'A wholesaler whose shortages never seem to show up',
          today: 'The person who handles the stock also counts it and also checks it.',
          with: 'Someone else counts, the person who counted cannot approve, and every difference is valued at cost before you approve it.',
        },
      ],
      stops: [
        'Printing the stock summary for the counter',
        'Comparing a paper sheet with Tally line by line',
        'Working out the value of each shortage on a calculator',
        'Typing the stock journal at the Tally computer',
      ],
    },
    walkthroughHeading: 'One count, from assigning it to the stock journal',
    walkthrough: [
      {
        icon: 'ListChecks',
        title: 'Give the count to one person',
        body:
          'Tick the stock groups or subgroups, pick the godown and the person, and assign the count. Every item in those groups goes on the list, even items with zero stock. A count holds up to 500 items, and you cannot assign one to yourself.',
        screen: 'stock-count-assign',
      },
      {
        icon: 'Lock',
        title: 'Counted blind on the phone',
        body:
          'The counter sees item names and units with a box for each and types what is on the shelf. An item kept as carton of 12 pieces gets two boxes, one for cartons and one for loose pieces. They save as they go, the screen shows how many items are left, and anything not on the list goes in a note for you.',
        screen: 'stock-count-blind-entry',
      },
      {
        icon: 'ShieldCheck',
        title: 'Stock hidden from the counter in Takkada',
        body:
          'While the count is open, the stock of those items is hidden from the counter across Takkada: the item page, stock reports and the billing picker show Being counted. The items can still be billed; only the quantity is hidden.',
        screen: 'stock-count-being-counted',
      },
      {
        icon: 'CheckCheck',
        title: 'Check every difference',
        body:
          'Book stock is frozen the moment the counter submits. You see book stock, counted, difference and the rate for each item, and anything sold, bought or moved after the count is marked Moved after count, so a sale is not read as a shortage.',
        screen: 'stock-count-review',
      },
      {
        icon: 'Activity',
        title: 'Send one item back for a recount',
        body:
          'Tap Accept on one item, or Accept all for every difference still waiting. To check an item again, tap Recount and only that item goes back. The counter sees only the items sent back, with empty boxes, so the first number cannot steer the second. The person who counted cannot review or approve their own count.',
        screen: 'stock-count-recount',
      },
      {
        icon: 'FileCheck2',
        title: 'Approve, and the stock journal is made for Tally',
        body: `Before you approve, the app shows the shortage and excess value. Approval makes the stock journal for Tally, shortages out of the godown and extra stock in, at the rates you approved, and sends it through Takkada's Tally connector. ${BATCH_SENTENCE}`,
        screen: 'stock-count-approve',
      },
    ],
    comparison: {
      heading: 'A stock count with a printed sheet and Tally, and with Takkada',
      takkadaLabel: 'Tally with Takkada',
      othersLabel: 'Printed sheet and Tally',
      rows: [
        {
          feature: 'Who counts',
          takkada: 'One person you pick, on their own Takkada login, for the groups you tick in one godown.',
          others: 'Whoever has the time, working from a printed stock summary.',
        },
        {
          feature: 'What the counter sees',
          takkada: 'Item names and units; the book figure stays off their screen in Takkada.',
          others: 'The book figure, printed next to each item.',
        },
        {
          feature: 'Stock that moves during the count',
          takkada: 'Book stock frozen at submit; items sold, bought or moved afterwards are marked Moved after count.',
          others: 'A sale made during counting looks like a shortage.',
        },
        {
          feature: 'A doubtful figure',
          takkada: 'That one item goes back to the counter with an empty box.',
          others: 'The whole shelf is counted again, or the figure is let through.',
        },
        {
          feature: 'Value of each difference',
          takkada: "At cost: the godown's FIFO cost, else Tally's closing rate, else a rate you type.",
          others: 'Worked out later by the accountant.',
        },
        {
          feature: 'The Tally entry',
          takkada: 'The stock journal made for Tally when you approve: shortages out, extra stock in.',
          others: 'A Physical Stock voucher or a journal typed in at the Tally computer.',
        },
      ],
      disclaimer: `Tally Prime's Physical Stock voucher records the counted quantity and Tally books the gap itself. Takkada makes a Stock Journal for the difference instead, at the rates you approved, and sends it to Tally through Takkada's Tally connector. ${BATCH_SENTENCE}`,
    },
    faqs: [
      {
        q: 'Can the person counting see the stock in the app?',
        a: 'No. While the count is open, the counter sees item names and units, and the stock of those items is hidden from them across Takkada, including the item page, stock reports and the billing picker. Takkada cannot hide stock inside Tally itself, so give the count to someone who does not work in Tally.',
      },
      {
        q: 'What happens if stock is sold while the count is going on?',
        a: 'The items stay on sale; only their quantity is hidden from the counter. Book stock is frozen when the counter submits, and any item sold, bought or moved in that godown after that is marked Moved after count on your review screen, so you can recount it before you approve.',
      },
      {
        q: 'How are the shortage and excess valued?',
        a: "At cost. Each difference takes the godown's FIFO cost, or Tally's closing rate where there is none, or a rate you type, and you can change any rate before you approve. The approve screen shows the total shortage and excess value first.",
      },
      {
        q: "Does it use Tally's Physical Stock voucher?",
        a: "No. Tally's Physical Stock voucher records the counted quantity; Takkada makes a Stock Journal for the difference instead, the entry accountants already use for stock adjustments, with shortages going out of the godown and extra stock coming in at the rates you approved.",
      },
      {
        q: 'What about batch-wise items?',
        a: 'Batch-wise items are counted but left out of the journal, and the review marks them Batch-wise: adjust in Tally. Correct those in Tally by batch. Items that are not batch-wise go through the full count, review and stock journal.',
      },
      {
        q: 'Can I count all my godowns in one go?',
        a: 'One count is one godown, with as many stock groups or subgroups as you tick, up to 500 items in all. The same item cannot be on two open counts in the same godown. For a full year-end count, make a count for each godown, split it where the groups you ticked come to more than 500 items, and give them to different people.',
      },
      {
        q: 'Can we count cartons and loose pieces separately?',
        a: 'Yes, for items whose unit in Tally is like carton of 12 pieces. The counter types cartons in one box and loose pieces in the other. If they type 14 loose pieces, it becomes 1 carton and 2 pieces. Your review shows book stock and counted stock in cartons and pieces too.',
      },
      {
        q: 'What does Accept all do?',
        a: 'It accepts every difference you have not decided on yet. An item you sent for recount stays with the counter, and you cannot approve until it comes back. Batch-wise items are left out, because you adjust those in Tally by batch. Check the shortage and excess value before you approve.',
      },
      {
        q: 'What does the person counting need?',
        a: 'They need their own Takkada login and an internet connection. Each extra login is an Extra user on your plan. You cannot give a count to yourself. If you gave it to the wrong person, cancel the count any time before you approve it. Nothing goes to Tally.',
      },
      {
        q: 'Can I review the count on a computer?',
        a: 'Yes. You can review and approve on the phone or in the Takkada web app. With the Desktop entry add-on the review opens as a table, where A accepts the highlighted line and R sends it back for a recount.',
      },
      {
        q: 'How much does the Physical Stock Count add-on cost?',
        a: 'It is an add-on to Growth or Pro, and we share its price on the demo call. It is switched on for each company separately. If your staff count on their own phones, each of them also needs an Extra user login, which is on our price list.',
      },
    ],
    relatedPosts: [POST.checklist, POST.entry, POST.shortage, POST.format, POST.hinglish],
  },

];
