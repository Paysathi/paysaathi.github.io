// Feature landing pages, second batch (plan Phase 4). Same contract and same
// engine as the first batch; this file exists only so neither module grows past
// the point where a page is hard to find. src/data/featurePages.js concatenates
// the two arrays and everything downstream (routes, sitemap, footer, llms.txt)
// reads the combined list.
//
// Read the header of src/data/featurePages.js before editing: the JSX-free
// constraint, the claims discipline and the reason relatedPosts carries a
// duplicated title all apply here unchanged.
//
// Batch order. The plan asked for the order to come from Search Console
// impressions on the Phase 3 pages. Those pages merged on 2026-08-08 and have
// not been crawled yet, so there is no impression data to order by. The order
// below comes from the two demand signals that do exist: the blog cluster
// already pulling entries for a topic, and how many prod companies actually run
// the underlying feature. Re-order the remainder once Search Console has a few
// weeks on the Phase 3 URLs.
//
// Prod company_feature_entitlements, active and unexpired, read 2026-08-08:
//   payment_reminders 87 · payment_links 87 · invoice_created_whatsapp 87
//   team_access_controls 84 · voucher_creation_mobile 79 · upi_collections 77
//   einvoice_ewaybill_mobile 77 · bank_statement_import 71 · reports_plus 56
//   auto_invoice_dispatch 47 · purchase_import 35 · sales_order_import 34
//   team_sales 18 · payment_collection 10 · billing_module 6 · field_visits 6
//   bulk_delivery_challan 4 · pending_order 3
// Two of those are low enough that these pages carry a capability claim and no
// adoption claim: bulk_delivery_challan (4) and pending_order (3). CLAUDE.md §3
// bans an adoption number for Pending Orders outright.
//
// Screenshot gap, carried deliberately. Four pages in this batch describe
// screens the published library has no safe capture of: bank statement import
// (bankbook.png shows a real customer's bank balances), stock and godown
// (inventory-supplier.png names a real supplier), credit and debit notes, and
// the handwritten order. Those pages follow the precedent /import-purchase-from-pdf
// set in Phase 3: lead with a real adjacent screen and write alt text that
// describes only what is actually in the frame. Worth a capture pass to swap in.

/** @type {import('./featurePages').FeaturePage[]} */
export const SECOND_BATCH = [
  {
    slug: 'outstanding-receivables-on-mobile',
    searchPhrase: 'Outstanding receivables on mobile',
    overline: 'RECEIVABLES',
    headline: 'Track outstanding customer payments from your phone.',
    subheadline:
      'Get a clear view of how much money your customers owe your business. Check pending payments, identify overdue amounts and follow up with customers to collect dues on time.',
    answerPoints: [
      'View total outstanding receivables',
      'See customers, bills and history in Collect',
      'Check how many days each customer takes to pay',
      'Follow up with customers for pending dues',
    ],
    answer:
      'Takkada puts your outstanding receivables on mobile, read straight from your Tally. Every party carries its own balance, its overdue invoices and the age of each one. You send a statement or a payment link from the same screen, and the receipt reconciles itself against the right invoice once the retailer pays.',
    waContext: 'feature-outstanding-receivables-on-mobile',
    waMessage:
      'Hi, I want to see my party-wise outstanding from Tally on my phone, with the ageing and the overdue invoices. Can you show me how Takkada does it?',
    seo: {
      title: 'Outstanding Receivables on Mobile, From Tally | Takkada',
      description:
        'Party-wise outstanding receivables on mobile, read live from Tally. Overdue invoices with their ageing, statements on WhatsApp, receipts that match themselves.',
    },
    llms: {
      section: 'Features',
      title: 'Outstanding receivables on mobile',
      summary:
        'Party-wise outstanding read live from Tally on a phone: balance per party, overdue invoices with the age of each, statement and payment link from the same screen, and receipts that reconcile against the invoice they settle.',
    },
    footerLabel: 'Outstanding receivables',
    hero: { screen: 'party-list' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How to check what customers owe',
    walkthrough: [
      {
        icon: 'Wallet',
        title: 'Open the customer\'s page',
        body:
          'The page shows what the customer has to pay and the open bills by age. Tap Invoices, Receipts or Credit notes to see only those entries. Overview shows the last sale, the last receipt and the average payment days.',
        screen: 'party-detail',
      },
      {
        icon: 'ListChecks',
        title: 'See customers, bills and history in Collect',
        body:
          'Customers shows what each one owes and how many days it is past due. Bills lists every open bill, with the oldest due first. History lists the reminders that were sent. You can send a reminder from the same screen.',
        screen: 'collect-customers',
      },
      {
        icon: 'Send',
        title: 'Send the unpaid bills on WhatsApp',
        body:
          'Open the customer\'s bills, tick the ones to send and tap Send from my WhatsApp. With the UPI payment collection add-on, the message has a link to pay.',
        image: '/assets/screenshots/whatsapp-dispatch-mockup.webp',
        alt: 'An invoice PDF and a pay-now link delivered to a customer on WhatsApp',
        width: 600,
        height: 1243,
      },
      {
        icon: 'CheckCheck',
        title: 'Get the receipt entered in Tally',
        body:
          'When a customer pays on the link, Takkada makes the receipt against that bill and sends it to Tally. For cash or a bank transfer, you record the receipt yourself.',
        screen: 'settlements',
      },
      {
        icon: 'BarChart3',
        title: 'Check how many days each customer takes to pay',
        body:
          'In Reports, open Collections and tap Payment behaviour. For each customer you see the days taken to pay, the money collected and the money overdue. The slowest customer comes first.',
        screen: 'payment-behaviour',
      },
    ],
    comparison: {
      heading: 'What you can do with the number once you can see it',
      othersLabel: 'Other Tally mobile apps',
      rows: [
        {
          feature: 'Where the outstanding comes from',
          takkada: 'Read live from your Tally, bill by bill',
          others: 'Also read from Tally, though often on a slower refresh',
        },
        {
          feature: 'Collecting against the invoice you are looking at',
          takkada: 'UPI link on the same screen at 0% MDR, no transaction cap, no monthly fee',
          others: 'Reminders, without a zero-MDR collection option',
        },
        {
          feature: 'Sending the party its own ledger',
          takkada: 'PDF on WhatsApp for any period, from the party screen',
          others: 'Usually available, though the period is often fixed',
        },
        {
          feature: 'What happens after the retailer pays',
          takkada: 'Receipt posts into Tally against the invoice it settles',
          others: 'Payment recorded, matching left to you',
        },
        {
          feature: 'How the licence is counted',
          takkada: 'Per business',
          others: 'Often per device, so every extra phone costs again',
        },
      ],
      disclaimer:
        'Checked on 8 August 2026 against the two Tally mobile apps distributors most often weigh against Takkada. Their products change, so check their current pages too.',
    },
    planPointer: {
      plan: 'Growth',
      note: 'Reading receivables and creating vouchers on mobile are both in the entry plan. UPI collection is an add-on on every plan.',
    },
    faqs: [
      {
        q: 'How do I see party-wise outstanding from Tally on my phone?',
        a: 'A connector on the machine running Tally syncs your books with the app, and the app shows each party with its closing balance and the invoices making it up. You open a retailer and see what he owes, which bills are overdue and how old each one is, without opening Tally or asking anyone in the office to read it out to you.',
      },
      {
        q: 'Does the outstanding update on its own, or do I refresh it?',
        a: 'It updates as your Tally changes. When a voucher is passed on the desktop, the sync picks it up and the party balance on the phone moves with it. You are reading the same book your accountant is working in, so there is no second version of the number to reconcile against the first.',
      },
      {
        q: 'Can I send a party its own statement from the app?',
        a: 'Yes. From the party screen you can send the ledger for a period, or a single invoice, as a PDF on WhatsApp. If payment collection is switched on, a pay-now link goes with it, so the retailer can settle straight from the message instead of promising to transfer later.',
      },
      {
        q: 'Will my salesman see every party I deal with?',
        a: 'Only if you let him. View and create rights are set per register and per person, and you can restrict which ledgers a user sees. A salesman can be given his own parties and nothing else, so he can work his route without your whole receivables book being open to him.',
      },
      {
        q: 'What if a receipt is not set against any bill?',
        a: 'Takkada takes it off the oldest bills when it shows the dues. Returns and advances are taken off in the same way. So the amount due matches the ledger balance, even when a receipt was entered On Account.',
      },
      {
        q: 'Can I hide the total dues from my staff?',
        a: 'Yes. In Settings, open Team and switch on Hide totals from team. Only you then see the total receivable and the total payable. Your staff still see the balance of each customer and can follow up.',
      },
      {
        q: 'Does this change anything inside my Tally?',
        a: 'Reading does not. Your Tally stays the system of record and nothing is rewritten to show you a balance. When you create a receipt or an invoice from the app, that voucher is written into Tally the way you would have entered it on the desktop, against the same party and the same bill.',
      },
    ],
    relatedPosts: [
      {
        slug: 'how-to-check-party-outstanding-tally-mobile',
        title: 'How to Check Party Outstanding in Tally on Mobile',
      },
      {
        slug: 'outstanding-receivables-report-tally',
        title: 'Outstanding Receivables Report for Distributors (Mobile)',
      },
      {
        slug: 'sundry-debtors-tally-mobile',
        title: 'Sundry Debtors in Tally: See Who Owes You on Mobile',
      },
      {
        slug: 'receivables-ageing-on-mobile-tally',
        title: 'Receivables Ageing on Mobile: Catch the 60/90-Day Parties',
      },
      {
        slug: 'partywise-outstanding-statement-tally',
        title:
          'Partywise Outstanding Statement in Tally: Format, WhatsApp Dispatch, Auto-Reminders',
      },
    ],
    priority: 0.9,
  },

  {
    slug: 'share-ledger-statement-whatsapp',
    // The phrase people actually type is the object, not the imperative, so the
    // page targets 'ledger statement on WhatsApp' and the h1 wraps it in a
    // sentence a distributor would say.
    searchPhrase: 'ledger statement on WhatsApp',
    overline: 'LEDGER SHARE',
    headline: 'Share customer ledgers directly on WhatsApp.',
    subheadline:
      'Send customers their ledger statements on WhatsApp without downloading and sharing files manually. Help them check outstanding balances, payments and transaction details easily.',
    answerPoints: [
      'Share customer ledger statements on WhatsApp',
      'Show outstanding balances and payment details',
      'Send the ledger whenever it changes',
      'Show items and notes under each entry',
    ],
    answer:
      'Takkada lets you share a ledger statement on WhatsApp for any party and any period, generated from your Tally. Pick the party and the dates, choose the full account or only the bills awaiting payment, and share the PDF from your phone. To send a link to pay, send the customer\'s bills, with the UPI payment collection add-on.',
    waContext: 'feature-share-ledger-statement-whatsapp',
    waMessage:
      'Hi, I want to send party ledger statements from my Tally on WhatsApp for any date range. Can you show me how Takkada does it?',
    seo: {
      title: 'Share a Ledger Statement on WhatsApp | Takkada',
      description:
        'Send a party ledger statement on WhatsApp for any period, made from your Tally. Share the PDF yourself, or let it go whenever the ledger changes.',
    },
    llms: {
      section: 'Features',
      title: 'Share ledger statement on WhatsApp',
      summary:
        'Send any party a ledger statement for any date range as a PDF on WhatsApp, generated from Tally. With the Own WhatsApp number add-on it can go by itself whenever the ledger changes. A UPI link to pay goes when the customer\'s bills are sent, with the UPI payment collection add-on.',
    },
    footerLabel: 'Ledger on WhatsApp',
    hero: { screen: 'statement-settings' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How to send a ledger on WhatsApp',
    walkthrough: [
      {
        icon: 'BookOpen',
        title: 'Open the customer\'s ledger',
        body:
          'You see the invoices, receipts and notes of that customer with their dates, from the synced copy of your Tally.',
        screen: 'party-detail',
      },
      {
        icon: 'ListChecks',
        title: 'Pick the dates and details',
        body:
          'On the customer\'s page, choose any dates, including earlier years. In Settings, open Statements and choose Ledger Account or Pending Bills. Switch on Include details to print item lines and narration under each entry.',
        screen: 'statement-settings',
      },
      {
        icon: 'Share2',
        title: 'Share the PDF on WhatsApp',
        body:
          'Tap Share Statement, then Share PDF, and choose WhatsApp. The PDF has your business name on it. Sending it by hand is free on Growth and Pro.',
        image: '/assets/screenshots/whatsapp-dispatch-mockup.webp',
        alt: 'Invoice PDF and payment link delivered to a retailer on WhatsApp',
        width: 600,
        height: 1243,
      },
      {
        icon: 'Link2',
        title: 'Send the bills with a link to pay',
        body:
          'With the UPI payment collection add-on, open the customer\'s bills, tick them and tap Send from my WhatsApp. The message has a UPI link for those bills, at 0% MDR.',
        copyOnly: true,
      },
      {
        icon: 'CalendarClock',
        title: 'Send it whenever the ledger changes',
        body:
          'In Collect settings, switch on Send ledger when it changes and pick every day, week, 2 weeks or month. Customers whose ledger changed get the statement, even with nothing due. This needs the Own WhatsApp number add-on.',
        screen: 'ledger-on-change',
      },
    ],
    comparison: {
      heading: 'Sending a ledger from the phone',
      othersLabel: 'Other Tally mobile apps',
      rows: [
        {
          feature: 'Period you can send',
          takkada: 'Any date range, including closed years',
          others: 'Often the current period only',
        },
        {
          feature: 'Where the PDF is generated',
          takkada: 'From your Tally ledger, on demand',
          others: 'Also from Tally, though sometimes from a cached copy',
        },
        {
          feature: 'Collecting after the statement',
          takkada: 'Send the open bills with a UPI link at 0% MDR, with the UPI payment collection add-on',
          others: 'Statement only, collection arranged separately',
        },
        {
          feature: 'Letting the buyer pick which bills to clear',
          takkada: 'He selects the invoices and the receipt splits across them',
          others: 'A single lump payment you match by hand',
        },
        {
          feature: 'Sending from your own WhatsApp Business number',
          takkada: 'Available as a paid add-on',
          others: 'Usually a shared sender',
        },
      ],
      disclaimer:
        'Checked on 8 August 2026 against the two Tally mobile apps distributors most often weigh against Takkada. Their products change, so check their current pages too.',
    },
    planPointer: {
      plan: 'Growth',
      note: 'Ledger and invoice share is in the entry plan. Payment collection is an add-on available on every plan.',
    },
    faqs: [
      {
        q: 'How do I send a ledger statement from Tally on WhatsApp?',
        a: 'Open the party in the app, choose the period you want, and send. The statement is generated from your Tally ledger as a PDF and goes out on WhatsApp to the number saved against that party. You do not need to be at the office or have anyone export it for you, so a balance question raised in the market gets answered in the market.',
      },
      {
        q: 'Can I send a statement for a period that is already closed?',
        a: 'Yes. You pick the date range, including windows from earlier financial years, as long as that data is in the Tally company you are connected to. This is the version distributors use most, because the entry a retailer disputes is usually an old one rather than something from this month.',
      },
      {
        q: 'Can the retailer pay from the statement I send?',
        a: 'Not from the PDF you share. With the UPI payment collection add-on, open the customer\'s bills, tick them and tap Send from my WhatsApp. That message has a UPI link for those bills, at 0% MDR. The receipt then goes into your Tally against the bills it clears.',
      },
      {
        q: 'Can I send the statement as a link?',
        a: 'Yes, with the MIS Insights add-on. Open the customer\'s bills and tap Share statement link. The page shows your logo, your bank details and a UPI QR, and the customer can download the statement. We share the price of this add-on on the demo call.',
      },
      {
        q: 'Does the statement go from my own WhatsApp number?',
        a: 'Shared by hand, it goes from the WhatsApp on your phone, free. Sent automatically, it goes from your own WhatsApp Business number, a paid add-on. Distributors ask for it because a message from a number the retailer already has saved gets opened, and an unknown sender often does not.',
      },
      {
        q: 'Does sending a statement change anything in my Tally?',
        a: 'No. Generating and sending a ledger is a read. Nothing is written back, no voucher is created and no balance is touched. The only entries the app writes into your Tally are the ones you deliberately create, such as a receipt when the retailer pays or an invoice when you raise one.',
      },
    ],
    relatedPosts: [
      {
        slug: 'how-to-share-ledger-statement-whatsapp-tally',
        title: 'How to Share a Ledger Statement on WhatsApp From Tally',
      },
      {
        slug: 'online-balance-confirmation-ledger',
        title: 'Ledger Balance Confirmation Online: Do It Quarterly, Not at Year End',
      },
      {
        slug: 'ledger-reconciliation-tally-distributor',
        title: "Ledger Reconciliation in Tally: Match Your Books to the Party's",
      },
      {
        slug: 'let-buyers-choose-invoices-to-pay',
        title: 'Let Buyers Choose Which Invoices to Pay: The Bill by Bill Payment Link',
      },
    ],
    priority: 0.9,
  },

  {
    slug: 'debtor-ageing-report-on-phone',
    searchPhrase: 'Debtor ageing report on phone',
    overline: 'AGEING',
    headline: 'Know how long your customer payments have been overdue.',
    subheadline:
      'Understand how long your money has been stuck with customers. View outstanding amounts based on how many days they have been pending and prioritise follow-ups accordingly.',
    answerPoints: [
      'View customer-wise ageing of outstanding payments',
      'Count age from bill date or due date',
      'Identify long-overdue payments',
      'Remind a whole age group together',
    ],
    answer:
      'Takkada gives you a debtor ageing report on phone, built from your Tally bill by bill. Every party falls into a slab by how old its overdue invoices are, so the ninety-day retailer stops hiding behind the thirty-day one. You can call, send the ledger or attach a payment link from the same list.',
    waContext: 'feature-debtor-ageing-report-on-phone',
    waMessage:
      'Hi, I want a debtor ageing report from my Tally on my phone, with the slabs and the party-wise overdue. Can you show me how Takkada does it?',
    seo: {
      title: 'Debtor Ageing Report on Phone, From Tally | Takkada',
      description:
        'Read a bill-by-bill debtor ageing report on phone, built from Tally. Slabs by age, party-wise overdue, and a ledger or payment link sent from the same list.',
    },
    llms: {
      section: 'Features',
      title: 'Debtor ageing report on phone',
      summary:
        'Bill-by-bill receivables ageing built from Tally and read on a phone: parties grouped into age slabs, the overdue invoices behind each one, and the ledger or a payment link sent from the same screen.',
    },
    footerLabel: 'Debtor ageing',
    hero: { screen: 'receivables-report' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How the ageing report works',
    walkthrough: [
      {
        icon: 'Clock',
        title: 'Choose how the age is counted',
        body:
          'In Reports, open Collections. Dues are grouped as 0-30, 30-60, 60-90 and 90+ days. Tap Ageing periods to change the days, or to count from the bill date instead of the due date.',
        screen: 'collections-outstanding',
      },
      {
        icon: 'ListChecks',
        title: 'See the bills of each customer',
        body:
          'Tap a customer to see each open bill and how old it is. A part-paid bill is counted on the amount still unpaid.',
        screen: 'receivables-report',
      },
      {
        icon: 'Send',
        title: 'Send the bills to the customer',
        body:
          'Tick the bills and tap Share PDF or Send from my WhatsApp. With the UPI payment collection add-on, the message has a link to pay.',
        image: '/assets/screenshots/whatsapp-dispatch-mockup.webp',
        alt: 'An invoice PDF and a pay-now link delivered to a customer on WhatsApp',
        width: 600,
        height: 1243,
      },
      {
        icon: 'Send',
        title: 'Remind a whole age group',
        body:
          'In Collect, open Remind many and tap an age, such as 60-90. Tick the customers and tap WhatsApp. Each customer gets 1 message for only those bills. This needs the Own WhatsApp number add-on.',
        screen: 'remind-age-group',
      },
      {
        icon: 'BarChart3',
        title: 'Check who takes longest to pay',
        body:
          'In Collections, tap Payment behaviour. The customer who takes the most days is on top, with the money collected and the money overdue.',
        screen: 'payment-behaviour',
      },
    ],
    comparison: {
      heading: 'What separates an ageing report you can act on',
      othersLabel: 'Other Tally mobile apps',
      rows: [
        {
          feature: 'How the ageing is computed',
          takkada: 'Bill by bill, against each open invoice',
          others: 'Sometimes on the party closing balance alone',
        },
        {
          feature: 'Choosing your own slabs',
          takkada: 'Boundaries you set, carried through the report and the export',
          others: 'Usually fixed buckets',
        },
        {
          feature: 'Collecting from inside the report',
          takkada: 'Payment link at 0% MDR, no transaction cap, no monthly fee',
          others: 'Read-only, collection arranged elsewhere',
        },
        {
          feature: 'Chasing the routine cases automatically',
          takkada: 'Scheduled reminders before and after due date, capped per party',
          others: 'Manual sends, or a single blanket reminder',
        },
        {
          feature: 'Taking it to your CA',
          takkada: 'Excel export that keeps the party detail under each slab',
          others: 'Often a totals-only export',
        },
      ],
      disclaimer:
        'Checked on 8 August 2026 against the two Tally mobile apps distributors most often weigh against Takkada. Their products change, so check their current pages too.',
    },
    planPointer: {
      plan: 'Growth',
      note: 'Receivables and the 20+ reports are in the entry plan. Payment collection is an add-on on every plan.',
    },
    faqs: [
      {
        q: 'What is a debtor ageing report, and why does the slab matter?',
        a: 'It groups what your retailers owe by how long it has been outstanding, so money that is thirty days late is separated from money that is ninety days late. The slab matters because recovery odds fall as a bill ages. Working the oldest slab first is what stops a slow-paying party quietly turning into a written-off one.',
      },
      {
        q: 'Is the ageing worked out on the balance or on each bill?',
        a: 'On each bill. A party that has paid part of an old invoice keeps ageing on the amount still open against it, rather than dropping out of the report because his overall balance looks healthy. This is the difference between an ageing report that finds your real problems and one that flatters them.',
      },
      {
        q: 'Can I set my own ageing slabs?',
        a: 'Yes. You set the boundaries that match your credit terms rather than accepting fixed buckets, and the report and the Excel export both carry them. A distributor on sixty-day terms and one on thirty-day terms are asking different questions of the same data, so the same slabs would mislead one of them.',
      },
      {
        q: 'Is age counted from the bill date or the due date?',
        a: 'You choose. With Due date, bills still in their credit period are shown as Not due. Bill date counts every bill from the day it was made. The choice stays on your phone, and exports follow it. Remind many always counts from the due date.',
      },
      {
        q: 'Can I find old bills a customer has skipped?',
        a: 'Yes. In Bills Receivable, tap Older bills unpaid. You see customers who paid a newer bill in full but left an older one open. The bill they paid is named beside it.',
      },
      {
        q: 'Can I give this report to my accountant or CA?',
        a: 'Yes. The report exports to Excel with the party detail sitting under each slab rather than the totals alone, so whoever receives it can see which retailers make up a bucket. That detail is usually the first thing a CA asks for after seeing an ageing summary.',
      },
      {
        q: 'Do I have to chase every party on the list myself?',
        a: 'No. Scheduled reminders handle the routine cases before and after the due date, with a cap on how often any one party is messaged. That leaves your own calls for the parties where a conversation is actually needed, which is usually the oldest slab rather than the whole book.',
      },
    ],
    relatedPosts: [
      {
        slug: 'aging-report-tally',
        title: 'Aging Report in Tally: How Distributors Read It and Act On It',
      },
      {
        slug: 'days-sales-outstanding-distributor-india',
        title: 'Days Sales Outstanding for Indian Distributors: What It Is and How to Cut It',
      },
      {
        slug: 'clean-up-old-receivables-tally',
        title: 'How to Clean Up Old Receivables Sitting in Your Tally',
      },
      {
        slug: 'creditors-vs-debtors-tally',
        title: "Creditors vs Debtors in Tally: A Distributor's Cheat Sheet",
      },
    ],
    priority: 0.9,
  },

  {
    slug: 'tally-on-mobile-without-remote-access',
    searchPhrase: 'Tally on mobile without remote access',
    overline: 'NO REMOTE DESKTOP',
    headline: 'Access your Tally data without remote desktop access.',
    subheadline:
      'View your business information on your phone without having to connect to your office computer through remote access software. Get the information you need wherever you are.',
    answerPoints: [
      'Access Tally data directly from your mobile',
      'Read your books without TeamViewer or AnyDesk',
      'Check dues and stock away from the office',
      'Save a sales bill with no internet',
    ],
    answer:
      'You can run Tally on mobile without remote access by syncing your books to an app built for a phone. Takkada reads your Tally through a connector on the same machine, so there is no desktop to log into, no screen to pinch at, and no need for the office computer to stay switched on for you.',
    waContext: 'feature-tally-on-mobile-without-remote-access',
    waMessage:
      'Hi, I am using TeamViewer or remote desktop to see my Tally from outside the office and it is painful. Can you show me how Takkada works instead?',
    seo: {
      title: 'Tally on Mobile Without Remote Access | Takkada',
      description:
        'Read and work your Tally books on a phone without TeamViewer, AnyDesk or remote desktop. A mobile app synced from your own Tally, with no screen to pinch at.',
    },
    llms: {
      section: 'Features',
      title: 'Tally on mobile without remote access',
      summary:
        'An alternative to TeamViewer, AnyDesk and remote desktop for reading Tally from outside the office: a connector syncs the books to a phone app built for a phone, so no desktop session is involved. A new sales bill saved with no internet is kept on the phone and sent later; orders and receipts need internet.',
    },
    footerLabel: 'Without remote access',
    hero: { screen: 'total-fy' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'What replaces the remote desktop session',
    walkthrough: [
      {
        icon: 'LayoutGrid',
        title: 'Open the app on your phone',
        body:
          'Home shows what you have to collect and pay, and buttons for your registers. Parties, Collect and Reports are at the bottom. You do not need to zoom in.',
        screen: 'home',
      },
      {
        icon: 'Wallet',
        title: 'Find a party and check the dues',
        body:
          'Search by name or number and open the party. You see the balance, bills by age, last sale and last receipt. Tap a bill to open it.',
        screen: 'party-list',
      },
      {
        icon: 'Clock',
        title: 'Save a bill with no internet',
        body:
          'A new sales bill saved with no internet stays on the phone. It is sent by itself when internet is back and Takkada is open, and the bill number is given then. Orders, receipts and other entries still need internet.',
        screen: 'invoice-summary',
      },
      {
        icon: 'ShieldCheck',
        title: 'Give each person their own login',
        body:
          'Set None, View, Create, Create & edit or Full (incl. delete) for each register. You also choose the parties and stock groups each person can see. Every login after the first is an extra user.',
        screen: 'member-permissions-registers',
      },
      {
        icon: 'Send',
        title: 'Make a bill and send it',
        body:
          'Make the sales invoice on the phone and send its PDF on WhatsApp. You can send a statement from the party page too. A UPI pay link on the bill needs the UPI payment collection add-on.',
        image: '/assets/screenshots/whatsapp-dispatch-mockup.webp',
        alt: 'An invoice PDF and a pay-now link delivered to a customer on WhatsApp',
        width: 600,
        height: 1243,
      },
    ],
    comparison: {
      heading: 'A remote desktop session against a mobile app',
      othersLabel: 'Remote desktop and screen-sharing tools',
      rows: [
        {
          feature: 'What you are looking at',
          takkada: 'Screens designed for a phone',
          others: 'A desktop screen shrunk onto a phone',
        },
        {
          feature: 'The office machine',
          takkada: 'Syncs when it is on, and the app keeps working when it is not',
          others: 'Must stay powered on and connected for you to see anything',
        },
        {
          feature: 'Behaviour on a weak mobile signal',
          takkada: 'Shows figures opened in the last 3 days, and keeps a new sales bill until internet is back',
          others: 'Sessions lag or drop',
        },
        {
          feature: 'What a second person gets access to',
          takkada: 'An account limited to the registers, ledgers and stock groups you allow',
          others: 'The whole machine, and everything on it',
        },
        {
          feature: 'Doing the work rather than viewing it',
          takkada: 'Invoice, receipt, statement and UPI collection from the phone',
          others: 'Whatever you can drive through the remote screen',
        },
      ],
      disclaimer:
        'Compared against the remote desktop and screen-sharing tools distributors most often use to reach Tally from outside the office, as of 8 August 2026.',
    },
    planPointer: {
      plan: 'Growth',
      note: 'Reading the books and creating vouchers from the phone are both in the entry plan.',
    },
    faqs: [
      {
        q: 'Can I see Tally on my phone without TeamViewer or AnyDesk?',
        a: 'Yes. Instead of driving the desktop screen remotely, a connector on the machine running Tally syncs your books with a mobile app. You get party balances, outstanding, registers and reports laid out for a phone. There is no session to establish, nothing to zoom into, and no remote-control software sitting on your office machine.',
      },
      {
        q: 'Does my office computer have to stay switched on?',
        a: 'It has to be on for the sync to pick up new vouchers, the same as it would be during your working day. It does not need to stay on for you to read your books. Once your data has synced you can open the app on a Sunday with the office shut and still see where every party stands.',
      },
      {
        q: 'Is this safer than giving someone remote access?',
        a: 'It is a narrower grant. A remote tool hands over the whole machine to whoever has the credentials, including files that have nothing to do with Tally. Here each person gets their own account, with view and create rights set per register, and you decide which ledgers and stock groups they can see at all.',
      },
      {
        q: 'Does it work where the mobile signal is weak?',
        a: 'Yes, in part. Reports, parties and registers you opened in the last 3 days still show, with the time they were read. Visit check-in and check-out are saved on the phone and upload when signal returns. A new sales bill is kept and sent later. Orders and receipts need internet.',
      },
      {
        q: 'What happens to a bill I save with no internet?',
        a: 'It waits in Tally Sync under Not sent yet, and is sent by itself when internet is back and Takkada is open. WhatsApp, email, e-invoice and print are not done for that bill, so open it to do them. A bill made from a sales order is not kept this way.',
      },
      {
        q: 'Does my Tally data leave my machine?',
        a: 'Your Tally stays on your computer and stays the system of record. Takkada keeps a synced copy of the company you point it at, so your phone works even when the computer is off. It writes into your books only what you or your team ask for: vouchers, parties, items, credit limits, price level rates, and entries you edit, cancel or delete.',
      },
    ],
    relatedPosts: [
      {
        slug: 'tally-remote-access-vs-mobile-app',
        title: 'Tally Remote Access vs a Mobile App for Distributors',
      },
      {
        slug: 'tally-cloud',
        title: 'Tally Cloud: What It Actually Means for Indian Distributors in 2027',
      },
      {
        slug: 'is-it-safe-to-connect-app-to-tally',
        title: 'Is It Safe to Connect a Third-Party App to Tally?',
      },
      {
        slug: 'tally-data-on-your-own-server',
        title: 'Can My Tally Data Stay on My Own Server?',
      },
    ],
    priority: 0.9,
  },

  {
    slug: 'bank-statement-import-tally',
    searchPhrase: 'Bank statement import',
    overline: 'RECONCILIATION',
    headline: 'Import your bank statement and post it to Tally.',
    subheadline:
      'Upload the PDF, Excel or CSV file your bank gives you. Takkada suggests the party for each line, and you post receipts, payments and contra entries after checking them.',
    answerPoints: [
      'Upload a PDF, Excel or CSV statement',
      'Remove lines that are already in Tally',
      'Set one party for many lines together',
      'Fill the oldest bills first in one tap',
      'Split a loan EMI into principal and interest',
    ],
    answer:
      "Bank statement import in Takkada turns each line of your statement into a receipt, payment or contra entry in Tally. Upload the PDF, Excel or CSV file from your bank. Takkada suggests the party from the bank's text and your earlier imports. You confirm the lines and bills, and then post them.",
    waContext: 'feature-bank-statement-import-tally',
    waMessage:
      'Hi, I want to import my bank statement and post the entries into Tally against the right parties and bills. Can you show me how Takkada does it?',
    seo: {
      title: 'Bank Statement Import Into Tally | Takkada',
      description:
        'Bank statement import from PDF, Excel or CSV into Tally. Remove lines already entered, check the party and bills, and post receipts, payments and contra.',
    },
    llms: {
      section: 'Features',
      title: 'Bank statement import',
      summary:
        'Upload a bank statement as PDF, CSV, XLS or XLSX, up to 10 MB, including password-protected files. Each line becomes a receipt, payment or contra entry with a suggested party. Lines already in Tally with the same date and amount can be removed together. Bills are picked by hand or filled oldest first, for customers and suppliers. Many lines can be confirmed, set to one party or posted together. On a computer (web login in Pro, or the Desktop Entry add-on) there is a table with search, filters and grouping of similar lines. Nothing is posted until a person approves it.',
    },
    footerLabel: 'Bank statement import',
    hero: { screen: 'bank-statement-resolve' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How to import a bank statement',
    walkthrough: [
      {
        icon: 'FileCheck2',
        title: 'Upload the statement',
        body:
          'Open your bank account in Takkada and tap Import statement. Choose a PDF, CSV, XLS or XLSX file up to 10 MB. If the file has a password, type it once to open it. Check the lines and the bank ledger, then tap Resolve lines.',
        screen: 'bank-statement-review',
      },
      {
        icon: 'CheckCheck',
        title: 'Remove lines already in Tally',
        body:
          'Takkada shows how many lines are already in Tally for this bank, with the same date and amount. Tap Remove them and they are not posted. You can put back any line you want to post.',
        copyOnly: true,
      },
      {
        icon: 'ListChecks',
        title: 'Check the party and bills',
        body:
          'Tap Confirm if the suggested ledger is right, or Change ledger to pick another. If Takkada is only guessing, the line says Looks like, with the reason. Then tap Allocate to bills and tick the bills this money clears, or tap Fill oldest first.',
        screen: 'bank-statement-resolve',
      },
      {
        icon: 'LayoutGrid',
        title: 'Post many lines together',
        body:
          'Tap Select and tick the lines. Confirm them, set one party for all, or post them together. On a computer you also get a table with search and filters, and Group similar puts all lines from one payer in one row. You need the web login in Pro, or the Desktop Entry add-on.',
        copyOnly: true,
      },
    ],
    comparison: {
      heading: 'A bank statement typed by hand and imported',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Typing by hand',
      rows: [
        {
          feature: 'Entering each line',
          takkada: 'Read from the PDF, Excel or CSV',
          others: 'Typed as a receipt, payment or contra',
        },
        {
          feature: 'Finding who paid',
          takkada: 'Party suggested, with the reason',
          others: "Your staff reads the bank's text",
        },
        {
          feature: 'Lines already entered',
          takkada: 'Shown together, removed in one tap',
          others: 'Checked one by one in the bank ledger',
        },
        {
          feature: 'One payment for several bills',
          takkada: 'Tick the bills or tap Fill oldest first',
          others: 'Bill amounts typed one by one',
        },
        {
          feature: 'Many payments from one party',
          takkada: 'Party set once for all the lines',
          others: 'Party picked on each voucher',
        },
      ],
      disclaimer: 'Typing by hand means entering each line in TallyPrime without an import.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Bank statement import is unlimited on Growth and Pro. The computer table needs the web login in Pro, or the Desktop Entry add-on.',
    },
    faqs: [
      {
        q: 'Which statement files can I upload?',
        a:
          'You can upload a PDF, CSV, XLS or XLSX file up to 10 MB. The app does not take a photo of a statement. If the file has a password, type the one your bank uses. It opens the file once and is not saved. A PDF can take up to a minute to read.',
      },
      {
        q: 'Will an entry be posted twice?',
        a:
          'If you import the same statement again, those lines are held back unless you tap Post anyway. When a line has the same date and amount as an entry in Tally, Takkada shows it as already in Tally and you can remove it. Check these lines before you post.',
      },
      {
        q: 'How does Takkada know which customer paid?',
        a:
          "It uses the party you picked earlier for the same payer, the account number, or a name in the bank's text. If the amount fits an open bill, that helps too. When it is not sure, the line says Looks like, and nothing is filled until you tap Use.",
      },
      {
        q: 'What if one payment covers several bills?',
        a:
          "Tap Allocate to bills and tick the ones it clears, or tap Fill oldest first. This works for payments to suppliers too. Any amount you don't set against a bill stays On Account in Tally. If the amount fits the open bills of the party, Takkada suggests those bills.",
      },
      {
        q: 'Can I split a loan EMI?',
        a:
          'Yes. Tap Split EMI on that line and enter the principal and the interest. Pick your interest ledger and the two amounts are posted separately. The two together must equal the amount on the statement.',
      },
      {
        q: 'What if the party is not in Tally yet?',
        a:
          "You can create the party or an expense ledger from the line itself, with the name filled from the bank's text. If you don't know who paid, leave the line. Post the others now, and the rest stay saved for later.",
      },
      {
        q: 'Can my staff import a statement?',
        a:
          "Yes, if their receipts, payments and contra entries don't need approval. If those entries go to you for approval first, Takkada tells them so on the upload screen, and you or another approver has to import the statement.",
      },
    ],
    relatedPosts: [
      {
        slug: 'how-to-reconcile-bank-statement-tally-mobile',
        title: 'How to Reconcile a Bank Statement With Tally on Mobile',
      },
      {
        slug: 'bank-statement-import-tally-distributors',
        title: 'Importing a Bank Statement into Tally for Distributors',
      },
      {
        slug: 'how-to-split-upi-payment-across-tally-invoices',
        title: 'How to Split One UPI Payment Across Multiple Tally Invoices',
      },
      {
        slug: 'which-invoice-did-customer-pay-upi',
        title: 'UPI Payment Against Which Invoice? How to Identify a Credit With No Reference',
      },
    ],
    relatedPages: [
      {
        slug: 'import-purchase-from-pdf',
        label: 'Import purchase from PDF',
      },
      {
        slug: 'payment-collection-tally',
        label: 'Payment collection',
      },
      {
        slug: 'outstanding-receivables-on-mobile',
        label: 'Outstanding receivables',
      },
    ],
    priority: 0.9,
  },

  {
    slug: 'godown-wise-stock-on-mobile',
    searchPhrase: 'Godown wise stock on mobile',
    overline: 'STOCK AND GODOWNS',
    headline: 'Check stock across all your godowns from your phone.',
    subheadline:
      'Open a godown to see each item, its quantity and value. While making a bill, pick a godown and each item shows its stock there.',
    answerPoints: [
      'Open a godown to see its items and value',
      'See the batches of an item in each godown',
      'Move stock with a Stock Journal',
      'Pick the godown while making a bill',
      'Tick the godowns a staff member can see',
    ],
    answer:
      'Godown wise stock on mobile shows what is lying in each godown in your Tally. Pick a date and Takkada lists every godown with its items and value. You can move stock with a Stock Journal and pick the godown on a bill. For stock reports, stock journals and challans, staff can be limited to the godowns you tick.',
    waContext: 'feature-godown-wise-stock-on-mobile',
    waMessage:
      'Hi, I keep stock in more than one godown in Tally. Please show me how to check it, move it and limit my staff to their own godown.',
    seo: {
      title: 'Godown Wise Stock on Mobile, From Tally | Takkada',
      description:
        'See godown wise stock on mobile from Tally. Items, value and batches in each godown, transfers sent to Tally, and staff limited to the godowns you tick.',
    },
    llms: {
      section: 'Features',
      title: 'Godown wise stock on mobile',
      summary:
        'Stock in each Tally godown on a phone, for any date, by item, stock group or category, with batches and an Excel download. The item page shows current stock, stock on sales orders, incoming stock and stock free to sell. Transfers are made as a Stock Journal and sent to Tally. One godown can be picked for a whole bill and changed on any line. A member can be limited to ticked godowns for godown reports, stock journals and delivery challans.',
    },
    footerLabel: 'Godown wise stock',
    hero: { screen: 'godown-list' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How to check, move and bill stock by godown',
    walkthrough: [
      {
        icon: 'PackageCheck',
        title: 'See what is in each godown',
        body:
          'Open Reports and tap Godown stock. Pick the date and open a godown to see its stock by item, group or category. Export to Excel gives all godowns in one file, with a sheet for batches.',
        screen: 'godown-items',
      },
      {
        icon: 'BarChart3',
        title: 'See how much of an item is free',
        body:
          'The item page shows Current stock, On sales orders, Incoming and Free to sell. Free to sell is current stock, less sales orders, plus open purchase orders. In the Godown tab, you see the quantity and batches in each godown.',
        screen: 'item-stock-free-to-sell',
      },
      {
        icon: 'Truck',
        title: 'Move stock between godowns',
        body:
          'Make a Stock Journal with the item going out of one godown and into the other. It goes to Tally. If the goods need an e-way bill, tap Generate E-Way Bill on the saved journal. Stock ledger on the item page lists every movement, for all godowns or one.',
        screen: 'stock-ledger',
      },
      {
        icon: 'FileCheck2',
        title: 'Bill from the right godown',
        body:
          'Turn on Godown on stock vouchers in Settings, Invoices. Pick one godown for the bill, and each item shows its stock there. You can change the godown on any line. To stop staff from booking more than you have, turn on Don’t allow booking beyond available stock.',
        screen: 'item-stock-by-godown',
      },
      {
        icon: 'Lock',
        title: 'Limit staff to their godowns',
        body:
          'In Member Permissions, tap Customise and turn on Restrict this member to selected godowns. Tick the godowns. Godown stock reports, stock journals and delivery challans then show only those. A godown you add later stays hidden until you tick it.',
        screen: 'member-permissions-godowns',
      },
    ],
    comparison: {
      heading: 'Godown stock with Tally alone and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Seeing stock in a godown',
          takkada: 'On your phone, for any date',
          others: 'Godown reports in Tally',
        },
        {
          feature: 'Stock you can still sell',
          takkada: 'Free to sell, shown on the item page',
          others: 'Worked out from stock and pending orders',
        },
        {
          feature: 'Moving stock',
          takkada: 'Stock Journal made on your phone',
          others: 'Stock Journal entered at the Tally computer',
        },
        {
          feature: 'Godown on a bill',
          takkada: 'One godown for the whole bill, or a different one on any line',
          others: 'Chosen for each item in the voucher',
        },
        {
          feature: 'Adding a godown',
          takkada: 'Settings, Business details, Godowns, Add',
          others: 'Created at the Tally computer',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Godown stock, stock journals and challans work on Growth. Each login you give a staff member is an extra user.',
    },
    faqs: [
      {
        q: 'Can I see godown stock for an older date?',
        a:
          'Yes. Tap the date on the Godown stock page and pick another one. Quantities are for that date. The value is worked out at today’s rate for the item, so it can differ from the value in your books on that date.',
      },
      {
        q: 'Why do my godowns not add up to the total stock?',
        a:
          'Some stock may not be in any godown, or the godowns may hold more than the item’s stock. The Godown stock page shows the difference below the list and how many items it affects. If more stock left a godown than came in, its quantity shows as negative.',
      },
      {
        q: 'Can I stop a branch person from seeing stock at other godowns?',
        a:
          'Yes, in godown stock reports, stock journals and delivery challans. In Member Permissions, turn on Restrict this member to selected godowns and tick the ones they work in. Stock groups and parties are separate limits on the same page.',
      },
      {
        q: 'Can I hide the cost of stock from staff?',
        a:
          'Yes. A member sees stock value and cost only if you turn on See profit and cost for them in Member Permissions. Without it, they see only the quantity on stock screens and reports.',
      },
      {
        q: 'Can I bill in one unit and keep stock in another?',
        a:
          'Yes. On the item, type the conversion, such as 1 Box = 12 Pcs, and bill in either unit. To bill 10 bags at a rate per quintal, turn on Rate per another unit in Settings, Invoices. New units can be added in Settings, Business details.',
      },
      {
        q: 'Can I add photos to items?',
        a:
          'Yes. The business admin turns on Item photos in Settings, Business details. You then add photos on the item page, and they show in the item list. If you have the order link add-on, customers see them there too.',
      },
      {
        q: 'Can I raise an e-way bill for goods moving between my own godowns?',
        a:
          'Yes. Open the saved Stock Journal and tap Generate E-Way Bill. The button shows only when the journal moves the same goods from one godown to another. It is filed as For Own Use, with your own godown on both sides. You can also share the journal as a PDF with the driver.',
      },
    ],
    relatedPosts: [
      {
        slug: 'godown-wise-stock-report-tally-mobile',
        title: 'Godown-Wise Stock Report from Tally on Your Phone',
      },
      {
        slug: 'stock-transfer-between-godowns-tally-mobile',
        title: 'Stock Transfer Between Godowns from Mobile',
      },
      {
        slug: 'create-godown-in-tally-from-mobile',
        title: 'Create and Manage Godowns in Tally from Your Phone',
      },
      {
        slug: 'restrict-staff-warehouse-access-tally',
        title: 'Restrict Staff to Their Own Warehouse in Tally',
      },
    ],
    relatedPages: [
      {
        slug: 'batch-expiry-tally',
        label: 'Batch and expiry',
      },
      {
        slug: 'delivery-challan-from-mobile',
        label: 'Delivery challans',
      },
      {
        slug: 'stock-control-tally',
        label: 'Stock control',
      },
      {
        slug: 'physical-stock-verification-tally',
        label: 'Physical stock count',
      },
    ],
    priority: 0.9,
  },

  {
    slug: 'multi-company-tally-reports',
    searchPhrase: 'Multi-company Tally reports',
    overline: 'MULTI-COMPANY',
    headline: 'See all your Tally companies in one report.',
    subheadline:
      'Group your companies and open one dashboard and 18 combined reports. A customer who owes two of them can get one WhatsApp reminder for the total.',
    answerPoints: [
      'See the total to collect across companies',
      'Open 18 reports for all companies together',
      'Compare profit and loss company by company',
      'Send one reminder for the total due',
      'Print one statement across companies',
    ],
    answer:
      "Multi-company Tally reports add up two or more of your Tally companies in one place. In Takkada you make a company group once, then open one dashboard and 18 combined reports for it. Each company's books stay separate in Tally. Company Group is an add-on to Growth or Pro.",
    waContext: 'feature-multi-company-tally-reports',
    waMessage:
      'Hi, I run more than one company in Tally and want one dashboard and combined reports for all of them. Please show me Company Group and tell me the price.',
    seo: {
      title: 'Multi-Company Tally Reports in One Dashboard | Takkada',
      description:
        'Multi-company Tally reports on your phone. Group your companies for one dashboard, 18 combined reports and one payment reminder for the total due.',
    },
    llms: {
      section: 'Features',
      title: 'Multi-company Tally reports (Company Group)',
      summary:
        'Company Group puts two or more Tally companies in one view: total receivable and payable, 18 combined reports (7 more with the MIS Insights add-on), trial balance, profit and loss and balance sheet with a column for each company, the same customer linked by GST or phone number, one WhatsApp reminder for the total due and one combined statement. The group view is for reading. Add-on on every company in the group. An account holds up to 4 companies, more on request.',
    },
    footerLabel: 'Multi-company',
    hero: { screen: 'home' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How to see your companies together',
    walkthrough: [
      {
        icon: 'ListChecks',
        title: 'Make a company group',
        body:
          'In Settings, open Company groups. Type a group name and pick at least 2 companies. You must be the admin of each one. Then tick the staff who can also see the group. They see only the companies they are allowed.',
        copyOnly: true,
      },
      {
        icon: 'LayoutGrid',
        title: 'Open one dashboard',
        body:
          "Tap the company name at the top of Home and pick the group. You see Total receivable and Total payable for all companies, then each company's own figures and its last sync from Tally.",
        screen: 'home',
      },
      {
        icon: 'BarChart3',
        title: 'Open the combined reports',
        body:
          'Sales by Item, Bills Receivable, Godown stock and Daybook take in every company. Profit & Loss, Balance Sheet and Trial Balance show one column for each company and a total. On the phone, tap a company name or Total.',
        screen: 'reports-hub-doors',
      },
      {
        icon: 'Send',
        title: 'Send one reminder for the total',
        body:
          'Switch on Combined payment reminders and pick the company to send from. A customer who owes more than one company gets one WhatsApp message for the total. That company needs the Own WhatsApp number add-on, and payment reminders switched on.',
        screen: 'reminder-schedule',
      },
    ],
    comparison: {
      heading: 'Reading several companies in Tally and in Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'One view of all companies',
          takkada: 'A company group, on the phone or computer',
          others: 'A Group Company, on the Tally computer',
        },
        {
          feature: 'Companies kept on different computers',
          takkada: 'Together in one group',
          others: 'All opened together in one Tally',
        },
        {
          feature: 'A customer who buys from two companies',
          takkada: 'Linked by GST or phone number',
          others: 'Added up only if the ledger names match',
        },
        {
          feature: 'Asking that customer for payment',
          takkada: 'One WhatsApp message for the total',
          others: 'Each company asks on its own',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Company Group is an add-on to Growth or Pro. We share its price on the demo call. The price below is for the Growth plan alone.',
    },
    faqs: [
      {
        q: 'How many companies can I keep in Takkada?',
        a:
          'Up to 4 companies, more on request. You can switch between them from the company name at the top, without the add-on. Each company keeps its own parties, stock and reports. The add-on is only for seeing them together.',
      },
      {
        q: 'Does every company need the add-on?',
        a:
          'Yes. Company Group has to be on for every company in the group. If it is off on one, the group does not open and each company sends its own reminders. We share the price on the demo call.',
      },
      {
        q: 'How does Takkada know it is the same customer?',
        a:
          'Customers with the same GST number or phone number are linked for you. If only the name is the same, they are listed separately for you to Link or Unlink. You can undo any change you make.',
      },
      {
        q: 'Are sales between my own companies taken out?',
        a:
          'No. Sales between the companies in a group are not cancelled out, so combined sales and purchase include them. Keep this in mind if your companies bill each other every month.',
      },
      {
        q: 'Can I make a bill while the group is open?',
        a:
          "No. The group view is for reading reports and sending statements. To make a bill or receipt, tap the group name at the top and pick the company. The entry then goes into that company's Tally.",
      },
      {
        q: 'Can I send one statement for all companies?',
        a:
          "Yes. Open the customer in the group's Bills Receivable and tick the bills to include from each company. Takkada makes one combined statement that you can print or share. It can also be a ledger statement for dates you choose.",
      },
      {
        q: 'Which reports can I open for all companies together?',
        a:
          'You can open 18, such as Sales by Item, Bills Receivable, Godown stock, Daybook and Balance Sheet. With MIS Insights there are 7 more, such as Gross profit and Trend. Part of the MIS Insights add-on. Ask us to switch it on for your business. A report that cannot add up your companies is not shown in the group.',
      },
    ],
    relatedPosts: [
      {
        slug: 'multi-business-tally-mobile-app',
        title: 'Multi-Business Tally Mobile App: One Phone, Multiple Companies, One Dashboard',
      },
      {
        slug: 'manage-multiple-branches-tally-godowns',
        title: 'How to Manage Multiple Branches in Tally with Godowns',
      },
      {
        slug: 'branch-stock-visibility-for-distributors',
        title: 'Branch Stock Visibility for Distributors',
      },
      {
        slug: 'view-tally-reports-on-mobile',
        title: 'The Five Reports an Owner Actually Opens on a Phone',
      },
    ],
    relatedPages: [
      {
        slug: 'tally-reports-on-mobile',
        label: 'Reports on mobile',
      },
      {
        slug: 'payment-reminder-tally',
        label: 'Payment reminders',
      },
      {
        slug: 'outstanding-receivables-on-mobile',
        label: 'Outstanding receivables',
      },
      {
        slug: 'team-permissions-tally',
        label: 'Staff permissions',
      },
    ],
    priority: 0.9,
  },

  {
    slug: 'sales-order-on-mobile',
    searchPhrase: 'Sales order on mobile',
    overline: 'ORDERS',
    headline: 'Take sales orders on your phone and send them to Tally.',
    subheadline:
      'Pick the customer, add items and save, and the order goes to Tally. You can edit it later, take an advance or turn it into a bill.',
    answerPoints: [
      'Check stock while you add each item',
      'Edit a saved order and send the new copy',
      'Collect an advance against the order number',
      'Turn a quotation into an order, same number',
      "Close what you won't supply, with a reason",
    ],
    answer:
      'To take a sales order on mobile with Takkada, you pick the customer, add items with rates and save. The order goes to your Tally as a sales order. You can edit it while it is open, collect an advance, and make the delivery challan or invoice from it without typing the items again. Sales orders come with both plans.',
    waContext: 'feature-sales-order-on-mobile',
    waMessage:
      'Hi, I use Tally and want my team to take sales orders on the phone. Please show me how orders, advances and pending orders work in Takkada.',
    seo: {
      title: 'Sales Order on Mobile, Into Tally | Takkada',
      description:
        'Take a sales order on mobile and send it to Tally. Edit it after saving, collect an advance, turn a quotation into an order, and bill it without retyping.',
    },
    llms: {
      section: 'Features',
      title: 'Sales order on mobile',
      summary:
        'Sales orders made on a phone and sent to Tally. An open order can be edited after saving, and the customer can be sent the new copy. Collect an advance against the order number and adjust it against the invoice later. A quotation can become a sales order with the same number. Freight and other charges can be added in rupees or percent. An order becomes a delivery challan or invoice without retyping. The balance can be closed with a reason and reopened. Included in Growth and Pro.',
    },
    footerLabel: 'Sales orders',
    hero: { screen: 'pending-orders' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How sales orders work',
    walkthrough: [
      {
        icon: 'ListChecks',
        title: 'Make the order',
        body:
          'Tap New Sales Order, pick the customer and add items with quantity, rate and discount. Freight, packing or trade discount can have a box of its own, in rupees or percent. The owner sets up these boxes once in Ledger Mapping, and they carry on to the bill.',
        screen: 'add-items',
      },
      {
        icon: 'CheckCheck',
        title: 'Change a saved order',
        body:
          'Open the order and tap the pencil to change items, quantities or rates. After you save, Takkada asks if you want to send the customer the new copy. You can edit an order only while it is open.',
        screen: 'sales-order-detail',
      },
      {
        icon: 'Wallet',
        title: 'Collect an advance',
        body:
          'Right after saving an order, tap Collect advance. The receipt opens with the customer and order number filled in. When the bill is made, edit that receipt and tap Adjust against invoice. If you cancel the order, you can tap Refund advance.',
        screen: 'sales-order-collect-advance',
      },
      {
        icon: 'FileCheck2',
        title: 'Make the challan or the bill',
        body:
          'Tap Challan or Invoice on the order. The customer, items, rates and charges come across, so nobody types them again. For a quotation, tap Post order first if you want it as a sales order. It keeps the same number.',
        screen: 'invoice-summary',
      },
      {
        icon: 'Clock',
        title: 'See what is still pending',
        body:
          'An order billed in part shows as Partially Closed. On the Pro plan, Pending Orders lists the pending items under each customer, with the amount to collect. To drop the balance, open the order, tap Close Order and pick a reason.',
        screen: 'pending-orders',
      },
    ],
    comparison: {
      heading: 'Taking orders with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Order taken at the shop',
          takkada: 'Saved on the phone and sent to Tally',
          others: 'Written down, then typed at the office',
        },
        {
          feature: 'Customer changes the order',
          takkada: 'Edited on the phone, new PDF sent',
          others: 'Changed at the computer that runs Tally',
        },
        {
          feature: 'Advance on the order',
          takkada: 'Receipt made with the order number filled in',
          others: 'Your staff types the receipt and reference',
        },
        {
          feature: 'Quotation accepted',
          takkada: 'Post order, with the same number',
          others: 'Your staff changes it in Tally',
        },
        {
          feature: 'Making the bill',
          takkada: 'Tap Invoice on the order from the phone',
          others: 'Made at the computer that runs Tally',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Sales orders and quotations come with both plans. The Pending Orders screen and Dispatch are part of Pro.',
    },
    faqs: [
      {
        q: 'When does the order reach Tally?',
        a:
          'It goes to Tally when the office computer is on, with Tally open and the connector running. If the computer is off, the order waits and goes later. The Tally Sync screen shows whether it was sent or refused.',
      },
      {
        q: 'Can I edit an order that is already part billed?',
        a:
          "No. You can edit an order while it is open and nothing has been billed from it. The app also doesn't allow changes to old orders, such as those from a past quarter or more than 50 days old. You can still close the balance or bill it.",
      },
      {
        q: 'How do I turn a quotation into a sales order?',
        a:
          "Open the quotation and tap Post order. It becomes a regular sales order in Tally with the same number and items. The quotation has to reach Tally first, and you can't undo this from the app. You can also make an invoice straight from it.",
      },
      {
        q: 'If I close an order in Takkada, does it close in Tally?',
        a:
          'No. Close Order works only in Takkada, and Tally still shows the balance as pending. The reasons include Out of stock and Customer does not want the balance. You can tap Reopen Order any time.',
      },
      {
        q: 'Can I stop orders for more than my stock?',
        a:
          "Yes. In Settings, Invoices, switch on Don't allow booking beyond available stock. Orders are then capped at your stock minus what is on pending orders. Stock is as of the last Tally sync. If you switch on Allow sales orders beyond stock, only bills are capped.",
      },
      {
        q: 'Can I take an order without internet?',
        a:
          "No. Orders need internet to save. A new sales invoice can be saved without it and is sent later, but a sales order can't. Your salesman has to save the order where there is signal.",
      },
      {
        q: 'Can I control who takes orders?',
        a:
          'Yes. For each person, you choose the registers they can create in, so someone can take orders but not make bills. You can also limit them to certain customers and stock groups. On the Pro plan, switch on Orders only after check-in, and staff can take an order only while checked in at that shop. Admins always can.',
      },
    ],
    relatedPosts: [
      {
        slug: 'field-order-collection-app-tally',
        title: 'Field Order Collection App for Tally: What Salesmen Need on the Phone',
      },
      {
        slug: 'salesman-order-to-tally-without-reentry',
        title: 'Salesman Order Taking Without Re-Entry: Punch It Once, Into Tally',
      },
      {
        slug: 'sales-order-pending-report-tally-prime',
        title: 'Sales Order Pending Report in Tally Prime: Who Is Waiting for Which Item',
      },
      {
        slug: 'advance-received-vs-bill-adjustment-tally',
        title: 'Advance Received vs Bill Adjustment in Tally',
      },
    ],
    relatedPages: [
      {
        slug: 'salesman-app-tally',
        label: 'Salesman app',
      },
      {
        slug: 'order-booking-app-tally',
        label: 'Customer order link',
      },
      {
        slug: 'dispatch-app-tally',
        label: 'Dispatch',
      },
      {
        slug: 'delivery-challan-from-mobile',
        label: 'Delivery challans',
      },
    ],
    priority: 0.9,
  },

  // The four pages below carry a capability claim and no adoption claim. Bulk
  // delivery challan runs on 4 prod companies and the custom invoice template
  // on 6, which is enough to say the feature exists and works and nowhere near
  // enough to say distributors have adopted it.
  {
    slug: 'delivery-challan-from-mobile',
    searchPhrase: 'Delivery challan from mobile',
    overline: 'DISPATCH',
    headline: 'Create and manage delivery challans from your phone.',
    subheadline:
      'Create delivery challans for goods being sent to customers or between locations. Record dispatch details and keep your delivery records connected with Tally.',
    answerPoints: [
      'Create delivery challans directly from your phone',
      'Start from a sales order or a bill',
      'Print the challan with prices or without',
      'Print a slip for each shop to sign, on Pro',
      'Make challans for a whole van, with an add-on',
    ],
    answer:
      'A delivery challan from mobile is raised at the loading point and written into your Tally as a voucher. The godown the goods left from is recorded on it, and a whole beat’s orders can be picked together and loaded onto one van rather than handled one at a time. It converts to an invoice without being rewritten.',
    waContext: 'feature-delivery-challan-from-mobile',
    waMessage:
      'Hi, I want to raise delivery challans from the phone at the loading point, one by one or for a whole van, going into Tally. Can you show me how Takkada does it?',
    seo: {
      title: 'Delivery Challan From Mobile, Into Tally | Takkada',
      description:
        'Raise a delivery challan on the phone and have it written into Tally. The godown is recorded on it, and it becomes the invoice without retyping.',
    },
    llms: {
      section: 'Features',
      title: 'Delivery challan from mobile',
      summary:
        'Delivery challans raised from a phone at the loading point and written into Tally as vouchers, carrying the godown the goods left from, made together for a whole van from Dispatch with an add-on to Pro, and convertible into an invoice without re-entry.',
    },
    footerLabel: 'Delivery challans',
    hero: { screen: 'dispatch-beats' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How delivery challans work',
    walkthrough: [
      {
        icon: 'Truck',
        title: 'Make the challan',
        body:
          'Tap New Challan and choose From a Sales Order, From a Sales Invoice or Without a source. An order or a bill brings in the customer and items. Add the vehicle number and destination, and save. The challan goes to your Tally.',
        screen: 'sales-order-detail',
      },
      {
        icon: 'PackageCheck',
        title: 'Pick the godown',
        body:
          'Choose the godown on each item from the list in your Tally. It goes to Tally with the challan, so the stock comes off the right godown.',
        screen: 'godown-items',
      },
      {
        icon: 'ListChecks',
        title: 'Make challans for a whole van',
        body:
          'Load the orders on a van in Dispatch, key back what went and press Make challans. Takkada lists each shop with its challan number, and gives the reason for any shop it had to skip. Later, make the invoices from the same van. This is an add-on to Pro.',
        screen: 'van-loading',
      },
      {
        icon: 'FileCheck2',
        title: 'Turn the challan into a bill',
        body:
          'Open the challan and tap Create Sales Invoice. The customer, items and quantities come across, so nobody types them again.',
        screen: 'invoice-summary',
      },
      {
        icon: 'Send',
        title: 'Send the customer a copy',
        body:
          'Tap Share on the challan to make the PDF, then send it on WhatsApp from your phone. Sending by hand needs no add-on.',
        image: '/assets/screenshots/whatsapp-dispatch-mockup.webp',
        alt: 'Dispatch documents sent on WhatsApp from the app',
        width: 600,
        height: 1243,
      },
    ],
    // The printed loading sheet is what the page is for (Ronak, 2026-09-20).
    // sheet-loading is the Picking List capture: the load list, then the grid.
    sheet: {
      screen: 'sheet-loading',
      overline: 'THE SHEET',
      heading: 'One loading sheet per van, printed from the phone',
      body:
        'Before the challans exist, the godown works from this. The load list by item, grouped by category with a subtotal each, a tick box on every line and the drops it goes to. One slip per shop prints with it, for signing. Switch on Load grid to print the same load shop by item too. Printed from the phone, or saved as a PDF on the desktop.',
    },
    comparison: {
      heading: 'What dispatch paperwork has to keep up with',
      othersLabel: 'Other Tally mobile apps',
      rows: [
        {
          feature: 'Raising a challan away from the desktop',
          takkada: 'From the phone, written into Tally',
          others: 'Often desktop only',
        },
        {
          feature: 'A full round at once',
          takkada: 'Make challans for a whole van in Dispatch, an add-on to Pro',
          others: 'One at a time',
        },
        {
          feature: 'Godown on the document',
          takkada: 'Carried through to Tally',
          others: 'Frequently dropped',
        },
        {
          feature: 'Turning it into an invoice',
          takkada: 'Converted without re-entry',
          others: 'Usually re-keyed',
        },
        {
          feature: 'Getting it to the retailer',
          takkada: 'Sent on WhatsApp from the app',
          others: 'Printed, or sent separately',
        },
      ],
      disclaimer:
        'Checked on 8 August 2026 against the two Tally mobile apps distributors most often weigh against Takkada. Their products change, so check their current pages too.',
    },
    planPointer: {
      plan: 'Growth',
      note: 'Delivery challans and sales orders start at this plan, alongside voucher creation from the phone.',
    },
    faqs: [
      {
        q: 'Can I raise a delivery challan from my phone?',
        a: 'Yes. Start from a sales order, a sales invoice or a blank challan, and enter the quantity, godown and vehicle number. The challan goes to your Tally as a voucher when the office computer is on with Tally and the connector running.',
      },
      {
        q: 'Can I raise several challans at once for a dispatch round?',
        a: 'Yes, for one van, with an add-on to Pro. Load the orders on the van in Dispatch, key back what went, and press Make challans. We share the price on the demo call.',
      },
      {
        q: 'Can I print a challan without prices?',
        a: 'Yes, that is how it prints at the start: items and quantity only. If you want the rate, value and total on it, open Settings, Invoices and switch on Rate and value on printed challan. The setting is for the whole company, so every challan prints the same way.',
      },
      {
        q: 'Can each shop sign for the goods it received?',
        a: 'Yes, on the Pro plan. When you print the sheet for a van in Dispatch, keep Drop slips on. It prints one slip for each shop with the items sent, a box for the quantity received, and lines for short or returned goods and for the signature.',
      },
      {
        q: 'Does the challan record which godown the goods left from?',
        a: "Yes. You pick the godown on each item, and it goes to Tally with the challan. In Settings, Invoices, switch on Godown on stock vouchers, and a challan can't be saved until each item has a godown.",
      },
      {
        q: 'Does the challan become the invoice, or do I raise that separately?',
        a: 'The challan becomes the invoice. Open it and tap Create Sales Invoice, and the customer, items and quantities come across. You check the bill and save it. The button shows on challans made in Takkada that are still open.',
      },
      {
        q: 'Can I control who is allowed to raise a challan?',
        a: 'Yes. Create rights are set per register and per person, so a godown supervisor can be allowed to raise challans without being able to raise invoices or credit notes. You can also restrict which stock groups and locations he sees at all, so his access matches the warehouse he works in.',
      },
    ],
    relatedPosts: [
      {
        slug: 'godown-on-sales-invoice-delivery-challan',
        title: 'Godown on Sales Invoices and Delivery Challans from Mobile',
      },
      {
        slug: 'stock-transfer-between-godowns-tally-mobile',
        title: 'Stock Transfer Between Godowns from Mobile',
      },
      {
        slug: 'branch-stock-visibility-for-distributors',
        title: 'Branch Stock Visibility for Distributors',
      },
      {
        slug: 'e-way-bill-on-phone',
        title: 'E-Way Bill on Phone: How Distributors Clear ₹50,000+ Shipments Without the Office',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'credit-note-from-phone',
    searchPhrase: 'Credit and debit notes from your phone',
    overline: 'NOTES',
    headline:
      'Create credit and debit notes directly from your phone and sync them with Tally',
    subheadline:
      "Record sales returns, purchase returns, discounts or extra charges as soon as they happen. No need to wait until you're back at your desk.",
    answerPoints: [
      'Create credit notes for sales returns, discounts and other adjustments',
      'Create debit notes for purchase returns and extra charges',
      'Pick the invoice the credit note is against',
      'Pick the batches that came back',
      'Cancel a wrong note from the phone',
    ],
    answer:
      'Credit and debit notes from your phone are saved in your Tally as vouchers. Make a credit note for a sales return, a rate difference or a scheme payout, and pick the invoice it is against. Make a debit note for a purchase return or an extra charge. Both are included in Growth and Pro.',
    waContext: 'feature-credit-note-from-phone',
    waMessage:
      'Hi, I want my team raising credit and debit notes from the phone, going into Tally. Can you show me how Takkada does it?',
    seo: {
      title: 'Credit and Debit Notes From Your Phone | Takkada',
      description:
        'Raise credit and debit notes on the phone. Returns, rate differences and scheme payouts recorded in Tally the day they happen.',
    },
    llms: {
      section: 'Features',
      title: 'Credit and debit notes from your phone',
      summary:
        'Credit and debit notes raised on a phone, credit notes against the original invoice, and written into Tally as vouchers, covering goods returns, rate differences and scheme payouts, with the party ledger and receivables moving at the same time.',
    },
    footerLabel: 'Credit and debit notes',
    hero: { screen: 'credit-note' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How to make a credit note on your phone',
    walkthrough: [
      {
        icon: 'BookOpen',
        title: 'Pick the bill the credit note is against',
        body:
          'On Create Credit Note, tap Against invoice (optional). The customer’s bills are listed, paid ones too. Pick one, and Tally sets the note against that bill.',
        screen: 'credit-note-against-invoice',
      },
      {
        icon: 'ListChecks',
        title: 'Add the items or an amount',
        body:
          'For a return, open Items and add what came back with quantity and rate. For items kept in batches, pick the batch. For a rate difference, open Particulars, choose a ledger and type the amount. GST is worked out on both.',
        screen: 'credit-note',
      },
      {
        icon: 'FileCheck2',
        title: 'Save it and send the PDF',
        body:
          'The note is listed in the Credit Notes register and goes into Tally as a voucher. Open it, tap Share, then Share PDF to send it on WhatsApp. It prints like your invoice, with your logo and tax summary.',
        screen: 'credit-note-register',
      },
      {
        icon: 'Wallet',
        title: 'Check what the customer owes',
        body:
          'The customer\'s balance and your receivables reports come down by the note amount. Open the customer in Reports, Collections before you send a reminder.',
        screen: 'collections-outstanding',
      },
      {
        icon: 'Lock',
        title: 'Choose who can make a credit note',
        body:
          'In Team, open a person\'s permissions and go to Registers. Set Credit Notes to None, View, Create, Create & edit or Full. Only Full lets a person cancel a note. Order booking has its own level.',
        screen: 'member-permissions-registers',
      },
    ],
    comparison: {
      heading: 'Credit notes with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Where you make it',
          takkada: 'On your phone, at the shop or the godown',
          others: 'At a computer with Tally',
        },
        {
          feature: 'Picking the original invoice',
          takkada: 'From the list of the customer\'s bills',
          others: 'As Agst Ref in the voucher',
        },
        {
          feature: 'Batches on a return',
          takkada: 'Batches sold on that invoice come first',
          others: 'Picked from the item\'s batches',
        },
        {
          feature: 'Sending the note',
          takkada: 'Share the PDF from your phone',
          others: 'Printed or emailed from that computer',
        },
        {
          feature: 'Who can make one',
          takkada: 'Set for each person, in Team',
          others: 'Set in Tally\'s user security',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note: 'Creating and editing vouchers from the phone, including credit and debit notes, starts at this plan.',
    },
    faqs: [
      {
        q: 'Can I raise a credit note in Tally from my phone?',
        a: 'Yes. Pick the customer, pick the invoice if there is one, and add the items or an amount with GST. The note goes into Tally as a credit note voucher once the Tally computer and the Takkada connector are on.',
      },
      {
        q: 'What is the difference between a credit note and a debit note here?',
        a: 'A credit note reduces what a customer owes you, for a return or a rate difference. A debit note is for goods you send back to a supplier or an extra charge. On the phone, only the credit note has a box to pick the invoice. A debit note can be linked to its purchase bill on a computer, with the Desktop Entry add-on.',
      },
      {
        q: 'Does the credit note affect the outstanding straight away?',
        a: 'Yes. The customer\'s balance and the receivables reports come down by the note amount. If you picked an invoice, Tally sets the note against that bill. If you did not, it stays as a credit in the customer\'s account.',
      },
      {
        q: 'Is the GST on a return handled correctly?',
        a: 'GST is worked out on the items and rates you enter, as on the invoice. For a scheme payout, ask your CA first. Some payouts reduce GST, and some only reduce what the customer owes you.',
      },
      {
        q: 'Which batch does returned stock go back to?',
        a: 'The batch you pick on the note. If you have picked the original invoice, the batches sold on it come first in the Batch box. If the box does not show, switch on Batch numbers on invoices in Settings, Invoices.',
      },
      {
        q: 'Can I cancel or delete a note after saving it?',
        a: 'Yes. Open the note and choose Cancel Credit Note from the menu. It stays in your records, marked cancelled, and Tally is updated from your computer. An admin can also delete a note that was made in Takkada, and it is deleted from Tally too. The same works for debit notes.',
      },
      {
        q: 'Can I stop my salesman from raising credit notes?',
        a: 'Yes. In Team, set Credit Notes to None or View for that salesman. Orders and invoices have their own levels, so the salesman can still make those.',
      },
    ],
    relatedPosts: [
      {
        slug: 'scheme-credit-note-gst-distributors',
        title:
          'Scheme Credit Note GST Treatment: When a Payout Reduces Tax and When It Only Moves Money',
      },
      {
        slug: 'quantity-discount-vs-cash-discount-gst',
        title:
          'Quantity Discount vs Cash Discount: What Changes in the Books and Under GST',
      },
      {
        slug: 'bad-debt-write-off-tally',
        title: 'Bad Debt Write Off in Tally: When and How Distributors Should Do It',
      },
      {
        slug: 'dealer-scheme-management-tally',
        title: 'Dealer Scheme Management in Tally: Why the Season Never Settles Cleanly',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'custom-invoice-template-tally',
    searchPhrase: 'Custom invoice template',
    overline: 'YOUR FORMAT',
    headline: 'Choose what prints on your Tally invoice.',
    subheadline:
      'Switch columns such as MRP, batch and discount on or off yourself. Or send a photo of your present bill, and our team sets up the same design.',
    answerPoints: [
      'Switch MRP, GST rate, batch or part number on',
      'Print a UPI QR for the exact bill amount',
      'Send your present bill to get the same design',
      'Type your own title, such as Estimate',
      'Print original, duplicate and triplicate in one file',
    ],
    answer:
      'A custom invoice template in Takkada means you choose what prints on your bill. Open What the invoice prints and switch each column and block on or off. Add your logo, signature, terms and bank details. To keep the design you print today, send us a photo or PDF of that bill. It is included in Growth and Pro.',
    waContext: 'feature-custom-invoice-template-tally',
    waMessage:
      'Hi, I use Tally and want my own invoice format in Takkada. Please show me how it works.',
    seo: {
      title: 'Custom Invoice Template for Tally | Takkada',
      description:
        'Custom invoice template for Tally bills. Switch columns on or off, print a UPI QR for the bill amount, or send your present bill to get the same design.',
    },
    llms: {
      section: 'Features',
      title: 'Custom invoice template',
      summary:
        'Choose what prints on Tally invoices in Takkada: MRP, GST rate, discount, tax amount, batch, part number, bank details, declaration, PAN and more, each with a switch, and 3 text sizes. Own logo, signature, terms and titles for 10 kinds of paper. A UPI QR with the bill amount prints when the bank account has a UPI ID. Send a photo or PDF of your present bill, and the Takkada team sets up the same design. Included in Growth and Pro.',
    },
    footerLabel: 'Invoice template',
    hero: { screen: 'invoice-print-options' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How to set up your invoice',
    walkthrough: [
      {
        icon: 'LayoutGrid',
        title: 'Switch columns and blocks on or off',
        body:
          "In Settings, Invoices, open What the invoice prints. Under Columns you can switch on MRP, GST rate, Discount %, Tax amount, Batch or Part No. Blocks has Bank details, Declaration, Remarks and Company's PAN. Text size has 3 choices.",
        screen: 'invoice-print-options',
      },
      {
        icon: 'QrCode',
        title: 'Print a QR for the bill amount',
        body:
          'Save a UPI ID on your bank account and keep Bank details on. Each invoice then prints a small QR beside the bank details. The customer scans it with a UPI app, and the bill amount is already filled.',
        copyOnly: true,
      },
      {
        icon: 'FileCheck2',
        title: 'Add your logo, signature and title',
        body:
          'Settings, Invoices also has Company Logo, Signature, and Terms and conditions. In Titles on printed vouchers, type your own words for 10 kinds of paper, such as Estimate for a quotation. This changes the print only, and Tally stays the same.',
        screen: 'invoice-settings',
      },
      {
        icon: 'Camera',
        title: 'Send the bill you print today',
        body:
          "In What the invoice prints, tap Get your own invoice design and pick a photo or PDF of your bill. Our team sets up the same design and lets you know. After that, the switches on this page don't change your invoice.",
        screen: 'invoice-print-options',
      },
    ],
    comparison: {
      heading: 'Setting up your invoice in Tally and in Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Choosing what prints',
          takkada: 'Switches on your phone or computer',
          others: 'Print settings in TallyPrime',
        },
        {
          feature: 'Your present bill design',
          takkada: 'Send a photo, and our team sets it up',
          others: 'A Tally partner changes the format for you',
        },
        {
          feature: 'Where you print from',
          takkada: 'Your phone or a computer',
          others: 'A computer with Tally',
        },
        {
          feature: 'Printing many bills',
          takkada: 'Select up to 100 and print one file',
          others: 'Printed together from that computer',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note: 'Invoice print settings and your own design are in Growth and Pro.',
    },
    faqs: [
      {
        q: 'How much of the invoice can I change myself?',
        a:
          'You can switch the columns and blocks, pick 1 of 3 text sizes and print your business name bigger. Your logo, signature, terms and titles are set in the same Settings page. For a different layout, send us your present bill. Only an admin can change these settings.',
      },
      {
        q: 'What happens after I send my present bill?',
        a:
          'The page shows the date you sent it. Our team sets up the design and lets you know when it is ready. Your invoices then print in that design. You can tap the same row again to send another sample.',
      },
      {
        q: 'Does the UPI QR mark the bill as paid?',
        a:
          'No. The money goes straight to the UPI ID on your bank account. Check that it has come, then make the receipt. For links that post the receipt in Tally, you need the UPI payment collection add-on.',
      },
      {
        q: 'Do orders and quotations print the same way?',
        a:
          'Sales orders and quotations print in the same format as your invoice, with discount, tax summary, bank details and terms. MRP can print on them too. The other columns and blocks on this page are for the sales invoice only.',
      },
      {
        q: 'Can I print Bill of Supply in place of Tax Invoice?',
        a:
          'Yes. Switch on Bill of Supply under Heading in What the invoice prints. If you have typed your own title for the sales invoice, that title prints and this switch is not used.',
      },
      {
        q: 'Can I print 3 copies or many bills together?',
        a:
          'Yes. Tap Share on a bill, then Print 3 copies, for Original, Duplicate and Triplicate in one file. For many bills, press and hold one in the register, select up to 100 and tap Print. Preview shows the paper before you print.',
      },
      {
        q: 'Does the bill printed from Tally change too?',
        a:
          "No. These settings change only what Takkada prints and shares. A bill printed from Tally keeps Tally's format. Both use the same voucher, so the items, rates and tax are the same on both.",
      },
    ],
    relatedPosts: [
      {
        slug: 'whatsapp-invoice-format-tally',
        title:
          'WhatsApp Invoice Format for Tally: How Distributors Send Invoices That Actually Get Paid',
      },
      {
        slug: 'auto-invoice-dispatch-tally',
        title: 'Auto Invoice Dispatch: Every Tally Invoice on WhatsApp, Automatically',
      },
      {
        slug: 'is-takkada-customisable',
        title: 'Can Takkada Be Customised for My Business?',
      },
      {
        slug: 'print-serial-details-on-tally-invoice',
        title: 'How to Add Description in a Tally Prime Invoice: Chassis No, IMEI and Colour',
      },
    ],
    relatedPages: [
      {
        slug: 'whatsapp-invoice-tally',
        label: 'WhatsApp invoices',
      },
      {
        slug: 'thermal-printing-tally',
        label: 'Thermal printing',
      },
      {
        slug: 'email-invoice-from-tally',
        label: 'Email invoices',
      },
      {
        slug: 'payment-collection-tally',
        label: 'Payment collection',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'handwritten-order-to-tally',
    searchPhrase: 'Handwritten order to Tally',
    overline: 'FROM A PHOTO',
    headline: 'Convert handwritten orders into Tally entries from a photo.',
    subheadline:
      'No need to manually type every item from the order book. Simply take a photo of the handwritten order. Takkada reads the items and quantities as written, picks rates from the order page or your existing rates, and prepares the entry for your approval.',
    answerPoints: [
      'Photograph a handwritten order or upload a PDF',
      'Read item names and quantities as written',
      'See which rates came from the order',
      'Review and approve entries before they are added to Tally',
    ],
    answer:
      'A handwritten order to Tally starts with a photograph of the page. The items and quantities are read off it exactly as written, and rates come from the page where it has them and from your own rates where it does not. Only what you approve is written into your books.',
    waContext: 'feature-handwritten-order-to-tally',
    waMessage:
      'Hi, my team writes orders on paper and someone types them into Tally every night. Can you show me how Takkada turns a photo of the order into an entry?',
    seo: {
      title: 'Handwritten Order to Tally From a Photo | Takkada',
      description:
        'Photograph a handwritten order and check the lines before they post. Items, quantities and rates read off the page and turned into a Tally voucher.',
    },
    llms: {
      section: 'Features',
      title: 'Handwritten order to Tally',
      summary:
        'A photograph of a handwritten order book page turned into draft voucher lines: items, quantities and rates read off the page, matched against the item masters, checked by a person, and only then written into Tally.',
    },
    footerLabel: 'Order from a photo',
    hero: { screen: 'document-import' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'How to import a customer\'s order',
    detail: {
      overline: 'IN DETAIL',
      heading: 'What it does with a handwritten page',
      intro: 'What the app does today, read from the working build. The bold words are the point; the guide has the rest.',
      groups: [
        {
          title: 'Reading the page',
          points: [
            { lead: 'Photo or PDF', text: 'Handwritten or printed, up to 5 MB. A big photo is shrunk on the phone first.' },
            { lead: 'Built for handwriting', text: 'Colgate 20f becomes the item Colgate, quantity 20, unit f.' },
            { lead: 'Copied exactly as written', text: 'Abbreviations, fractions and spellings are kept, because the exact text is what matches your item list.' },
            { lead: 'Notes kept', text: 'Customer name, order number, date and remarks such as urgent or a delivery instruction travel with it.' },
          ],
        },
        {
          title: 'What it refuses to guess',
          points: [
            { lead: 'A range stays a range', text: '10-12 or 120-125 is kept as text and you are asked for one number. It never picks an end.' },
            { lead: 'Blank rates are normal', text: 'No prices on the page is expected. Rates are filled from your own rates later.' },
            { lead: 'Duplicates stay separate', text: 'Repeated lines wait for you to resolve. Crossed-out lines and totals are left out.' },
            { lead: 'Half a list is never shown', text: 'If the reading stops early, the app tries once more, then asks for a retake.' },
          ],
        },
        {
          title: 'Matched to your Tally, then checked by you',
          points: [
            { lead: 'Customer from your ledgers', text: 'Suggested from what you have, or created in one tap from the name on the page.' },
            { lead: 'Items remembered', text: 'Each line is matched to your stock items, and the mapping is kept for the next page with the same words.' },
            { lead: 'Continue says what is missing', text: 'Edit quantity, unit, rate or GST on any line.' },
            { lead: 'Posts as a sales order', text: 'Only after you approve the draft, with the pending quantity tracked until it ships.' },
          ],
        },
        {
          title: 'Who can use it',
          points: [
            { lead: 'Document Import switched on', text: 'For the company, with create permission on sales orders for the member.' },
            { lead: 'Reopen any attempt', text: 'Every attempt sits in the Imports history and can be picked up again.' },
          ],
        },
      ],
      guide: { slug: 'import-documents', label: 'Read the step-by-step guide to importing a document' },
    },
    walkthrough: [
      {
        icon: 'Camera',
        title: 'Photograph the page',
        body:
          'Take a photo of the whole page in good light. If the customer sent a printed order as a PDF or photo, choose that file, up to 5 MB. Handwritten and printed orders go through the same steps.',
        screen: 'import-picker',
      },
      {
        icon: 'ListChecks',
        title: 'Match the items and check the rates',
        body:
          'Takkada matches each line to your stock items. A rate written on the page is marked From the order. Your own rate shows below it, and one tap puts it back. If quantity and rate don\'t match the total written on the order, the line warns you.',
        screen: 'import-item-match',
      },
      {
        icon: 'ShieldCheck',
        title: 'Check the order and save it',
        body:
          'Correct any item, quantity or rate that was read wrong, then tap Continue. If a line has no quantity or rate, you have to enter it first. The order goes to Tally only after you save it.',
        screen: 'maker-checker',
      },
      {
        icon: 'PackageCheck',
        title: 'It becomes an order in Tally',
        body:
          'The approved draft is written in as a sales order against the right party, with the pending quantity tracked until it ships.',
        screen: 'pending-orders',
      },
      {
        icon: 'Truck',
        title: 'Make the challan or invoice from it',
        body:
          'Open the order and make a delivery challan or an invoice. The customer and items are already filled.',
        screen: 'dispatch-beats',
      },
    ],
    comparison: {
      heading: 'What turning paper into an entry has to get right',
      othersLabel: 'Other Tally mobile apps',
      rows: [
        {
          feature: 'Entering an order written on paper',
          takkada: 'Photograph it and check the lines before it posts',
          others: 'Not offered',
        },
        {
          feature: 'Matching what is written to your item masters',
          takkada: 'Lines matched against your own items',
          others: 'Typed by hand at the desktop',
        },
        {
          feature: 'Before it reaches your books',
          takkada: 'A person approves the draft',
          others: 'Manual entry throughout',
        },
        {
          feature: 'Where the approved order lands',
          takkada: 'A sales order voucher in your Tally',
          others: 'Wherever it was typed',
        },
        {
          feature: 'What happens next',
          takkada: 'Converts to a challan or invoice without re-entry',
          others: 'Re-keyed again at each step',
        },
      ],
      disclaimer:
        'Checked on 8 August 2026 against the two Tally mobile apps distributors most often weigh against Takkada. Their products change, so check their current pages too.',
    },
    planPointer: {
      plan: 'Growth',
      note: 'Reading an order from a photo or PDF starts on Growth.',
    },
    faqs: [
      {
        q: 'Can a handwritten order be turned into a Tally entry from a photo?',
        a: 'Yes. You photograph the order book page and the items, quantities and rates are read off it and matched against your item masters, coming back as draft voucher lines. You check and correct them, and the approved draft is written into your Tally as a sales order against the right party.',
      },
      {
        q: 'What happens if the handwriting is read wrongly?',
        a: 'You see the draft before anything posts, and you correct it there. This is why the review step exists rather than the entry going straight through. A wrong quantity that reaches your books unchecked costs far more to unpick than the few seconds it takes to look at the lines first.',
      },
      {
        q: 'Does anything post into my Tally without me approving it?',
        a: 'No. The draft waits for a person, and only what is approved is written in. Everything the app puts into your books is something someone deliberately confirmed, which is the same rule that governs the bank statement import and the supplier bill import.',
      },
      {
        q: 'Can I import a printed order that a customer sent as a PDF?',
        a: 'Yes. Upload the PDF, or a photo of the printed order. Takkada reads the customer, items, quantities and rates, and you match them the same way as a handwritten page. It becomes a sales order in Tally. An Excel order can\'t be imported yet.',
      },
      {
        q: 'What if the order is in a different unit?',
        a: 'If the order is in boxes and you keep the item in pieces, tap Set conversion on that line and say how many pieces make a box. The quantity and rate change to match. Takkada remembers it for the next order.',
      },
      {
        q: 'Does this work for supplier bills as well as orders?',
        a: 'Yes. The same approach reads a purchase bill from a photo or a PDF and returns the line items for checking before the purchase voucher is created. Distributors usually start there, because supplier bills arrive in a format nobody controls and are the most tedious thing to key in.',
      },
      {
        q: 'Do my salesmen have to stop using their order books?',
        a: 'No, and that is the point. Booking the order in the app against live stock is better where the team will do it, but the ones who have written orders on paper for twenty years keep their book, and the page gets photographed instead of typed up at night.',
      },
    ],
    relatedPosts: [
      {
        slug: 'import-purchase-from-pdf-tally',
        title: 'Turn Supplier PDFs into Tally Purchase Entries Automatically',
      },
      {
        slug: 'salesman-order-to-tally-without-reentry',
        title: 'Salesman Order Taking Without Re-Entry: Punch It Once, Into Tally',
      },
      {
        slug: 'tally-autopilot-vs-manual-entry',
        title: 'Tally on Autopilot vs Typing Every Voucher: The Time Math',
      },
      {
        slug: 'field-order-collection-app-tally',
        title: 'Field Order Collection App for Tally: What Salesmen Need on the Phone',
      },
    ],
    priority: 0.8,
  },

  // ── Customer ordering link ────────────────────────────────────────────────
  // HELD. This page describes Order Link v2, which is live on stage and NOT on
  // prod: prod's customer_order_links still has the v1 shape (no pricing_mode,
  // no party_ledger_id, no price_level_name, no include_out_of_stock_items) and
  // carries zero rows, and the five 20260809-18xxxx customer_order_v2_*
  // migrations are absent from supabase-functions origin/main. Verified against
  // both live databases on 2026-08-11. The PR carrying this object stays a
  // draft until that is no longer true — see the checklist in its body.
  //
  // Every claim below was exercised on stage on 2026-08-11 against company 112
  // "Shreeji Distributors (Demo)", not read off a spec: a personal link was
  // created through customer_order_create_link, opened at
  // stage.takkada.com/order/, and an order was placed end to end. Two things
  // that run were deliberately left unclaimed because nobody has watched them
  // finish on prod: the approved order landing in Tally as a sales order, and
  // the GST lookup's live GSTN round trip.
  //
  // The screenshots come from that demo company. Its item and party names are
  // invented for the demo. Captures were NOT taken from company 418 Sri Balaji
  // Distributors, whose stage catalogue is a real customer's.
  {
    slug: 'order-booking-app-tally',
    searchPhrase: 'Order booking app for Tally',
    overline: 'CUSTOMER ORDERS',
    headline: 'Let customers place orders from a link.',
    subheadline:
      'Customers open your link, see your items with photos and send an order. You check it and make the sales order or the invoice in Tally.',
    answerPoints: [
      'Share one link with all your customers',
      'Show item photos and categories',
      'Choose the rates customers see, or hide them',
      "Show schemes on a customer's own link",
      'Make the sales order or invoice from it',
    ],
    answer:
      "Takkada is an order booking app for Tally where your customer installs nothing. You share a link, and the customer opens it in the phone's browser, picks items and sends the order. It comes to Customer orders in Takkada. You check it and make a sales order or an invoice, which goes to your Tally. It is an add-on.",
    waContext: 'feature-order-booking-app-tally',
    waMessage:
      'Hi, I use Tally and want my customers to order from a link. Please show me the order link with item photos and tell me the price.',
    seo: {
      title: 'Order Booking App for Tally | Customer Link | Takkada',
      description:
        'Order booking app for Tally: customers open a link, see item photos and rates, and send an order. You check it and make the sales order or invoice in Tally.',
    },
    llms: {
      section: 'Features',
      title: 'Order booking app for Tally',
      summary:
        "Customer order link for distributors on Tally. The customer opens a link in the browser with no app or password, sees items with photos and categories, and sends an order. Rates shown are the owner's choice: Tally rates, last billed rate, a price level, own prices, or none. Links for one customer carry that customer's rates, schemes and a link discount, and are a second add-on. Orders wait in Customer orders until someone makes a sales order or invoice, which goes to Tally.",
    },
    footerLabel: 'Customer order link',
    hero: { screen: 'order-link-settings' },
    author: 'founder',
    datePublished: '2026-08-11',
    updated: '2026-12-27',
    walkthroughHeading: 'How the order link works',
    walkthrough: [
      {
        icon: 'Link2',
        title: 'Set up the link',
        body:
          "In Customer orders, open Settings and add your business name and WhatsApp number, then tap Create link. Choose the rates customers see: Tally rates, last billed rate, a price level, your own prices, or Don't show prices.",
        screen: 'order-link-settings',
      },
      {
        icon: 'LayoutGrid',
        title: 'Choose items and photos',
        body:
          'On the Items tab, switch whole groups or categories on or off. You can give an item a simple name for customers, and the name in Tally stays the same. To show pictures, switch on Item photos in Business details and add photos to your items.',
        copyOnly: true,
      },
      {
        icon: 'ListChecks',
        title: "Get the customer's order",
        body:
          'The customer picks items, sees the total before GST and taps Place order. On the shared link, they type a name and mobile number. The GST number is optional. They can add a note, such as a delivery date.',
        image: '/assets/screenshots/order-link-cart-mockup.webp',
        alt: 'Order page listing each item with its rate, its amount and the total before GST',
        width: 600,
        height: 1243,
      },
      {
        icon: 'Send',
        title: 'Send a customer their own link',
        body:
          'With Personal party links, you make a link for one customer with their own rates. You can add a link discount, and switch on Show schemes on this link so that free goods and discounts show in their cart. Showing schemes needs the Schemes add-on.',
        screen: 'personal-order-link-settings',
      },
      {
        icon: 'CheckCheck',
        title: 'Make the order or the bill',
        body:
          'Open the order in Customer orders. Check the customer, quantities and rates, and give a discount on an item if you want to. Then tap Create order or Create invoice. Nothing reaches Tally before that.',
        screen: 'order-link-inbox-mockup',
      },
    ],
    comparison: {
      heading: 'Customer orders by phone and from the link',
      takkadaLabel: 'With the order link',
      othersLabel: 'Phone call or WhatsApp',
      rows: [
        {
          feature: 'What the customer needs',
          takkada: "The link, opened in the phone's browser",
          others: 'Your number, and someone free to answer',
        },
        {
          feature: 'Item names',
          takkada: 'Picked from your list, with photos',
          others: 'Your staff works out which item it is',
        },
        {
          feature: 'Rates',
          takkada: 'Shown on the link, or hidden',
          others: 'Told on the call',
        },
        {
          feature: 'Schemes',
          takkada: "Shown in the cart on the customer's own link",
          others: 'Told on the call',
        },
        {
          feature: 'Entry in Tally',
          takkada: 'Made from the order after you check it',
          others: 'Your staff types it',
        },
      ],
      disclaimer:
        "Showing schemes on a customer's own link needs Personal party links and Schemes, which are separate add-ons.",
    },
    planPointer: {
      plan: 'Growth',
      note:
        'The order link is an add-on to Growth or Pro. Personal party links are a second add-on. We share both prices on the demo call. The price below is for the Growth plan alone.',
    },
    faqs: [
      {
        q: 'Does my customer have to install an app or make an account?',
        a:
          "No. The link opens in the browser on the customer's phone. There is no password. On the shared link they type a name and a 10-digit mobile number. A customer's own link already has the name, so they only confirm the mobile number.",
      },
      {
        q: 'Which rates does the customer see?',
        a:
          'You choose. The link can show Tally rates, the last rate you billed for each item, one of your Tally price levels, or prices you type for the link. You can also hide prices and quote later. All rates are shown before GST.',
      },
      {
        q: 'Can one customer see different rates from the others?',
        a:
          'Yes, with the Personal party links add-on. Each customer gets a separate link, and you choose the prices or price level on it. You can also set a link discount. If a scheme gives more than the link discount, the scheme applies.',
      },
      {
        q: 'Does the order go into Tally by itself?',
        a:
          'No. It waits in Customer orders until someone on your team taps Create order or Create invoice. If you tap Reject, nothing goes to Tally. A new buyer can be added to your books from the order, with the name, GST number and phone filled in.',
      },
      {
        q: 'Are the free goods added when I make the order?',
        a:
          'Not on a sales order. The customer sees the free goods in the cart, but Create order leaves them out, and Takkada tells you so. You add them when you bill the order.',
      },
      {
        q: 'Can I send every customer their link together?',
        a:
          "Yes, with the Personal party links and Own WhatsApp number add-ons. Switch on Send broadcasts in WhatsApp settings, then open the Customers tab and tap the send button. Customers with no phone number, or who haven't agreed to broadcasts, are left out. Without your own number, you can still copy each link and send it yourself.",
      },
      {
        q: 'Can I hide items that are out of stock?',
        a:
          'Yes. Switch off Show items that are out of stock in the link settings, and items with zero stock are hidden. Keep it on if the stock in your Tally is not correct. Customers never see your stock quantity on the link.',
      },
      {
        q: 'Can I tell customers when new stock comes in?',
        a:
          'Yes, with a WhatsApp broadcast to customers who agreed. Pick the items that came in, and Takkada first ticks the shops that buy such items. Each shop gets an Order Now button that opens its own link. It needs the Personal party links and Own WhatsApp number add-ons.',
      },
    ],
    seeAlso: {
      lead: 'Do your salesmen take the orders?',
      to: '/salesman-app-tally',
      label: 'See the salesman app for Tally',
    },
    relatedPosts: [
      {
        slug: 'whatsapp-order-link-for-distributors',
        title: 'WhatsApp Order Link for Distributors: Customers Place Orders, You Convert in Tally',
      },
      {
        slug: 'how-to-send-personal-order-link',
        title: 'How to Send a Personal Order Link to Each Party',
      },
      {
        slug: 'orders-by-phone-vs-orders-by-link',
        title: 'Orders by Phone Call vs Orders by Link',
      },
      {
        slug: 'salesman-order-to-tally-without-reentry',
        title: 'Salesman Order Taking Without Re-Entry: Punch It Once, Into Tally',
      },
    ],
    relatedPages: [
      {
        slug: 'schemes-tally',
        label: 'Schemes',
      },
      {
        slug: 'sales-order-on-mobile',
        label: 'Sales orders',
      },
      {
        slug: 'salesman-app-tally',
        label: 'Salesman app',
      },
      {
        slug: 'whatsapp-broadcast-tally',
        label: 'WhatsApp broadcasts',
      },
    ],
    priority: 0.9,
  },
  // ── Voucher approval (maker-checker), 2026-09-20 ──
  // Written from plan 2026-08-31-002, 2026-09-03-006 and 2026-09-08-005 (all
  // shipped) and the demo's Review request capture. Approvers are business
  // admins plus members with the Can approve vouchers switch.
  {
    slug: 'voucher-approval-before-tally',
    searchPhrase: 'Voucher approval before Tally',
    overline: 'APPROVALS',
    headline: 'Approve or reject vouchers from anywhere.',
    subheadline:
      'Review pending vouchers and make approval decisions directly from your phone. Keep control over business transactions without needing to be at your desk.',
    answerPoints: [
      'View vouchers waiting for approval',
      'Check voucher details before approving',
      'Approve or reject vouchers from your phone',
      'Choose who approves each kind of voucher',
      'Send a voucher back with a note',
    ],
    answer:
      "Voucher approval before Tally means a team member's invoice, order or receipt waits for you instead of posting. You choose which voucher kinds need a checker. The approver sees the party's dues and every line, corrects what is wrong, and approves, sends it back or declines. Only the approved save reaches your books.",
    waContext: 'feature-voucher-approval-before-tally',
    waMessage:
      'Hi, I want my team\'s invoices and orders to wait for my approval before they reach Tally. Can you show me how Takkada does it?',
    seo: {
      title: 'Voucher Approval Before Tally, From Your Phone | Takkada',
      description:
        "A team member's invoice, order or receipt waits for an approver before it reaches Tally. See the dues and every line, correct it, approve or send it back.",
    },
    llms: {
      section: 'Features',
      title: 'Voucher approval before Tally',
      summary:
        "Maker-checker approval for distributors on Tally: the owner ticks which of 14 voucher kinds need a checker and who approves each kind, a team member's save becomes a request, the approver reviews the party's dues and every line on the phone, edits if needed, and approves, sends back with a note or declines; only the approver's save is written into Tally, and every request keeps its history.",
    },
    footerLabel: 'Voucher approval',
    hero: { screen: 'maker-checker' },
    author: 'founder',
    datePublished: '2026-09-20',
    updated: '2026-12-27',
    walkthroughHeading: 'How a voucher gets approved',
    walkthrough: [
      {
        icon: 'Lock',
        title: 'Tick what needs approval',
        body:
          'In Settings, open Voucher approval and tick any of the 14 kinds, from sales invoices to GRNs. Then switch on Can approve vouchers for each approver and pick the kinds. One person can approve receipts and another purchase orders.',
        screen: 'member-permissions',
      },
      {
        icon: 'ListChecks',
        title: 'Staff save the entry',
        body:
          'Save sends the entry to the approver, and nothing goes to Tally yet. The staff member can see that it is waiting.',
        screen: 'godown-stock',
      },
      {
        icon: 'ShieldCheck',
        title: 'Check it, then approve or send it back',
        body:
          "You see the party's dues and last payment, and every line with rate and GST. On sales invoices, sales orders, purchase orders, receipts and payments, you can correct the entry before saving. Other kinds are approved as sent, or sent back with a note.",
        screen: 'maker-checker',
      },
      {
        icon: 'FileCheck2',
        title: 'The approved entry goes to Tally',
        body:
          'Once approved, the entry is sent to Tally. The request keeps a history of who sent it, who sent it back and who approved it.',
        screen: 'pending-orders',
      },
    ],
    comparison: {
      heading: 'What stands between a team member and your ledger',
      othersLabel: 'Other Tally mobile apps',
      rows: [
        {
          feature: "A team member's entry before it reaches Tally",
          takkada: 'Waits for an approver you named',
          others: 'Posts the moment it is saved',
        },
        {
          feature: 'Which entries need a checker',
          takkada: 'You tick them from 14 kinds, with an approver for each',
          others: 'All or nothing, if offered at all',
        },
        {
          feature: 'What the approver sees',
          takkada: "The party's dues and every line, editable on orders, sales invoices, receipts and payments",
          others: 'A summary, or the ledger afterwards',
        },
        {
          feature: 'Sending it back for a correction',
          takkada: 'With a note, to the person who made it',
          others: 'Delete it and ask him to redo it',
        },
        {
          feature: 'Record of who approved what',
          takkada: 'Kept on every request',
          others: 'Not kept',
        },
      ],
      disclaimer:
        'Checked on 20 September 2026 against the two Tally mobile apps distributors most often weigh against Takkada. Their products change, so check their current pages too.',
    },
    planPointer: {
      plan: 'Growth',
      note: 'Voucher approval is an add-on to Growth or Pro. We share its price on the demo call. Role-based access comes with both plans.',
    },
    faqs: [
      {
        q: 'Which vouchers can be put behind approval?',
        a: 'You can tick 14 kinds: sales invoices, sales orders and quotations, receipts, payments, purchase orders, purchase invoices, credit notes, debit notes, journal, contra, expenses, stock journals, delivery challans and GRNs. A receipt can need approval while a sales order does not.',
      },
      {
        q: 'Who can approve?',
        a: 'Every business admin with full access, and any member or limited admin you switch on with Can approve vouchers in Member Permissions, for the kinds you choose. An approver\'s own entry of those kinds saves straight away. A member without the switch still sees their own requests and where each one stands.',
      },
      {
        q: "Can I hold only my salesmen's receipts?",
        a: 'Yes, and you do not need the approval add-on for it. In Settings, open Invoices and switch on Salesman receipts need approval. Receipts from staff then wait until an Admin or Manager approves them. Ask your staff to update the app first.',
      },
      {
        q: 'Can the approver change the entry?',
        a: "Yes, on sales invoices, sales orders, purchase orders, receipts and payments. Other kinds are approved as sent, or sent back for a change. For those 5, the review opens the same form the maker filled, with the party's dues alongside, so a wrong rate or quantity is corrected there and then. The maker is told the request was approved with changes rather than finding out from the ledger.",
      },
      {
        q: 'What happens when it is sent back?',
        a: "The maker gets it back with the approver's note, fixes it and resubmits. The request keeps every step in its history, so a month later you can still see who sent what back and why. Declined requests stay on record too.",
      },
      {
        q: 'Does anything reach Tally before approval?',
        a: "No. The request sits outside your books as a draft the approver can read. Only the approver's save is written into Tally, as the voucher it was always going to be, under your normal number series.",
      },
    ],
    relatedPosts: [
      {
        slug: 'restrict-salesman-access-tally',
        title: 'How to Restrict Salesman Access in Tally Without Locking Him Out of His Job',
      },
      {
        slug: 'salesman-order-to-tally-without-reentry',
        title: 'Salesman Order Taking Without Re-Entry: Punch It Once, Into Tally',
      },
      {
        slug: 'credit-limit-for-retailers',
        title: 'Credit Limit for Retailers: How Distributors Set, Enforce and Adjust It',
      },
    ],
    priority: 0.8,
  },
  // ── AI collection calls, 2026-09-20, rewritten 2026-12-27 ── Listed in
  // HELD_PAGES (feature-pages.test.js), which says what to settle before the
  // rewrite is published. Written from the shipped screens. No rate is printed
  // (the rupee guard) and the charge is on connected minutes.
  {
    slug: 'ai-collection-calls',
    searchPhrase: 'AI collection calls',
    overline: 'RECOVER',
    headline: 'Let AI call customers about overdue payments.',
    subheadline:
      'Tick overdue customers and AI calls them in the language you set. If they promise an amount and a date, Takkada saves both.',
    answerPoints: [
      'Tick overdue customers and tap AI call',
      'Turn on automatic calls for overdue customers',
      'Set the hours and days for automatic calls',
      'See the amount and date they promise',
      'Let AI call again after a missed promise',
    ],
    answer:
      "AI collection calls are phone calls that Takkada places to customers with overdue bills. You tick the customers and tap AI call, or turn on automatic calls. What the customer says is saved under their name, and beside your team's own follow-ups when the Recovery dashboard is on. It is an add-on to Growth or Pro.",
    waContext: 'feature-ai-collection-calls',
    waMessage:
      'Hi, I use Tally and want to see AI calls for my overdue customers. Please show me how it works and tell me the price.',
    seo: {
      title: 'AI Collection Calls for Overdue Tally Bills | Takkada',
      description:
        'AI collection calls for customers with overdue bills in Tally. Tick customers or turn on automatic calls. The amount and date they promise is saved.',
    },
    llms: {
      section: 'Features',
      title: 'AI collection calls',
      summary:
        'AI phone calls to customers with overdue bills in Tally. Tick customers and tap AI call, or turn on automatic calls with your own hours, days and monthly limit. One language per business, chosen from 12. Each call is saved with a result, a note, and any promised amount and date. Add-on on any plan. Connected minutes are charged.',
    },
    footerLabel: 'AI collection calls',
    hero: { screen: 'collect-customers' },
    author: 'founder',
    datePublished: '2026-09-20',
    updated: '2026-09-20',
    walkthroughHeading: 'How AI collection calls work',
    walkthrough: [
      {
        icon: 'Wallet',
        title: 'Tick the customers to call',
        body:
          'In Collect, open Remind many. Tick overdue customers or a Tally group, up to 50 customers at a time, and tap AI call. Check the total overdue and the charge per minute, then tap Call now.',
        screen: 'remind-many-ai-call',
      },
      {
        icon: 'CalendarClock',
        title: 'Turn on automatic calls',
        body:
          'In Collect settings, open AI calls and switch on Call overdue parties automatically. Then open Who gets chased and mark customers High for a call every 3 days, or Low for every 10. Each customer gets 4 calls a month at most. You can change all 3 numbers.',
        screen: 'ai-calls-automatic',
      },
      {
        icon: 'MessageCircle',
        title: 'Read what the customer said',
        body:
          'Each call is saved as Will pay, No answer, Wrong number, Disputes amount, Refused or Other, with a note. If the customer gives an amount and a date, both are saved as a promise. Recordings are deleted after 24 hours.',
        screen: 'followup-log',
      },
      {
        icon: 'CheckCheck',
        title: 'Call again when a promise is missed',
        body:
          'When a promised date passes, Takkada checks your Tally receipts. If the promised amount has not come, the AI calls again from the next day. You can change the number of days or switch this off.',
        screen: 'ai-calls-missed-promises',
      },
    ],
    // The demo call itself (Ronak, 2026-09-20). `peaks` is the recording's own
    // RMS in 64 buckets, read off the file with ffmpeg, so the picture is this
    // call and not an ornament. Re-read it if the file is ever replaced.
    listen: {
      overline: 'DEMO CALL',
      heading: 'Listen to the AI ask for a payment',
      body: 'The AI gives the business name and the amount due, and asks when it will be paid. The call is 82 seconds long.',
      src: '/assets/audio/ai-collection-call-demo.mp3',
      duration: 82,
      peaks: [
        0.12, 0.58, 0.74, 0.9, 0.63, 1, 0.29, 0.14, 0.45, 0.72, 0.9, 0.58, 0.69, 0.41, 0.31, 0.12,
        0.41, 0.76, 0.88, 0.85, 0.36, 0.35, 0.12, 0.52, 0.77, 0.87, 0.95, 0.54, 0.32, 0.33, 0.12,
        0.12, 0.94, 0.75, 0.95, 0.76, 0.18, 0.33, 0.12, 0.61, 0.77, 0.59, 0.78, 0.62, 0.19, 0.26,
        0.12, 0.12, 0.77, 0.77, 0.75, 0.45, 0.29, 0.12, 0.73, 0.71, 0.59, 0.31, 0.12, 0.35, 0.72,
        0.56, 0.12, 0.23,
      ],
      caption: 'Recorded on our own demo line.',
    },
    comparison: {
      heading: 'Calling overdue customers with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Calling the customer',
          takkada: 'Tap AI call, or turn on automatic calls',
          others: 'Your staff calls',
        },
        {
          feature: 'Saving a promise',
          takkada: 'Amount and date saved under the customer',
          others: 'Your staff notes it down',
        },
        {
          feature: 'Following up a missed promise',
          takkada: 'Takkada checks receipts, then the AI calls again',
          others: 'Your staff checks and calls again',
        },
        {
          feature: 'A list of calls made',
          takkada: 'Excel or PDF with result, promise and minutes',
          others: 'Your staff keeps it',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note: 'AI calling is an add-on on any plan. We share its price on the demo call. The price below is for the Growth plan alone.',
    },
    faqs: [
      {
        q: 'Will the AI call my customers without asking me?',
        a: 'Automatic calls are off until you turn them on, and only customers you mark get them. Repeat calls are already on. If a customer misses a promise, gives no payment date or does not pick up, the AI calls again. You can switch off both in Collect settings.',
      },
      {
        q: 'Which languages can I choose?',
        a: 'You can choose Hindi, English, Assamese, Bengali, Odia, Marathi, Gujarati, Punjabi, Tamil, Telugu, Kannada or Malayalam. It is set to Hindi at the start. You choose one language for the whole business, and every customer is called in it.',
      },
      {
        q: 'What time will my customers get calls?',
        a: 'Automatic and repeat calls go out from 10 am to 6 pm, Monday to Saturday. You can change the hours and days. If you tap AI call yourself, the call goes out shortly, even at night or on a Sunday.',
      },
      {
        q: 'How many times will the AI call one customer?',
        a: 'The limit is 4 calls a month for each customer, and you can change it. If nobody picks up, the AI tries again after 15 minutes, up to 3 calls that day. These count in the 4. Customers you mark Gone case are called until they pay, with no monthly limit. A customer who asks the AI not to call is not called again.',
      },
      {
        q: 'What happens if the customer disputes the amount?',
        a: 'The call is saved as Disputes amount, with the reason if the customer gives one. The team member assigned to that customer gets a notification. If nobody is assigned, you get it. Nothing changes in Tally.',
      },
      {
        q: 'Can the customer pay during the call?',
        a: 'No. The AI asks for the payment but does not take it. If the customer asks for details, Takkada can send their open bills on WhatsApp after the call. This needs the Own WhatsApp number add-on.',
      },
      {
        q: 'What does it cost?',
        a: 'AI calling is an add-on to Growth or Pro, and we share the price on the demo call. You pay for connected minutes, counted in half minutes. If someone else picks up, those minutes count too. The app shows the charge per minute before you tap Call now.',
      },
    ],
    relatedPosts: [
      {
        slug: 'customer-follow-up-log-for-collections',
        title: 'Keep a Follow-up Log Against Every Outstanding Customer',
      },
      {
        slug: 'promise-to-pay-tracking-distributors',
        title: 'Promise to Pay: Record It, Date It, Know When It Was Broken',
      },
      {
        slug: 'daily-collection-brief-for-distributor-owners',
        title: 'The Morning Collection Brief: What to Look at Before the First Call',
      },
      {
        slug: 'bakaya-kaise-vasool-kare-distributor',
        title: 'Bakaya Kaise Vasool Kare: Distributor Collection Guide',
      },
    ],
    priority: 0.8,
  },
];
