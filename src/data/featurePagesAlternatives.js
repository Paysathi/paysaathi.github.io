// Alternative landing pages (plan Phase 5). Same engine and same contract as
// the feature batches; read the header of src/data/featurePages.js first.
//
// These two pages are the only ones on the site that name a competitor inside
// the page engine, and they opt into it explicitly through `namesCompetitor`.
// The deck guardrail keeps competitors unnamed in sales material, but the site
// already names them on /tally-mobile-app-comparison and across the vs-blog
// cluster, and a page that will not say the name of the product someone is
// searching for an alternative to cannot answer the query. The guard in
// src/data/__tests__/feature-pages.test.js allows exactly one name per page and
// fails on any second one, so an alternative page cannot drift into a roundup.
//
// Every ✔/✘ below traces to pitch-deck/competitor-analysis-2026-08.md,
// re-verified 2026-08-08 under the fortnightly rule before this file shipped:
//
//   Livekeeping. App Store version history read through the latest entry. The
//   release notes cover creating an e-way bill or e-invoice with an editable
//   shipping address, editing HSN on creation, editing and cancelling Tally
//   vouchers, stock journal and physical stock, and WhatsApp reminders on
//   outstanding bills. That reading is out of date. Their own site, read again
//   on 27 December 2026, lists cancelling an e-invoice, changing the vehicle on
//   an e-way bill and extending it, and purchase bills. Do not write a row that
//   denies them any of these.
//
//   Biz Analyst. Their own site confirms per-device, per-Tally-licence billing
//   and lists the voucher types the app creates, which do not include credit or
//   debit notes. Their site, help manual and store listings still do not show
//   e-invoice or e-way bill generation; the capability is founder-confirmed
//   2026-08-06 and both pages here credit them with it. Do not write a row
//   saying they cannot generate.
//
// What neither page says: that Takkada can close an e-way bill. GSTN Advisory
// No. 668 of 29 July 2026 put the closure facility in abeyance, so nobody has
// it. Cancellation is the true claim and the true differentiator.
//
// Tone rule that matters more here than anywhere else on the site: no cheap
// shots (CLAUDE.md §5), and never deny the other app something it does. Where
// Takkada stops, say plainly what Takkada does (owner, 2026-12-27). A
// comparison a reader can catch exaggerating loses the sale it was written to
// win.

/** @type {import('./featurePages').FeaturePage[]} */
export const ALTERNATIVES = [
  {
    slug: 'biz-analyst-alternative',
    namesCompetitor: 'Biz Analyst',
    searchPhrase: 'Biz Analyst alternative',
    overline: 'COMPARISON',
    headline: 'Biz Analyst alternative for distributors who run the whole day from the phone.',
    subheadline:
      'Both apps show your Tally on a phone and make vouchers. Takkada adds a computer version, credit and debit notes, van loading and supplier bills read from a PDF.',
    // 56 words. Entity-first, answers in sentence one, and concedes the two
    // real Biz Analyst strengths inside the citation-eligible passage rather
    // than burying them further down.
    answer:
      'Takkada is the Biz Analyst alternative for distributors who also want billing on a computer, van loading and supplier bills from a PDF. Both apps show your Tally on a phone, make vouchers and send reminders. Takkada also makes credit and debit notes, prints the van loading sheet, and posts UPI payments into Tally as receipts.',
    waContext: 'feature-biz-analyst-alternative',
    waMessage:
      'Hi, I am on Biz Analyst right now. Can you show me what Takkada adds, from billing and dispatch to UPI collection back into Tally?',
    seo: {
      title: 'Biz Analyst Alternative for Distributors (2027) | Takkada',
      description:
        'Biz Analyst alternative for Tally distributors: billing, e-invoice cancel, credit notes, dispatch loading, salesmen and UPI collection, on mobile and web.',
    },
    llms: {
      section: 'Key pages',
      title: 'Biz Analyst alternative',
      summary:
        'Takkada compared with Biz Analyst for Indian distributors on Tally. Both read Tally on mobile, create vouchers and send reminders. Takkada adds a browser version, credit and debit notes, van loading, supplier bills read from a PDF, and UPI payments posted into Tally as receipts. Takkada is billed per plan with 1 user, and then for each added user. It needs a connection for most work, but keeps a new sales bill, a shop check-in or a delivery proof made without signal and sends it later.',
    },
    footerLabel: 'Biz Analyst alternative',
    hero: { screen: 'customer-analytics' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'Where the two apps stop being the same',
    walkthrough: [
      {
        icon: 'FileCheck2',
        title: 'Cancel an e-invoice from the bill',
        body:
          'Make the e-invoice and the e-way bill from the phone. If an e-invoice is wrong, open the bill within 24 hours, tap Cancel GST doc and pick a reason. The bill is cancelled too, so make a new one.',
        screen: 'invoice-correct-menu',
      },
      {
        icon: 'Lock',
        title: 'Limit each salesman to his own parties',
        body:
          'You set what each person can see and enter. Limit a salesman to chosen parties and godowns, and switch off See profit and cost to hide your margin.',
        screen: 'member-permissions-scope',
      },
      {
        icon: 'Send',
        title: 'Send from your own WhatsApp number',
        body:
          'With the Own WhatsApp number add-on, reminders go out from your business number on the days you set. On Pro, new invoices go from it too. Without the add-on, you send by hand from your phone.',
        image: '/assets/screenshots/whatsapp-dispatch-mockup.webp',
        alt: 'An invoice going out on WhatsApp with a UPI payment link attached to it',
        width: 600,
        height: 1243,
      },
      {
        icon: 'CheckCheck',
        title: 'Post UPI receipts against the bill',
        body:
          'With the UPI payment collection add-on, the customer pays on the link in the bill. The receipt goes into Tally against that bill, or against several bills when one payment covers them.',
        screen: 'party-detail',
      },
      {
        icon: 'FileCheck2',
        title: 'Save a sales bill without internet',
        body:
          'If the internet drops when you save a sales bill, Takkada keeps it on the phone. It goes by itself when the internet is back, and gets its bill number then. Orders and receipts still need internet.',
        screen: 'invoice-summary',
      },
    ],
    comparison: {
      heading: 'Takkada and Biz Analyst, side by side',
      othersLabel: 'Biz Analyst',
      rows: [
        {
          feature: 'Tally data on a phone',
          takkada: 'Yes. A new sales bill saved without internet is sent later',
          others: 'Yes',
        },
        {
          feature: 'Automatic payment reminders',
          takkada: 'On WhatsApp, from your own number (paid add-on)',
          others: 'Yes',
        },
        {
          feature: 'Voucher creation from mobile into Tally',
          takkada: 'Over 15 voucher types, with credit and debit notes',
          others: 'Sales, purchase, orders, receipts, payments, journals and delivery notes. Credit and debit notes are not in their manual',
        },
        {
          feature: 'Generate e-invoice and e-way bill from the phone',
          takkada: 'Yes',
          others: 'Yes, added recently',
        },
        {
          feature: 'Cancel an e-invoice or e-way bill from the phone',
          takkada: 'Yes, with the reason the GST portal needs',
          others: 'Not mentioned on their website, manual or store pages',
        },
        {
          feature: 'Online payment from customers',
          takkada: 'Yes, at zero MDR, with a paid add-on',
          others: 'Yes. Their store page lists UPI, cards and wallets',
        },
        {
          feature: 'Receipt posted into Tally automatically',
          takkada: 'Yes, with the same add-on',
          others: 'Not mentioned on their website, manual or store pages',
        },
        {
          feature: 'Purchase bill photo or PDF into a Tally voucher',
          takkada: 'Yes',
          others: 'Not mentioned on their website, manual or store pages',
        },
        {
          feature: 'How it is billed',
          takkada: 'Per plan with 1 user. Each added user is charged yearly',
          others: 'Per mobile device, per Tally licence. Each added device is charged yearly',
        },
      ],
      disclaimer:
        'Biz Analyst details checked on 27 December 2026 on their website, their help manual, and their Play Store and App Store pages. E-invoice and e-way bill come from an article by a Tally services firm in Ahmedabad, not from Biz Analyst. Apps change, so check their current pages too.',
    },
    planPointer: {
      plan: 'Pro',
      note:
        'Web login, Dispatch Load and Team Sales sit together on Pro, while Growth already covers vouchers, e-invoice and PDF import. Own WhatsApp number, email dispatch and UPI collection are add-ons on either plan.',
    },
    faqs: [
      {
        q: 'Is Takkada better than Biz Analyst?',
        a: 'It depends on what you need. If you want to see your books and remind customers, both apps do it. Takkada suits you better if you also want a computer version, credit and debit notes, van loading, or supplier bills read from a PDF.',
      },
      {
        q: 'Can I keep my Tally exactly as it is if I switch?',
        a: 'Yes. Takkada sits on top of your existing Tally installation the same way Biz Analyst does, through a connector on the machine Tally already runs on. Your company data, your voucher numbering, your ledger groups and your existing entries stay where they are. Nothing is migrated and nothing is rewritten, so switching is a matter of pointing a second app at the same books.',
      },
      {
        q: 'Can I use Takkada without internet?',
        a: 'Yes, for some work. Pages open with the last saved figures. If you save a new sales bill, a shop check-in or a delivery proof without signal, Takkada keeps it on the phone and sends it later. Orders and receipts need internet.',
      },
      {
        q: 'How do the two compare on price?',
        a: 'Biz Analyst charges for each mobile device on each Tally licence. Takkada charges for the plan, which comes with 1 user, and then for each added user. Count the people who need a login and ask both for a yearly total. Check what is included too, since some of our features are add-ons.',
      },
      {
        q: 'Does the UPI collection really cost nothing?',
        a: 'There is zero MDR on UPI collections, no transaction cap and no monthly fee. The feature is a paid add-on with a yearly price, on Growth or Pro. No percentage is taken out of any receipt.',
      },
    ],
    relatedPosts: [
      {
        slug: 'takkada-vs-biz-analyst',
        title: 'Takkada vs Biz Analyst: Tally Mobile App Feature Comparison (2027)',
      },
      {
        slug: 'best-tally-add-on-apps-for-distributors-2026',
        title: 'Best Tally Mobile Add-On Apps for Distributors (2027)',
      },
      {
        slug: 'zero-mdr-upi-collection-for-distributors-india',
        title: 'Zero MDR UPI Collection for Indian Distributors: What 0% Actually Means',
      },
      {
        slug: 'payment-collection-app-for-distributors-india',
        title: 'Payment Collection App for Distributors India: The 2027 Reality',
      },
      {
        slug: 'tally-remote-access-vs-mobile-app',
        title: 'Tally Remote Access vs a Mobile App for Distributors',
      },
    ],
    priority: 0.9,
  },

  {
    slug: 'livekeeping-alternative',
    namesCompetitor: 'Livekeeping',
    searchPhrase: 'Livekeeping alternative',
    overline: 'COMPARISON',
    headline:
      'Livekeeping alternative with van loading and UPI collection.',
    subheadline:
      'Both apps make bills and cancel e-invoices from the phone, and read supplier bills from a PDF. Takkada also loads your vans and posts UPI payments into Tally.',
    answer:
      'Takkada is the Livekeeping alternative for distributors who load vans and collect payments in the same app. Both apps make Tally vouchers, make and cancel e-invoices, and read supplier bills from a PDF. Takkada adds van loading from pending orders, sales bills saved without internet, and UPI payments posted into Tally against the bill.',
    waContext: 'feature-livekeeping-alternative',
    waMessage:
      'Hi, we use Livekeeping now. Can you show me what Takkada adds, from van loading to UPI payments posted into Tally?',
    seo: {
      title: 'Livekeeping Alternative for Distributors (2027) | Takkada',
      description:
        'Livekeeping alternative for Tally distributors. See both apps side by side: vouchers, e-invoice, supplier bills, van loading and UPI collection.',
    },
    llms: {
      section: 'Key pages',
      title: 'Livekeeping alternative',
      summary:
        'Takkada compared with Livekeeping for Indian distributors on Tally. Both make vouchers from mobile, including credit and debit notes, make and cancel e-invoices, and read supplier bills from a PDF. Takkada has 300 free e-invoices and e-way bills a year in Growth and 600 in Pro. Takkada adds van loading from pending orders, sales bills saved without internet, and UPI collection posted into Tally.',
    },
    footerLabel: 'Livekeeping alternative',
    hero: { screen: 'payment-behaviour' },
    author: 'founder',
    datePublished: '2026-08-08',
    updated: '2026-12-27',
    walkthroughHeading: 'What Takkada adds to mobile billing',
    walkthrough: [
      {
        icon: 'Truck',
        title: 'Load the van from pending orders',
        body:
          'On Pro, open Dispatch, tick the pending orders and add them to a van. Print the loading sheet, then make the bills for every shop from one screen.',
        screen: 'van-loading',
      },
      {
        icon: 'FileCheck2',
        title: 'Save a sales bill without internet',
        body:
          'If the internet drops when you save a sales bill, Takkada keeps it on the phone. It goes by itself when the internet is back, and gets its bill number then.',
        screen: 'invoice-summary',
      },
      {
        icon: 'Send',
        title: 'New invoices go on WhatsApp by themselves',
        body:
          'On Pro, with the Own WhatsApp number add-on, a new Tally invoice goes to the customer on WhatsApp as a PDF. If you have UPI payment collection, the payment link goes with it.',
        image: '/assets/screenshots/whatsapp-dispatch-mockup.webp',
        alt: 'An invoice PDF dispatched to a retailer on WhatsApp with a payment link',
        width: 600,
        height: 1243,
      },
      {
        icon: 'QrCode',
        title: 'Take UPI payments at zero MDR',
        body:
          'With the UPI payment collection add-on, the customer pays from any UPI app. There is no MDR, no transaction limit from us and no monthly fee.',
        screen: 'settlements',
      },
      {
        icon: 'CheckCheck',
        title: 'Post the receipt against the bill',
        body:
          'The receipt for a UPI payment goes into Tally against the right bill. If one payment covers 3 bills, all 3 are settled.',
        screen: 'party-detail',
      },
    ],
    comparison: {
      heading: 'Takkada and Livekeeping, side by side',
      othersLabel: 'Livekeeping',
      rows: [
        {
          feature: 'Tally data on a phone',
          takkada: 'Yes',
          others: 'Yes',
        },
        {
          feature: 'Voucher creation from mobile into Tally',
          takkada: 'Over 15 voucher types, with credit and debit notes',
          others: '14 types, with credit and debit notes',
        },
        {
          feature: 'Generate e-invoice and e-way bill from the phone',
          takkada: 'In both plans, 300 or 600 free documents a year',
          others: 'Yes',
        },
        {
          feature: 'Cancel an e-invoice or e-way bill from the phone',
          takkada: 'Yes, both',
          others: 'E-invoice yes, within 24 hours. For e-way bills their page gives the rule but not the steps',
        },
        {
          feature: 'UPI payment link on every invoice',
          takkada: 'Yes, at zero MDR, with a paid add-on',
          others: 'Not mentioned on their website or Play Store page',
        },
        {
          feature: 'Receipt posted into Tally automatically',
          takkada: 'Yes, with the same add-on',
          others: 'Not mentioned on their website or Play Store page',
        },
        {
          feature: 'New invoice sent on WhatsApp by itself',
          takkada: 'Yes, from your own number, on Pro with a paid add-on',
          others: 'You share it on WhatsApp. Automatic sending is not mentioned',
        },
        {
          feature: 'Purchase bill photo or PDF into a Tally voucher',
          takkada: 'Yes, and bank statements, in both plans',
          others: 'Yes in Pro. Bank statements are in Pro Plus',
        },
        {
          feature: 'Limit a person to chosen godowns',
          takkada: 'Yes',
          others: 'Set for each company. Godown limits are not mentioned',
        },
      ],
      disclaimer:
        'Livekeeping details checked on 27 December 2026 on livekeeping.com, its pricing and feature pages, and its Play Store page. Apps change, so check their current pages too.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'E-invoice, e-way bill and unlimited bank statement import are included starting on Growth. UPI payment collection is an add-on available on either plan.',
    },
    faqs: [
      {
        q: 'What does Takkada do that Livekeeping does not mention?',
        a: 'Their pages do not mention van loading from pending orders, UPI payments posted into Tally, or invoices that go on WhatsApp by themselves. Takkada has all three. Van loading and automatic invoices are on Pro. UPI collection and your own WhatsApp number are add-ons.',
      },
      {
        q: 'How many free e-invoices come with Takkada?',
        a: 'Both plans include e-invoice and e-way bill. Growth has 300 free documents a year and Pro has 600, counting both kinds together. If you make many more than 600 a year, ask us for the extra charge before you decide.',
      },
      {
        q: 'Do I have to change anything in my Tally to switch?',
        a: 'No. Both products work the same way, through a connector running on the machine that already has Tally on it, reading and writing against your existing company. Your voucher numbering, ledger groups, stock items and history stay exactly as they are. You can run both for a period if you want to compare them on the same books before deciding, which is what we normally suggest.',
      },
      {
        q: 'Can Takkada close an e-way bill from the phone?',
        a: 'No. GSTN planned a facility to close e-way bills from 1 August 2026. Advisory No. 668 of 29 July 2026 then put it in abeyance, so no app can offer it now. Cancelling an e-way bill or an e-invoice is separate, and you can do both from the phone within 24 hours.',
      },
      {
        q: 'What can I do with an e-way bill in Takkada?',
        a: 'You can make an e-way bill from the phone and cancel it within 24 hours. To change the vehicle, change the transporter or extend the bill, use the e-way bill portal. E-way bills are in both plans, Growth and Pro.',
      },
    ],
    relatedPosts: [
      {
        slug: 'takkada-vs-livekeeping',
        title: 'Takkada vs Livekeeping: Tally Mobile App Feature Comparison (2027)',
      },
      {
        slug: 'gst-compliance-on-mobile-for-distributors',
        title:
          "GST Compliance on Mobile for Distributors: What's Possible, What's Not, and Where Phones Beat Desktops",
      },
      {
        slug: 'zero-mdr-upi-collection-for-distributors-india',
        title: 'Zero MDR UPI Collection for Indian Distributors: What 0% Actually Means',
      },
      {
        slug: 'ledger-reconciliation-tally-distributor',
        title: "Ledger Reconciliation in Tally: Match Your Books to the Party's",
      },
      {
        slug: 'best-tally-add-on-apps-for-distributors-2026',
        title: 'Best Tally Mobile Add-On Apps for Distributors (2027)',
      },
    ],
    priority: 0.9,
  },
];
