// Round three (2026-11-05): paid add-ons that are live on prod and had no page.
// Same engine and same contract as the other batches; read the header of
// src/data/featurePages.js first.
//
// Every capability sentence traces to a claims sheet under
// docs/seo/feature-pages-round-three/<slug>-claims.md, checked against takkada
// origin/main 7d9784c7f and prod (SELECT only) on 2026-11-05. Anything a sheet
// lists under "Cannot say" stays off these pages. Add-on prices never print, so
// each planPointer names a plan and the note sends the reader to a partner.
//
// Screens: every image here is a real capture of the feature itself, from demo
// company 143 (2026-11-05), except the four Tally drafts screens: demo co143 is
// a no-Tally company whose every draft reads "Tally sync is off", so those are
// stage captures of made-up drafts under an operator exception (see their
// manifest rows). Ronak rejected the adjacent stand-in screens these pages
// first carried, so a step with no capture of its own shows no image at all.
// A step that is waiting names its capture in `pendingScreen`, and the page
// lists every capture it is owed in `pendingScreens`. feature-pages.test.js
// pins both, and goes red the day a pending slug is registered in screens.js,
// so the swap cannot be forgotten. A step that will stay without a screen says
// so with `copyOnly: true`; that set is closed (filled on 2026-12-27) in the
// same test file.
// Where each slug plugs in: docs/seo/feature-pages-round-three/SCREENS-TODO.md.
//
// Copy angle (Ronak, 2026-11-05): the reader already runs this job in Tally.
// Each page says what the job takes in Tally alone today (who, where, how many
// entries, what is typed twice, what is checked by phone) and what is left with
// Takkada doing the legwork into the same Tally. Tally is the neighbour: the
// "Tally alone" column describes the reader's day, never a fault in Tally, and
// every Tally-side sentence is listed with its basis in the claims sheet.

/** @type {import('./featurePages').FeaturePage[]} */
export const ROUND_THREE = [
  {
    slug: 'stock-control-tally',
    searchPhrase: 'Stock control for Tally',
    overline: 'STOCK CONTROL',
    headline: 'See what to reorder and make the purchase orders.',
    subheadline:
      'Stock Control lists the items that will run out before new stock can arrive. Tick them, and Takkada fills one purchase order for each supplier.',
    answerPoints: [
      'See items that will run out before new stock arrives',
      'Get a quantity based on your best month',
      'Check how many days each supplier really takes',
      'Set alerts for low stock and late orders',
      'Make one purchase order for each supplier',
    ],
    // 59 words.
    answer:
      "Stock control for Tally means knowing what to reorder without counting shelves or retyping orders. Takkada's Stock Control reads your synced Tally sales, purchase orders and receipts, lists the items that will run out before a fresh order lands, suggests quantities from your best month, and turns ticked items into one purchase order per supplier, saved back to Tally.",
    waContext: 'feature-stock-control-tally',
    waMessage:
      'Hi, we reorder from memory and still run out of the fast items. Can you show me what Takkada Stock Control says I should order this week?',
    seo: {
      title: 'Stock Control for Tally: Reorder, Lead Time, Season Plan',
      description:
        'Stock control for Tally: what to reorder today, supplier lead times from your own receipts, a season plan, and purchase orders saved to Tally, no retyping.',
    },
    llms: {
      section: 'Features',
      title: 'Stock control for Tally',
      summary:
        'Stock Control add-on for distributors on Tally: Reorder Now lists items that will run out before a fresh order arrives, with stock, quantity on order, supplier lead time and a suggested quantity (top-up to the best month of the last twelve, lifted by a company growth dial); a basket turns ticked items into one purchase order per supplier; Suppliers measures usual, 9-in-10 and worst delivery time and fill from the company\'s own purchase orders and receipts; Season Plan covers the items making up the top 80% of sales, baselined on the same window last year and corrected for stock-outs, with an order-by date; Lost Sales counts order lines lost to stock-outs. Any tab exports to Excel.',
    },
    footerLabel: 'Stock control',
    hero: { screen: 'stock-control-reorder-list' },
    author: 'founder',
    datePublished: '2026-11-05',
    updated: '2026-11-10',
    useCases: {
      heading: "Made for whoever places the purchase orders",
      cases: [
        {
          who: "A distributor buying from a dozen suppliers",
          today: "The weekly order is built from the stock summary, a godown call and memory, and fast items still run out.",
          with: "Reorder Now lists what will run out before a fresh order lands, and the basket turns it into one purchase order per supplier.",
        },
        {
          who: "A business with a busy season",
          today: "Season stock is planned from last year's register by hand, often once the rush has started.",
          with: "Season Plan reads last year's same months, corrects for the days items were out of stock, and gives each item an order-by date.",
        },
        {
          who: "An owner tired of late suppliers",
          today: "Lead time is whatever the supplier promised on the phone.",
          with: "Suppliers shows the days 9 in 10 of their orders really took, and the orders already past their promised date.",
        },
      ],
      stops: [
        "Building the reorder list from the stock summary and a godown call",
        "Keying purchase orders into Tally line by line",
        "Planning around the lead time a supplier promised",
        "Reading last year's sales register by hand before the season",
      ],
    },
    walkthroughHeading: 'From the reorder list to the purchase order',
    walkthrough: [
      {
        icon: 'Activity',
        title: 'See what to order this week',
        body:
          'Reorder Now lists every item that will run out before new stock can arrive, the most overdue first. Each row shows the stock, the quantity on the way, the supplier\'s lead time and a quantity to order. If an order is late, the row shows by how many days. Tap it to see which supplier to chase.',
        screen: 'stock-control-item-late',
      },
      {
        icon: 'PackageCheck',
        title: 'Tick items and make the orders',
        body:
          'Tick items, or tap once to pick everything that is due. The basket groups them by supplier, and you can change each quantity. Create PO opens that supplier\'s purchase order, filled in at the last purchase rate. Save it and it goes to Tally.',
        screen: 'stock-control-basket',
      },
      {
        icon: 'Truck',
        title: 'Check how each supplier delivers',
        body:
          'For each supplier you see the usual delivery days, the days 9 in 10 orders arrive within, and the worst case. You also see how much of what you ordered came, and which orders are past their promised date. It is measured from your own orders and receipts.',
        screen: 'stock-control-supplier-performance',
      },
      {
        icon: 'CalendarClock',
        title: 'Plan stock for the season',
        body:
          'Pick a window, such as November to February. The plan takes the items that make up the top 80% of your sales and reads the same months last year. It corrects for the days they were out of stock, and gives each item an order-by date.',
        screen: 'stock-control-season-plan',
      },
    ],
    comparison: {
      heading: 'The weekly order, in Tally alone and with Takkada',
      takkadaLabel: 'Tally with Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Which items to reorder',
          takkada: 'Listed each morning, most overdue first: the items that will run out before a fresh order arrives.',
          others: 'The Reorder Status report, for items where you set a reorder level.',
        },
        {
          feature: 'How much to order',
          takkada:
            'Topped up to your best month of the last twelve, lifted by the growth dial, minus stock and what is already on order.',
          others: 'Worked out by whoever places the order, against the reorder level on the item if somebody set one.',
        },
        {
          feature: 'Supplier delivery time',
          takkada: 'Measured from your own purchase orders and receipts: usually, 9 in 10 within, worst.',
          others: 'Remembered, or taken from what the supplier said on the phone.',
        },
        {
          feature: 'Season stock',
          takkada: "Last year's same months, corrected for the days items were out of stock, with an order-by date per item.",
          others: "Worked out by hand from last year's sales register.",
        },
        {
          feature: 'The purchase order',
          takkada: 'One per supplier, filled in from the basket at the last purchase rate, then saved to Tally.',
          others: 'Keyed into Tally line by line at the office.',
        },
      ],
      disclaimer:
        "Tally Prime's Reorder Status report works from the reorder level and minimum order quantity set on each item. Stock Control reads the same books and adds measured supplier lead times, a season plan and the purchase orders themselves.",
    },
    planPointer: {
      plan: 'Growth',
      note: 'Stock Control is an add-on. We share its price on the demo call. The price below is for the Growth plan alone.',
    },
    faqs: [
      {
        q: 'Does somebody still type the purchase orders into Tally?',
        a: 'No. Create PO opens the purchase order already filled in with the supplier, the items, the quantities from the basket and the last purchase rate where there is one. Whoever saves it checks it once, and it reaches Tally as an ordinary purchase order.',
      },
      {
        q: 'How does Stock Control decide how much to order?',
        a: "It finds each item's best month of sales in the last twelve full months and tops stock up to that level, lifted by the growth dial, after taking off what is in the godown and what is already on order. The quantity is rounded to a clean figure. An item with no such month falls back to its daily sales over the supplier's lead time.",
      },
      {
        q: 'Where does the supplier lead time come from?',
        a: 'It comes from your own purchase orders and the goods receipts against them. For each supplier you see the usual days, the days 9 in 10 orders arrive within, and the worst case. If you have never made a purchase order, Takkada takes the supplier from your purchase bills and assumes 10 days for delivery until it has real ones to measure.',
      },
      {
        q: 'How is the reorder point worked out?',
        a: "From the item's average daily sales, adjusted for the season, carried over the supplier's usual delivery time plus a month for your order cycle and a buffer for the slow deliveries. An item whose stock and stock on the way fall below it shows up in Reorder Now.",
      },
      {
        q: 'Can I get an alert when stock is low?',
        a: 'Yes. Tap Alerts in Stock Control and switch on Class A, B or C items. Class A is the items that make the top 80% of your sales value. For each class, choose how low stock can go and after how many days a late supplier order is reported. Alerts go to full-access members. An admin sets this up.',
      },
      {
        q: 'Is there a reorder report without this add-on?',
        a: 'Yes. In Reports, open Reorder & slow stock. Reorder Soon lists items with stock left for less than the days you choose, up to 365. You can show one stock group and download the list in Excel. It does not suggest a quantity or make purchase orders. Stock Control does both.',
      },
      {
        q: 'What does the growth dial do?',
        a: 'It lifts every suggestion by the same percentage, in steps of five, from minus fifty to plus fifty. Expecting ten percent more business, set it to ten and every base level and order quantity moves with it. Only the company admin can turn it; everyone else sees the setting.',
      },
      {
        q: 'Can I see the sales I lost because stock ran out?',
        a: 'Yes, when orders are booked as sales orders. Lost Sales counts an order line as lost when the next consignment arrived, the customer was billed again, and the item still was not on that bill. Lines that can still be filled sit apart as awaiting stock, and the screen says what share of your sales goes through orders.',
      },
      {
        q: 'Does it work on the phone and on the web?',
        a: 'Yes. Stock Control is the same screen in the phone app and on the web. Any of its four tabs exports to Excel exactly as it is on screen, with a supplier summary sheet and the full list, and the purchase orders it creates reach Tally as ordinary purchase orders.',
      },
    ],
    relatedPosts: [
      {
        slug: 'stockout-control-for-distributors-india',
        title: 'Stockout Control for Distributors: A Method You Can Run From Tally Data',
      },
      {
        slug: 'reorder-point-formula-for-distributors',
        title: 'The Reorder Point Formula for Distributors (With a Worked Example)',
      },
      {
        slug: 'supplier-lead-time-tracking-for-distributors',
        title: 'Track Supplier Lead Time from Your Own Purchase Register',
      },
      {
        slug: 'seasonal-stock-planning-for-distributors',
        title: "Seasonal Stock Planning: Last Year's Sales Register Is Your Forecast",
      },
      {
        slug: 'lost-sales-due-to-stockout-how-to-measure',
        title: 'Lost Sales Due to Stockout: Why Your Invoices Cannot Show Them',
      },
      {
        slug: 'days-of-inventory-cover-distributor',
        title: 'Days of Cover: How Many Days Your Current Stock Lasts',
      },
      {
        slug: 'physical-stock-verification-checklist',
        title: 'Physical Stock Verification Checklist for Your Own Godown (2027)',
      },
    ],
    priority: 0.8,
  },
  {
    slug: 'proof-of-delivery-app-tally',
    searchPhrase: 'Proof of delivery app for Tally',
    overline: 'PROOF OF DELIVERY',
    headline: "Record deliveries, returns and payments on the driver's phone.",
    subheadline:
      'The driver takes a photo at each shop and enters returns and money. You approve the money together, and the receipts go to Tally.',
    answerPoints: [
      'Take a live photo at every shop',
      "Collect today's bill and older unpaid bills",
      'Split one payment across cash, UPI and cheque',
      "Approve all the driver's money in one go",
      'Send returned goods again or make a credit note',
    ],
    answer:
      'Takkada has a proof of delivery app for Tally users who send goods on their own vans. The driver marks each shop delivered with a live photo, enters returned quantity with a reason, and records cash, UPI or cheque. You approve the money and Takkada makes the receipts in Tally. It is an add-on to the Pro plan.',
    waContext: 'feature-proof-of-delivery-app-tally',
    waMessage:
      "Hi, I use Tally and send goods on my own vans. Please show me the driver login, the delivery photo and how the driver's cash is approved, and tell me the price.",
    seo: {
      title: 'Proof of Delivery App for Tally: Photo, Returns, Cash',
      description:
        "Proof of delivery app for Tally: a live photo at each shop, returns with reasons, older bills collected, and the driver's money approved into Tally receipts.",
    },
    llms: {
      section: 'Features',
      title: 'Proof of delivery app for Tally',
      summary:
        "Proof of Delivery is an add-on on top of Dispatch in the Pro plan. A driver login shows only the driver's own trips, with shops in order and Call and Navigate. Mark delivered needs a live camera photo with time and location. The driver enters returned quantity with a reason, ticks today's and older unpaid bills, and can split a payment across cash, UPI and cheque. Payments are approved together in the office and become Tally receipts. Each return can be sent again on another van, turned into a credit note, or marked as needing no action.",
    },
    footerLabel: 'Proof of delivery',
    hero: { screen: 'pod-driver-drops' },
    author: 'founder',
    datePublished: '2026-11-05',
    updated: '2026-12-27',
    useCases: {
      heading: 'Where Proof of Delivery is used',
      cases: [
        {
          who: 'A distributor who delivers on his own vans',
          today: 'The driver brings back signed bill copies.',
          with: 'The delivery photo, time and location show on the invoice.',
        },
        {
          who: 'A van that collects payment at the shop',
          today: 'The office counts the cash and types a receipt for each shop.',
          with: 'The driver enters each payment, and the office approves them together.',
        },
        {
          who: 'A business where shops return goods',
          today:
            'The driver tells the office what came back, and the office makes the credit note.',
          with: 'Each return shows as a card, with Send again and Credit note buttons.',
        },
      ],
      stops: [
        'Filing signed bill copies',
        "Typing one receipt per shop for the van's cash",
        'Asking the driver what came back and why',
      ],
    },
    walkthroughHeading: 'How Proof of Delivery works',
    walkthrough: [
      {
        icon: 'Route',
        title: 'The driver opens the trip',
        body:
          'The driver logs in and sees My trips. A trip shows after you pick the driver on the van and bill the van. Each shop has its items, this bill, old dues and Navigate, and Call if you saved its phone number. Shops with a saved location come nearest first.',
        screen: 'pod-trip-navigate',
      },
      {
        icon: 'Camera',
        title: 'Take the delivery photo',
        body:
          "Tap Take photo at the shop. Only the live camera works. Enter returned quantity with a reason, such as Damaged or Wrong item, then tap Mark delivered. If the shop is closed, tap Couldn't deliver. The photo, time, place and returned items show on the bill under Delivery proof.",
        screen: 'pod-photo-proof',
      },
      {
        icon: 'Wallet',
        title: "Collect today's and older bills",
        body:
          "Under Which bills are they paying, the driver ticks today's bill and any old bills. If the shop pays part cash and part UPI, tap Add another mode. UPI and cheque need a photo. Extra money goes to the other old bills first, then stays as advance.",
        screen: 'pod-cash-on-van',
      },
      {
        icon: 'CheckCheck',
        title: "Approve the driver's money",
        body:
          "Money to approve lists each payment with the driver's trip. Tick the ones you agree with, tap Approve, and pick the account for cash, UPI and cheque. Takkada makes the receipts and sends them to Tally. Money that looks already entered is kept apart, so you can check it first.",
        screen: 'pod-money-to-approve',
      },
      {
        icon: 'PackageCheck',
        title: 'Decide on each return',
        body:
          'Returns shows one card for each shop, with the reason and what came back. Tap Credit note to open one filled with those items. If the whole bill came back, tap Cancel bill and the order returns to the Dispatch list. A van loaded from bills or challans also has Send again, to put the goods on another van.',
        screen: 'pod-returns-to-decide',
      },
    ],
    comparison: {
      heading: 'Van deliveries with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Proof of delivery',
          takkada: 'Photo with time and location, shown on the invoice',
          others: 'Signed copy of the bill',
        },
        {
          feature: 'Older dues at the shop',
          takkada: 'The driver sees unpaid bills and ticks what is paid',
          others: 'Your staff prints the dues for the driver',
        },
        {
          feature: 'Money collected on the van',
          takkada: 'Approved together, with one receipt for each payment',
          others: 'Your staff types a receipt for each shop',
        },
        {
          feature: 'Returned goods',
          takkada: 'Quantity and reason entered at the shop',
          others: 'The driver tells the office',
        },
        {
          feature: 'Credit note for a return',
          takkada: 'Opens filled with the returned items',
          others: 'Your staff types it',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Pro',
      note:
        'Proof of Delivery is an add-on to the Pro plan, and we share its price on the demo call. Each driver login is one extra user. The price below is for the Pro plan alone.',
    },
    faqs: [
      {
        q: 'What can the driver see in the app?',
        a:
          "Only the driver's own trips. For each shop on the trip, the driver sees the items, the bill, older unpaid bills and other dues, so they can be collected. Registers, reports and other customers are not shown. If a driver delivers for two of your companies, one login can switch between them.",
      },
      {
        q: 'Does a return make a credit note in Tally by itself?',
        a:
          'No. The return waits in Returns until someone in the office decides. If you tap Credit note, it opens already filled, and you check it and save. To cancel a bill that has a live e-invoice, you cancel the e-invoice first.',
      },
      {
        q: "When does the driver's cash reach Tally?",
        a:
          'Only after you approve it. Each approved payment becomes a receipt against the bills the driver ticked, dated today unless you change it. If you reject a payment, you have to give a reason, and no receipt is made.',
      },
      {
        q: 'Does it work without network?',
        a:
          "Yes. The photo, the returns and the payment are saved on the driver's phone and go up when there is signal. Deliveries can be recorded only in the phone app, not in a browser.",
      },
      {
        q: 'Who can approve the money and handle returns?',
        a:
          "Someone with full access can, and so can a Manager who can make receipts. For anyone else, switch on Returns and driver cash in their permissions. It is off at the start, and it doesn't open the rest of your books to them.",
      },
      {
        q: 'Can I see where the van is?',
        a:
          "Yes. The driver's phone shares its location while the van is out and stops after the last shop. Before the first trip, the driver is asked to agree to it. You see the van on a map on the van's page. An iPhone shares location only while Takkada is open.",
      },
      {
        q: 'Do I need Dispatch to use this?',
        a:
          "Yes. The driver's trip comes from the van you load in Dispatch, which is part of the Pro plan. A van without a driver login also works, but then no photo, return or payment is recorded at the shop.",
      },
    ],
    relatedPosts: [
      {
        slug: 'mark-orders-delivered-without-touching-tally',
        title: 'Mark Orders Delivered Without Touching Tally',
      },
      {
        slug: 'dispatch-load-sheet-for-distributors',
        title: 'The Dispatch Load Sheet: What Goes Out Today, Beat by Beat',
      },
      {
        slug: 'paper-picking-list-vs-dispatch-load',
        title: 'Paper Picking List vs Dispatch Load: What Actually Left the Godown',
      },
    ],
    relatedPages: [
      {
        slug: 'dispatch-app-tally',
        label: 'Dispatch',
      },
      {
        slug: 'delivery-challan-from-mobile',
        label: 'Delivery challans',
      },
      {
        slug: 'credit-note-from-phone',
        label: 'Credit and debit notes',
      },
    ],
    priority: 0.7,
  },
  {
    slug: 'manufacturing-in-tally-prime',
    searchPhrase: 'Manufacturing in Tally Prime',
    overline: 'MANUFACTURING',
    headline: 'Record production on your phone and send it to Tally.',
    subheadline:
      'Takkada uses the BOMs already in your Tally. Enter how many pieces you made, and each step done in house goes to Tally as a Manufacturing Journal.',
    answerPoints: [
      'See which materials are short before saving',
      'Type what went in, finished and scrap',
      'Approve production orders and set the date',
      'Export the production report to Excel',
      'See material lying with each job worker',
    ],
    answer:
      'Manufacturing in Tally Prime is entered as a Manufacturing Journal. With Takkada’s Manufacturing add-on, you record it on your phone. Pick the item and its BOM, and enter how many you made. Each in-house step goes to Tally as its own Manufacturing Journal. Material for job work goes out and comes back on challans made from the job work order.',
    waContext: 'feature-manufacturing-in-tally-prime',
    waMessage:
      'Hi, we make our own goods and use BOMs in Tally. Please show me production orders, runs and job work in Takkada, and tell me the price.',
    seo: {
      title: 'Manufacturing in Tally Prime from Phone | Takkada',
      description:
        'Record manufacturing in Tally Prime from your phone. Production orders, runs with a stock check, scrap, job work challans and a production report in Excel.',
    },
    llms: {
      section: 'Features',
      title: 'Manufacturing in Tally Prime',
      summary:
        'Manufacturing add-on for Tally Prime. BOMs come from Tally and edits go back to the item. A production run shows stock on hand and short materials, and posts one Manufacturing Journal for each in-house step. Production orders with approval, production date, due date, good and rejected pieces, and a printed order. Production report by status, date, shift and person, in Excel or a totals PDF. Job work orders with material out, material in, a Section 143 challan and the balance lying with each job worker. Needs a Manufacturing Journal voucher type in Tally. Job work done for a principal is not sent to Tally.',
    },
    footerLabel: 'Manufacturing',
    hero: { screen: 'manufacturing-production-run' },
    author: 'founder',
    datePublished: '2026-11-05',
    updated: '2026-12-27',
    useCases: {
      heading: 'Who uses it',
      cases: [
        {
          who: 'A factory that makes goods to order',
          today: 'The floor writes output on a slip, and it is entered in Tally later.',
          with:
            'The floor taps Report work on the production order and enters good and rejected pieces.',
        },
        {
          who: 'A product made in more than one step',
          today: 'Each step is a separate Manufacturing Journal in Tally.',
          with:
            'You save one run, and each in-house step goes to Tally as its own journal, in order.',
        },
        {
          who: 'A business that sends work to job workers',
          today: 'Material Out and Material In are entered at the Tally computer.',
          with:
            'Both are filled from the job work order, and the party page shows what is still with the job worker.',
        },
      ],
      stops: [
        'Entering Manufacturing Journals from slips',
        'Adding up material lying with each job worker',
        'Keeping production orders on a separate sheet',
      ],
    },
    walkthroughHeading: 'How production and job work are recorded',
    walkthrough: [
      {
        icon: 'ListChecks',
        title: 'Approve the production order',
        body:
          'Tap New order, choose the item, the quantity and a due date. When you approve it, you pick the production date. The floor then taps Report work and enters good and rejected pieces. Print gives the order with its materials and total.',
        screen: 'production-order-detail',
      },
      {
        icon: 'PackageCheck',
        title: 'Check materials and save the run',
        body:
          'Tap New run, pick the item and BOM, and enter How many to make. Each material shows On hand, or Short if stock is less. If all materials are in one unit, such as kg or litre, you can also type Went in, Finished and Scrap. Takkada shows what is left for the next run.',
        screen: 'manufacturing-run-short-check',
      },
      {
        icon: 'FileCheck2',
        title: 'See each step reach Tally',
        body:
          'Every in-house step goes as its own Manufacturing Journal, in order. The run shows In Tally with the voucher number for each step. If you set Time to make on the BOM, the step also shows how much time is left.',
        copyOnly: true,
      },
      {
        icon: 'BarChart3',
        title: 'Open the production report',
        body:
          'Orders are listed as Not started, Going on and Done, with planned and made quantity. Filter by dates, day or night shift, and who raised the order. Export to Excel adds item totals and the raw material needed. Totals as PDF is for sharing.',
        screen: 'production-report',
      },
      {
        icon: 'Truck',
        title: 'Send and receive job work',
        body:
          'On the job work order, tap Send material. When goods come back, tap Record receipt and enter what was received, used, scrapped and returned. Job work stock on the party page shows the balance with that job worker. The challan prints under Section 143 of the CGST Act.',
        screen: 'manufacturing-job-work',
      },
    ],
    comparison: {
      heading: 'Manufacturing with Tally alone and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Recording what was made',
          takkada: 'On the phone, by the person on the floor',
          others: 'Manufacturing Journal entered at the Tally computer',
        },
        {
          feature: 'A product made in steps',
          takkada: 'One run, and a journal for each in-house step',
          others: 'One journal entered for each step',
        },
        {
          feature: 'Checking materials',
          takkada: 'On hand and Short shown before you save',
          others: 'Checked in the stock reports or with the godown',
        },
        {
          feature: 'Production orders',
          takkada: 'Approval, due date, good and rejected pieces',
          others: 'Kept on paper or in Excel',
        },
        {
          feature: 'Job work',
          takkada: 'Challans filled from the job work order',
          others: 'Material Out and Material In, entered at the Tally computer',
        },
      ],
      disclaimer:
        'Tally alone means TallyPrime without Takkada or any other add-on. Takkada uses the Manufacturing Journal voucher type your Tally already has. Job work you do for a principal stays in Takkada and is not sent to Tally.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Manufacturing is an add-on. We share its price on the demo call. The price below is for the Growth plan alone.',
    },
    faqs: [
      {
        q: 'What do I need in Tally before I start?',
        a:
          'You need a Manufacturing Journal voucher type in Tally. Takkada uses the one you have and does not make a new one. BOMs set on your items in Tally come into the app. If you edit a BOM in the app, the change goes back to that item in Tally.',
      },
      {
        q: 'Can I save a run when a material is short?',
        a:
          'Yes. The app tells you how many items are short and still lets you save. Tally may refuse the journal if your company does not allow negative stock. The step then shows Failed. Correct the stock and tap Retry step on the run.',
      },
      {
        q: 'How is scrap recorded?',
        a:
          'In the BOM, set Scrap % on a material and choose the item it goes to in Scrap goes to. When you save a run, type the actual Scrap. Takkada shows it next to the BOM percentage, in red if it is higher. These boxes show only when all materials of the BOM are in one weight, volume or length unit.',
      },
      {
        q: 'Can each finished piece have its own number?',
        a:
          'Yes, with the Custom Fields add-on as well. In the run, Units made has one row for each piece, so you can enter a chassis or serial number and pick the numbered parts that went inside it. The item must have Maintain in batches on in Tally.',
      },
      {
        q: 'Can staff ask for production without approving it?',
        a:
          'Yes. Turn on Production requests for that member. They tap Request production and see their own requests. An approver opens the request and taps Approve, or Send back with a note on what to change. A changed quantity or due date goes for approval again.',
      },
      {
        q: 'Can I send material without a job work order?',
        a:
          'Yes. Tap + and choose Material Out or Material In. Pick the party, the items and the rate, and turn on Charge GST if you charge it. This works on Growth without the Manufacturing add-on. You can share the challan as a PDF and make its e-way bill. On a job work challan, the e-way bill button shows from Rs 50,000.',
      },
      {
        q: 'What if I saved a wrong run?',
        a:
          'Tap Cancel run in Takkada. Then open each of its journals in Tally and cancel it there if it is still live, because cancelling it in Tally from the app is not proven yet. The app shows the same message before you confirm.',
      },
    ],
    relatedPosts: [
      {
        slug: 'ev-assembler-battery-chassis-numbers-tally',
        title: 'EV Assemblers on Tally: Battery, Motor and Chassis Numbers Through Production',
      },
      {
        slug: 'what-is-godown-in-tally',
        title: 'What is a Godown in Tally?',
      },
      {
        slug: 'reorder-point-formula-for-distributors',
        title: 'The Reorder Point Formula for Distributors (With a Worked Example)',
      },
    ],
    relatedPages: [
      {
        slug: 'chassis-number-tracking-tally',
        label: 'Chassis number tracking',
      },
      {
        slug: 'serial-number-tracking-tally',
        label: 'Serial number tracking',
      },
      {
        slug: 'godown-wise-stock-on-mobile',
        label: 'Godown wise stock',
      },
      {
        slug: 'stock-control-tally',
        label: 'Stock control',
      },
    ],
    priority: 0.7,
  },
  {
    slug: 'custom-voucher-type-tally',
    searchPhrase: 'Custom voucher type in Tally',
    overline: 'VOUCHER NAMES',
    headline:
      'Make your own voucher types in Tally from your phone.',
    subheadline:
      'Type a name such as Proforma or Service Invoice, add a number prefix and tap Create in Tally. Staff pick the type when they start a bill.',
    answerPoints: [
      'Create a voucher type without going to the Tally computer',
      'Add a prefix checked against this year’s numbers',
      'Rename it once, in Takkada and in Tally',
      'Keep Tally from changing your app bill numbers',
      'Set a bill type for each GST number',
    ],
    // 58 words.
    answer:
      "A custom voucher type in Tally, such as Proforma or Service Invoice under Sales, is usually set up at the Tally computer. Takkada's Voucher names add-on does it from the app: type the name and a number prefix, tap Create in Tally, and the type appears in Tally with manual numbering, duplicates blocked and its own series.",
    waContext: 'feature-custom-voucher-type-tally',
    waMessage:
      'Hi, we keep separate voucher types in Tally for different bills. Can you show me how Takkada creates them with their own number series and bills against them?',
    seo: {
      title: 'Custom Voucher Type in Tally: Names and Number Series',
      description:
        'Create a custom voucher type in Tally from your phone: Proforma, Service Invoice or your own name, each with its own number prefix, renamed in app and Tally.',
    },
    llms: {
      section: 'Features',
      title: 'Custom voucher type in Tally (Voucher names)',
      summary:
        'Voucher names add-on: the company admin creates named voucher types for sales invoices, sales orders, quotations, delivery challans, purchase invoices, purchase orders, receipts, payments, credit notes and debit notes. Takkada creates each in Tally under the base type with manual numbering and duplicates prevented, gives it a unique number prefix that cannot clash with numbers already used this year, renames it in Tally when renamed in the app with the series running on, and asks which type to use when a document has several. Existing Tally voucher types can be brought in; nothing is deleted from Tally.',
    },
    footerLabel: 'Voucher names',
    hero: { screen: 'voucher-names-list' },
    author: 'founder',
    datePublished: '2026-11-05',
    updated: '2026-12-27',
    useCases: {
      heading: "Made for businesses with more than one kind of bill",
      cases: [
        {
          who: 'A business that sends proforma invoices',
          today: 'Proformas share a number series with the real bills.',
          with: 'Proforma Invoice gets its own name and number series in Tally.',
        },
        {
          who: 'A business that bills goods and services',
          today: 'Goods bills and service bills run in one series.',
          with: 'Service Invoice gets its own prefix, checked against the numbers used this year.',
        },
        {
          who: 'An owner who is away from the Tally computer',
          today: 'A new bill type is made at a computer with Tally.',
          with: 'The admin makes it in Settings on the phone, and staff pick it when they start a bill.',
        },
      ],
      stops: [
        'Going to the Tally computer to add a bill type',
        'Checking by hand if a prefix is already used this year',
        'Telling each person which series to use for which bill',
      ],
    },
    walkthroughHeading: 'How to make a voucher type from your phone',
    walkthrough: [
      {
        icon: 'FileCheck2',
        title: 'Name it, give it a prefix',
        body:
          'In Settings, Custom voucher names, pick the document, type the name and a number prefix, and the screen shows what the first one will be numbered: VB-1 for Vehicle Booking. Sales and purchase names can carry their own ledger.',
        screen: 'voucher-names-vehicle-booking',
      },
      {
        icon: 'ShieldCheck',
        title: 'Tap Create in Tally',
        body:
          'Takkada makes the type in Tally under the base type for that document, with manual numbering and duplicates prevented. This works even if you have renamed the base type. The type stays active, so staff who type in Tally can use it too.',
        screen: 'voucher-names-create-in-tally',
      },
      {
        icon: 'ListChecks',
        title: 'Keep the number series separate',
        body:
          'A prefix has to be unique and cannot clash with numbers your Tally vouchers already use this year. Rename a type and the numbers keep running: VB-1, VB-2, then VB-3 under the new name.',
        screen: 'voucher-names-series',
      },
      {
        icon: 'CheckCheck',
        title: 'Pick it when you bill',
        body:
          'With one name for a document it is used on its own. With several, a new sales invoice asks which one. Lists show each bill\'s type with filter chips, and the PDF keeps Tax Invoice as its title with the type name printed under it.',
        screen: 'voucher-names-pick-at-billing',
      },
    ],
    comparison: {
      heading: 'A new kind of bill, in Tally alone and with Takkada',
      takkadaLabel: 'Tally with Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Who can set up a new bill type',
          takkada: 'The owner or admin, from Settings on the phone, wherever they are. Takkada creates it in Tally.',
          others: 'Someone at the Tally computer, under Create, Voucher Type, who knows its settings.',
        },
        {
          feature: 'Number series',
          takkada: 'A prefix per name, checked against the numbers your Tally vouchers already use this year.',
          others: 'Set inside the voucher type by whoever creates it, and checked for clashes by them.',
        },
        {
          feature: 'Renaming',
          takkada: 'Once, in the app. Tally follows, old bills show the new name and the numbers keep running.',
          others: 'Altered in the voucher type at the Tally computer.',
        },
        {
          feature: 'Staff using the right series',
          takkada: 'Asked which type when a bill is started, from the names you set up.',
          others: 'Told which type to pick, then picked in voucher entry at the Tally computer.',
        },
      ],
      disclaimer:
        'Tally Prime has always let you add voucher types. Voucher names creates them from the app and keeps the app and Tally on the same names and the same series. A type, once made, stays in Tally; it can be hidden from new bills, never deleted.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Voucher names is an add-on. We share the price on the demo call. Once it is enabled, the company admin switches it on in Settings.',
    },
    faqs: [
      {
        q: 'How do I create a custom voucher type in Tally?',
        a: 'In Tally you add one under Voucher Types and choose its parent. With Voucher names on, the company admin does it from Takkada instead: Settings, Custom voucher names, a name and a number prefix, then Create in Tally. The type appears in Tally under the base type for that document.',
      },
      {
        q: 'Which documents can have their own names?',
        a: 'Sales invoices, sales orders, quotations, delivery challans, purchase invoices, purchase orders, receipts, payments, credit notes and debit notes. Each can carry several names. Journals, contra, goods receipts and expenses keep their usual voucher types. A new stock journal can use a stock journal type you already made in Tally.',
      },
      {
        q: 'Can I use a voucher type I already made in Tally?',
        a: 'Yes. Use a type already in your Tally brings it into the app, and Tally keeps its own numbering for it. Names created from the app get their own prefix and running number, so the numbers do not clash.',
      },
      {
        q: 'What happens when I rename one or stop using it?',
        a: 'Renaming changes the name in the app and in Tally, and the numbers carry on, with old bills showing the new name. Hide from new bills takes it off the list for new entries. Nothing is deleted from Tally, and a created type stays in Tally.',
      },
      {
        q: 'Can I choose the starting number or a suffix?',
        a: 'Not for custom voucher names. Numbering is your prefix followed by a running number from 1, with no suffix. The prefix is checked so it cannot clash with the numbers your existing Tally vouchers already use this year, which keeps duplicate bill numbers out of the books.',
      },
      {
        q: 'Can I stop Tally from changing the numbers on my app bills?',
        a: 'Yes. In Settings, Invoices, open Tally voucher types. Takkada makes its own voucher type in your Tally, and new bills made in the app go into it with their own numbers. You can put text before and after the number, such as TKQ/ and /26-27. This needs no add-on. The type stays in Tally even if you switch it off later.',
      },
      {
        q: 'Can each of my GST numbers have its own bill type?',
        a: 'Yes. In Settings, Invoices, open Where invoices post in Tally. For each GST registration, pick the tax ledgers and the voucher type for sales, purchase, credit note, debit note and sales order. Takkada suggests them from your Tally bills. Leave Same as company where nothing is different.',
      },
    ],
    relatedPosts: [
      {
        slug: 'voucher-type-permissions-for-team-members-tally',
        title: 'Let a Salesman Raise Orders but Never an Invoice: Voucher-type Permissions',
      },
    ],
    priority: 0.7,
  },
  {
    slug: 'desktop-billing-tally',
    searchPhrase: 'Desktop billing for Tally',
    overline: 'DESKTOP ENTRY',
    headline: 'Make Tally bills in a browser with the keyboard.',
    subheadline:
      "Open app.takkada.com on any office computer and type bills with F8, Enter and Ctrl+A. You also get wide registers, an owner's dashboard and printing of many bills together.",
    answerPoints: [
      'Type bills with F8, F9, Enter and Ctrl+A',
      'Pull a pending order into the bill with Alt+O',
      'Tick E-invoice, E-way bill or Print before saving',
      'Print up to 100 bills in one go',
      'See sales, dues and bills to pay on one dashboard',
    ],
    answer:
      "Desktop billing for Tally is Takkada's Desktop Entry add-on, a keyboard billing form in the computer browser. Your staff can bill from any office computer while Tally runs on its own. Each bill goes into Tally the same way as a bill from the phone app. You need Chrome or Safari, a wide window and a mouse.",
    waContext: 'feature-desktop-billing-tally',
    waMessage:
      'Hi, I use Tally and want my staff to bill from a computer with the keyboard. Please show me Desktop Entry and tell me the price.',
    seo: {
      title: 'Desktop Billing for Tally With the Keyboard | Takkada',
      description:
        'Desktop billing for Tally in the browser. Type with F8, Enter and Ctrl+A, pull pending orders, print many bills and open the owner dashboard.',
    },
    llms: {
      section: 'Features',
      title: 'Desktop billing for Tally (Desktop Entry)',
      summary:
        'Desktop Entry add-on: a computer layout in the browser at app.takkada.com. One keyboard form for quotations, sales orders, challans, sales invoices, credit notes, receipts, purchase requests, purchase orders, goods receipts, purchase invoices, debit notes, payments, stock journals, expenses, contra and journals. F8 and F9 pick sales or purchase vouchers, Enter moves on, Ctrl+A saves, Alt+O pulls pending order lines. E-invoice, E-way bill and Print can be ticked before saving. Wide registers with up to 100 bills printed together, and an admin dashboard with goals, overview, sales and dues, and bills to pay. Needs a wide window and a mouse.',
    },
    footerLabel: 'Desktop billing',
    hero: { screen: 'desktop-entry-invoice' },
    author: 'founder',
    datePublished: '2026-11-05',
    updated: '2026-12-27',
    useCases: {
      heading: 'Who uses it',
      cases: [
        {
          who: 'Offices with more bills than one Tally computer can take',
          today: 'Staff wait for the computer that runs Tally.',
          with: 'A second person bills from another computer at the same time.',
        },
        {
          who: 'Billing staff who take orders from salesmen',
          today: "They type the salesman's order again into the bill.",
          with: 'Alt+O brings the pending items of the order into the bill.',
        },
        {
          who: 'Owners who work at a desk',
          today: 'You open separate reports in Tally.',
          with: 'One dashboard shows sales, collections, dues and supplier bills.',
        },
      ],
      stops: [
        'Waiting for the Tally computer',
        "Typing a salesman's order again",
        'Opening and printing bills one by one',
      ],
    },
    walkthroughHeading: 'How to bill on a computer',
    walkthrough: [
      {
        icon: 'LayoutGrid',
        title: 'Type the bill with Tally keys',
        body:
          'Press F8 for sales vouchers and F9 for purchase vouchers. Enter moves to the next box, F2 changes the date and Alt+C makes a new party or item. On a MacBook, use Option 8 and Option 9 for F8 and F9.',
        screen: 'desktop-entry-actions-keys',
      },
      {
        icon: 'Link2',
        title: 'Pull in the pending order',
        body:
          "Alt+O lists the customer's open orders and challans. Pick one, and only the quantity still open comes into the bill. Takkada checks it again when you save. Alt+2 copies the customer's last invoice.",
        screen: 'desktop-entry-pull-order',
      },
      {
        icon: 'CheckCheck',
        title: 'Save, print and make the e-invoice',
        body:
          'Tick E-invoice, E-way bill or Print beside the total and press Ctrl+A. Your ticks stay for the next bill. The form clears, and a strip shows the bill number just saved, with keys to view, print or send it.',
        screen: 'desktop-entry-saved-strip',
      },
      {
        icon: 'ListChecks',
        title: 'Tick many bills in the register',
        body:
          'Registers show bills in a wide table with columns you can choose. Tick up to 100 and press Print for one PDF. Or press Send on WhatsApp, and each bill goes to its own customer. Sending needs the Own WhatsApp number add-on.',
        screen: 'desktop-entry-register',
      },
      {
        icon: 'BarChart3',
        title: "Open the owner's dashboard",
        body:
          'Business admins get 4 tabs. Goals has sales, gross margin and cash cycle. Overview has collections and top customers. Sales & dues opens by brand or customer. Bills to pay puts the next 4 pay days beside your bank balance.',
        screen: 'desktop-owner-dashboard',
      },
    ],
    comparison: {
      heading: 'Billing on a computer with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Where your staff bills',
          takkada: 'Any computer with Chrome or Safari',
          others: 'A computer with Tally',
        },
        {
          feature: 'Order booked on the phone',
          takkada: 'Alt+O brings it into the bill',
          others: 'Typed again from the message or slip',
        },
        {
          feature: 'Sales, dues and supplier payments',
          takkada: 'One dashboard with 4 tabs in the browser',
          others: "Tally's own dashboard and reports",
        },
        {
          feature: "Sending the day's bills",
          takkada: 'Tick them and press Send on WhatsApp',
          others: "Emailed, or sent through Tally's own WhatsApp service",
        },
      ],
      disclaimer:
        'Tally alone means TallyPrime without Takkada or any other add-on. Desktop Entry writes into the Tally on your office computer through the Takkada connector.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Desktop Entry is an add-on to Growth or Pro. We share its price on the demo call. The price below is for the Growth plan alone.',
    },
    faqs: [
      {
        q: 'Do I have to install anything on the computer?',
        a:
          'No. Desktop Entry opens in Chrome or Safari at app.takkada.com. Tally and the Takkada connector stay on your office computer, and each saved entry is written there. On a wide window with a mouse, the computer layout shows by itself.',
      },
      {
        q: 'How is it different from the web login in Pro?',
        a:
          'The web login in Pro shows the phone screens in a computer browser. Desktop Entry adds the keyboard form, wide registers and the dashboard for a computer. A company with Desktop Entry does not need the web login as well.',
      },
      {
        q: 'Which entries can I make on the computer?',
        a:
          'You can make quotations, orders, challans, sales bills, credit notes and receipts. On the purchase side, there are purchase requests, purchase orders, goods receipts, purchase bills, debit notes and payments. Stock journals, expenses, contra and journals are there too. Production runs and job work need the Manufacturing add-on.',
      },
      {
        q: 'What happens if the internet drops or the browser closes?',
        a:
          'If the internet drops when you save, a new sales bill is kept on that computer and goes when it is back. A half-typed bill also comes back if the browser closes, when you open the form again within 7 days.',
      },
      {
        q: 'Can I use a barcode scanner?',
        a:
          'Yes, with the Barcode labels add-on. Scan from anywhere on the form, and the item goes into the bill. One scan of a box label adds the full box quantity. We share the price on the demo call.',
      },
      {
        q: 'Can I bill a walk-in customer?',
        a:
          "Yes. Choose Cash sale in the party box and type the buyer's name, address and phone. With POS bills switched on, you can split the payment between cash and bank on the same bill.",
      },
      {
        q: 'Does the phone app change?',
        a:
          'No. Your phone app stays as it is. The computer layout shows only in a wide browser window with a mouse, and only when your company has Desktop Entry. In App preferences, you can choose a menu on top or at the side.',
      },
    ],
    relatedPosts: [
      {
        slug: 'tally-autopilot-vs-manual-entry',
        title: 'Tally on Autopilot vs Typing Every Voucher: The Time Math',
      },
      {
        slug: 'auto-invoice-dispatch-tally',
        title: 'Auto Invoice Dispatch: Every Tally Invoice on WhatsApp, Automatically',
      },
    ],
    relatedPages: [
      {
        slug: 'sales-bill-from-phone',
        label: 'Sales bill from phone',
      },
      {
        slug: 'sales-order-on-mobile',
        label: 'Sales orders',
      },
      {
        slug: 'e-invoice-from-phone',
        label: 'E-invoice from phone',
      },
      {
        slug: 'barcode-in-tally-prime',
        label: 'Barcode labels',
      },
    ],
    priority: 0.7,
  },
  {
    slug: 'salesman-location-tracking-app',
    searchPhrase: 'Salesman location tracking app',
    overline: 'LIVE TRACKING',
    headline: 'See where your salesmen are and how far they went.',
    subheadline:
      "Live Tracking records location only between Start day and End day on the salesman's phone. You see the route, kilometres, visits, orders and receipts for each day on one page.",
    answerPoints: [
      'See who is on duty and who stopped reporting',
      "Check each day's route and kilometres",
      'Track Android phones in the background',
      'Track iPhones only while Takkada is open',
      'Open the map on a phone or a computer',
    ],
    // 52 words.
    answer:
      "Takkada's Live Tracking works as a salesman location tracking app for distributors on Tally. On the salesman's Android phone, or an iPhone with Takkada open, Start day begins recording location and battery every few minutes and End day stops it. The Field team map shows who is on duty, where they were last seen, battery and kilometres covered today.",
    waContext: 'feature-salesman-location-tracking-app',
    waMessage:
      'Hi, I want to see where my salesmen are during the day and how many km they covered. Can you show me Live Tracking in Takkada?',
    seo: {
      title: 'Salesman Location Tracking App for Tally Distributors',
      description:
        'Salesman location tracking during the working day only: Start day to End day, a team map with last seen, battery and km. Nothing after hours.',
    },
    llms: {
      section: 'Features',
      title: 'Salesman location tracking app (Live Tracking)',
      summary:
        "Live Tracking, part of the Pro plan: a Start day / End day duty window on the salesman's phone records location and battery, with an automatic stop time. Android records every 2, 5, 10 or 15 minutes (or every 200 m) and shows a notification the whole time. iPhone records only while Takkada is open. The Field team map shows who is on duty, last seen, battery, km today and who stopped reporting; a day view shows the route, gaps, check-in pins, orders and receipts. Offline points queue for 48 hours. The map also opens in a computer browser with Web view. Locations kept 90 days.",
    },
    footerLabel: 'Live tracking',
    hero: { screen: 'live-tracking-map' },
    author: 'founder',
    datePublished: '2026-11-05',
    updated: '2026-12-27',
    useCases: {
      heading: "Made for businesses with salesmen in the field",
      cases: [
        {
          who: "A distributor with a team on beats",
          today: "You phone each salesman to ask where they went.",
          with: "The Field team map shows who is on duty, where each was last seen and his battery, refreshed every minute.",
        },
        {
          who: "A business that pays travel by the kilometre",
          today: "Kilometres come from the salesman's own claim.",
          with: "Kilometres are counted per day from his route, and shown to him at End day.",
        },
        {
          who: "An owner who wants orders matched to visits",
          today: "Orders reach Tally with nothing to say where they were taken.",
          with: "The day view lays his route, check-in pins, orders and receipts side by side.",
        },
      ],
      stops: [
        "Calling each salesman to ask where he is",
        "Paying travel claims with nothing to check them against",
        "Finding out a phone went quiet only when he does not pick up",
      ],
    },
    walkthroughHeading: 'One working day, from Start day to End day',
    walkthrough: [
      {
        icon: 'MapPin',
        title: 'The salesman taps Start day',
        body:
          'The home screen shows Start your day. The first time, the salesman reads what is recorded and agrees to it. The phone then shares its location until End day. On Android, a notification stays on the whole time.',
        copyOnly: true,
      },
      {
        icon: 'LayoutGrid',
        title: 'Open the Field team map',
        body:
          'Everyone on duty has a pin on the map. Under it, each person has a line with the last seen time and place, battery left, kilometres and visits today. If a phone sends no location for 20 minutes, it shows Stopped reporting. The map refreshes every minute.',
        screen: 'live-tracking-map',
      },
      {
        icon: 'Route',
        title: "Open one salesman's day",
        body:
          'Tap a name to see the route on the map, gaps with no location, check-in pins, and the orders and receipts, including those entered in Tally. The salesman sees the kilometres covered at End day.',
        screen: 'live-tracking-day',
      },
      {
        icon: 'Clock',
        title: 'Rules you set',
        body:
          'The admin picks how often the phone reports, every 2, 5, 10 or 15 minutes, and the time tracking stops by itself if nobody ends the day. Below 15% battery the phone reports less often. Locations are kept for 90 days.',
        screen: 'live-tracking-rules',
      },
    ],
    comparison: {
      heading: "One salesman's day, by phone call and with Live Tracking",
      takkadaLabel: 'With Live Tracking',
      othersLabel: 'Calls and WhatsApp',
      rows: [
        {
          feature: 'Where he is now',
          takkada: 'A pin on the Field team map, refreshed every minute, with the battery left on his phone.',
          others: 'Asked on a phone call, or a WhatsApp location if he sends one.',
        },
        {
          feature: 'Kilometres covered',
          takkada: 'Counted per day, shown on the map and to him at End day.',
          others: 'Whatever he writes on his travel claim.',
        },
        {
          feature: 'His orders and receipts',
          takkada: 'On the same day view as his route and check-in pins, including entries keyed in Tally.',
          others: 'In Tally once keyed, with nothing to say where he was.',
        },
        {
          feature: 'When it records',
          takkada: 'Only between Start day and End day. Android shows a notification the whole time.',
          others: 'Whenever he chooses to share.',
        },
        {
          feature: 'A phone that went quiet',
          takkada: 'Marked Stopped reporting after twenty minutes without a location.',
          others: 'Found out when he does not pick up.',
        },
      ],
      disclaimer:
        'Live Tracking records in the background on Android, and on iPhone only while Takkada is open. It includes visit check-in and check-out, writes nothing to Tally, and keeps locations for 90 days.',
    },
    planPointer: {
      plan: 'Pro',
      note:
        'Live Tracking is included in the Pro plan. iPhone records only while Takkada is open. The Field team map also opens in a computer browser with Web login.',
    },
    faqs: [
      {
        q: 'Does it track my salesman after working hours?',
        a: 'No. Recording runs only between Start day and End day. On Android, a notification stays on the phone the whole time. If he forgets to end the day, it stops by itself at the time the admin sets, eight in the evening unless changed. Owners and admins are not tracked.',
      },
      {
        q: 'Does it work on Android, iPhone and the computer?',
        a: 'Yes, with a difference. An Android phone records in the background from Start day to End day. On an iPhone, the buttons are the same but it records only while Takkada is open on the screen. A computer browser shows the map and each day, but does not record. You can open the map on all three.',
      },
      {
        q: 'Does it track my delivery drivers too?',
        a: 'Yes, if you have the Proof of Delivery add-on. A driver does not tap Start day. Location is shared while the van is out for delivery and stops after the last shop, and the driver has to agree to it first. On an iPhone, it is shared only while Takkada is open.',
      },
      {
        q: 'What happens when there is no network?',
        a: 'The phone keeps the location points and sends them when the signal returns, holding up to 48 hours of them. If the app is closed and opened again during the day, tracking picks up again on its own.',
      },
      {
        q: 'Who can see the Field team map?',
        a: 'Members with full access, and anyone you give the View team location permission. Everyone else on the team works without it. Locations are kept for 90 days and then removed, so the record covers about one quarter.',
      },
      {
        q: 'How is this different from a visit photo?',
        a: 'A visit check-in proves he stood at one shop: a camera photo, the location and the time on one record. Live Tracking answers a different question, where he is now and how far he went today, and its day view puts the check-in pins on the same route.',
      },
    ],
    relatedPosts: [
      {
        slug: 'geo-tagged-visit-photo-vs-all-day-gps-tracking',
        title: 'Geo-tagged Visit Photo vs All-day GPS Tracking for Salesmen',
      },
      {
        slug: 'gps-tracking-app-for-salesman-what-to-look-for',
        title: 'GPS Tracking App for Salesmen: What to Look For Before You Buy',
      },
    ],
    priority: 0.7,
  },
  {
    slug: 'email-invoice-from-tally',
    searchPhrase: 'Email invoices from Tally',
    overline: 'EMAIL INVOICES',
    headline: 'Email Tally invoices from your own mailbox.',
    subheadline:
      'Connect your mailbox once, then email a bill, receipt or credit note with its PDF attached. Switch on automatic sending, and new ones go to the customer by themselves.',
    answerPoints: [
      'Connect Gmail or Zoho once',
      'Tap Email on a bill, receipt or credit note',
      'Switch on automatic email for each kind of paper',
      'Email customers who have no mobile number in Tally',
      'Get copies and replies in your business email',
    ],
    answer:
      "To email invoices from Tally, add Takkada's Email dispatch add-on and connect your own mailbox. Each invoice goes with its PDF to the email address on the customer's Tally ledger. You can email one yourself or let new invoices go automatically. Outlook and Microsoft 365 mailboxes cannot be connected yet.",
    waContext: 'feature-email-invoice-from-tally',
    waMessage:
      'Hi, I use Tally and want to email invoices from my own mailbox. Please show me how it works.',
    seo: {
      title: 'Email Invoices From Tally, Your Own Mailbox | Takkada',
      description:
        'Email invoices from Tally with the PDF attached, from your own Gmail or Zoho mailbox. Receipts, credit notes, reminders and statements too.',
    },
    llms: {
      section: 'Features',
      title: 'Email invoices from Tally',
      summary:
        "Email dispatch add-on for Growth or Pro. Emails go from the company's own mailbox, Gmail, Zoho or another, connected once in Settings, Email. Outlook and Microsoft 365 cannot be connected yet. Email an invoice, order, quotation, receipt, credit note, reminder or statement by hand with its PDF. Invoices, receipts, credit notes and payment reminders can also go automatically, each with its own switch, off until the owner turns it on and separate from WhatsApp. The address comes from the customer's Tally ledger. Copies and replies go to the business email.",
    },
    footerLabel: 'Email invoices',
    hero: { screen: 'email-inbox-invoice' },
    author: 'founder',
    datePublished: '2026-11-05',
    updated: '2026-12-27',
    useCases: {
      heading: 'Who uses it',
      cases: [
        {
          who: 'Suppliers to shops and chains that work on email',
          today: 'Your staff emails each invoice from the Tally computer.',
          with: 'New invoices go by email with the PDF attached.',
        },
        {
          who: 'Businesses whose customers have no mobile number in Tally',
          today: 'Those customers get no WhatsApp message.',
          with: 'They still get invoices and reminders by email.',
        },
        {
          who: 'Owners who want a record of what was sent',
          today: 'You ask the person who sent it.',
          with: 'Your business email gets a copy, and the app marks each email Sent or Failed.',
        },
      ],
      stops: [
        'Emailing each invoice from the Tally computer',
        "Typing the customer's email address each time",
        'Attaching the PDF by hand',
      ],
    },
    walkthroughHeading: 'How to email an invoice',
    walkthrough: [
      {
        icon: 'Link2',
        title: 'Connect your mailbox once',
        body:
          'Open Settings, Email. For Gmail or Google Workspace, tap Connect with Google. With Zoho and others, enter your email and an app password. Takkada sends you a test email. Nothing goes to customers until a mailbox is connected.',
        screen: 'email-connect-mailbox',
      },
      {
        icon: 'BookOpen',
        title: "Check the customer's email",
        body:
          "Takkada uses the email on the customer's ledger in Tally. If there is none, add it on the customer's page in the app. It is saved in Tally too. Settings, Email shows how many of your customers have one.",
        screen: 'email-party-card',
      },
      {
        icon: 'Send',
        title: 'Email one paper yourself',
        body:
          "After you save a bill, tap Email invoice. For an old one, open the customer's page and tap the email button beside the bill, receipt or credit note. If the customer has no email, the app asks for it, saves it and sends.",
        screen: 'email-button-on-bill',
      },
      {
        icon: 'CalendarClock',
        title: 'Switch on automatic email',
        body:
          'Under Automatic sending, switch on invoices, receipts, credit notes or payment reminders. All 4 are off at the start, and they are separate from your WhatsApp switches. Reminders go on your reminder schedule.',
        screen: 'email-auto-switches',
      },
    ],
    comparison: {
      heading: 'Emailing customers with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Sending an invoice',
          takkada: 'Tap Email, or let it go automatically',
          others: 'Emailed from a computer with Tally',
        },
        {
          feature: 'Receipts and credit notes',
          takkada: 'Go automatically when they come in Tally',
          others: 'Emailed from that computer',
        },
        {
          feature: 'Payment reminders',
          takkada: 'Emailed on your reminder schedule',
          others: 'Reminder letters emailed from that computer',
        },
        {
          feature: 'When the Tally computer is off',
          takkada: 'You can still email a bill already in Takkada',
          others: 'You wait until it is on',
        },
      ],
      disclaimer:
        'Tally alone means TallyPrime without Takkada or any other add-on. TallyPrime can email a voucher once mail is set up on that computer.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Email dispatch is an add-on to Growth or Pro. Sharing a PDF yourself from the email app on your phone is free.',
    },
    faqs: [
      {
        q: 'Which mailboxes can I connect?',
        a:
          'You can connect Gmail, Google Workspace, Zoho and other mailboxes that give an app password. Outlook and Microsoft 365 mailboxes cannot be connected yet. Emails to customers stop if you disconnect the mailbox, and start again when you reconnect.',
      },
      {
        q: 'Whose address does the customer see?',
        a:
          'The customer sees your own email address, the one you connected. Copies and replies go to the business email in your seller details. Settings, Email shows both addresses and the emails sent most recently, each marked Sent or Failed.',
      },
      {
        q: 'Will emails go out without asking me?',
        a:
          'Automatic email is off until you switch it on, one kind at a time. Only a business admin can change the switches. With Only after e-invoice or e-way bill switched on, an automatic invoice waits until that document is made.',
      },
      {
        q: 'What can I email by hand?',
        a:
          'Invoices, orders, quotations, receipts, credit notes, payment reminders and statements. Under What your business sends, switch each kind on or off. When a kind is off, nobody in the business can email it by hand, but automatic emails still go.',
      },
      {
        q: 'Does the customer need WhatsApp to get the email?',
        a:
          'No. A customer with only an email address still gets the invoice and the payment reminder. If the customer has both, WhatsApp and email go separately, so the email goes even when the WhatsApp message fails.',
      },
      {
        q: 'What if a customer has more than one email in Tally?',
        a:
          "Takkada uses the first valid address on the customer's ledger. To use a different one, change it on the customer's page in the app. The new address is saved in Tally, so the next sync keeps it.",
      },
    ],
    relatedPosts: [
      {
        slug: 'auto-invoice-dispatch-tally',
        title: 'Auto Invoice Dispatch: Every Tally Invoice on WhatsApp, Automatically',
      },
      {
        slug: 'tally-whatsapp-invoice-dispatch',
        title: 'Auto-Dispatching Invoices on WhatsApp from Tally: What It Is and What It Changes',
      },
    ],
    relatedPages: [
      {
        slug: 'whatsapp-invoice-tally',
        label: 'WhatsApp invoices',
      },
      {
        slug: 'custom-invoice-template-tally',
        label: 'Invoice template',
      },
      {
        slug: 'payment-reminder-tally',
        label: 'Payment reminders',
      },
      {
        slug: 'share-ledger-statement-whatsapp',
        label: 'Ledger on WhatsApp',
      },
    ],
    priority: 0.7,
  },
  {
    slug: 'optional-voucher-tally-prime',
    searchPhrase: 'Optional voucher in Tally Prime',
    overline: 'TALLY DRAFTS',
    headline: 'Check and post optional vouchers from your phone.',
    subheadline:
      'Tally Drafts lists the optional vouchers in your Tally with party, amount and ledger lines. Approve one and the same voucher becomes regular in Tally.',
    answerPoints: [
      'See every optional voucher keyed in Tally, by type',
      'Check the party, amount and ledger lines on the phone',
      'Post it into the books in Tally with one tap',
      'Keep drafts out of outstanding, ledgers and reminders',
    ],
    // 53 words.
    answer:
      "An optional voucher in Tally Prime is one your accountant has typed but not posted to the books. Takkada's Tally Drafts lists them on the phone and computer with party, amount and ledger lines. Approve one and the same voucher becomes a regular entry in Tally; reject it and Tally is left untouched.",
    waContext: 'feature-optional-voucher-tally-prime',
    waMessage:
      'Hi, my accountant keeps optional vouchers in Tally for me to check. Can you show me how Takkada lists them on the phone and posts them?',
    seo: {
      title: 'Optional Voucher in Tally Prime: Check and Post From Phone',
      description:
        'See the optional vouchers keyed in Tally Prime on your phone, check the party, amount and ledgers, and post each one into the books with one tap.',
    },
    llms: {
      section: 'Features',
      title: 'Optional voucher in Tally Prime (Tally Drafts)',
      summary:
        'Tally Drafts, in the Pro plan: lists the optional (draft) vouchers keyed in Tally on the phone and computer, in Drafts, In progress, Posted and Rejected tabs filtered by voucher type, with party, amount, date, ledger lines and narration. Approve posts the same voucher as regular in Tally with no second copy; Reject is app-only and leaves Tally untouched. Follows team permissions and approvals. Drafts are kept out of outstanding, ledgers, reports and reminders. Item lines are not shown; post-dated drafts are not posted.',
    },
    footerLabel: 'Tally drafts',
    hero: { screen: 'tally-drafts' },
    author: 'founder',
    datePublished: '2026-11-05',
    updated: '2026-12-27',
    useCases: {
      heading: "Made for owners who sign off on vouchers",
      cases: [
        {
          who: "An owner who checks big entries before they count",
          today: "The accountant reads the voucher out on the phone and waits for a yes.",
          with: "You see the party, amount and ledger lines on the phone and post it with one tap.",
        },
        {
          who: "An accountant who parks doubtful entries as optional",
          today: "Optional vouchers wait in the Optional Vouchers report until someone is at the Tally computer.",
          with: "Every optional voucher shows on the phone by type, waiting for a decision.",
        },
        {
          who: "A business with several people keying vouchers",
          today: "Making a voucher regular needs a Tally login at the Tally computer.",
          with: "Who can post is set per voucher type, with approvals if you use them.",
        },
      ],
      stops: [
        "Reading vouchers out over the phone",
        "Opening each optional voucher again at the Tally computer to make it regular",
        "Chasing the owner for a yes",
      ],
    },
    walkthroughHeading: 'From a draft in Tally to an entry in the books',
    walkthrough: [
      {
        icon: 'ListChecks',
        title: 'Every draft, in one list',
        body:
          'Tally Drafts opens on four tabs: Drafts, In progress, Posted and Rejected. Pick a type, such as sales, quotations, purchases or receipts, or search by party name, voucher number, amount or ledger. You see this financial year first. Tap Show older for the rest.',
        screen: 'tally-drafts-search',
      },
      {
        icon: 'FileCheck2',
        title: 'Check it where you are',
        body:
          'Each draft shows the voucher type, party, amount, date, the debit and credit ledger lines and the narration. If the accountant changes it in Tally after you looked, the post stops and the new figures are shown.',
        screen: 'tally-drafts-detail',
      },
      {
        icon: 'CheckCheck',
        title: 'Post it, and Tally makes it regular',
        body:
          'Approve on the list posts it in one tap; Post to books on the detail asks first. The same voucher in Tally turns regular, with no second copy made, and nobody opens it again at the Tally computer. A posted draft cannot be undone from the app.',
        screen: 'tally-drafts-post',
      },
      {
        icon: 'ShieldCheck',
        title: 'Reject without touching Tally',
        body:
          'Reject only sets it aside in the app, with Undo offered, and Tally stays as it was. Posting follows your team permissions: a member sees only the voucher types they may view and posts only the ones they may create.',
        screen: 'tally-drafts-reject',
      },
    ],
    comparison: {
      heading: 'An optional voucher, in Tally alone and with Takkada',
      takkadaLabel: 'Tally with Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Seeing pending drafts',
          takkada: 'A list on the phone, by voucher type and status.',
          others: 'The Optional Vouchers report at the Tally computer, or a call from the accountant.',
        },
        {
          feature: 'Checking one',
          takkada: 'Party, amount, ledger lines and narration, on the phone.',
          others: 'Opened in Tally, or read out over the phone.',
        },
        {
          feature: 'Posting one',
          takkada: 'One tap. The same voucher turns regular in Tally, with no second copy.',
          others: 'Opened in Tally again, marked regular and saved.',
        },
        {
          feature: 'Who can post',
          takkada: 'Set per voucher type, with approvals if you use them.',
          others: 'Whoever has the Tally login.',
        },
        {
          feature: 'Rejecting one',
          takkada: 'Set aside in the app with Undo, and nothing changes in Tally.',
          others: 'Deleted in Tally, or left sitting in the Optional Vouchers report.',
        },
      ],
      disclaimer:
        'Optional vouchers are a Tally Prime feature. Takkada reads them and posts them. It does not edit a draft, and item lines are not shown.',
    },
    planPointer: {
      plan: 'Pro',
      note:
        'Tally Drafts is included in the Pro plan. Posting needs your Tally machine and its sync running.',
    },
    faqs: [
      {
        q: 'What is an optional voucher in Tally Prime?',
        a: "A voucher marked optional is saved in Tally but kept out of the books: it changes no ledger balance or stock until somebody makes it regular. Accountants use it for entries waiting on a check, a bill or the owner's word. Takkada calls these drafts.",
      },
      {
        q: 'How do I convert an optional voucher to regular?',
        a: 'In Tally you open the voucher, mark it regular and save it. From Takkada you tap Approve on the draft, or Post to books on its detail, and the same voucher turns regular in Tally. Nothing is entered twice, and the entry then counts in the books like any other.',
      },
      {
        q: 'Does rejecting a draft delete it from Tally?',
        a: 'No. Reject only moves it to the Rejected tab in Takkada, with Undo offered. The voucher stays optional in Tally. If the accountant edits it there later, it comes back to the Drafts tab so it can be checked again.',
      },
      {
        q: 'Who on my team can post drafts?',
        a: 'It follows the permissions you already set. A member sees drafts only for the voucher types they are allowed to view, and posting needs permission to create that type, plus an approver if approvals are switched on for it.',
      },
      {
        q: 'Do quotations show in Tally Drafts?',
        a: 'Yes. Quotations saved as optional vouchers in Tally show under Quotations. Tap one to open the quotation in Takkada, then tap Post order. It becomes a regular sales order in Tally.',
      },
      {
        q: 'Are there drafts it cannot post?',
        a: 'Yes. Post-dated drafts, and drafts of a voucher type Takkada has not been set up for, stay in Tally to be posted there. Item lines are not shown on the phone, so a stock draft points you to Tally for its items.',
      },
    ],
    relatedPosts: [],
    priority: 0.7,
  },
];
