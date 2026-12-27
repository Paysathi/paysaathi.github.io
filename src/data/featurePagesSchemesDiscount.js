// Schemes and discount pages (2026-09-25). Same engine and same contract as
// the other batches; read the header of src/data/featurePages.js first.
//
// Four pages, one group on the hub and in the header menu ("Schemes and
// discount", src/data/featureGroups.js). Copy is grounded in the app:
//   fmcg-module-tally        lib/models/stock_item_billing_config.dart,
//                            lib/utils/billing_break_even_calculator.dart
//   autoparts-billing-tally  lib/models/autoparts_config.dart,
//                            lib/utils/autoparts_stock_display.dart
//   ladder-discount-tally    lib/utils/ladder_discount.dart
//   schemes-tally            lib/models/scheme_catalogue_models.dart,
//                            lib/services/scheme_catalogue_service.dart
//
// Claims discipline: every one of these is sold as a paid add-on and the
// add-on price is NOT on the public rate card, so no page names a figure and
// planPointer points at the lowest plan with voucher creation (Momentum).
// If any of the four is still stage-only on the day this merges, add its slug
// to HELD_PAGES in src/data/__tests__/feature-pages.test.js with the reason.
//
// Every screen named here is a demo-company capture exported through
// scripts/exportScreens.mjs from mockups/ (see handoff README). None carries a
// phone number, GSTIN or real party.

/** @type {import('./featurePages').FeaturePage[]} */
export const SCHEMES_DISCOUNT = [
  {
    slug: 'schemes-tally',
    searchPhrase: 'scheme management for Tally',
    overline: 'SCHEMES',
    headline: 'Set up schemes once and apply them while billing.',
    subheadline:
      "Takkada adds the free goods or discount when a bill or sales order qualifies. You can also track what each supplier's scheme still owes you.",
    answerPoints: [
      'Give free goods on a set quantity',
      'Set discounts by quantity or by bill value',
      'Apply the same schemes on sales orders',
      "Track what a supplier's deal still owes you",
      'See what each scheme cost you',
    ],
    answer:
      'Takkada does scheme management for Tally in five kinds: a free item, a different item free, a quantity discount, a bill value discount and a supplier deal. You set the items, dealers and dates once. When a bill or sales order qualifies, the free goods or discount are added to it. Schemes is an add-on to Growth or Pro.',
    waContext: 'feature-schemes-tally',
    waMessage:
      'Hi, I use Tally and run schemes for my dealers. Please show me how free goods and quantity discounts are added to a bill in Takkada, and tell me the price.',
    seo: {
      title: 'Scheme Management for Tally Distributors | Takkada',
      description:
        'Scheme management for Tally: free goods, quantity and bill value discounts added on bills and sales orders, supplier deals tracked, and the cost of each scheme.',
    },
    llms: {
      section: 'Features',
      title: 'Schemes on Tally billing',
      summary:
        'Five kinds of scheme for distributors on Tally: free item, a different item free, quantity discount, bill value discount, and supplier deals. A scheme has its items, dealers and dates, and is applied by itself on sales invoices and sales orders. The free item reaches Tally as a line with zero rate. A second running scheme on the same item and dealers cannot be started. Supplier deals show earned, received and pending. Reports show the cost of each scheme and what suppliers owe. Add-on to Growth or Pro.',
    },
    footerLabel: 'Schemes',
    hero: { screen: 'scheme-free-noodles' },
    author: 'founder',
    datePublished: '2026-09-25',
    updated: '2026-12-27',
    walkthroughHeading: 'How schemes work',
    walkthrough: [
      {
        icon: 'ListChecks',
        title: 'Pick the kind of scheme',
        body:
          'In Settings, open Schemes and tap New scheme. Choose Free item, A different item free, Quantity discount, Bill value discount or Supplier deal. Each kind has an example under it, such as buy 10 packets and get 1 free.',
        screen: 'scheme-list-kinds',
      },
      {
        icon: 'CalendarClock',
        title: 'Set items, dealers and dates',
        body:
          'Pick the items or an item group, choose all dealers, a group or single dealers, and set the dates. Takkada shows the scheme back in plain words with an example. Save it as a draft, or tap Save and start.',
        screen: 'scheme-clash-warning',
      },
      {
        icon: 'PackageCheck',
        title: 'Bill as usual',
        body:
          "When the quantity qualifies, the free item shows as a line marked FREE, or the discount shows on the item with the scheme's name. Tap the name if you want to remove the scheme from that bill. It works the same way on a sales order.",
        screen: 'scheme-free-rice',
      },
      {
        icon: 'Wallet',
        title: 'Track a supplier deal',
        body:
          "Enter what the supplier promised: a fixed rate, a piece target or a value target. Takkada counts your purchases in those dates and shows Earned, Received and Pending. When the supplier's credit note is in Tally as a debit note, tap Tag credit note.",
        screen: 'supplier-deal-detail',
      },
    ],
    comparison: {
      heading: 'Running schemes with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Free goods on a bill',
          takkada: 'Added when the quantity qualifies',
          others: 'Your staff adds the free quantity',
        },
        {
          feature: 'Discount by quantity',
          takkada: 'Picked from the slabs you set',
          others: 'From a price level with quantity slabs, or typed by your staff',
        },
        {
          feature: 'Who gets the scheme',
          takkada: 'Only the dealers you chose',
          others: 'A price level set on the party, or your staff remembers',
        },
        {
          feature: 'Two schemes on one item',
          takkada: "The second one can't be started for the same dealers",
          others: 'Your staff has to notice',
        },
        {
          feature: 'What suppliers owe you',
          takkada: 'Earned, received and pending for each deal',
          others: 'Your staff keeps an Excel sheet',
        },
        {
          feature: 'Cost of a scheme',
          takkada: 'Scheme cost report, by scheme and customer',
          others: 'Your staff adds it up from the bills',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Schemes is an add-on to Growth or Pro. We share its price on the demo call. The price below is for the Growth plan alone.',
    },
    faqs: [
      {
        q: 'How does the free item reach Tally?',
        a:
          'It goes as a separate line on the sales voucher, with the free quantity and a rate of zero, so your stock in Tally goes down correctly. If Tally refuses it, the voucher type may not allow zero value entries. Tally Sync tells you which setting to change.',
      },
      {
        q: 'What if an item is already in another scheme?',
        a:
          "Takkada names the running scheme and won't start the new one for the same item and dealers. You can still save it as a draft and start it after the first one ends. An item scheme and a bill value discount can both apply on one bill.",
      },
      {
        q: 'What happens to the scheme when an order is billed?',
        a:
          "The bill or challan made from the order keeps the scheme the order had. If you bill only part of the order, the free goods come with the bill that completes it. Quotations and credit notes don't take schemes.",
      },
      {
        q: "Can a salesman give a scheme to a dealer who doesn't qualify?",
        a:
          "No. Takkada checks the dealer, date, item and quantity, and adds the scheme only if they match. A salesman can remove a scheme from a bill but can't add one.",
      },
      {
        q: 'How do I see what a scheme cost me?',
        a:
          'Open the Scheme cost report and pick the dates. It lists each scheme and customer with the number of invoices, the free quantity and the discount given. You can export it to Excel or PDF.',
      },
      {
        q: 'Can I stop a scheme before its end date?',
        a:
          "Yes. Switch it off in the Schemes list, or archive it if you don't need it any more. Bills already made are not changed, and they still show in the Scheme cost report.",
      },
      {
        q: 'Does a supplier deal make an entry in Tally?',
        a:
          "No. It only tracks what you should get. You book the supplier's credit note in Tally as a debit note, then tag it to the deal. If you track by target, the supplier owes nothing until the first target is reached, and the top target reached pays on everything bought.",
      },
      {
        q: 'Can I tell my dealers about a scheme on WhatsApp?',
        a:
          'Yes, with a WhatsApp broadcast to the dealers who agreed. Pick a scheme running today, and each dealer gets it with an Order Now button. Dealers who are not in the scheme are left out. It needs Own WhatsApp number, the customer order link and Personal party links, which are add-ons.',
      },
    ],
    relatedPosts: [
      {
        slug: 'ladder-discount-fmcg-company-schemes',
        title: 'Ladder Discount for FMCG Distributors Passing Company Schemes',
      },
      {
        slug: 'scheme-credit-note-gst-distributors',
        title:
          'Scheme Credit Note GST Treatment: When a Payout Reduces Tax and When It Only Moves Money',
      },
    ],
    relatedPages: [
      {
        slug: 'whatsapp-broadcast-tally',
        label: 'WhatsApp broadcasts',
      },
      {
        slug: 'fmcg-module-tally',
        label: 'FMCG module',
      },
      {
        slug: 'ladder-discount-tally',
        label: 'Ladder discount',
      },
      {
        slug: 'order-booking-app-tally',
        label: 'Customer order link',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'fmcg-module-tally',
    searchPhrase: 'MRP-based billing for Tally',
    overline: 'FMCG MODULE',
    headline: 'Simplify FMCG order management and billing with Tally.',
    subheadline:
      'Manage everyday FMCG sales operations, from order booking to billing. Handle products, pricing and schemes more easily while keeping your transactions updated in Tally.',
    answerPoints: [
      'Manage FMCG products and stock',
      'Handle retailer orders and sales',
      'Set MRP and retail margin for each item',
      'Stop discounts above the maximum you set',
    ],
    // 58 words.
    answer:
      "MRP-based billing for Tally is what Takkada's FMCG module does: each item carries its printed MRP, the retailer's margin, a maximum for two trade discounts and the salesman's commission. When a salesman bills, the margin comes off the MRP on its own. The two discounts are typed on the line, and anything above your maximum is refused.",
    waContext: 'feature-fmcg-module-tally',
    waMessage:
      'Hi, I distribute FMCG and my rates come from MRP, margin and trade discounts. Can you show me how the FMCG module prices a bill and stops a salesman giving more discount than I allow?',
    seo: {
      title: 'MRP-Based Billing for Tally Distributors | Takkada',
      description:
        "MRP-based billing for Tally: set MRP, retail margin and a maximum for two discounts per item. The margin comes off on its own and the rate stays locked.",
    },
    llms: {
      section: 'Features',
      title: 'FMCG module: MRP-based billing on Tally',
      summary:
        "MRP-driven billing for FMCG distributors on Tally. Each stock item carries printed MRP, retailer margin (a divisor), a maximum for two trade discounts (D1, D2) and an item-wise salesman commission. The margin comes off the MRP by itself when the item is added, and the rate is then locked for everyone. D1 and D2 are typed on the line and refused above the maximum. Works on the phone and in computer billing. Tally receives the rate and one discount percentage.",
    },
    footerLabel: 'FMCG module',
    hero: { screen: 'fmcg-margin-sheet' },
    author: 'founder',
    datePublished: '2026-09-25',
    updated: '2026-12-27',
    walkthroughHeading: 'How MRP-based billing works',
    walkthrough: [
      {
        icon: 'LayoutGrid',
        title: 'Set the MRP, margin and maximums',
        body:
          "Set the printed MRP, retail margin, the maximum for D1 and D2, and the salesman's commission. Open Billing Module in Settings and go group by group, or set them on the item's own page. Only the owner's login can change them.",
        screen: 'fmcg-config-group',
      },
      {
        icon: 'Activity',
        title: 'The margin comes off the MRP',
        body:
          'Add the item to a bill and the margin comes off by itself. With an MRP of 10 and a 20% margin, the retailer pays 8.33. The bill shows the MRP as the rate and 16.7% as the discount. The rate is then locked for everyone, you included.',
        screen: 'fmcg-margin-on-bill',
      },
      {
        icon: 'ShieldCheck',
        title: 'Extra discount stops at your maximum',
        body:
          'To give more, the salesman opens Item Discount and types Discount 1 or Discount 2. The maximum for each shows above the boxes. If yours is 5%, a higher figure shows Cannot exceed 5% and is not accepted.',
        screen: 'fmcg-discount-over-maximum',
      },
    ],
    comparison: {
      heading: 'MRP-based billing with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Rate from MRP and margin',
          takkada: 'The margin comes off the MRP when you add the item.',
          others: 'Rates typed into a price level, and typed again when the MRP changes.',
        },
        {
          feature: 'A maximum on the discount',
          takkada: 'Maximum shown on the sheet. A higher figure is refused.',
          others: 'No maximum on the discount box.',
        },
        {
          feature: 'Who may change the margin',
          takkada: 'Only the business admin.',
          others: 'Anyone allowed to change price levels.',
        },
        {
          feature: 'Salesman commission on each item',
          takkada: 'Percent for each item, shown in Team Sales.',
          others: 'Worked out in a separate sheet.',
        },
      ],
      disclaimer:
        'Comparison describes a desktop-only Tally setup without a mobile companion. Your own workflow may differ.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'The FMCG module is an add-on to any plan with invoice creation from the phone, which starts here. The add-on is priced on the demo call.',
    },
    faqs: [
      {
        q: 'Why is the margin divided and not subtracted?',
        a: "Because a retailer's margin is stated on his cost, not on MRP. A 20% margin means he sells at 100 what he bought at 83.33. Subtracting 20% would give him 80 and hand him 25%. The app uses the divisor so the number on the bill is the number you agreed.",
      },
      {
        q: 'What are D1 and D2?',
        a: 'They are two extra discounts, taken one after the other after the margin. You set the maximum for each on the item. They do not come off by themselves. The person making the bill types them in Item Discount, and an empty box means 0%.',
      },
      {
        q: 'Can anyone change the rate on a bill?',
        a: 'No, not once the retail margin is on the line. The rate is locked for everyone, the owner too, on invoices, orders and quotations. Only the two discounts can change the price, up to the maximum you set. To change the rate itself, change the MRP or margin on the item.',
      },
      {
        q: 'Does it work on computer billing?',
        a: 'Yes. The computer form takes off the same margin, locks the rate and checks the same two maximums as the phone. You need the Desktop Entry add-on, and it opens in a browser without the web login in Pro. We share the add-on price on the demo call.',
      },
      {
        q: 'What does the salesman see when he tries to give more?',
        a: 'The Item Discount sheet shows the maximum you set for each of the two discounts. If yours is 5% and he types more, the app says Cannot exceed 5% and does not accept it.',
      },
      {
        q: 'Does the MRP go into Tally?',
        a: "The MRP is kept in Takkada against the stock item and is GST-inclusive, as printed on the pack. The voucher that reaches Tally carries the list rate and the discount percentage; Tally's own item master is not changed by the module.",
      },
    ],
    relatedPosts: [],
    priority: 0.8,
  },

  {
    slug: 'autoparts-billing-tally',
    searchPhrase: 'cost-plus pricing for Tally',
    overline: 'AUTOPARTS BILLING',
    headline: 'Make automobile spare parts billing faster and easier',
    subheadline:
      'Set a markup on your last purchase cost and Takkada works out the selling price. Choose the price level on each bill, and find parts by name or part number.',
    answerPoints: [
      'Set a markup by company, group or part',
      'Find a part by name or part number',
      'Choose the price level on each bill',
      'Keep billing records updated in Tally',
    ],
    // 59 words.
    answer:
      "Cost-plus pricing for Tally in Takkada's AutoParts billing reads each part's latest purchase cost from Tally, ex-GST and per base unit, and applies a markup set at the company, the stock group or the item, whichever is most specific. Two markups give two selling prices, and you can choose the price level on each bill.",
    waContext: 'feature-autoparts-billing-tally',
    waMessage:
      'Hi, I sell auto parts and my selling price is cost plus a markup that differs by brand. Can you show me how AutoParts billing in Takkada handles price changes when a new consignment lands?',
    seo: {
      title: 'Cost-Plus Pricing for Tally: AutoParts Billing | Takkada',
      description:
        'Selling price from the last purchase cost in Tally plus a markup per company, group or item. Two price levels, and cost hidden from the counter.',
    },
    llms: {
      section: 'Features',
      title: 'AutoParts billing: cost-plus pricing on Tally',
      summary:
        "Cost-plus pricing for parts distributors on Tally. The latest purchase cost is read from Tally per base unit, ex-GST; a markup set at company, stock group or item level gives the selling price; a second markup gives a second price level, chosen on each bill, order or quotation. A Price Changes screen lists parts whose cost moved. Cost and markup are shown only to full-access members and to staff who may see purchase bills or purchase orders.",
    },
    footerLabel: 'AutoParts billing',
    hero: { screen: 'auto-inventory' },
    author: 'founder',
    datePublished: '2026-09-25',
    updated: '2026-12-27',
    walkthroughHeading: 'How AutoParts billing works',
    walkthrough: [
      {
        icon: 'LayoutGrid',
        title: 'Set your markup',
        body:
          'In AutoParts billing, set a company default markup. You can then set a different one for a stock group or for a single item. Takkada uses the item\'s markup first, then the group\'s, then the default. If you exclude an item, it is billed at its normal price.',
        screen: 'auto-markup-setup',
      },
      {
        icon: 'Activity',
        title: 'Check what changed after a purchase',
        body:
          'Takkada reads the cost per unit, without GST, from the latest purchase bill in Tally. When the cost changes, the selling price changes too. Tap Price changes to see the old and new cost of each part for the last 90 days. Changes over 10% are marked.',
        screen: 'auto-price-changes',
      },
      {
        icon: 'Lock',
        title: 'Choose the price level on the bill',
        body:
          'A second markup gives a second selling price. The bill opens on the party\'s own level. To change it for this bill, open Filters while adding items and pick another AutoParts price level. All the parts take the new price, except rates you typed yourself. The party\'s own level stays the same.',
        screen: 'auto-bill-price-level',
      },
    ],
    comparison: {
      heading: 'Cost-plus pricing with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Selling price when the cost changes',
          takkada: 'Worked out again from the new purchase, and listed part by part.',
          others: 'You change the price list yourself.',
        },
        {
          feature: 'Different markups for different brands',
          takkada: 'One markup for each stock group, and another for an item if needed.',
          others: 'You type the rates into the price list for each group.',
        },
        {
          feature: 'Hiding cost from staff',
          takkada: 'Cost and markup shown only to full-access members and staff you allow to see purchases.',
          others: "Set in Tally's user security.",
        },
        {
          feature: 'How a bill was priced',
          takkada: 'Cost, markup and purchase date are kept on the line.',
          others: 'The bill has the rate and discount.',
        },
      ],
      disclaimer:
        'Comparison describes a desktop-only Tally setup without a mobile companion. Your own workflow may differ.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'AutoParts billing is an add-on to any plan with invoice creation from the phone, which starts here. The add-on is priced on the demo call.',
    },
    faqs: [
      {
        q: 'Can I change the price level on one bill?',
        a: 'Yes, on a bill, order or quotation. Open Filters while adding items and pick the other AutoParts price level. If you choose a level on an order, the challan and bill made from it keep that level. The computer form has the same box, with the Desktop Entry add-on.',
      },
      {
        q: 'Can I search by part number?',
        a: 'Yes. Type the part number, the name or the alias from Tally in the item search. The part number and alias also show in grey under each item, so you can tell two parts with similar names apart before you add one.',
      },
      {
        q: 'Which purchase sets the cost?',
        a: "The most recent purchase voucher for that part in Tally, per base unit, ex-GST. If you buy the same part from several suppliers, a preferred supplier can be set so the cost follows that supplier's bills rather than whichever arrived last.",
      },
      {
        q: 'Can I keep some parts on a fixed rate?',
        a: 'Yes. An item can be excluded from AutoParts pricing, in which case it takes the ordinary rate from its Tally price level, whatever its stock group or the company default says. The exclusion is per item and can be lifted later.',
      },
      {
        q: 'Does an old invoice change when the cost changes?',
        a: "No. Each line stores the cost, markup and purchase date it was priced from. Reopening a saved invoice, sales order or challan shows the price it was billed at, not today's, so a customer's copy and yours always agree.",
      },
      {
        q: 'What does the salesman see?',
        a: 'The selling price for the price level on the bill, the unit and whether GST is included. Cost and markup show only to members with full access and to staff who can see purchase bills or purchase orders.',
      },
    ],
    relatedPosts: [],
    priority: 0.8,
  },

  {
    slug: 'ladder-discount-tally',
    searchPhrase: 'ladder discount in Tally',
    overline: 'LADDER DISCOUNT',
    headline: 'Apply up to three discounts on one bill line.',
    subheadline:
      'Type discounts like 10 + 5 + 4 on a line and Takkada shows the total, 17.92%. The bill prints each discount, and Tally gets the total.',
    answerPoints: [
      'Type up to 3 discounts on a line',
      'See the price after each discount',
      'Name the second and third discount yourself',
      'Print each discount and the total percent',
      'Stop staff from changing the first discount',
    ],
    answer:
      'A ladder discount in Tally through Takkada is up to 3 discounts on one bill line, applied one after the other. With 10%, 5% and 4%, the total comes to 17.92%. Takkada works this out as you type. The bill PDF prints each discount and the total, and Tally gets the total as one discount.',
    waContext: 'feature-ladder-discount-tally',
    waMessage:
      'Hi, my trade gives discounts like 10 + 5 + 4 on one line. Can you show me how Takkada works out the total and sends it to Tally?',
    seo: {
      title: 'Ladder Discount in Tally: 3 Discounts on a Line | Takkada',
      description:
        'Ladder discount in Tally: type up to 3 discounts on a bill line, like 10 + 5 + 4. Takkada works out the total percent, prints each one and sends it to Tally.',
    },
    llms: {
      section: 'Features',
      title: 'Ladder discount on Tally invoices',
      summary:
        "Up to three discounts on one bill line, applied one after the other. 10% + 5% + 4% comes to 17.92%, rounded to two decimals. Works on invoices, sales orders and quotations. The PDF prints each discount and the total percent, and Tally receives the total as one discount. The owner can name the second and third discount, and can lock the rate and first discount for staff. Discounts by quantity or bill value are in Schemes. Add-on. Can't run together with the FMCG module.",
    },
    footerLabel: 'Ladder discount',
    hero: { screen: 'ladder-bill-print' },
    author: 'founder',
    datePublished: '2026-09-25',
    updated: '2026-12-27',
    walkthroughHeading: 'How ladder discount works',
    walkthrough: [
      {
        icon: 'ListChecks',
        title: 'Type the discounts on the line',
        body:
          "Tap the discount on an item to open Item Discount. Type 10, 5 and 4 in the three boxes. Takkada shows the price after each discount and the total, 17.92%. Leave a box empty if you don't need it.",
        screen: 'ladder-sheet-filled',
      },
      {
        icon: 'CheckCheck',
        title: 'Check the total on the summary',
        body:
          'The invoice summary shows 10% + 5% + 4% and the total on the line. GST is worked out on the price after the total discount. Tally gets the rate and one discount, 17.92%.',
        screen: 'ladder-summary',
      },
      {
        icon: 'FileCheck2',
        title: 'Name the discounts on your bill',
        body:
          'In Settings, open Invoices and tap Discount step names. Type your own names for the second and third discount, such as QD and CD, up to 16 letters. They become the column headings on the bill PDF.',
        screen: 'ladder-step-names',
      },
      {
        icon: 'Lock',
        title: 'Lock the first discount for staff',
        body:
          "Turn on Lock rate and first discount for staff, on the same page. Staff can then change only the second and third discount. Set each item's first discount in First discount by item, and it fills on its own when staff make a bill.",
        screen: 'ladder-staff-lock',
      },
    ],
    comparison: {
      heading: 'Three discounts in Tally and in Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Discount boxes on a line',
          takkada: '3',
          others: '1',
        },
        {
          feature: 'Working out 10 + 5 + 4',
          takkada: 'Shown as you type',
          others: 'Done on a calculator first',
        },
        {
          feature: 'What the customer sees',
          takkada: 'Each discount and the total percent',
          others: 'One percent',
        },
        {
          feature: 'Staff changing the first discount',
          takkada: 'Locked if you turn on the switch',
          others: 'Staff can type any percent',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada, a TDL or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Ladder discount is an add-on to Growth or Pro. We share the price on the demo call. The price below is for the Growth plan alone.',
    },
    faqs: [
      {
        q: 'Can I set discounts by quantity or bill value?',
        a:
          'Use Schemes for that. There you set quantity slabs or a discount on the bill value, with dates and the customers who get it. Ladder discount is for discounts you type on the line, one after the other.',
      },
      {
        q: 'How is the total worked out?',
        a:
          'Each discount is taken from the price left after the one before it. At a rate of 100, 10% leaves 90, 5% leaves 85.50 and 4% leaves 82.08. So the total is 17.92%. Takkada rounds the total to two decimals.',
      },
      {
        q: 'Does Tally show three discounts?',
        a:
          "No. The Tally voucher shows the rate and the total discount, such as 17.92%. You don't need a TDL in Tally for this. The three discounts stay on the bill in Takkada and on the PDF you give your customer.",
      },
      {
        q: 'Where can I use it?',
        a:
          'You can use it on invoices, sales orders and quotations. If you make a bill from an order, the discounts come along. Purchase bills and credit notes take one discount on each line.',
      },
      {
        q: 'Can I use it with the FMCG module?',
        a:
          "No. A company can have ladder discount or the FMCG module, and the two can't run together. Take the FMCG module if your rate starts from MRP and the retailer's margin. Ladder discount is for you if you give two or three discounts on your own rate.",
      },
      {
        q: 'Can staff still give extra discount after I lock it?',
        a:
          "Yes, in the second and third boxes. The rate and the first discount are fixed for them. If you have not set a first discount for an item, staff see 0%. The lock does not apply to the owner's login.",
      },
    ],
    relatedPosts: [
      {
        slug: 'what-is-ladder-discount',
        title: 'What Is Ladder Discount? Meaning, Formula and Worked Example',
      },
      {
        slug: 'ladder-discount-in-tally-invoices',
        title: '10% + 5% + 2%, Shown and Totalled Right: Ladder Discount in Tally Invoices',
      },
      {
        slug: 'how-to-set-up-named-ladder-discounts',
        title: 'How to Set Up Named Ladder Discounts on an Invoice',
      },
      {
        slug: 'compound-discount-calculator-vs-invoice',
        title: 'Calculating Compound Discount on a Calculator vs on the Invoice',
      },
    ],
    relatedPages: [
      {
        slug: 'schemes-tally',
        label: 'Schemes',
      },
      {
        slug: 'fmcg-module-tally',
        label: 'FMCG module',
      },
      {
        slug: 'autoparts-billing-tally',
        label: 'AutoParts billing',
      },
    ],
    priority: 0.8,
  },
];
