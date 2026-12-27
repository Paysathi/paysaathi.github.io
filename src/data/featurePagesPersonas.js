// Persona landing pages (plan Phase 5). Same engine and same contract as the
// feature batches; read the header of src/data/featurePages.js first.
//
// These three exist because a distributor searches his trade before he searches
// the category. "Tally app for pharma distributors" is a different query, and a
// different state of mind, from "payment reminder tally": the first wants proof
// you have seen his business, the second already knows what he wants to buy.
// The feature pages answer the second. These answer the first, and hand off.
//
// Two things they must not become.
//
// They are not the zero-MDR persona blog posts with a new coat of paint.
// content/blog/zero-mdr-upi-for-fmcg-distributors.md and its pharma sibling own
// the "what does 0% MDR mean for my trade" query and are already indexed. These
// pages take the broader "app for my trade" query, cover the whole workflow
// rather than the collection economics, and link down to those posts. If Search
// Console ever shows a page and its post trading places on the same query,
// merge them rather than letting both rank thinly. That watch item is the same
// one Phase 4 opened for /payment-reminder-tally.
//
// They are not customer case studies. Real customers exist in all three trades
// and none of them has given permission to be named, so no company name, no
// town-plus-trade combination specific enough to identify one, and no adoption
// counts. What is allowed is the shape of the trade, which is what proves we
// have been in the room (CLAUDE.md craft rule 4).
//
// Every capability sentence traces to features live on prod for real customers
// as of 2026-08-08, the same entitlements read the Phase 4 batch used.

/** @type {import('./featurePages').FeaturePage[]} */
export const PERSONAS = [
  {
    slug: 'tally-app-for-fmcg-distributors',
    searchPhrase: 'Tally app for FMCG distributors',
    overline: 'FMCG DISTRIBUTION',
    headline:
      'Take FMCG orders, bill from MRP and check stock.',
    subheadline:
      'Salesmen take orders at the shop and see live stock. Two add-ons take the retail margin off the MRP and put company offers on the bill.',
    answerPoints: [
      'Book orders against live stock at the shop',
      'Bill from the MRP, less the retailer’s margin',
      'Add free goods and slab discounts by scheme',
      'Set a maximum for each salesman’s discount',
      'Check which shops are overdue',
    ],
    answer:
      'A Tally app for FMCG distributors lets salesmen take orders at the shop and bill from the phone. In Takkada, the salesman sees live stock while taking the order, and the bill goes into your Tally. Add-ons take the retail margin off the MRP, put company offers on the bill and collect by UPI at zero MDR.',
    waContext: 'feature-tally-app-for-fmcg-distributors',
    waMessage:
      'Hi, we are an FMCG distributor and our beat covers a couple of hundred kirana shops. Can you show me how Takkada handles orders and collections at that volume?',
    seo: {
      title: 'Tally App for FMCG Distributors | Takkada',
      description:
        'Tally app for FMCG beat volume: orders on live stock at the counter, invoices from the phone, zero-MDR UPI collection, receipts posted into Tally on their own.',
    },
    llms: {
      section: 'Key pages',
      title: 'Tally app for FMCG distributors',
      summary:
        'Takkada for FMCG distributors running high-volume, low-ticket beats on Tally: salesman check-in with geo-tagged photo proof, orders booked against live stock, invoices raised at the counter, UPI collection at zero MDR with no per-receipt fee, and receipts reconciled into Tally automatically. Built for the case where a hundred small payments a day is normal.',
    },
    footerLabel: 'FMCG distributors',
    hero: { screen: 'sales-by-item' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'From the shop visit to the bill',
    walkthrough: [
      {
        icon: 'MapPin',
        title: 'Check in at the shop with a photo',
        body:
          'The salesman taps Check In and the camera opens. The photo is saved with the time and place, and a gallery picture cannot be used. You can then see which shops were visited and which were missed.',
        image: '/assets/screenshots/field-visit-photo-mockup.webp',
        alt: 'A geo-tagged, time-stamped photo of a retailer shopfront taken during a beat visit',
        width: 600,
        height: 1243,
      },
      {
        icon: 'PackageCheck',
        title: 'Take the order with live stock in view',
        body:
          'The salesman sees the stock of each item while taking the order. If you send less than the order, the rest stays in pending orders for the next van.',
        screen: 'add-items',
      },
      {
        icon: 'Wallet',
        title: 'Bill from the MRP',
        body:
          'With the FMCG module, set the MRP and retail margin once for each item. Add the item to a bill and the margin comes off by itself. The rate is then locked. Staff can give only 2 more discounts, up to the maximum you set.',
        screen: 'fmcg-margin-sheet',
      },
      {
        icon: 'CheckCheck',
        title: 'Company offers go on by themselves',
        body:
          'With the Schemes add-on, set up an offer such as buy 10, get 1 free, or a discount by quantity. When a bill or order qualifies, the free item or the discount is added while billing.',
        screen: 'scheme-free-noodles',
      },
      {
        icon: 'Target',
        title: 'Check each salesman against the target',
        body:
          'Set a monthly sales target and a collection target for each salesman. Team Sales ranks them by amount, on orders or on invoices. You can limit each one to his own parties.',
        screen: 'salesman-summary',
      },
    ],
    comparison: {
      heading: 'Takkada and other Tally mobile apps for FMCG',
      othersLabel: 'Other Tally mobile apps',
      rows: [
        {
          feature: 'Order booked against live stock at the counter',
          takkada: 'Yes, with pending quantities carried forward',
          others: 'Some apps show godown stock while billing too',
        },
        {
          feature: 'Charge on a small UPI payment',
          takkada: 'Zero MDR, no monthly fee, with a yearly paid add-on',
          others: 'Ask what each payment costs',
        },
        {
          feature: 'Receipt reconciled into Tally without typing',
          takkada: 'Yes, for UPI payments, with the same add-on',
          others: 'Not mentioned on the pages we read',
        },
        {
          feature: 'Proof that a beat visit happened',
          takkada: 'Geo-tagged, time-stamped photo per visit',
          others: 'Check-in and check-out. A photo is not mentioned',
        },
        {
          feature: 'Access limited to a salesman’s own outlets',
          takkada: 'Yes. Limit parties, stock groups and godowns',
          others: 'Some apps limit parties by ledger group',
        },
      ],
      disclaimer:
        'Other apps: from the public pages of 2 Tally mobile apps, read on 27 December 2026. Apps differ and change, so check the one you are comparing.',
    },
    planPointer: {
      plan: 'Pro',
      note:
        'Team Sales, visit check-in and Dispatch are on Pro. The FMCG module, Schemes and UPI payment collection are add-ons on either plan.',
    },
    faqs: [
      {
        q: 'We cover 200 outlets. Will this work for us?',
        a: 'Orders, bills and receipts made on the phone go into your Tally as vouchers, so nobody types them again. With the UPI payment collection add-on, the receipt for each UPI payment is made too. Tell us your outlets and daily bills on the demo call, and we will show you the same work in the app.',
      },
      {
        q: 'Does the salesman need a signal in the market?',
        a: 'For orders and receipts, yes. A new sales bill can be saved without internet. It stays on that phone and goes by itself when the internet is back, and it gets its bill number then. A bill made from a sales order is not kept this way. Stock figures are the last saved ones until the phone connects.',
      },
      {
        q: 'Is zero MDR true for small payments too?',
        a: 'Yes. There is zero MDR on UPI collections, no transaction cap and no monthly fee, so nothing is taken from a small receipt or a large one. UPI payment collection is a paid add-on with a yearly price, on Growth or Pro.',
      },
      {
        q: 'Are the FMCG module and Schemes part of the plan?',
        a: 'No. Each is an add-on to Growth or Pro, and we share the price on the demo call. The FMCG module takes the retail margin off the MRP and limits discounts. Schemes adds free goods and quantity discounts. The FMCG module cannot be used together with Ladder discount.',
      },
      {
        q: 'Can I stop a salesman from seeing my margins?',
        a: 'Yes. You set access for each person. Limit him to his own parties, and to chosen stock groups or godowns. Switch off See profit and cost, and he does not see what items cost or the profit on a sale.',
      },
      {
        q: 'Can my godown staff count stock without seeing the book figure?',
        a: 'Yes, with the Physical Stock Count add-on. You tick the stock groups in one godown and give the count to one person, they count item names and units on the phone without the book stock, you review every difference, and approval makes the stock journal for Tally at cost rate. Batch-wise items are counted but left out of the journal; adjust those in Tally by batch.',
      },
    ],
    relatedPosts: [
      {
        slug: 'zero-mdr-upi-for-fmcg-distributors',
        title: 'Zero MDR UPI for FMCG Distributors in India',
      },
      {
        slug: 'how-indian-distributors-manage-collections',
        title: 'How Indian Distributors Manage Collections in 2027: The Market Reality',
      },
      {
        slug: 'multi-location-inventory-app-tally-distributors',
        title: 'Multi-Location Inventory App for Tally Distributors: What to Look For',
      },
      {
        slug: 'mis-reports-for-distributors-tally',
        title: 'MIS Reports for Distributors: The Numbers to Check Daily',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'tally-app-for-pharma-distributors',
    searchPhrase: 'Tally app for pharma distributors',
    overline: 'PHARMA DISTRIBUTION',
    headline:
      'Bill medicines by batch and expiry from your phone.',
    subheadline:
      'The batch that expires first is at the top of the list. Make the e-invoice on the same bill, and it goes into your Tally.',
    answerPoints: [
      'Pick the batch that expires first',
      'See batches that expire within 60 days',
      'Type a batch number to see its bills',
      'Make the e-invoice on the same bill',
      'Check which chemists are overdue',
    ],
    answer:
      'A Tally app for pharma distributors lets you bill by batch and expiry from your phone. Takkada shows the batch that expires first at the top, with its stock and MRP. You make the e-invoice on the same bill and send it to the chemist on WhatsApp. The bill goes into your Tally.',
    waContext: 'feature-tally-app-for-pharma-distributors',
    waMessage:
      'Hi, we distribute pharma and our chemist receivables run 60 to 75 days. Can you show me how Takkada handles reminders, collection and the GST side from the phone?',
    seo: {
      title: 'Tally App for Pharma Distributors | Takkada',
      description:
        'Tally app for pharma distributors: bill by batch with the nearest expiry first, make the e-invoice from the phone, and send reminders on WhatsApp.',
    },
    llms: {
      section: 'Key pages',
      title: 'Tally app for pharma distributors',
      summary:
        'Takkada for pharma distributors on Tally: batches picked on the bill with the nearest expiry first, stock and MRP for each batch, a question before an expired batch is sold, and every bill of a batch in one list. E-invoice and e-way bill made and cancelled from the phone. Automatic WhatsApp reminders before and after the due date, from your own number (paid add-on). UPI collection at zero MDR with receipts into Tally (paid add-on).',
    },
    footerLabel: 'Pharma distributors',
    hero: { screen: 'maker-checker' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'From the batch to the payment',
    walkthrough: [
      {
        icon: 'PackageCheck',
        title: 'Pick the batch that expires first',
        body:
          'On the bill, open the Batch box and tap Pick. Each batch shows its stock, MRP, Mfg and expiry, with the nearest expiry at the top. Tap Fill oldest first and Takkada picks the batches for you, skipping expired ones.',
        screen: 'batch-pick-sheet',
      },
      {
        icon: 'FileCheck2',
        title: 'Make the e-invoice on the same bill',
        body:
          'Switch on Generate E-Invoice before you save the bill, and the IRN and QR print on it. You can make the e-way bill from the saved bill too. If you made a mistake, tap Cancel GST doc within 24 hours and make a new bill.',
        screen: 'invoice-summary-send',
      },
      {
        icon: 'CalendarClock',
        title: 'Send reminders before and after the due date',
        body:
          'Set the days once, and customers get a reminder on WhatsApp. You can switch reminders off for any chemist. Switch on Attach a statement and the ledger goes with the message. This needs the Own WhatsApp number add-on.',
        screen: 'reminder-schedule',
      },
      {
        icon: 'BarChart3',
        title: 'Check how old each chemist’s dues are',
        body:
          'In Reports, open Collections to see each chemist’s dues by age. Tap Ageing periods to change the days, or to count from the bill date in place of the due date.',
        screen: 'collections-outstanding',
      },
      {
        icon: 'BookOpen',
        title: 'Read the supplier’s bill from a PDF or photo',
        body:
          'Upload the PDF or take a photo of the supplier’s bill. Takkada fills the purchase bill with its item lines, and you check them before you save.',
        screen: 'import-detect',
      },
    ],
    comparison: {
      heading: 'Takkada and other Tally mobile apps for pharma',
      othersLabel: 'Other Tally mobile apps',
      rows: [
        {
          feature: 'Charge on a UPI payment',
          takkada: 'Zero MDR, no monthly fee, with a yearly paid add-on',
          others: 'Ask what each payment costs',
        },
        {
          feature: 'Reminder control per party',
          takkada: 'Pre-due and post-due schedules, one a day at most',
          others: 'Some apps schedule reminders too',
        },
        {
          feature: 'Cancel an e-invoice or e-way bill from the phone',
          takkada: 'Yes, with the reason the GST portal needs',
          others: 'Some apps cancel e-invoices too',
        },
        {
          feature: 'Debtor ageing on your own slabs',
          takkada: 'Yes, on the phone, party by party',
          others: 'Check if you can change the day ranges',
        },
        {
          feature: 'Receipt reconciled into Tally without typing',
          takkada: 'Yes, for UPI payments, with the same add-on',
          others: 'Not mentioned on the pages we read',
        },
      ],
      disclaimer:
        'Other apps: from the public pages of 2 Tally mobile apps, read on 27 December 2026. Apps differ and change, so check the one you are comparing.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'E-invoice and e-way bill from the phone come in starting on Growth. UPI payment collection is an add-on that works on either plan.',
    },
    faqs: [
      {
        q: 'Our chemists take 60 to 75 days. Does an app change that?',
        a: 'It helps you ask on time. Set the days before and after the due date, and reminders go on WhatsApp by themselves from your own number, which is a paid add-on. You can attach the statement, so the chemist sees which bills are due. We do not promise that a chemist will pay sooner.',
      },
      {
        q: 'Can I cancel an e-invoice from the phone?',
        a: 'Yes, within the 24 hours the government allows. Open the bill, tap Cancel GST doc and pick a reason. For an e-invoice the choices are Duplicate and Data entry mistake. The bill is then marked cancelled too, in Takkada and in Tally, so make a new one if the sale is still on. An e-way bill can also be cancelled because the order was cancelled.',
      },
      {
        q: 'How much will zero MDR save us?',
        a: 'It depends on how much you collect online and what you pay for it now. UPI collection here has zero MDR, and the add-on has a yearly price. Bring both figures to the demo call and we will work out the difference with you.',
      },
      {
        q: 'Does it handle batch and expiry?',
        a: 'Yes, for items you keep in batches in Tally. You pick batches on bills, orders, challans, returns and purchase bills. An expired batch is tagged Expired, and the app asks before you sell it. Batch history lists every bill of a batch, which helps in a recall. There is no separate screen for sending near-expiry stock back to the company.',
      },
      {
        q: 'Can I run a physical stock count for medicines kept by batch?',
        a: 'Partly. With the Physical Stock Count add-on, batch-wise items are counted but left out of the journal, so correct those in Tally by batch. Items that are not batch-wise get the full flow: a blind count on the phone, your review, and the stock journal made for Tally at cost rate.',
      },
    ],
    relatedPosts: [
      {
        slug: 'zero-mdr-upi-for-pharma-distributors',
        title: 'Zero MDR UPI for Pharma Distributors in India',
      },
      {
        slug: 'dso-for-distributors',
        title: 'DSO for Distributors: How to Calculate and Reduce Days Sales Outstanding',
      },
      {
        slug: 'gst-compliance-on-mobile-for-distributors',
        title:
          "GST Compliance on Mobile for Distributors: What's Possible, What's Not, and Where Phones Beat Desktops",
      },
      {
        slug: 'ledger-reconciliation-tally-distributor',
        title: "Ledger Reconciliation in Tally: Match Your Books to the Party's",
      },
    ],
    seeAlso: {
      lead: 'For batch prices and batch history, see',
      to: '/batch-expiry-tally/',
      label: 'Batch and expiry in Tally',
    },
    priority: 0.8,
  },

  {
    slug: 'tally-app-for-agri-input-distributors',
    searchPhrase: 'Tally app for agri-input distributors',
    overline: 'AGRI INPUT DISTRIBUTION',
    headline: 'Manage your agri-input distribution business from your phone.',
    subheadline:
      'Handle orders, stock and billing for seeds, fertilisers and crop protection products. Keep daily distribution activities organised and connected with Tally.',
    answerPoints: [
      'Bill in bags at a rate per quintal',
      'Check stock in each godown',
      'Take dealer orders and make sales bills',
      'Type the season’s credit note on the phone',
      'Set your own day ranges for ageing',
    ],
    answer:
      'A Tally app for agri-input distributors lets you bill seeds and fertiliser from the phone and check dues for the season. In Takkada you bill in bags at a rate per quintal, and set your own day ranges for debtor ageing. Orders, bills and credit notes go into your Tally. UPI collection at zero MDR is an add-on.',
    waContext: 'feature-tally-app-for-agri-input-distributors',
    waMessage:
      'Hi, we distribute seed and fertiliser and our krishi kendra receivables run across a crop cycle. Can you show me how Takkada handles ageing, schemes and collections?',
    seo: {
      title: 'Tally App for Agri-Input Distributors | Takkada',
      description:
        'Tally app for agri-input distributors: debtor ageing on crop-cycle slabs, credit notes from the phone, zero-MDR UPI collection, receipts into Tally.',
    },
    llms: {
      section: 'Key pages',
      title: 'Tally app for agri-input distributors',
      summary:
        'Takkada for fertiliser, seed and crop-protection distributors on Tally, whose dealer receivables run across a sowing-to-harvest cycle rather than a 30 or 60 day calendar: debtor ageing on custom slabs, credit notes raised from the phone, godown-wise stock across branches, reminders timed to the season, and UPI collection at zero MDR reconciled into Tally.',
    },
    footerLabel: 'Agri-input distributors',
    hero: { screen: 'sales-analytics' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'From the first bill to the last payment of the season',
    walkthrough: [
      {
        icon: 'PackageCheck',
        title: 'Bill in bags at a rate per quintal',
        body:
          'In Settings, Invoices, switch on Rate per another unit. On the bill, enter 10 Bag, choose Quintal beside the rate and type it. Takkada works out the amount and the bill still shows bags, the same way Tally does.',
        screen: 'bill-bags-rate-per-quintal',
      },
      {
        icon: 'Clock',
        title: 'Set the ageing days to your crop cycle',
        body:
          'In Reports, open Collections and tap Ageing periods. Change the days from 30, 60 and 90 to the ones that fit your season. The Excel and PDF use the same days.',
        screen: 'ageing-periods-editor',
      },
      {
        icon: 'ListChecks',
        title: 'Raise the season credit note from the phone',
        body:
          'Once you have worked out what a dealer has earned, type the credit note in the app and it is written back into Tally against him. Both sides then see the same number in his ledger.',
        screen: 'credit-note',

      },
      {
        icon: 'MessageCircle',
        title: 'Switch reminders off for one dealer',
        body:
          'If a dealer pays after the harvest, switch reminders off for that dealer and switch them on when the payment is due. Automatic reminders go from your own WhatsApp number, which is a paid add-on. Switch on Attach a statement to send the ledger too.',
        screen: 'reminder-schedule',
      },
      {
        icon: 'Wallet',
        title: 'Get the receipt entered in Tally',
        body:
          'With the UPI payment collection add-on, the dealer pays on a link at zero MDR. The receipt goes into Tally against the bills it covers, even when one payment covers many bills.',
        screen: 'receipt-against-bills',
      },
    ],
    comparison: {
      heading: 'Takkada and other Tally mobile apps for agri-inputs',
      othersLabel: 'Other Tally mobile apps',
      rows: [
        {
          feature: 'Debtor ageing slabs',
          takkada: 'Set to your own cycle, carried into the exports',
          others: 'Check if you can change the day ranges',
        },
        {
          feature: 'Credit notes from mobile',
          takkada: 'Yes, written back against the dealer in Tally',
          others: 'Some apps offer it',
        },
        {
          feature: 'Godown-wise stock and dispatch',
          takkada: 'Yes, per warehouse, with access scoped per person',
          others: 'Some apps show godown stock too',
        },
        {
          feature: 'Holding reminders for one party',
          takkada: 'Switch reminders on or off for each dealer',
          others: 'Some apps let you choose the customers',
        },
        {
          feature: 'Charge on a UPI payment',
          takkada: 'Zero MDR, no monthly fee, with a yearly paid add-on',
          others: 'Ask what each payment costs',
        },
      ],
      disclaimer:
        'Other apps: from the public pages of 2 Tally mobile apps, read on 27 December 2026. Apps differ and change, so check the one you are comparing.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Bills, challans and credit notes from the phone are on Growth and Pro. UPI payment collection is an add-on on either plan.',
    },
    faqs: [
      {
        q: 'Our dealers pay after the harvest. Can the ageing report reflect that?',
        a: 'Yes. You choose the day ranges, and both the screen and the exported report use them. A dealer who pays after the harvest then shows in the range you expect, and you can see who has gone past it.',
      },
      {
        q: 'Can we raise the season scheme settlement from the app?',
        a: 'You can raise the credit note from the app, and it is written back into Tally against the dealer like any other voucher. You work out the scheme amount yourself and type it in. You and the dealer then work from the same figure.',
      },
      {
        q: 'Can I bill in bags when the rate is per quintal?',
        a: 'Yes, on Growth and Pro. Switch on Rate per another unit in Settings, Invoices. The item needs both units in Tally, with how many bags make a quintal. On the bill you keep the quantity in bags and choose Quintal beside the rate. Only the owner or a full access member can switch this on.',
      },
      {
        q: 'We stock at several depots. Does it handle godown-wise?',
        a: 'Yes. You see stock for each godown and pick the godown on the bill or challan. You can also limit a team member to chosen godowns. That limit covers godown stock reports, stock journals and delivery challans. It does not cover which bills they can see.',
      },
      {
        q: 'Our season is 3 months. What do we use it for after that?',
        a: 'Outside the season you can still make purchase bills from a photo, match bank statements and check stock in each godown from the phone. If that work is small in your business, tell us on the demo call. We will say plainly if one season is enough to pay for it.',
      },
    ],
    relatedPosts: [
      {
        slug: 'receivables-app-for-agri-input-distributors',
        title: 'Receivables App for Agri-Input Distributors',
      },
      {
        slug: 'season-scheme-settlement-agri-input',
        title:
          'Season Scheme Calculation for Dealers: Settling Kharif and Rabi Without a Fight',
      },
      {
        slug: 'scheme-credit-note-gst-distributors',
        title:
          'Scheme Credit Note GST Treatment: When a Payout Reduces Tax and When It Only Moves Money',
      },
      {
        slug: 'branch-stock-visibility-for-distributors',
        title: 'Branch Stock Visibility for Distributors',
      },
    ],
    priority: 0.8,
  },
];
