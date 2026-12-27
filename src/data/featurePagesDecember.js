// Feature pages added in December 2026: billing, stock, collection, reports and
// team pages for parts of the app that had no page of their own. Same shape and
// same rules as featurePages.js, which spreads this list into FEATURE_PAGES.
//
// Keep this file JSX-free and free of React imports.

/** @type {import('./featurePages.js').FeaturePage[]} */
export const DECEMBER_PAGES = [
  {
    slug: 'ask-takkada',
    searchPhrase: 'Tally AI assistant',
    overline: 'AI ASSISTANT',
    headline: 'Ask Takkada about your dues, stock and sales.',
    subheadline:
      'Tap AI in the search bar and type or speak your question. Takkada answers from your Tally books and can fill a bill or receipt for you to save.',
    answerPoints: [
      'Type in English or Hinglish, or tap the mic',
      'See who owes you and whom to pay',
      'Record a receipt or payment and tap Save',
      'Open an invoice form with the items filled',
      'Download a list answer in Excel or PDF',
    ],
    answer:
      'Ask Takkada is a Tally AI assistant inside the Takkada app. It answers questions about dues, payments, stock, sales and expenses from the synced copy of your Tally. Ask it to prepare a receipt, payment, order or invoice too. You check it first, and nothing is saved or sent until you tap Save or Send.',
    waContext: 'feature-ask-takkada',
    waMessage:
      'Hi, I use Tally and want to ask questions about my dues and stock inside the Takkada app. Please show me how Ask Takkada works.',
    seo: {
      title: 'Tally AI Assistant Inside the Takkada App | Ask Takkada',
      description:
        'Ask who owes you, what to pay and what is in stock, by typing or speaking. This Tally AI assistant also fills a receipt or bill for you to check and save.',
    },
    llms: {
      section: 'Features',
      title: 'Ask Takkada (AI inside the app)',
      summary:
        "An AI assistant inside the Takkada app. The business admin taps AI in the search bar and types a question in English or Hinglish, or speaks it. It answers on dues, supplier payments, cash and bank, stock by godown, sales, expenses and this year's profit so far. It prepares receipts and payments to save, and opens invoice, order and quotation forms already filled. Reminders, payment links, statements and AI calls go out only after a tap on Send. List answers download in Excel or PDF. Free until 1 April 2027 with a monthly credit limit.",
    },
    footerLabel: 'Ask Takkada',
    hero: { screen: 'home' },
    author: 'founder',
    datePublished: '2026-12-27',
    updated: '2026-12-27',
    walkthroughHeading: 'How Ask Takkada works',
    walkthrough: [
      {
        icon: 'MessageCircle',
        title: 'Tap AI and ask your question',
        body:
          'The AI button is at the right end of the search bar on Home. Type your question, or tap the mic and speak. You can write "Sharma Traders ka kitna baaki hai?" and get the balance. What you speak shows in the box first, so you can correct it before you tap Send.',
        screen: 'ask-takkada-start',
      },
      {
        icon: 'Send',
        title: 'Send a reminder from the answer',
        body:
          'Ask who owes you the most and Takkada lists the customers with their amounts. Use the buttons to remind a customer, send a payment link or statement, or place an AI call. Takkada shows who it will go to, and you tap Send. Each button shows only if your company has that feature. WhatsApp sends need the Own WhatsApp number add-on.',
        copyOnly: true,
      },
      {
        icon: 'FileCheck2',
        title: 'Record a receipt or payment',
        body:
          'Type "Record 5,000 received from Sharma Traders in cash". Takkada shows the entry on a card. Check it and tap Save, or tap Cancel. If you save a receipt or payment by mistake, tap Undo on the same card.',
        copyOnly: true,
      },
      {
        icon: 'ListChecks',
        title: 'Get a bill filled for you',
        body:
          "Say the party, items, quantity and rate, then tap Open in form. The invoice, order or quotation opens with these filled. If you don't say a rate, Takkada fills the item's usual rate. Check the bill and save it as you normally do.",
        screen: 'add-items',
      },
    ],
    comparison: {
      heading: 'Finding an answer in Tally and in Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'What one customer owes',
          takkada: 'Ask by name, typing or speaking',
          others: "Open the customer's ledger in Tally",
        },
        {
          feature: 'Suppliers to pay this week',
          takkada: 'Ask who you have to pay this week',
          others: 'Open Bills Payable and check due dates',
        },
        {
          feature: 'Recording a cash receipt',
          takkada: 'Say it, check the card, tap Save',
          others: 'Enter a receipt voucher',
        },
        {
          feature: 'Reminding a late customer',
          takkada: 'Tap Remind under the answer, then Send',
          others: 'Print or send a reminder from Tally',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Ask Takkada is free on Growth and Pro until 1 April 2027. It comes with the AI assistant, which is an add-on after that date. We share the price on the demo call.',
    },
    faqs: [
      {
        q: 'What can I ask?',
        a:
          "You can ask who owes you, which suppliers to pay, your cash and bank balance, item stock by godown and your best sellers. Ask for the last rate you gave a customer, or for any bill or day's entries. It also answers where you spent money and which customers stopped buying.",
      },
      {
        q: 'Can I ask about profit?',
        a:
          "Yes, for this year so far. The profit from 1 April up to a date comes with Ask Takkada, but not the profit of one month alone. Sales by customer, margins and monthly trends need the MIS Insights add-on, and we share its price on the demo call. It can't give balance sheet or GST figures yet.",
      },
      {
        q: 'Can it save an entry or send a message without asking me?',
        a:
          'No. A receipt or payment waits on a card until you tap Save. The same goes for reminders, payment links, statements and AI calls, which wait until you tap Send. Invoices, orders and quotations open in their usual form, and you save them there.',
      },
      {
        q: 'Do I need a Claude account?',
        a:
          'No. Ask Takkada works inside the Takkada app with your usual login. If you already use Claude, you can connect Takkada to it as well and ask from there. Claude can also import several supplier bills in one chat.',
      },
      {
        q: 'Does it work when the Tally computer is off?',
        a:
          'Yes. Your Tally stays on your computer. Takkada keeps a synced copy, so your phone works even when the computer is off. Answers are as fresh as the last sync. An entry you save reaches Tally when the computer is on again.',
      },
      {
        q: 'Can my staff use it?',
        a:
          "No. Only the business admin of the company sees the AI button, because the answers cover dues, bank balance and profit for the whole business. Staff and salesman logins don't see it.",
      },
      {
        q: 'Is there a limit on questions?',
        a:
          'Yes. You get a set number of free credits each month, with a limit for each day. A line in the chat shows how many are left. When they are used up, it tells you when they start again.',
      },
    ],
    relatedPosts: [
      {
        slug: 'how-to-check-party-outstanding-tally-mobile',
        title: 'How to Check Party Outstanding in Tally on Mobile',
      },
      {
        slug: 'tally-me-profit-kaise-dekhe',
        title: 'Tally Me Profit Kaise Dekhe: Item, Bill Aur Mahine Ka Profit',
      },
      {
        slug: 'does-takkada-change-my-tally',
        title: 'Does Takkada Change or Touch My Tally Data?',
      },
    ],
    relatedPages: [
      {
        slug: 'ai-agent-for-tally-prime',
        label: 'AI agent for Tally',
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
        slug: 'import-purchase-from-pdf',
        label: 'Import purchase from PDF',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'batch-expiry-tally',
    searchPhrase: 'Batch and expiry in Tally',
    overline: 'STOCK AND GODOWNS',
    headline: 'Pick batches by expiry date while billing from your phone.',
    subheadline:
      'The batch that expires first is at the top of the list, with its stock, MRP and dates. Expired batches go last, and the app asks before you sell one.',
    answerPoints: [
      'Tap Fill oldest first to split the quantity',
      'Set a price for each batch',
      'Type a batch number to find the item',
      'Open a batch to see all its bills',
      'See batches that expire within 60 days',
    ],
    answer:
      'Batch and expiry in Tally come into Takkada along with your stock. While billing, you see each batch with its stock, MRP, Mfg and expiry, and the nearest expiry comes first. You can split one line over several batches, set a price for each batch, and see every bill a batch came in or went out on.',
    waContext: 'feature-batch-expiry-tally',
    waMessage:
      'Hi, I keep items batch-wise in Tally. Please show me how Takkada lists batches by expiry on the bill and sets a price for each batch.',
    seo: {
      title: 'Batch and Expiry in Tally: Pick by Expiry While Billing',
      description:
        'See batch and expiry in Tally from your phone. Nearest expiry comes first on the bill. Set a price for each batch and open every bill of a batch.',
    },
    llms: {
      section: 'Features',
      title: 'Batch and expiry for Tally',
      summary:
        'Batch-wise billing on a phone for items kept in batches in Tally. The batch list shows stock, MRP, Mfg and expiry, nearest expiry first and expired batches last. Fill oldest first splits a line over several batches and skips expired ones. With Price by batch on, a bill takes the saved batch price, else MRP, else last sold price, else item rate. Search by batch number, batch history with every bill and a running balance, and a mark on batches that expire within 60 days.',
    },
    footerLabel: 'Batch and expiry',
    hero: { screen: 'batch-pick-sheet' },
    author: 'founder',
    datePublished: '2026-12-27',
    updated: '2026-12-27',
    walkthroughHeading: 'How batches work on a bill',
    walkthrough: [
      {
        icon: 'PackageCheck',
        title: 'Pick the batch on the bill',
        body:
          'On the item line, open the Batch box and tap Pick. Each batch shows its stock, MRP, Mfg and expiry. Set quantities yourself, or tap Fill oldest first. Filling starts from the nearest expiry and skips expired batches.',
        screen: 'batch-box-open',
      },
      {
        icon: 'Wallet',
        title: 'Set a price for each batch',
        body:
          'Turn on Price by batch in Settings, Invoices. Then open the item, go to the Godown tab and tap Set price on a batch. If a batch has no saved price, the bill takes its MRP, then the last sold price, then the item rate. Mfg and expiry print on the bill.',
        screen: 'item-batches',
      },
      {
        icon: 'BarChart3',
        title: 'Find a batch and all its bills',
        body:
          'In Items, type at least 3 characters of the batch number and tap the batch. Batch history lists every bill it came in or went out on, with date, party, quantity and balance. For a recall, it shows which parties bought the batch.',
        screen: 'batch-history',
      },
    ],
    comparison: {
      heading: 'Batch-wise billing with Tally alone and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Picking a batch',
          takkada: 'On your phone, nearest expiry first',
          others: 'From the batch list at the Tally computer',
        },
        {
          feature: 'One line from several batches',
          takkada: 'Fill oldest first, or set each quantity',
          others: 'Each batch and quantity entered on the voucher',
        },
        {
          feature: 'Price of a batch',
          takkada: 'Saved price, else MRP, last sold price or item rate',
          others: 'Entered on the voucher',
        },
        {
          feature: 'Finding an item by batch number',
          takkada: 'Type 3 characters in Items or while billing',
          others: 'Batch reports at the Tally computer',
        },
        {
          feature: 'All bills of one batch',
          takkada: 'Batch history, with party and balance',
          others: 'Batch voucher report at the Tally computer',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Batches work on Growth, for items with Maintain in batches turned on in Tally. Stock value by expiry comes with MIS Insights. We share its price on the demo call.',
    },
    faqs: [
      {
        q: 'What do I need to turn on in Tally?',
        a:
          'Turn on Maintain in batches for the item in Tally. Its batches then show in Takkada with their stock, and with MRP, Mfg and expiry where Tally has them. The Batch box shows for these items on the bill. Batch numbers on invoices in Settings shows the box for all items.',
      },
      {
        q: 'Does Takkada stop staff from selling an expired batch?',
        a:
          'No, but it asks. Expired batches are tagged Expired and stay at the end of the list. If someone picks one, the app gives the expiry date and asks "sell anyway?" before the bill is saved. Fill oldest first never picks an expired batch.',
      },
      {
        q: 'How do I add batches when goods come in?',
        a:
          'On a GRN or purchase bill, pick a batch you have or type a new one, then enter its Mfg and expiry. For stock with no batch, open the item and tap Add batch. That stock moves into the batch and the total stays the same. If you enter more than the godown has without a batch, the quantity is added as new stock.',
      },
      {
        q: 'Where do I see stock that will expire soon?',
        a:
          'Open the item and go to the Godown tab. Under each godown, a batch with 60 days or less left shows the days left, and an old one shows Expired. Stock health lists stock value by expiry for all items. It needs Full access. Part of the MIS Insights add-on. Ask us to switch it on for your business.',
      },
      {
        q: 'Can staff change the price of a batch?',
        a:
          'Staff who can make sales bills or orders can set a batch price, unless you have fixed them to price level rates. If they type a new rate for a batch on a bill, Takkada remembers it for the next bill. Batch prices stay in Takkada and do not go to Tally.',
      },
      {
        q: 'Which entries can carry a batch?',
        a:
          'Sales bills, orders, quotations, delivery challans, credit notes, debit notes, purchase bills, GRNs and stock journals. A purchase order has no batch, because you know the batch only when goods arrive. Bills made from a GRN keep its batches.',
      },
    ],
    relatedPosts: [
      {
        slug: 'batch-wise-billing-for-tally',
        title:
          'Batch-wise Billing for Tally: Batch Number, Mfg Date, Expiry and MRP Rate on the Invoice',
      },
      {
        slug: 'how-to-pick-batch-show-mfg-expiry-on-invoice',
        title: 'How to Pick a Batch on an Invoice and Show Mfg and Expiry on the PDF',
      },
      {
        slug: 'expiry-register-vs-billing-with-batch',
        title: 'Tracking Expiry in a Register vs Seeing It While You Bill',
      },
      {
        slug: 'batch-wise-mrp-fmcg-mrp-revision',
        title: 'Batch-wise MRP for FMCG Distributors After an MRP Revision',
      },
    ],
    relatedPages: [
      {
        slug: 'tally-app-for-pharma-distributors',
        label: 'Pharma distributors',
      },
      {
        slug: 'price-list-tally',
        label: 'Price lists',
      },
      {
        slug: 'godown-wise-stock-on-mobile',
        label: 'Godown wise stock',
      },
      {
        slug: 'barcode-in-tally-prime',
        label: 'Barcode labels',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'credit-control-tally',
    searchPhrase: 'Credit control in Tally',
    overline: 'RECOVER',
    headline: 'Stop bills over the credit limit and track follow-ups.',
    subheadline:
      'Set a credit limit for each customer, and Takkada refuses a sales bill that crosses it. Your team saves every call, visit and promised date under the customer.',
    answerPoints: [
      'Set a credit limit on each customer',
      'Stop sales bills that cross the limit',
      'Save calls, visits and promised dates',
      'Read who to follow up each morning',
      'Check how much each person recovered',
    ],
    answer:
      "Credit control in Tally has 2 parts with Takkada. A sales bill made in Takkada is refused when it takes the customer past the credit limit. Your team's follow-ups and the dates customers promised are kept in the Recovery dashboard. The limit check is in both plans, and the Recovery dashboard is an add-on.",
    waContext: 'feature-credit-control-tally',
    waMessage:
      'Hi, I use Tally and want bills to stop at the credit limit, with payment follow-ups in one place. Please show me how it works and tell me the price.',
    seo: {
      title: 'Credit Control in Tally for Distributors | Takkada',
      description:
        'Credit control in Tally: refuse sales bills over the credit limit, save follow-ups and promised dates, and see how much each person in your team recovered.',
    },
    llms: {
      section: 'Features',
      title: 'Credit control in Tally',
      summary:
        'Credit limit check for sales bills made in Takkada: a bill that takes the customer past the limit is refused, with the amount to collect now. The limit can be set in the app and is saved in Tally. Recovery dashboard (add-on): follow-up log, promised amount and date checked against Tally receipts, a brief each morning, and money recovered per team member.',
    },
    footerLabel: 'Credit control',
    hero: { screen: 'over-credit-limit' },
    author: 'founder',
    datePublished: '2026-12-27',
    updated: '2026-12-27',
    walkthroughHeading: 'How credit control works',
    walkthrough: [
      {
        icon: 'Wallet',
        title: 'Set the credit limit',
        body:
          'Open the customer, tap Edit Party and type the Credit limit. It is saved in Tally too. Leave it blank for no limit. For a cash-only customer, enter 1 rupee.',
        screen: 'party-credit-limit',
      },
      {
        icon: 'ShieldCheck',
        title: 'Turn on Credit limit check',
        body:
          'In Settings, open Invoices and switch on Credit limit check. A sales bill that crosses the limit is not saved. The app shows what the customer owes and how much to collect now to save the bill.',
        screen: 'credit-limit-check',
      },
      {
        icon: 'ListChecks',
        title: 'Log each follow-up',
        body:
          'With the Recovery dashboard add-on, open Customers in Collect and tap Log. Pick Call, WhatsApp, In person or Email, and what happened. If the customer promised to pay, enter the amount and date.',
        screen: 'followup-log',
      },
      {
        icon: 'CalendarClock',
        title: "Open Today's brief",
        body:
          "Today's brief is made each morning. It lists promises due today, follow-ups due, missed promises and the top overdue customers. Tap Share on WhatsApp to send it to your team.",
        screen: 'todays-brief',
      },
      {
        icon: 'BarChart3',
        title: 'See who recovered how much',
        body:
          'Tap Team in Customers. For each person you see the money recovered, the money still outstanding and the days taken to collect. An admin can move a customer from one person to another.',
        screen: 'recovery-team',
      },
    ],
    comparison: {
      heading: 'Credit control with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Changing a credit limit',
          takkada: 'From your phone, and it is saved in Tally',
          others: "In the customer's ledger in Tally",
        },
        {
          feature: 'A sales bill over the limit',
          takkada: 'Refused, with the amount to collect now',
          others: 'Follows the credit limit set in Tally',
        },
        {
          feature: 'Follow-up notes',
          takkada: 'Saved under the customer with name and time',
          others: 'Your staff keeps them',
        },
        {
          feature: 'Checking a promised payment',
          takkada: 'Takkada checks Tally receipts after the date',
          others: 'Your staff checks',
        },
        {
          feature: 'Recovery by each person',
          takkada: 'Recovered and outstanding, person by person',
          others: 'Your staff works it out',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'The credit limit check is in Growth and Pro. The Recovery dashboard is an add-on, and we share its price on the demo call. The price below is for the Growth plan alone.',
    },
    faqs: [
      {
        q: 'Does this stop bills made in Tally too?',
        a:
          'No. The check covers sales bills made in Takkada, on the phone or the computer. A bill entered in Tally follows the settings in your Tally. Sales orders and delivery challans are not stopped.',
      },
      {
        q: 'Can I still bill a customer who is over the limit?',
        a:
          'Yes, if they pay now. The app shows the least amount to collect, or you can take full payment for that bill. Once the payment is saved, the bill goes to Tally. Without a payment, the bill is removed.',
      },
      {
        q: 'What about customers with no credit limit?',
        a:
          'They are not checked. If the limit is already set in Tally, Takkada uses that. Otherwise, set it in Tally or in the app. The Credit limit check is off until you switch it on.',
      },
      {
        q: 'Who can change a credit limit?',
        a:
          'An admin, or a team member with full access. Other staff cannot change it. Only the business admin can switch the Credit limit check on or off.',
      },
      {
        q: 'How does Takkada know a customer missed a promise?',
        a:
          "After the promised date, Takkada adds up that customer's receipts in Tally. A promise paid in full is marked Paid, and one paid in part is marked Part paid. If nothing came, it is listed under Missed promises in the next morning's brief.",
      },
      {
        q: "How is each person's recovery counted?",
        a:
          "Recovered is the money that came from a customer after that person first contacted them. Overdue customers nobody has contacted are counted together under Nobody has chased. Tap a person's name to see their customers.",
      },
      {
        q: 'Do follow-ups and promises go into Tally?',
        a:
          'No. They stay in Takkada, and your team sees them in the app. You can download a report of all follow-ups in Excel or PDF. The credit limit is the only one of these details that goes to Tally.',
      },
    ],
    relatedPosts: [
      {
        slug: 'credit-limit-for-retailers',
        title: 'Credit Limit for Retailers: How Distributors Set, Enforce and Adjust It',
      },
      {
        slug: 'promise-to-pay-tracking-distributors',
        title: 'Promise to Pay: Record It, Date It, Know When It Was Broken',
      },
      {
        slug: 'payment-recovery-dashboard-for-distributors',
        title: 'A Payment Recovery Dashboard for Distributors: Parties, Bills, Habits, Team',
      },
      {
        slug: 'customer-follow-up-log-for-collections',
        title: 'Keep a Follow-up Log Against Every Outstanding Customer',
      },
    ],
    relatedPages: [
      {
        slug: 'ai-collection-calls',
        label: 'AI collection calls',
      },
      {
        slug: 'outstanding-receivables-on-mobile',
        label: 'Outstanding receivables',
      },
      {
        slug: 'payment-reminder-tally',
        label: 'Payment reminders',
      },
      {
        slug: 'receipts-and-cheques-tally',
        label: 'Receipts and cheques',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'dispatch-app-tally',
    searchPhrase: 'Dispatch app for Tally',
    overline: 'DISPATCH',
    headline: 'Load vans from pending orders and bill them together.',
    subheadline:
      "Tick pending orders, add them to a van and print the loading sheet. Enter what actually went, then make every shop's bill from one screen.",
    answerPoints: [
      'Tick pending orders by beat, shop or date',
      'Print a loading sheet and a slip for each shop',
      'Enter what went, with a reason for anything short',
      'Make all the bills for a van from one screen',
      'See which items to buy for waiting customers',
    ],
    answer:
      'Takkada works as a dispatch app for Tally. You tick pending sales orders, add them to a van and print its loading sheet. When the loader enters what went, you make the bills for all the shops together and they go to Tally. Anything short stays pending on the order. Dispatch comes with the Pro plan.',
    waContext: 'feature-dispatch-app-tally',
    waMessage:
      'Hi, I use Tally and want to load vans from my pending orders and bill them together. Please show me how Dispatch works in Takkada.',
    seo: {
      title: 'Dispatch App for Tally: Load Vans from Orders | Takkada',
      description:
        'Dispatch app for Tally: load a van from pending orders, print the loading sheet, enter what went, bill every shop together and see what to buy.',
    },
    llms: {
      section: 'Features',
      title: 'Dispatch app for Tally',
      summary:
        'Dispatch in Takkada loads a van from pending sales orders, delivery challans or sales invoices. Tick documents by beat, shop or date, set the drop order, vehicle and driver, and print a load list, load grid and drop slips. Key back what went with a reason for short items, then create the invoices for all shops from one screen, followed by e-invoices. A To buy list shows items customers are waiting for. Included in Pro. Challans for a whole van and Proof of Delivery are add-ons.',
    },
    footerLabel: 'Dispatch',
    hero: { screen: 'van-loading' },
    author: 'founder',
    datePublished: '2026-12-27',
    updated: '2026-12-27',
    walkthroughHeading: 'How Dispatch works',
    walkthrough: [
      {
        icon: 'ListChecks',
        title: 'Add orders to a van',
        body:
          "In Dispatch, open Add orders to a van. Pick a beat or a date, tick single orders, a whole shop or Select all, and tap Add to van. An order already on a van shows in grey with that van's name.",
        screen: 'dispatch-beats',
      },
      {
        icon: 'Truck',
        title: 'Set the route and print the sheet',
        body:
          'Drag the shops into delivery order, then enter the vehicle number, driver and salesman. Tap the print icon and choose Load list (one row per item), Load grid (shops down, items across) or Drop slips (one for each shop to sign). Takkada remembers your choice.',
        screen: 'van-print-options',
      },
      {
        icon: 'PackageCheck',
        title: 'Key back what went',
        body:
          'Press Van is loaded, then Key back what went. Each line already shows the ordered quantity, so you change only what was short. Pick a reason such as No stock, Vehicle full or Damaged, and tap Save what went out.',
        screen: 'dispatch-key-back',
      },
      {
        icon: 'FileCheck2',
        title: 'Make the bills for the van',
        body:
          'Tap Make invoices to see one bill per shop on Review invoices. Untick a shop to bill it later, then create the rest together. You can undo a bill until it reaches Tally. Once Tally has the bills, one button makes their e-invoices, if your e-invoice portal login is saved in Takkada.',
        screen: 'review-invoices',
      },
      {
        icon: 'Wallet',
        title: 'Check what to buy',
        body:
          'To buy lists the items customers are waiting for, with the short quantity, your stock and what is already on a van. Open an item to see who is waiting. To buy for one order, go back to the orders list, open the menu beside it and tap Transfer to PO.',
        screen: 'dispatch-to-buy',
      },
    ],
    comparison: {
      heading: 'Loading and billing a van with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Choosing orders for a van',
          takkada: 'Tick pending orders by beat, shop or date',
          others: 'Your staff makes the list from the pending orders report',
        },
        {
          feature: 'Loading sheet',
          takkada: 'Printed for the van, with a slip per shop',
          others: 'Your staff prepares it',
        },
        {
          feature: 'Short quantity',
          takkada: 'Entered with a reason, and stays pending on the order',
          others: 'Typed on each bill, and the order keeps the balance',
        },
        {
          feature: 'Billing the shops',
          takkada: 'All shops reviewed and billed from one screen',
          others: 'One bill at a time',
        },
        {
          feature: 'Same order loaded twice',
          takkada: "The order shows in grey with the other van's name",
          others: 'Your staff checks with each other',
        },
        {
          feature: "Transporter's LR",
          takkada: 'LR photo saved on the sales bill',
          others: 'LR number typed on the bill, paper copy filed',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Pro',
      note:
        'Dispatch and LR photo come with the Pro plan. Making challans for a whole van and Proof of Delivery are add-ons. We share their prices on the demo call.',
    },
    faqs: [
      {
        q: 'What happens to goods that could not be loaded?',
        a:
          "The bill is made only for the quantity that went. What's left stays pending on the order, so you can load it on the next van. If the customer doesn't want the balance, open the van, tap Write off and enter a reason. A write-off can't be undone.",
      },
      {
        q: 'We make the bill or challan before loading. Can we still use this?',
        a:
          "Yes. In Settings, open Dispatch and set Load the van from to Delivery challans or Sales invoices. The list then offers those documents from the date you set. You don't key back quantities on such a van. Press Van went out when it leaves.",
      },
      {
        q: 'Can I add more orders after the van is loaded?',
        a:
          "Yes, until the van goes out. Open the van's menu and tap Add more to this van. You can keep several vans open together, and Takkada asks which van the ticked orders should go on.",
      },
      {
        q: 'What if an order changes after it is on a van?',
        a:
          'Takkada shows a notice on the van with the shop and item that changed. You have to take those lines off before you can key back or bill.',
      },
      {
        q: "Can I save the transporter's LR with the bill?",
        a:
          'Yes, on the Pro plan. Switch on LR photo on sale invoices in Settings, Invoices. Then add a photo to the bill from the phone or the computer. Waiting for LR lists unpaid bills that still have no LR photo.',
      },
      {
        q: 'Does the driver need the app?',
        a:
          "No. You can type the driver's name on the van and give them the printed slips. If you want photos, returns and payments recorded at each shop, the driver needs a login and the Proof of Delivery add-on. A driver login counts as one user.",
      },
      {
        q: 'Can I do this on the computer?',
        a:
          "Yes. Pro includes the web login, so Dispatch opens in a computer browser. The Desktop Entry add-on also lets you use Takkada on a computer, but Dispatch itself needs Pro. You can pick orders, print, key back and bill there. The loading sheet also saves to Excel from the van's menu.",
      },
    ],
    relatedPosts: [
      {
        slug: 'dispatch-planning-from-tally-orders',
        title: 'Dispatch Planning from Tally Orders: Load, Loading Sheet and Billing in One Flow',
      },
      {
        slug: 'how-to-build-load-print-loading-sheet',
        title: 'How to Build a Load from Pending Orders and Print the Loading Sheet',
      },
      {
        slug: 'paper-picking-list-vs-dispatch-load',
        title: 'Paper Picking List vs Dispatch Load: What Actually Left the Godown',
      },
      {
        slug: 'pending-orders-not-yet-invoiced-distributor',
        title: 'Pending Orders: Every Order Not Yet Invoiced, in One List',
      },
    ],
    relatedPages: [
      {
        slug: 'proof-of-delivery-app-tally',
        label: 'Proof of delivery',
      },
      {
        slug: 'delivery-challan-from-mobile',
        label: 'Delivery challans',
      },
      {
        slug: 'sales-order-on-mobile',
        label: 'Sales orders',
      },
      {
        slug: 'stock-control-tally',
        label: 'Stock control',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'gst-workbench-tally',
    searchPhrase: 'GST Workbench',
    overline: 'REPORTS',
    headline: "Send your month's GST pack to your CA.",
    subheadline:
      "Takkada adds up the month's sales, purchases, tax and credit from your Tally books and lists the mistakes. The pack is prepared for your CA, not filed.",
    answerPoints: [
      'Check sales, tax, credit and net payable',
      'Open the bills listed under Must fix',
      'Send the Excel and GSTR-1 JSON on WhatsApp',
      'See if the books changed after you sent them',
      'Choose the month and the GST number',
    ],
    answer:
      "GST Workbench is a page in Takkada that prepares one month's GST for your CA. It shows sales, tax, credit and net payable from your Tally books, and lists the entries to fix. Your CA gets an Excel file and the GSTR-1 JSON, then checks and files the return. It is included in Growth and Pro.",
    waContext: 'feature-gst-workbench-tally',
    waMessage:
      "Hi, I use Tally and want to send my month's GST pack to my CA from Takkada. Please show me how it works.",
    seo: {
      title: 'GST Workbench for Tally: Monthly Pack for Your CA',
      description:
        'GST Workbench adds up the month from your Tally books, lists mistakes and sends your CA an Excel and GSTR-1 JSON. Prepared for your CA, not filed.',
    },
    llms: {
      section: 'Features',
      title: 'GST Workbench for Tally',
      summary:
        'One page for each month and GST number, on the phone and computer. Shows sales, tax, credit as per your books and net payable. Lists mistakes under Must fix and Worth checking, and opens the bill from the list. Sends the CA an Excel file and a GSTR-1 JSON on WhatsApp as download links. The JSON is held back until Must fix is clear. Shows the change in sales and tax if the books change after sending. Prepared for your CA, not filed. Included in Growth and Pro.',
    },
    footerLabel: 'GST Workbench',
    hero: { screen: 'gst-workbench-month' },
    author: 'founder',
    datePublished: '2026-12-27',
    updated: '2026-12-27',
    walkthroughHeading: "How to prepare the month's GST",
    walkthrough: [
      {
        icon: 'CalendarClock',
        title: 'Open GST and pick the month',
        body:
          'Tap GST on Home and pick the month. If you have more than one GST number, choose the number first. The page shows Sales, Tax, Credit and Net payable. Credit is as per your books, and your CA confirms it.',
        screen: 'gst-workbench-pick-month',
      },
      {
        icon: 'ListChecks',
        title: 'Fix what the page lists',
        body:
          'Mistakes are listed under Sales and Purchases, as Must fix or Worth checking. Examples are item lines with no HSN, invoices with no place of supply, and purchases with tax but no supplier GST number. Tap Open to go to that bill.',
        screen: 'gst-workbench-issues',
      },
      {
        icon: 'Send',
        title: 'Send it to your CA',
        body:
          "Type your CA's WhatsApp number and tap Send to CA. Your CA gets one link for the Excel and one for the GSTR-1 JSON. Takkada saves the number for next month. You can also tap Download Excel or Download JSON.",
        screen: 'gst-workbench-send',
      },
      {
        icon: 'Activity',
        title: 'Send again if the books change',
        body:
          'If sales or tax change after you send, the page says Changed since sent to CA and shows by how much. Tap Send again so that your CA has the latest figures.',
        screen: 'gst-workbench-changed',
      },
    ],
    comparison: {
      heading: "Preparing the month's GST with Tally and with Takkada",
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Checking the month',
          takkada: 'On your phone or computer',
          others: 'GSTR-1 and GSTR-3B reports in TallyPrime',
        },
        {
          feature: 'Giving the files to your CA',
          takkada: 'Tap Send to CA, and the links go on WhatsApp',
          others: 'Export the files and send them yourself',
        },
        {
          feature: 'A bill changed after sending',
          takkada: 'The page shows the change in sales and tax',
          others: 'You tell your CA',
        },
        {
          feature: 'Filing the return',
          takkada: 'Your CA files it',
          others: 'You or your CA files it',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'GST Workbench is part of Growth and Pro with no separate charge. To open it on a computer, you need the web login in Pro or the Desktop Entry add-on.',
    },
    faqs: [
      {
        q: 'Does Takkada file my GST return?',
        a:
          'No. GST Workbench does not send anything to the GST portal. Your CA checks the figures, confirms the credit and files the return as before.',
      },
      {
        q: 'What is in the pack?',
        a:
          'There are 2 files, an Excel file for the month and a GSTR-1 JSON. The Excel also lists every mistake found. It can go to your CA even when some are still open. The JSON is held back until everything under Must fix is corrected.',
      },
      {
        q: 'Is the credit checked with GSTR-2B?',
        a:
          'No. Credit is as per your books, from the purchases entered in Tally. Your CA has to confirm it before filing. The net payable on the page uses this same credit, so it can change after that check.',
      },
      {
        q: 'Does my CA need the Takkada app?',
        a:
          'No. Your CA gets a download link on WhatsApp for each file and opens it without a login. If your CA wants the files another way, download the Excel and JSON and send them yourself.',
      },
      {
        q: 'What if I have more than one GST number?',
        a:
          'Each GST number gets its own pack for the month. Choose the number when the page opens, and tap Change to see another one. Sales, tax, credit and the list of mistakes are for that number alone.',
      },
      {
        q: 'I file GST every quarter. Can I use this?',
        a:
          'Yes, but the page works one month at a time. There is no quarterly total. Send your CA the pack for each of the 3 months, and your CA adds them up for the quarterly return.',
      },
      {
        q: 'Which staff can open GST Workbench?',
        a:
          'You can, and so can staff whose permissions include GST or reports. Sending GST files on WhatsApp has its own permission, so a person may see the month but not send it. Set both under Team.',
      },
    ],
    relatedPosts: [
      {
        slug: 'gst-compliance-on-mobile-for-distributors',
        title:
          "GST Compliance on Mobile for Distributors: What's Possible, What's Not, and Where Phones Beat Desktops",
      },
      {
        slug: 'e-invoice-on-phone-tally',
        title:
          'E-Invoice on Phone Tally: How Distributors Generate an IRN Without Going Back to the Office',
      },
      {
        slug: 'scheme-credit-note-gst-distributors',
        title:
          'Scheme Credit Note GST Treatment: When a Payout Reduces Tax and When It Only Moves Money',
      },
    ],
    relatedPages: [
      {
        slug: 'e-invoice-from-phone',
        label: 'E-invoice from phone',
      },
      {
        slug: 'credit-note-from-phone',
        label: 'Credit and debit notes',
      },
      {
        slug: 'tally-reports-on-mobile',
        label: 'Reports on mobile',
      },
      {
        slug: 'multi-company-tally-reports',
        label: 'Multi-company',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'how-takkada-works-with-tally',
    searchPhrase: 'How Takkada works with Tally',
    overline: 'TALLY ON MOBILE',
    headline: 'See what Takkada reads from Tally and writes back.',
    subheadline:
      'Takkada keeps a synced copy of your books, and sends the entries you make back to Tally. If Tally refuses one, you see the reason.',
    answerPoints: [
      'Connect your Tally with a small Windows program',
      'Read your books even when the computer is off',
      'See every entry sent, waiting or refused',
      'Retry a refused entry after you fix it',
      'Edit, cancel or delete entries made in Takkada',
    ],
    answer:
      'This is how Takkada works with Tally. A connector on your Windows computer reads your Tally and keeps a synced copy in Takkada. Bills, orders and receipts you make in Takkada go to Tally through the same connector. Your Tally stays on your computer. The Tally Sync screen shows what was sent and what was refused.',
    waContext: 'feature-how-takkada-works-with-tally',
    waMessage:
      'Hi, I use Tally and want to know what Takkada reads from it and what it writes back. Please show me the sync on a demo.',
    seo: {
      title: 'How Takkada Works with Tally: Sync Explained',
      description:
        'How Takkada works with Tally: what is copied, what is written back and when, what happens if Tally refuses an entry, and how to edit or delete one.',
    },
    llms: {
      section: 'Features',
      title: 'How Takkada works with Tally',
      summary:
        'A Windows connector on the computer that runs Tally reads the books and keeps a synced copy in Takkada, so the phone works when that computer is off. Entries made in Takkada wait in a queue and go to Tally when Tally and the connector are running. The Tally Sync screen lists entries as Needs attention, Waiting or Sent to Tally. A refused entry shows the reason in plain words, and you can retry or remove it. Entries made in Takkada can be edited, cancelled or deleted, and Tally is updated.',
    },
    footerLabel: 'How it works with Tally',
    hero: { screen: 'home' },
    author: 'founder',
    datePublished: '2026-12-27',
    updated: '2026-12-27',
    walkthroughHeading: 'From your Tally to the phone and back',
    walkthrough: [
      {
        icon: 'Link2',
        title: 'Connect your Tally',
        body:
          'On the Windows computer that runs Tally, install the connector from takkada.com and sign in with the same phone number as the app. Pick your company. In Settings, the owner can open Sync history and choose This financial year only, Last 2 financial years or Everything.',
        screen: 'sync-history',
      },
      {
        icon: 'BookOpen',
        title: 'Read your books on the phone',
        body:
          'Your parties, items, stock and vouchers show in Takkada from the synced copy. The phone works even when the computer is off. New entries made in Tally show after that computer syncs again.',
        screen: 'home-search',
      },
      {
        icon: 'Send',
        title: 'Make an entry in Takkada',
        body:
          'When you save a bill, order, receipt or payment, it joins the queue for Tally. It goes across when Tally is open and the connector is running. If the computer is off, the entry waits and goes later.',
        screen: 'invoice-summary',
      },
      {
        icon: 'ListChecks',
        title: 'Check Tally Sync',
        body:
          'Entries show under Needs attention, Waiting or Sent to Tally. A refused one shows the reason, such as an item that is not in Tally. Fix it, tick the entry and tap Retry. Or tap Remove and enter it in Tally yourself.',
        screen: 'tally-sync-attention',
      },
      {
        icon: 'CheckCheck',
        title: 'Correct an entry',
        body:
          'Open a bill made in Takkada to edit, cancel or delete it. A cancelled bill stays in your records, marked cancelled. If you delete it, it goes from Takkada and from Tally. Only an admin can delete.',
        screen: 'invoice-correct-menu',
      },
    ],
    comparison: {
      heading: 'Working away from the office with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Seeing your books',
          takkada: 'On the phone, from the synced copy',
          others: 'At the computer, or as reports in a browser',
        },
        {
          feature: 'Computer is off',
          takkada: 'The phone shows the last synced books',
          others: "Books and browser reports can't be opened",
        },
        {
          feature: 'A bill made at the shop',
          takkada: 'Saved on the phone and sent to Tally',
          others: 'Typed at the office later',
        },
        {
          feature: 'An entry Tally refuses',
          takkada: 'Listed with the reason, and a Retry button',
          others: 'Shown on the Tally screen while you type',
        },
        {
          feature: 'Correcting a bill',
          takkada: 'Edited on the phone, and Tally is updated',
          others: 'Edited at the computer',
        },
      ],
      disclaimer:
        'Tally alone means TallyPrime without Takkada or any other add-on. It can also be set up for remote access, which is not compared here.',
    },
    planPointer: {
      plan: 'Growth',
      note: 'The connector and the Tally Sync screen come with both plans, Growth and Pro.',
    },
    faqs: [
      {
        q: 'Where is my Tally data kept?',
        a:
          'Your Tally stays on your computer. Takkada keeps a synced copy, so your phone works even when the computer is off. If you stop using Takkada, your Tally keeps working as before.',
      },
      {
        q: 'What does Takkada write in my Tally?',
        a:
          'What you or your team save in Takkada: bills, orders, receipts, payments, notes, challans and journals. It also sends changes to a party or an item, and entries you edit, cancel or delete. Receipts for online payments go by themselves only if you switch that on.',
      },
      {
        q: 'What happens if Tally refuses an entry?',
        a:
          'The entry stays in Takkada and shows under Needs attention in Tally Sync, with the reason and what to do. You can tick several refused entries and retry them together. An entry that may already be in Tally is not sent again, so you check it there first.',
      },
      {
        q: 'Can I edit a bill after it has gone to Tally?',
        a:
          "Yes, if it is in the current quarter and not more than 50 days old. Takkada sends the change to Tally. You can't edit a bill that has an e-invoice or e-way bill, or one that is cancelled.",
      },
      {
        q: 'What is the difference between cancel and delete?',
        a:
          "A cancelled entry stays in your records, marked cancelled, in Takkada and in Tally. If you delete an entry, it goes from both and can't be brought back. Only an admin can delete, and only entries that were made in Takkada. Stock journals have delete but no cancel.",
      },
      {
        q: 'Can I make a bill without internet?',
        a:
          'Yes, a new sales invoice. It is kept on the phone and goes by itself when the internet is back, and it gets its bill number then. Until that time it shows in Tally Sync under Not sent yet. Orders and receipts need internet.',
      },
      {
        q: 'Does the office computer have to stay on all day?',
        a:
          'No, but it must be on for entries to move. Keep Tally open and the connector running while the office is working. Entries made after hours wait, and go across when Tally and the connector are running again.',
      },
    ],
    relatedPosts: [
      {
        slug: 'bidirectional-tally-sync-explained',
        title: 'How Bidirectional Tally Sync Works (and Why It Matters)',
      },
      {
        slug: 'where-is-my-tally-data-stored-takkada',
        title: 'Where Is My Tally Data Stored, and Who Can See It?',
      },
    ],
    relatedPages: [
      {
        slug: 'tally-on-mobile-without-remote-access',
        label: 'Without remote access',
      },
      {
        slug: 'tally-on-mobile',
        label: 'Tally on mobile',
      },
      {
        slug: 'voucher-approval-before-tally',
        label: 'Voucher approval',
      },
      {
        slug: 'optional-voucher-tally-prime',
        label: 'Tally drafts',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'mis-insights-tally',
    searchPhrase: 'MIS report for Tally',
    overline: 'INSIGHTS',
    headline: 'See which customers to call and what to buy.',
    subheadline:
      'MIS Insights adds 11 pages to Reports. They include lists of customers who stopped buying, orders your stock can fill and items to buy from each supplier.',
    answerPoints: [
      'List customers who stopped buying an item',
      'See your sales on a map of India',
      'Make invoices for orders your stock can fill',
      'Make a purchase order for each supplier',
      'Get saved reports by email in Excel',
    ],
    answer:
      'An MIS report for Tally turns your bills, orders and stock into lists, such as customers who stopped buying or items to order. Takkada has 11 such pages in Reports, on the phone, and on a computer with Pro. Part of the MIS Insights add-on. Ask us to switch it on for your business.',
    waContext: 'feature-mis-insights-tally',
    waMessage:
      'Hi, I use Tally and want to see MIS Insights, with customers to call, orders to ship and what to buy. Please show me how it works and tell me the price.',
    seo: {
      title: 'MIS Report for Tally: Customers, Orders, Stock | Takkada',
      description:
        'MIS report for Tally on your phone. See who stopped buying, which orders your stock can fill, what to buy and how far each target is. Excel by email.',
    },
    llms: {
      section: 'Features',
      title: 'MIS Insights for Tally',
      summary:
        '11 report pages made from Tally data: Customers to call (who stopped buying, who never bought an item, sales map by state, district and pincode), Orders to ship & buy (stock split across pending orders, purchase orders by supplier), Stock health, Gross profit, Trend, 360° view, Day view, Targets, Tasks, Price lists and My reports with Excel by email. Add-on to Growth or Pro. Trend, Gross profit, 360° view, Day view and Stock health need Full access.',
    },
    footerLabel: 'MIS Insights',
    hero: { screen: 'customer-analytics' },
    author: 'founder',
    datePublished: '2026-12-27',
    updated: '2026-12-27',
    walkthroughHeading: 'What you do with MIS Insights',
    walkthrough: [
      {
        icon: 'MessageCircle',
        title: 'Call customers who stopped buying',
        body:
          'In Reports, open Customers to call, then Cross-sell & drop-off. Drop off lists who bought an item in one period and not in the next. Have not lists who did not buy it. Tap a customer to call, send a WhatsApp or take a New order.',
        screen: 'mis-drop-off-list',
      },
      {
        icon: 'MapPin',
        title: 'See your sales on the map',
        body:
          'In Customers to call, open the Map tab. Tap a state, then Open districts. Tap a district, then See pincodes. The cards count the Billed, Not billed, Inactive and Lost customers in that place. Lost means 50 days or more since the last bill. You can change the days.',
        screen: 'mis-sales-map',
      },
      {
        icon: 'Truck',
        title: 'Bill the orders your stock can fill',
        body:
          "Orders to ship splits your stock across pending orders and shows each customer's overdue. Change a quantity, tick the lines and tap Make invoice. Each order opens as its own bill for you to check and save. On a computer (web login, Pro) you can also make challans.",
        screen: 'mis-orders-to-ship',
      },
      {
        icon: 'PackageCheck',
        title: 'Make purchase orders by supplier',
        body:
          'Beside Orders to ship, open PO assist. It looks at your last 90 days of sales, your stock and your open purchase orders. You see how much of each item to buy for the next 30 days. Change either number, tick the items and make one purchase order for each supplier.',
        screen: 'po-assist-basket',
      },
    ],
    comparison: {
      heading: 'Finding what to do next in Tally and in Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Customers who stopped buying an item',
          takkada: 'One list for the item and dates you pick',
          others: 'You compare two periods by hand',
        },
        {
          feature: 'Sales by area',
          takkada: 'State, district and pincode on a map',
          others: 'No map',
        },
        {
          feature: 'Pending orders against stock',
          takkada: "Stock split across orders, with each customer's overdue",
          others: 'You read the order and stock reports side by side',
        },
        {
          feature: 'What to buy',
          takkada: 'Worked out from past sales, stock and open orders',
          others: 'Reorder Status, once reorder levels are set',
        },
        {
          feature: 'Sending a report every week',
          takkada: 'Excel goes by email on the days you pick',
          others: 'Someone sends it each time',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'MIS Insights is an add-on to Growth or Pro. We share its price on the demo call. The price below is for the Growth plan alone.',
    },
    faqs: [
      {
        q: 'What does MIS Insights add to Takkada?',
        a:
          'It adds 11 pages to Reports: Trend, 360° view, Day view, My reports, Targets, Tasks, Gross profit, Price lists, Customers to call, Orders to ship & buy, and Stock health. Part of the MIS Insights add-on. Ask us to switch it on for your business. We share the price on the demo call.',
      },
      {
        q: 'Can Takkada email me a report by itself?',
        a:
          'Yes. Save a report from Trend, Gross profit, 360° view, Day view or Stock health. Then open it in My reports and tap Schedule mail. You need to be an admin or have Full access. It goes in Excel daily, weekly or monthly, at an hour you pick between 7 am and 10 pm. Up to 10 people can get it.',
      },
      {
        q: 'How do I set a sales target?',
        a:
          'In Reports, open Targets and tap New target. Split it by customer, item, stock group, category or state, and choose sales value, quantity or gross profit. Takkada shows the actual, what remains and how much you need each day. Salesman targets are set in Team Sales.',
      },
      {
        q: 'Which customers does the map leave out?',
        a:
          "The map uses the state and pincode in each customer's Tally address. Customers with a missing or wrong state or pincode show under Not defined, with the reason. Correct the address in Tally and they move to the right place after the next sync.",
      },
      {
        q: 'Can my staff open these pages?',
        a:
          'Only if you switch on MIS for them in Member Permissions. Trend, Gross profit, 360° view, Day view and Stock health also need Full access. Staff without the MIS switch can still open the tasks and targets you give them.',
      },
      {
        q: 'What are the Your business cards on Home?',
        a:
          "They are 3 lists on your phone's Home page: Slipping customers, Top customers and Items to reorder. A slipping customer bought less than half the usual month in the last 30 days. Only admins see the cards. Switch them on in Settings, under App preferences. Items to reorder also needs Stock Control.",
      },
    ],
    relatedPosts: [
      {
        slug: 'mis-reports-for-distributors-tally',
        title: 'MIS Reports for Distributors: The Numbers to Check Daily',
      },
      {
        slug: 'customers-who-stopped-buying-an-item',
        title: 'Customers Who Stopped Buying an Item: Find Them Before They Leave',
      },
      {
        slug: 'sales-order-pending-report-tally-prime',
        title: 'Sales Order Pending Report in Tally Prime: Who Is Waiting for Which Item',
      },
      {
        slug: 'mis-report-vs-profit-and-loss-distributor',
        title: 'MIS Report vs Profit and Loss: Why a Distributor Needs Both',
      },
    ],
    relatedPages: [
      {
        slug: 'tally-reports-on-mobile',
        label: 'Reports on mobile',
      },
      {
        slug: 'sales-insights-tally',
        label: 'Sales insights',
      },
      {
        slug: 'sales-comparison-report-tally',
        label: 'Sales comparison',
      },
      {
        slug: 'stock-control-tally',
        label: 'Stock control',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'own-whatsapp-number-tally',
    searchPhrase: 'Own WhatsApp number for Tally',
    overline: 'SMART REMINDERS',
    headline: 'Send Tally reminders and invoices from your WhatsApp number.',
    subheadline:
      'Connect your WhatsApp Business number to Takkada, and customers get reminders and invoices from the number they know. You keep using WhatsApp Business on your phone.',
    answerPoints: [
      'Keep using WhatsApp Business on your phone',
      'Send payment reminders on days you set',
      'Send new Tally invoices automatically on Pro',
      'Send broadcasts to shops that agreed',
      'Choose what each staff member can send',
    ],
    answer:
      'Your own WhatsApp number for Tally messages is an add-on in Takkada. Once your WhatsApp Business number is connected, payment reminders and invoices go to customers from it. You choose what is sent and who in your team can send. Meta charges you for the messages. Sending by hand needs no add-on.',
    waContext: 'feature-own-whatsapp-number-tally',
    waMessage:
      'Hi, I use Tally and want reminders and invoices to go from my own WhatsApp Business number. Please show me how to connect it.',
    seo: {
      title: 'Own WhatsApp Number for Tally Messages | Takkada',
      description:
        'Use your own WhatsApp number for Tally reminders and invoices, with a paid add-on. Choose what goes, and decide who in your team can send.',
    },
    llms: {
      section: 'Features',
      title: 'Own WhatsApp number for Tally',
      summary:
        'Add-on on Growth or Pro. Once its WhatsApp Business number is connected, the business keeps using WhatsApp Business on the phone. Automatic payment reminders go from it, and automatic invoices on Pro. Broadcasts of a message, price list, scheme or new stock go from it to shops that agreed. Each kind of message can be switched off, and each staff member can be allowed or stopped per kind. Meta bills the business for messages. Sending by hand from the phone is free on both plans.',
    },
    footerLabel: 'Own WhatsApp number',
    hero: { screen: 'remind-many' },
    author: 'founder',
    datePublished: '2026-12-27',
    updated: '2026-12-27',
    walkthroughHeading: 'How your own number works',
    walkthrough: [
      {
        icon: 'Link2',
        title: 'Connect your number',
        body:
          'WhatsApp settings has a Connect WhatsApp button under Own WhatsApp number. It opens a window from Meta where you approve the number. Then add a payment method. Meta checks the message templates, which can take from a few minutes to a day.',
        screen: 'whatsapp-number-connect',
      },
      {
        icon: 'ListChecks',
        title: 'Choose what your business sends',
        body:
          'WhatsApp settings lists invoices, receipts, credit notes, payment reminders and more. Switch each one on or off. On Pro, switch on Auto-send invoice via WhatsApp to send new Tally invoices as PDFs.',
        screen: 'whatsapp-send-settings',
      },
      {
        icon: 'ShieldCheck',
        title: 'Decide who can send',
        body:
          'In Settings, open Team and tap a person. Under WhatsApp, switch on only the messages they may send, such as invoices but not reminders. For new staff, tick the messages under New staff can send in WhatsApp settings.',
        screen: 'member-permissions',
      },
      {
        icon: 'CheckCheck',
        title: 'See what was sent',
        body:
          'History in Collect lists every reminder. Tap Results to see if each one was Sent, Delivered or Read. If one failed, you see the reason.',
        screen: 'reminders',
      },
    ],
    detail: {
      overline: 'BROADCASTS',
      heading: 'Send one message to many shops',
      intro:
        'Broadcasts in Takkada go from your own number to shops that agreed. They are separate from the broadcast lists in the WhatsApp Business app, which stop working after you connect.',
      groups: [
        {
          title: 'What you can send',
          points: [
            {
              lead: 'Your own message',
              text:
                'Add a picture or PDF, or start with one of 12 ready festival greetings. WhatsApp checks each new message first.',
            },
            {
              lead: 'A saved price list',
              text: 'It goes as a PDF. This needs MIS Insights, an add-on.',
            },
            {
              lead: 'A scheme or new stock',
              text:
                'Each shop gets an Order Now button. This needs the order link and Personal party links, and Schemes for a scheme. All are add-ons.',
            },
          ],
        },
        {
          title: 'Who gets it',
          points: [
            {
              lead: 'Shops that agreed',
              text:
                'Tick each shop that said yes in person, on the phone or on an order form. Nobody else gets it.',
            },
            {
              lead: 'Shops that say stop',
              text:
                "If a shop replies STOP, Takkada takes it off broadcasts. You can't add it again for 30 days.",
            },
            {
              lead: 'Late customers',
              text:
                'Takkada lists customers late on their usual order. You check the list and send.',
            },
          ],
        },
        {
          title: 'Limits, cost and results',
          points: [
            {
              lead: 'Weekly limit',
              text: 'A shop gets at most 2 broadcasts in a week. You can set this from 1 to 7.',
            },
            {
              lead: 'Quiet hours',
              text: 'Nothing goes between 9 PM and 9 AM, unless you change the hours.',
            },
            {
              lead: 'Cost',
              text:
                'You see the number of shops and the estimated cost first. Meta charges it to your number, and you can set a monthly budget.',
            },
            {
              lead: 'Results',
              text: 'See Sent, Delivered, Read and orders for each broadcast.',
            },
          ],
        },
      ],
    },
    comparison: {
      heading: 'Sending by hand and sending from your business number',
      takkadaLabel: 'Own number add-on',
      othersLabel: 'By hand from your phone',
      rows: [
        {
          feature: 'Payment reminders',
          takkada: 'Go out on the days and time you set',
          others: 'You tap send for each customer',
        },
        {
          feature: 'Invoices',
          takkada: 'New Tally invoices go automatically on Pro',
          others: 'You share each PDF',
        },
        {
          feature: 'Number the customer sees',
          takkada: 'Your WhatsApp Business number',
          others: 'The WhatsApp on the phone you send from',
        },
        {
          feature: 'After sending',
          takkada: 'Sent, Delivered, Read or Failed',
          others: 'Listed as shared from your phone',
        },
        {
          feature: 'Cost',
          takkada: "Add-on, and Meta's charge for messages",
          others: 'Free on Growth and Pro',
        },
      ],
      disclaimer:
        'Both ways are inside Takkada. Delivered and Read show for numbers connected with the Connect WhatsApp button.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Own WhatsApp number is an add-on on Growth or Pro. Automatic invoices also need the Pro plan. Meta bills you directly for the messages. The price below is for the Growth plan alone.',
    },
    faqs: [
      {
        q: 'Will WhatsApp Business still work on my phone?',
        a:
          'Yes. You keep using WhatsApp Business on your phone with the same number. After you connect, the broadcast lists inside that app stop working, and you use Broadcasts in Takkada for many shops. Linked devices are logged out, and you can link them again.',
      },
      {
        q: 'Who can send a broadcast?',
        a:
          'Only the owner or an admin. Switch on Send broadcasts in WhatsApp settings first. The number must be connected with the Connect WhatsApp button. If yours was connected in the older way, contact support and we will move it. You can let a staff member mark which shops agreed.',
      },
      {
        q: 'Who pays for the messages?',
        a:
          'You pay Meta directly, in rupees, for the messages Takkada sends. Add a payment method in WhatsApp Manager when you connect, or messages may not go. This is separate from the price of the add-on.',
      },
      {
        q: 'Can I send without this add-on?',
        a:
          'Yes, by hand. Tap Send from my WhatsApp, and your WhatsApp opens with the message typed. You tap send for each customer. This is free on Growth and Pro. Automatic reminders and invoices need the add-on.',
      },
      {
        q: 'Can I use my normal WhatsApp number?',
        a:
          'You need a number that is on the WhatsApp Business app. If your number is on normal WhatsApp, move it to the WhatsApp Business app first. Then connect it from Takkada.',
      },
      {
        q: 'Can I stop receipts or invoices for the whole business?',
        a:
          'Yes. Switch off that message in WhatsApp settings, and nobody in your business can send it, including you. A receipt or invoice made while it is off is not sent later.',
      },
      {
        q: 'What happens if my number gets disconnected?',
        a:
          'Automatic messages stop until you connect again. Open Own WhatsApp number and tap Connect WhatsApp. You can still send by hand from your phone in the meantime.',
      },
    ],
    relatedPosts: [
      {
        slug: 'send-reminders-from-your-own-whatsapp-number',
        title:
          'Payment Reminder From Your Own WhatsApp Number: Why the Sender Decides If It Gets Read',
      },
      {
        slug: 'whatsapp-business-api-own-number-vs-third-party',
        title: 'WhatsApp Business API: Own Number vs Third Party, Explained for Distributors',
      },
      {
        slug: 'send-statement-from-own-whatsapp-vs-business-number',
        title: 'Send a Statement from Your Own WhatsApp or from the Business Number: What Changes',
      },
      {
        slug: 'tally-whatsapp-invoice-dispatch',
        title: 'Auto-Dispatching Invoices on WhatsApp from Tally: What It Is and What It Changes',
      },
    ],
    relatedPages: [
      {
        slug: 'whatsapp-broadcast-tally',
        label: 'WhatsApp broadcasts',
      },
      {
        slug: 'payment-reminder-tally',
        label: 'Payment reminders',
      },
      {
        slug: 'share-ledger-statement-whatsapp',
        label: 'Ledger on WhatsApp',
      },
      {
        slug: 'email-invoice-from-tally',
        label: 'Email invoices',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'price-list-tally',
    searchPhrase: 'Price list in Tally',
    overline: 'TALLY ON MOBILE',
    headline: 'Change Tally price level rates from your phone.',
    subheadline:
      'Type new rates and discounts for a price level and send them to Tally. One switch keeps staff to those rates on sales bills, orders and quotations.',
    answerPoints: [
      'Pick a price level and type new rates',
      'Set a discount for each item',
      'Keep staff to the price level rates',
      'Choose the price level new bills open on',
      'Make a price list PDF, with MIS Insights',
    ],
    answer:
      'A price list in Tally is kept as a price level. In Takkada, the owner or a full-access member types new rates and discounts for a level and sends them to Tally. A switch in Settings keeps staff to those rates. With the MIS Insights add-on, you can also send customers the price list as a PDF.',
    waContext: 'feature-price-list-tally',
    waMessage:
      'Hi, I use price levels in Tally. Please show me how to change the rates from my phone and stop staff from billing at other rates.',
    seo: {
      title: 'Price List in Tally: Change Rates from Phone | Takkada',
      description:
        'Change a price list in Tally from your phone. Type new rates for a price level, keep staff to those rates, and send customers a price list PDF.',
    },
    llms: {
      section: 'Features',
      title: 'Price lists for Tally',
      summary:
        'Rates and discounts of a Tally price level changed from a phone by the owner or a full-access member and sent to Tally. Up to 2,000 items in one save, rates before GST, applied from the same day. The price level name itself is made once in Tally. A switch keeps staff to the price level rate and discount on sales, and a second switch adds purchase orders and purchase bills. A price list PDF from price levels, standard price, MRP or typed prices needs the MIS Insights add-on.',
    },
    footerLabel: 'Price lists',
    hero: { screen: 'price-level-editor' },
    author: 'founder',
    datePublished: '2026-12-27',
    updated: '2026-12-27',
    walkthroughHeading: 'How to change, fix and share your price list',
    walkthrough: [
      {
        icon: 'FileCheck2',
        title: 'Change the rates',
        body:
          'In Items, tap Price levels and pick a level. Type the new rate and discount for each item and tap Save. The rates go to Tally and apply from today. Enter rates before GST. If you leave Rate empty, that item is skipped.',
        screen: 'price-level-rates-sent',
      },
      {
        icon: 'Lock',
        title: 'Keep staff to these rates',
        body:
          'Turn on Only price level rates for staff in Settings, Invoices. Staff then bill at the level’s rate and discount. If the level has no rate for an item, they can type one. An admin can still change any rate.',
        screen: 'price-level-staff-switch',
      },
      {
        icon: 'Share2',
        title: 'Send a price list PDF',
        body:
          'In Reports, open Price lists and tap New price list. Add items, then add price columns from your price levels, Standard price, MRP or your own prices. Then tap Send to a customer. Part of the MIS Insights add-on. Ask us to switch it on for your business.',
        screen: 'price-list-editor',
      },
    ],
    comparison: {
      heading: 'Price lists with Tally alone and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Changing rates',
          takkada: 'On your phone, then sent to Tally',
          others: 'Price list screen in Tally',
        },
        {
          feature: 'Keeping staff to the list',
          takkada: 'One switch for sales and one for purchases',
          others: 'A Tally user setting, for bills made in Tally',
        },
        {
          feature: 'Price level on a new bill',
          takkada: 'Opens on your Default price level, and you can change it',
          others: 'Chosen in Tally',
        },
        {
          feature: 'Price list for customers',
          takkada: 'PDF with your items and price columns',
          others: 'Price list printed or sent from Tally',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Changing rates and keeping staff to them work on Growth. The price list PDF needs MIS Insights, an add-on. We share its price on the demo call.',
    },
    faqs: [
      {
        q: 'Can I make a new price level from the app?',
        a:
          'No. Tally does not accept a new price level name from another app. Add the name once in Tally with F11, Price levels. After the next sync it shows in Takkada, and you can set its rates from your phone.',
      },
      {
        q: 'Who can change the rates?',
        a:
          'Only the owner or a full-access member. Other staff do not see the Price levels button. You can save up to 2,000 items at a time. If Tally does not take some items, the app names them so you can correct the rates and send again.',
      },
      {
        q: 'What can staff still change when the switch is on?',
        a:
          'Staff can type a rate for an item that has no rate in the price level. They cannot change the level’s rate or discount, and they cannot give a discount on the whole bill. If you give a member access to the discount ledger, that member can give a bill discount.',
      },
      {
        q: 'Does the switch work for purchases too?',
        a:
          'Yes. When Only price level rates for staff is on, a second switch called Also on purchases appears below it. Turn it on, and staff buy at the price level’s rate and discount on purchase orders and purchase bills.',
      },
      {
        q: 'How does the PDF reach the customer?',
        a:
          'Pick the customer after you tap Send to a customer. If your own WhatsApp number is connected, the PDF goes from that number. Otherwise the share sheet opens on your phone, and you send it from your own WhatsApp.',
      },
      {
        q: 'Can I send the price list to many shops at once?',
        a:
          'Yes, as a WhatsApp broadcast. You need the Own WhatsApp number add-on, and MIS Insights for the saved list. Switch on Send broadcasts in WhatsApp settings, and tick the shops that agreed to get them. Then pick the saved price list, check the count and cost, and send it now or at a set time. Only the owner or an admin can do this.',
      },
    ],
    relatedPosts: [
      {
        slug: 'spreadsheet-price-list-vs-cost-plus-spare-parts',
        title: 'Spreadsheet Price Lists vs Cost-Plus Pricing for Spare Parts',
      },
      {
        slug: 'ladder-discount-in-tally-invoices',
        title: '10% + 5% + 2%, Shown and Totalled Right: Ladder Discount in Tally Invoices',
      },
      {
        slug: 'quantity-discount-vs-cash-discount-gst',
        title: 'Quantity Discount vs Cash Discount: What Changes in the Books and Under GST',
      },
      {
        slug: 'gross-profit-on-cost-vs-selling-price',
        title: 'Gross Profit on Cost vs on Selling Price: Formula, Table and Which to Quote',
      },
    ],
    relatedPages: [
      {
        slug: 'whatsapp-broadcast-tally',
        label: 'WhatsApp broadcasts',
      },
      {
        slug: 'order-booking-app-tally',
        label: 'Customer order link',
      },
      {
        slug: 'ladder-discount-tally',
        label: 'Ladder discount',
      },
      {
        slug: 'autoparts-billing-tally',
        label: 'AutoParts billing',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'purchase-order-grn-tally',
    searchPhrase: 'Purchase order and GRN in Tally',
    overline: 'STOCK AND GODOWNS',
    headline: 'Order, receive and bill purchases from your phone.',
    subheadline:
      'Staff raise a purchase request and you turn it into an order for the supplier. When goods arrive, the GRN fills in the quantity not yet received.',
    answerPoints: [
      'Raise a purchase request without choosing a supplier',
      'Tick requested items and tap Make Purchase Order',
      'Receive goods against the purchase order',
      'Bill only the GRN items not yet billed',
      'Tick the supplier bills each payment covers',
    ],
    answer:
      'A purchase order and GRN in Tally can both be made from your phone with Takkada. Staff raise a request, and you turn it into a purchase order. When goods come, the godown makes a GRN against that order, and the bill is made from the GRN. Orders, GRNs and bills go to Tally. Requests stay in Takkada.',
    waContext: 'feature-purchase-order-grn-tally',
    waMessage:
      'Hi, I use Tally and want to see purchase requests, orders and GRNs on the phone. Please show me how one order goes from request to supplier bill.',
    seo: {
      title: 'Purchase Order and GRN in Tally, from Your Phone | Takkada',
      description:
        'Make a purchase order and GRN in Tally from your phone. Staff raise a request, you order, the godown receives, and the bill is made from the GRN.',
    },
    llms: {
      section: 'Features',
      title: 'Purchase orders and goods receipts for Tally',
      summary:
        'Purchase requests, purchase orders, goods receipts (GRN) and purchase bills made on a phone. A request needs no supplier, stays in Takkada and shows requested, ordered and pending quantity. A GRN made against an order fills in the quantity not yet received. Create Purchase Invoice on the GRN opens a bill with the items not yet billed. A supplier payment can be set against the bills it covers. Orders, GRNs, bills and payments go to Tally.',
    },
    footerLabel: 'Purchase orders and GRN',
    hero: { screen: 'purchase-order-detail' },
    author: 'founder',
    datePublished: '2026-12-27',
    updated: '2026-12-27',
    walkthroughHeading: 'How a purchase goes from request to payment',
    walkthrough: [
      {
        icon: 'ListChecks',
        title: 'Raise a purchase request',
        body:
          'Tap +, then More, and choose Purchase Request. Add the items and quantities. Supplier is optional. For each item, the request shows how much is requested, ordered and pending. The request stays in Takkada.',
        screen: 'purchase-request-detail',
      },
      {
        icon: 'FileCheck2',
        title: 'Turn it into a purchase order',
        body:
          'Open the request and tap Make Purchase Order. Pick the supplier, tick the items and set the quantity for this order. What you leave out stays pending, so you can order it from another supplier. The order goes to Tally, and you can share its PDF.',
        screen: 'purchase-request-make-po',
      },
      {
        icon: 'PackageCheck',
        title: 'Receive the goods on a GRN',
        body:
          'Tap +, then More, and choose Goods Receipt (GRN). Tap Against a Purchase Order. The supplier and items fill in, with the quantity not yet received. Change it to what came and pick the godown. With no order, choose Standalone GRN.',
        screen: 'barcode-grn-po',
      },
      {
        icon: 'Wallet',
        title: 'Make the bill and settle it',
        body:
          'Tap Create Purchase Invoice on the GRN. A bill opens with the items not yet billed, at the GRN rate and the order discount. When you pay the supplier, tap Settle supplier bills and tick the bills this payment covers.',
        screen: 'payment-supplier-bills',
      },
    ],
    comparison: {
      heading: 'Buying stock with Tally alone and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Asking for stock',
          takkada: 'Purchase Request, with the pending quantity shown',
          others: 'Staff tell whoever buys',
        },
        {
          feature: 'Making the purchase order',
          takkada: 'From the request, on your phone',
          others: 'Entered at the Tally computer',
        },
        {
          feature: 'Receiving the goods',
          takkada: 'GRN fills in the quantity not yet received',
          others: 'Receipt Note entered at the Tally computer',
        },
        {
          feature: 'Making the purchase bill',
          takkada: 'Create Purchase Invoice on the GRN',
          others: 'Purchase voucher entered at the Tally computer',
        },
        {
          feature: 'Settling supplier bills',
          takkada: 'Tick bills on your phone, with To pay shown for each',
          others: 'Bills chosen in the payment voucher at the Tally computer',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Purchase requests, orders, GRNs, bills and payments work on Growth. Receiving by barcode needs the Barcode labels add-on. We share its price on the demo call.',
    },
    faqs: [
      {
        q: 'Does a purchase request go to Tally?',
        a:
          'No. A purchase request stays in Takkada. It only says that stock is needed, so you can save it without a supplier. When you turn it into a purchase order or a purchase bill, that order or bill goes to Tally.',
      },
      {
        q: 'Can staff raise requests but not purchase orders?',
        a:
          'Yes. In Member Permissions, Purchase Requests and Purchase Orders are separate. Let a staff member create requests and give no access to orders. You or your buyer then opens the request and taps Make Purchase Order.',
      },
      {
        q: 'What if the supplier sends less than I ordered?',
        a:
          'Change the quantity on the GRN to what came. The balance stays open on the purchase order. When the rest arrives, make another GRN against the same order, and it starts from that balance.',
      },
      {
        q: 'Can I see stock that is on the way?',
        a:
          'Yes. The item page shows Incoming, which is the quantity on open purchase orders. Tap it to see each order, its supplier and its expected date. If staff have asked for the item, Requested shows below it. Requested stock is not counted in Free to sell.',
      },
      {
        q: 'Will my team know when goods arrive?',
        a:
          'Yes. When a purchase bill brings items that customers have on order, your team gets an alert. It opens Customers waiting, a report that lists each item and the customers with pending sales orders for it. You can also open it from Reports.',
      },
      {
        q: 'Can I pay a supplier without choosing a bill?',
        a:
          'Yes. Save the payment without ticking a bill, and it is recorded on account. You can tick only bills that carry a bill number in Tally. If the payment is less than the bills you ticked, the app says how many it covers. The rest stay open.',
      },
      {
        q: 'Can I correct a GRN after saving it?',
        a:
          'Yes, if you made it in Takkada and you have the right to edit GRNs. Open it and tap Edit. The app will tell you if its items are already billed or the period is closed. A GRN made in Tally is corrected and billed in Tally.',
      },
    ],
    relatedPosts: [
      {
        slug: 'supplier-lead-time-tracking-for-distributors',
        title: 'Track Supplier Lead Time from Your Own Purchase Register',
      },
      {
        slug: 'purchase-bill-tracking-tally',
        title: 'What Is a Purchase Bill in Tally, and How to Track It',
      },
      {
        slug: 'supplier-rate-comparison-same-item',
        title: 'Supplier Rate Comparison for the Same Item: What Two Rates Cost You',
      },
      {
        slug: 'import-purchase-bills-into-tally-photo-pdf',
        title: 'Import Purchase Bills into Tally from a Photo or PDF',
      },
    ],
    relatedPages: [
      {
        slug: 'import-purchase-from-pdf',
        label: 'Import purchase from PDF',
      },
      {
        slug: 'stock-control-tally',
        label: 'Stock control',
      },
      {
        slug: 'barcode-in-tally-prime',
        label: 'Barcode labels',
      },
      {
        slug: 'godown-wise-stock-on-mobile',
        label: 'Godown wise stock',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'receipts-and-cheques-tally',
    searchPhrase: 'Receipts and cheques in Tally',
    overline: 'RECONCILIATION',
    headline: 'Record receipts and post-dated cheques from your phone.',
    subheadline:
      'Save a post-dated cheque with its date, bank and bills, and the receipt is made when it clears. Receipts entered On Account can be matched to the oldest unpaid bills.',
    answerPoints: [
      'Save a post-dated cheque with its bills',
      'Get an alert from the cheque date',
      'Approve salesman receipts before they reach Tally',
      'Match On Account receipts to old bills',
    ],
    answer:
      'Receipts and cheques in Tally can be entered from your phone with Takkada. A post-dated cheque waits under Pending cheques, and its receipt is made when you tap Clear. Salesman receipts can wait for your approval. On Account receipts can be matched to the oldest unpaid bills, in Takkada and in Tally.',
    waContext: 'feature-receipts-and-cheques-tally',
    waMessage:
      "Hi, I use Tally and want to record post-dated cheques and approve my salesmen's receipts on the phone. Please show me how it works.",
    seo: {
      title: 'Receipts and Cheques in Tally From Your Phone | Takkada',
      description:
        'Receipts and cheques in Tally from your phone. Save post-dated cheques, approve salesman receipts, and match On Account receipts to the oldest unpaid bills.',
    },
    llms: {
      section: 'Features',
      title: 'Receipts and cheques in Tally',
      summary:
        'Receipts from the phone or computer, written into Tally. Post-dated cheques are saved with date, bank and bills, with an alert each morning from the cheque date; the receipt is made on Clear, and no receipt is made if the cheque is rejected. Staff receipts can wait for an Admin or Manager. On Account receipts can be matched to the oldest unpaid bills in Takkada and in Tally.',
    },
    footerLabel: 'Receipts and cheques',
    hero: { screen: 'cheque-record' },
    author: 'founder',
    datePublished: '2026-12-27',
    updated: '2026-12-27',
    walkthroughHeading: 'How receipts and cheques work',
    walkthrough: [
      {
        icon: 'CalendarClock',
        title: 'Record the cheque',
        body:
          'On Home, open Pending cheques and tap Record cheque. Pick the customer and enter the amount, cheque number, cheque date and the bank to deposit it in. Tap Pick bills to choose the invoices it pays.',
        screen: 'cheque-pick-bills',
      },
      {
        icon: 'CheckCheck',
        title: 'Clear it or mark it bounced',
        body:
          'You get an alert every morning from the cheque date. Tap Clear, check the bills and save the receipt. If the cheque bounced, tap Reject, then Mark bounced. No receipt is made and nothing goes to Tally.',
        screen: 'pending-cheques',
      },
      {
        icon: 'ShieldCheck',
        title: 'Approve salesman receipts',
        body:
          'In Settings, open Invoices and switch on Salesman receipts need approval. Receipts from staff then wait under Money to approve on Home. Check the customer, the amount and the bills before you approve.',
        screen: 'invoice-settings',
      },
      {
        icon: 'ListChecks',
        title: 'Match On Account receipts',
        body:
          'In Settings, open Payments & reminders and tap Adjust now. You see which bills each receipt will pay. Untick any customer you want to leave out, then tap Confirm and adjust.',
        screen: 'match-receipts-to-bills',
      },
    ],
    comparison: {
      heading: 'Receipts and cheques with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Where you enter a receipt',
          takkada: 'On the phone or the computer',
          others: 'As a receipt voucher in Tally',
        },
        {
          feature: 'A cheque due today',
          takkada: 'Alert each morning until you clear or reject it',
          others: 'Open the post-dated list in Tally',
        },
        {
          feature: 'Receipts from salesmen',
          takkada: 'Can wait for an Admin or Manager',
          others: 'Your staff types them in',
        },
        {
          feature: 'On Account receipts',
          takkada: 'Can be matched after every sync, oldest bill first',
          others: 'Your staff adjusts them in Tally',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Receipts, pending cheques, salesman approval and receipt matching are in Growth and Pro. Each plan has 1 user, and every extra login for staff is charged separately.',
    },
    faqs: [
      {
        q: 'Does a pending cheque reduce what the customer owes?',
        a:
          'No. The bills stay unpaid until the cheque clears. While it is pending, payment reminders leave out the bills it will pay, so you do not ask the customer for that money again.',
      },
      {
        q: 'Can I clear a cheque before its date?',
        a:
          'No. Clear works from the cheque date, which can be up to 180 days ahead. Until then you can tap Edit to correct the date, bank or bills. Tap Delete if you recorded the cheque by mistake. It stays under History.',
      },
      {
        q: 'What if my bank statement import also brings in the receipt?',
        a:
          'Switch off Create receipt when you record the cheque. Takkada then only alerts you on the date, and no receipt is made when you mark it cleared. The receipt comes from Tally or from your bank statement import.',
      },
      {
        q: 'Whose receipts wait for approval?',
        a:
          'With the switch on, receipts from everyone except an Admin or a Manager wait. The receipt goes to Tally after one of them approves it. An advance against an order cannot be sent for approval yet, so an Admin has to record it.',
      },
      {
        q: 'Can I undo a match?',
        a:
          'No. A match written in Tally stays, even if you switch matching off later. That is why you see every receipt and bill before the first run. Adjustment history lists each match that was made.',
      },
      {
        q: 'Can I put cash and a bank transfer in 1 receipt?',
        a:
          'Yes, but this is off at first. Ask us and we switch it on for your business. Then tap Add another account on the receipt and enter the amount for each account. A receipt split this way cannot be sent for approval.',
      },
      {
        q: 'Can I send the receipt to the customer on WhatsApp?',
        a:
          'Yes. Open the receipt and tap Share to send the PDF from your phone. With the Own WhatsApp number add-on, you can also switch on Send receipt via WhatsApp before you save, and it goes from your business number.',
      },
    ],
    relatedPosts: [
      {
        slug: 'cheque-bounce-recovery-distributors',
        title: 'Cheque Bounce Recovery for Distributors: The Section 138 Playbook',
      },
      {
        slug: 'advance-received-vs-bill-adjustment-tally',
        title: 'Advance Received vs Bill Adjustment in Tally',
      },
      {
        slug: 'tally-payment-reconciliation-on-mobile',
        title: 'Tally Payment Reconciliation on Mobile, Done Right',
      },
      {
        slug: 'salesman-wise-collection-accountability',
        title: 'Salesman Wise Collection Report: Who Owns the Overdue',
      },
    ],
    relatedPages: [
      {
        slug: 'payment-collection-tally',
        label: 'Payment collection',
      },
      {
        slug: 'bank-statement-import-tally',
        label: 'Bank statement import',
      },
      {
        slug: 'voucher-approval-before-tally',
        label: 'Voucher approval',
      },
      {
        slug: 'salesman-app-tally',
        label: 'Salesman app',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'sales-bill-from-phone',
    searchPhrase: 'Sales bill from phone',
    overline: 'TALLY ON MOBILE',
    headline: 'Make Tally sales bills from your phone.',
    subheadline:
      "Pick the customer, add the items and tap Create Invoice. You can fill each item at that customer's last rate and stop bills that cross a credit limit.",
    answerPoints: [
      "Fill each item at the customer's last rate",
      'Bill a walk-in buyer with Cash sale',
      'Add freight, packing or trade discount in its own box',
      'Stop bills above your stock or a credit limit',
      'Save the bill even when the internet drops',
    ],
    answer:
      'A sales bill from phone is a Tally sales invoice that you make in the Takkada app. Pick the customer, add items, check the GST and total, and tap Create Invoice. The bill goes into your Tally with its number, tax and item lines. It is included in Growth and Pro.',
    waContext: 'feature-sales-bill-from-phone',
    waMessage:
      'Hi, I use Tally and want to make sales bills from my phone. Please show me how it works.',
    seo: {
      title: 'Sales Bill From Phone, Saved in Tally | Takkada',
      description:
        "Make a sales bill from phone and save it in Tally. Customer's last rate, cash sale, own charges, TCS, batches, stock and credit limit checks.",
    },
    llms: {
      section: 'Features',
      title: 'Sales bill from phone',
      summary:
        "Make a Tally sales invoice in the Takkada phone app. New items can take the customer's last rate and discount. Cash sale bills a walk-in buyer by name. Own boxes for freight, packing, insurance or trade discount, and a TCS box. Optional switches cap bills at available stock, check the customer's credit limit from Tally, lock staff to price list rates and stop past dates. A new bill saved without internet is kept on the phone and sent when internet is back. Included in Growth and Pro.",
    },
    footerLabel: 'Sales bill from phone',
    hero: { screen: 'invoice-summary' },
    author: 'founder',
    datePublished: '2026-12-27',
    updated: '2026-12-27',
    walkthroughHeading: 'How to make a sales bill on your phone',
    walkthrough: [
      {
        icon: 'Wallet',
        title: 'Pick the customer or Cash sale',
        body:
          "Start a Sales Invoice and pick the customer. For a walk-in buyer, tap Cash sale and type the buyer's name. Address and phone are optional. The name and address print on the bill, and no new party is made in Tally.",
        screen: 'cash-sale-buyer',
      },
      {
        icon: 'ListChecks',
        title: 'Add items at the last rate',
        body:
          "Search by item name or batch number, or pick from Often ordered. If you switch on Fill party's last rate, a new item takes the rate and discount from this customer's last bill. You can still type another rate.",
        screen: 'add-items',
      },
      {
        icon: 'PackageCheck',
        title: 'Check stock and pick batches',
        body:
          "Items can show their stock while you bill. Switch on Don't allow booking beyond available stock, and a bill cannot take more than what is left after pending orders. For items kept in batches, Fill oldest first picks the batches and skips expired ones.",
        screen: 'batch-pick-sheet',
      },
      {
        icon: 'FileCheck2',
        title: 'Check GST, charges and the total',
        body:
          'Choose Incl., Excl. or No GST. Freight, packing, insurance and trade discount can each have a box, in rupees or percent, with its own Tally ledger. A TCS box shows once you choose a TCS ledger.',
        screen: 'bill-details-total',
      },
      {
        icon: 'Send',
        title: 'Create the bill and send it',
        body:
          'Switch on Generate E-Invoice if you need it, then tap Create Invoice. After saving, tap Share and send the PDF from your own WhatsApp, free. Takkada can also send it for you with the Own WhatsApp number add-on.',
        screen: 'invoice-summary-send',
      },
    ],
    comparison: {
      heading: 'Making a sales bill with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Where you make the bill',
          takkada: 'On your phone, at the shop or in the market',
          others: 'At a computer with Tally',
        },
        {
          feature: 'When the Tally computer is off',
          takkada: 'You save the bill, and it reaches Tally later',
          others: 'You wait until it is on',
        },
        {
          feature: 'When the internet drops',
          takkada: 'The bill stays on the phone and goes later',
          others: 'Works as usual on that computer',
        },
        {
          feature: 'E-invoice for the bill',
          takkada: 'Switch it on before you save, on the phone',
          others: 'Made at a computer with Tally',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Sales bills from the phone are in Growth and Pro. Each plan has 1 user, and every extra staff login is charged separately.',
    },
    faqs: [
      {
        q: 'What happens if there is no internet when I save the bill?',
        a:
          'A new bill is kept on that phone and goes by itself when the internet is back. It gets its bill number at that time. WhatsApp, e-invoice and print are not done for it, so open the bill later and do them. A bill made from a sales order is not kept this way.',
      },
      {
        q: 'Does my Tally computer have to be on?',
        a:
          'No. Your Tally stays on your computer. Takkada keeps a synced copy, so your phone works even when the computer is off. The new bill goes into Tally once the computer and the Takkada connector are running again.',
      },
      {
        q: 'Can I stop staff from changing rates or dates?',
        a:
          "Yes, in Settings, Invoices. With Only price level rates for staff, they can type a rate only when the price level has none for that item. Staff can't use past dates stops old bill dates. Fixed due date for staff bills keeps your usual due days.",
      },
      {
        q: 'How does the credit limit check work?',
        a:
          'It is off until you switch on Credit limit check in Settings, Invoices. The limit on each customer comes from Tally. A bill that crosses the limit is not saved, and the app shows how much to collect now. Customers with no limit are not checked.',
      },
      {
        q: 'Can I bill from more than one GST number?',
        a:
          'Yes, if your Tally company has more than one GST registration. Choose the number under Billing from on the bill. The tax, sales ledger, bill type and the GST number and address on the print follow the number you choose.',
      },
      {
        q: 'Can a customer pay part in cash and part in the bank?',
        a:
          'Yes, on a cash sale. Switch on POS bills in Settings, Invoices, then tap POS bill on the bill. Enter how much came in cash and how much in each bank account. You need at least 2 cash or bank accounts for this.',
      },
      {
        q: 'What if the same bill is made twice?',
        a:
          "The app checks before it saves. If the customer already has a bill for the same amount on the same day, you see Possible Duplicate with that bill's number. Tap Open to look at it, or Create anyway if both bills are right.",
      },
    ],
    relatedPosts: [
      {
        slug: 'fmcg-distributor-billing-mobile-se-tally-mein',
        title: 'FMCG Distributor ka Billing Mobile se Tally mein Kaise Kare',
      },
      {
        slug: 'batch-wise-billing-for-tally',
        title:
          'Batch-wise Billing for Tally: Batch Number, Mfg Date, Expiry and MRP Rate on the Invoice',
      },
      {
        slug: 'credit-limit-for-retailers',
        title: 'Credit Limit for Retailers: How Distributors Set, Enforce and Adjust It',
      },
      {
        slug: 'e-invoice-on-phone-tally',
        title:
          'E-Invoice on Phone Tally: How Distributors Generate an IRN Without Going Back to the Office',
      },
    ],
    relatedPages: [
      {
        slug: 'e-invoice-from-phone',
        label: 'E-invoice from phone',
      },
      {
        slug: 'sales-order-on-mobile',
        label: 'Sales orders',
      },
      {
        slug: 'thermal-printing-tally',
        label: 'Thermal printing',
      },
      {
        slug: 'desktop-billing-tally',
        label: 'Desktop billing',
      },
    ],
    priority: 0.9,
  },

  {
    slug: 'team-permissions-tally',
    searchPhrase: 'Staff permissions for Tally',
    overline: 'TEAM SALES',
    headline: 'Choose what each person can see and enter.',
    subheadline:
      'Pick a role when you add someone, then set the level for each register. Hide profit, cost and company totals from anyone who should not see them.',
    answerPoints: [
      'Pick a role when you add someone',
      'Set View, Create or edit for each register',
      'Hide profit and cost from staff',
      'Limit staff to chosen parties and voucher types',
      'Stop staff from billing on past dates',
    ],
    answer:
      'Staff permissions for Tally decide what each person can see and enter in Takkada. You pick a role such as Sales or View only, then change any single register, party or voucher type. One switch hides profit and cost. Permissions come with Growth and Pro. Each extra user is charged.',
    waContext: 'feature-team-permissions-tally',
    waMessage:
      'Hi, I use Tally and want my staff to make bills on Takkada without seeing profit or all my parties. Please show me how the permissions work.',
    seo: {
      title: 'Staff Permissions for Tally: Roles and Limits | Takkada',
      description:
        'Staff permissions for Tally on Takkada. Pick a role, set View, Create or edit for each register, and hide profit, cost and parties from staff.',
    },
    llms: {
      section: 'Features',
      title: 'Staff permissions for Tally',
      summary:
        'What each team member can see and enter in Takkada. Roles: Admin, Full access, Sales, View only and Driver. Each register has None, View, Create, Create & edit or Full (incl. delete). Limits by party, Tally group, stock group and voucher type, and by godown for godown stock reports, stock journals and delivery challans. Switches hide profit and cost, and company totals. Rules for staff bills cover rate, date and due date. On every plan; extra users are charged.',
    },
    footerLabel: 'Staff permissions',
    hero: { screen: 'member-permissions-godowns' },
    author: 'founder',
    datePublished: '2026-12-27',
    updated: '2026-12-27',
    walkthroughHeading: 'How to set what your staff can do',
    walkthrough: [
      {
        icon: 'ListChecks',
        title: 'Pick a role',
        body:
          "In Settings, open Team, then Manage team, and add the person's name and phone number. Pick Admin, Full access, Sales or View only. Sales can make sales bills, orders, challans and receipts, and cannot open purchases or reports.",
        screen: 'member-permissions',
      },
      {
        icon: 'Lock',
        title: 'Set a level for each register',
        body:
          'Tap Customise. Each register has None, View, Create, Create & edit and Full (incl. delete). A salesman with Create on Receipts can add a receipt but cannot change or delete it.',
        screen: 'member-permissions-registers',
      },
      {
        icon: 'ShieldCheck',
        title: 'Limit parties, godowns and bill series',
        body:
          "Choose All parties and untick the ones to hide, or choose Only some and tick a Tally group. You can keep a person to one voucher type, such as your branch's bill series. A godown limit covers godown stock reports, stock journals and delivery challans.",
        screen: 'member-permissions-scope',
      },
      {
        icon: 'Wallet',
        title: 'Hide profit, cost and totals',
        body:
          "Switch off See profit and cost, and that person does not see what items cost, the stock value or the profit on a sale. In Team settings, Hide totals from team hides your total receivable and payable. Staff still see each party's balance.",
        screen: 'member-feature-access',
      },
      {
        icon: 'CalendarClock',
        title: 'Set rules for staff bills',
        body:
          "In Settings, open Invoices. Hold staff to your price level's rate, stop past dates and fix the due date. Admins can still change all 3. You can also make staff receipts wait until an Admin or Manager approves them.",
        screen: 'invoice-settings',
      },
    ],
    comparison: {
      heading: 'Controlling what staff can do in Tally and in Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Adding a person',
          takkada: 'Name, phone number and a role, from your phone',
          others: 'A user name, password and role, set in Tally',
        },
        {
          feature: 'Rights on each register',
          takkada: '5 levels, from None to Full (incl. delete)',
          others: 'Set in User Roles, report by report',
        },
        {
          feature: 'Showing only some parties',
          takkada: 'By party or by Tally group',
          others: 'Needs a TDL add-on',
        },
        {
          feature: 'Hiding profit and cost',
          takkada: 'One switch for each person',
          others: 'You block each report that shows it',
        },
        {
          feature: 'Checking who has what',
          takkada: 'Access report in Excel for the whole team',
          others: 'You open each role',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Roles and permissions come with Growth and Pro. Every plan has 1 user, and each extra user is charged by the year.',
    },
    faqs: [
      {
        q: 'What can each role do?',
        a:
          'Admin can do everything and can add or remove staff. Full access can do everything, including delete. Sales can make sales bills, orders, challans and receipts. View only sees everything and changes nothing. Driver sees only their own delivery trips, and needs the delivery proof add-on.',
      },
      {
        q: 'Can my manager add staff without asking me?',
        a:
          'Yes, if you switch on Manager for that person in Member Permissions. A manager can add staff and set their access, up to what the manager can do. Only an Admin can add another Admin.',
      },
      {
        q: 'Can I stop a salesman from changing my rates?',
        a:
          'Yes. In Settings, open Invoices and switch on Only price level rates for staff. Staff then bill at the rate and discount in your price level. They can type a rate only for an item that has no rate there. Another switch does the same for purchases.',
      },
      {
        q: 'Can I decide who sends WhatsApp from our business number?',
        a:
          'Yes. In Member Permissions, each person has a switch for invoices, orders and quotations, receipts, credit notes, payment reminders and statements, and other messages. It covers your business number, which needs the Own WhatsApp number add-on. It does not cover what a person sends from their own WhatsApp.',
      },
      {
        q: 'How do I check who has access to what?',
        a:
          "In Manage team, tap Access report. You get an Excel sheet with each person's name, mobile number, role, the parties they can see, what they can do and when they were last active.",
      },
      {
        q: 'Does this change the users in my Tally?',
        a:
          'No. These permissions cover what people see and do in Takkada. Users and roles in Tally stay as they are. Your staff do not need a Tally password to use Takkada on their phone.',
      },
      {
        q: 'Can I check a bill before it goes to Tally?',
        a:
          'Yes, with the voucher approval add-on. You choose which kinds of voucher wait and who approves each kind. To hold only staff receipts you do not need the add-on. Switch on Salesman receipts need approval in Settings, under Invoices.',
      },
    ],
    relatedPosts: [
      {
        slug: 'restrict-salesman-access-tally',
        title: 'How to Restrict Salesman Access in Tally Without Locking Him Out of His Job',
      },
      {
        slug: 'voucher-type-permissions-for-team-members-tally',
        title: 'Let a Salesman Raise Orders but Never an Invoice: Voucher-type Permissions',
      },
      {
        slug: 'who-can-see-which-reports-tally-team',
        title: 'Who Can See Which Reports: Report Access for Your Team',
      },
      {
        slug: 'restrict-staff-warehouse-access-tally',
        title: 'Restrict Staff to Their Own Warehouse in Tally',
      },
    ],
    relatedPages: [
      {
        slug: 'voucher-approval-before-tally',
        label: 'Voucher approval',
      },
      {
        slug: 'salesman-app-tally',
        label: 'Salesman app',
      },
      {
        slug: 'godown-wise-stock-on-mobile',
        label: 'Godown wise stock',
      },
      {
        slug: 'invoice-wise-profit-tally',
        label: 'Profit on each invoice',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'thermal-printing-tally',
    searchPhrase: 'Thermal printing for Tally',
    overline: 'YOUR FORMAT',
    headline: 'Print Tally bills and receipts on a thermal roll.',
    subheadline:
      'Print sales bills, receipts and sales orders on 80mm or 58mm paper. Bluetooth printing is for Android phones only. iPhones and computers use the print window.',
    answerPoints: [
      'Choose 80mm or 58mm paper',
      'Print by Bluetooth from an Android phone',
      'Give a printed receipt when you collect money',
      'Print a UPI QR for the exact bill amount',
      'Print an order slip for the godown',
    ],
    answer:
      'Thermal printing for Tally bills works from the Takkada app. Open a sales bill, receipt or sales order, tap Share and choose Thermal print. It prints on 80mm or 58mm paper. Android phones can print by Bluetooth. An iPhone or a computer opens its print window. It is included in Growth and Pro.',
    waContext: 'feature-thermal-printing-tally',
    waMessage:
      'Hi, I use Tally and want to print bills and receipts on a thermal printer. Please show me how it works.',
    seo: {
      title: 'Thermal Printing for Tally Bills and Receipts | Takkada',
      description:
        'Thermal printing for Tally sales bills, receipts and orders on 80mm or 58mm rolls. Bluetooth on Android phones, print window on iPhone and computer.',
    },
    llms: {
      section: 'Features',
      title: 'Thermal printing for Tally',
      summary:
        'Sales bills, receipts and sales orders from Tally printed on an 80mm or 58mm thermal roll from Takkada. Bluetooth printing is in the Android app only. iPhones and computers use the print window. The bill prints items, GST, total, e-invoice QR, and a UPI QR for the bill amount when the bank account has a UPI ID. Logo and signature do not print on the roll. Quotations, challans and credit notes have no roll layout. Included in Growth and Pro.',
    },
    footerLabel: 'Thermal printing',
    hero: { screen: 'invoice-print-sheet' },
    author: 'founder',
    datePublished: '2026-12-27',
    updated: '2026-12-27',
    walkthroughHeading: 'How to print on a thermal roll',
    walkthrough: [
      {
        icon: 'ListChecks',
        title: 'Set the paper and printer once',
        body:
          "In Settings, Invoices, open Thermal printer and pick 80mm or 58mm. On an Android phone, pair the printer in the phone's Bluetooth settings first. Then choose Bluetooth printer, pick it from the list and tap Test print.",
        screen: 'thermal-printer-settings',
      },
      {
        icon: 'FileCheck2',
        title: 'Open the bill and tap Thermal print',
        body:
          'Open a saved sales bill, tap Share, then Thermal print. The line below it shows your paper width and printer. Each item prints with its quantity, rate, discount and GST, followed by the tax, round off and total.',
        screen: 'thermal-bill-slip',
      },
      {
        icon: 'QrCode',
        title: 'Let the customer pay from the slip',
        body:
          'If your bank account in Takkada has a UPI ID, the slip prints a QR with the bill amount in it. The customer scans it with a UPI app and pays you. An e-invoice bill also prints its IRN and QR.',
        screen: 'thermal-bill-upi-qr',
      },
      {
        icon: 'Wallet',
        title: 'Print receipts and order slips',
        body:
          'A receipt slip shows the amount received, how it was paid and the bills it is against. An order slip leaves out your address, GST numbers and HSN codes, and prints the items larger for the godown.',
        screen: 'thermal-receipt-slip',
      },
    ],
    comparison: {
      heading: 'Printing on a roll with Tally and with Takkada',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: "Printing at the customer's shop",
          takkada: 'From an Android phone, by Bluetooth',
          others: 'Printed at a computer with Tally',
        },
        {
          feature: 'Receipt when you collect money',
          takkada: 'Printed on the spot from the phone',
          others: 'Printed after the receipt is entered in Tally',
        },
        {
          feature: 'Order slip for the godown',
          takkada: 'Tap Thermal print on the sales order',
          others: 'Printed at that computer',
        },
        {
          feature: 'Paper width',
          takkada: '80mm or 58mm, set once on each device',
          others: 'Set in the print settings on that computer',
        },
      ],
      disclaimer: 'Tally alone means TallyPrime without Takkada or any other add-on.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Thermal printing is in Growth and Pro with no separate charge. You buy the printer yourself.',
    },
    faqs: [
      {
        q: 'Can I print by Bluetooth from an iPhone?',
        a:
          "No. Bluetooth printing works only in the Android app. On an iPhone, Thermal print opens the phone's print window, so you need a printer that your iPhone can already print to.",
      },
      {
        q: 'Which printers can I use?',
        a:
          "Use a printer for 80mm or 58mm rolls. For Bluetooth, it must show in your Android phone's paired devices. Tap Test print before you use it with customers. If the slip is cut off on the right, change Printer dots across under Advanced.",
      },
      {
        q: 'Does my logo print on the roll?',
        a:
          'No. The logo and signature print only on the normal paper bill. On the roll you get your business name, address, phone and GST number, and up to 3 lines of your terms.',
      },
      {
        q: 'Does the UPI QR mark the bill as paid?',
        a:
          'No. The money goes straight to the UPI ID on your bank account. Check that it has come, then make the receipt in Takkada. The QR does not print if you switch off Bank details in What the invoice prints.',
      },
      {
        q: 'Can I print on a roll from a computer?',
        a:
          'Yes, with the web login in Pro or the Desktop Entry add-on. In the print window, set Margins to None and Scale to 100%. With Desktop Entry, a switch sends Print, Alt+P and Print on save to the roll. We share its price on the demo call.',
      },
      {
        q: 'Can I print a quotation or challan on the roll?',
        a:
          'No. Only sales bills, receipts and sales orders have a roll layout. Quotations, delivery challans, credit notes and purchase papers print on normal paper, such as A4.',
      },
    ],
    relatedPosts: [
      {
        slug: 'print-barcode-with-normal-printer',
        title: 'Can We Print Barcodes With a Normal Printer? Laser, Inkjet or Thermal for a Godown',
      },
      {
        slug: 'fmcg-distributor-billing-mobile-se-tally-mein',
        title: 'FMCG Distributor ka Billing Mobile se Tally mein Kaise Kare',
      },
      {
        slug: 'whatsapp-invoice-format-tally',
        title:
          'WhatsApp Invoice Format for Tally: How Distributors Send Invoices That Actually Get Paid',
      },
    ],
    relatedPages: [
      {
        slug: 'sales-bill-from-phone',
        label: 'Sales bill from phone',
      },
      {
        slug: 'custom-invoice-template-tally',
        label: 'Invoice template',
      },
      {
        slug: 'barcode-in-tally-prime',
        label: 'Barcode labels',
      },
      {
        slug: 'desktop-billing-tally',
        label: 'Desktop billing',
      },
    ],
    priority: 0.8,
  },

  {
    slug: 'whatsapp-broadcast-tally',
    searchPhrase: 'WhatsApp broadcast for Tally',
    overline: 'CUSTOMER ORDERS',
    headline: 'Send offers and price lists to many shops on WhatsApp.',
    subheadline:
      'Write a message, or pick a price list, a scheme or new stock, and send it from your own WhatsApp number. It goes only to shops that agreed.',
    answerPoints: [
      'Send your own message, picture or PDF',
      'Send a price list, scheme or new stock',
      'Pick shops by group, salesman or last bill',
      'Set a weekly limit, quiet hours and budget',
      'See Sent, Delivered, Read and orders',
    ],
    answer:
      'With a WhatsApp broadcast for Tally customers, you send one message to many shops from your own number. Only shops that agreed get it, and a shop can stop it by replying STOP. You see the number of shops and the cost first. It needs the Own WhatsApp number add-on, and Meta charges you for the messages.',
    waContext: 'feature-whatsapp-broadcast-tally',
    waMessage:
      'Hi, I use Tally and want to send price lists and offers to many shops from my own WhatsApp number. Please show me how broadcasts work in Takkada.',
    seo: {
      title: 'WhatsApp Broadcast for Tally Customers | Takkada',
      description:
        'Send a price list, scheme, new stock or your own message to many shops from your own WhatsApp number. Only shops that agreed get it. See how many read it.',
    },
    llms: {
      section: 'Features',
      title: 'WhatsApp broadcasts for Tally customers',
      summary:
        "One WhatsApp message to many customers from the business's own number, on Growth or Pro with the Own WhatsApp number add-on. Kinds: the owner's own message with a picture or PDF, a saved price list, a running scheme, or new stock. A price list needs MIS Insights. Scheme and new stock messages need the order link and Personal party links, and a scheme needs Schemes. Goes only to shops marked as agreed, and STOP is obeyed. Weekly limit per shop, quiet hours, monthly budget, set time, and results with orders. Only the owner or an admin sends. Meta bills the business for messages.",
    },
    footerLabel: 'WhatsApp broadcasts',
    hero: { screen: 'price-list-editor' },
    author: 'founder',
    datePublished: '2026-12-27',
    updated: '2026-12-27',
    walkthroughHeading: 'How a broadcast works',
    walkthrough: [
      {
        icon: 'ShieldCheck',
        title: 'Switch it on and tick the shops',
        body:
          'In WhatsApp settings, switch on Send broadcasts. Then open Shops that agreed and tick each shop that said yes. Takkada asks how it agreed and saves the date.',
        copyOnly: true,
      },
      {
        icon: 'ListChecks',
        title: 'Pick the message and the shops',
        body:
          'Tap New broadcast. Pick your own message, a price list, a scheme or new stock. Then tick shops by group, salesman, pincode or last bill. Shops with overdue bills are not ticked at first, and you can tick them.',
        copyOnly: true,
      },
      {
        icon: 'BarChart3',
        title: 'Send it and see the results',
        body:
          'Check the number of shops and the cost, then send now or pick a date and time. Broadcasts shows Sent, Delivered, Read and orders for each one, and how many shops asked to stop. Orders are counted for 7 days.',
        copyOnly: true,
      },
    ],
    detail: {
      overline: 'IN DETAIL',
      heading: 'What you can send and who gets it',
      intro:
        'Only the owner or an admin can send a broadcast. These are the messages, the shops and the limits.',
      groups: [
        {
          title: 'What you can send',
          points: [
            {
              lead: 'Your own message',
              text:
                'Up to 700 letters, with a picture or PDF. You can add a button for your website or phone number.',
            },
            {
              lead: 'Festival greetings',
              text:
                'Start with one of 12 ready greetings, such as Diwali, Eid or Holi, and change the words.',
            },
            {
              lead: 'Price list',
              text: 'A price list you saved goes as a PDF.',
            },
            {
              lead: 'Scheme or new stock',
              text: 'Each shop gets an Order Now button that opens its own order link.',
            },
          ],
        },
        {
          title: 'Which shops to write to',
          points: [
            {
              lead: 'Late on their usual order',
              text:
                'For shops that agreed, Takkada checks how often each one buys and lists the late ones.',
            },
            {
              lead: 'Check and send',
              text:
                'Tap it on that list and the late shops are ticked, even those with overdue bills. Nothing goes until you send it.',
            },
            {
              lead: 'Buys such items',
              text: 'For new stock, Takkada first ticks the shops that buy such items.',
            },
          ],
        },
        {
          title: 'Before it goes',
          points: [
            {
              lead: "WhatsApp's check",
              text:
                'WhatsApp checks every new message. This usually takes a few minutes, at most a day.',
            },
            {
              lead: 'Count and cost',
              text: 'See how many shops get it, the estimated cost, and who is left out and why.',
            },
            {
              lead: 'Date and time',
              text: 'Pick a time if you want it to go later. You can cancel it before then.',
            },
          ],
        },
        {
          title: 'Limits you set',
          points: [
            {
              lead: 'Weekly limit',
              text: 'A shop gets at most 2 broadcasts in a week. You can set this from 1 to 7.',
            },
            {
              lead: 'Quiet hours',
              text: 'Nothing goes between 9 PM and 9 AM, unless you change the hours.',
            },
            {
              lead: 'Monthly budget',
              text: 'Type an amount in rupees, or leave it empty for no limit.',
            },
          ],
        },
      ],
    },
    comparison: {
      heading: 'Forwarding by hand and sending a broadcast',
      takkadaLabel: 'Broadcast in Takkada',
      othersLabel: 'Forwarding by hand',
      rows: [
        {
          feature: 'Choosing shops',
          takkada: 'By group, salesman, pincode or last bill',
          others: 'You pick each chat',
        },
        {
          feature: 'Shops with overdue bills',
          takkada: 'Left out unless you tick them',
          others: 'You check each one before sending',
        },
        {
          feature: 'A shop that says stop',
          takkada: 'Taken off by Takkada',
          others: 'Your staff has to remember',
        },
        {
          feature: 'Timing',
          takkada: 'Now, or on a date and time you pick',
          others: 'When someone is free to send',
        },
        {
          feature: 'Results',
          takkada: 'Sent, Delivered, Read and orders in one list',
          others: 'You open each chat to check',
        },
        {
          feature: 'Cost',
          takkada: "Add-on, and Meta's charge for messages",
          others: 'Free',
        },
      ],
      disclaimer:
        'Forwarding by hand means sending from your own WhatsApp, one chat after another.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'Broadcasts come with the Own WhatsApp number add-on, on Growth or Pro. Meta bills you directly for the messages. The price below is for the Growth plan alone.',
    },
    faqs: [
      {
        q: 'What do I need to send broadcasts?',
        a:
          'You need the Own WhatsApp number add-on, your number connected, and Send broadcasts switched on in WhatsApp settings. A price list also needs the MIS Insights add-on. Scheme and new stock messages need the order link and Personal party links, and a scheme needs Schemes. These 3 are add-ons too.',
      },
      {
        q: 'Who pays for the messages?',
        a:
          'You do. Meta charges your WhatsApp account for each message, and this is separate from the price of the add-on. Takkada shows an estimated cost before you send. If you set a monthly budget and it is used up, the rest wait until you raise it.',
      },
      {
        q: 'How does a shop agree?',
        a:
          'Ask the shop in person, on the phone or on an order form. Then tick it under Shops that agreed and pick how it agreed. WhatsApp can ask for this if a shop complains. You can give a staff member the Broadcasts right to do this ticking.',
      },
      {
        q: 'How does a shop stop the messages?',
        a:
          "It replies STOP to your message. Your own messages, schemes and new stock also have a Stop offers button. Takkada takes the shop off broadcasts, and you can't add it again for 30 days. Bills and payment reminders still go.",
      },
      {
        q: 'Is this the same as a broadcast list in WhatsApp Business?',
        a:
          'No. The broadcast lists in the WhatsApp Business app stop working after you connect your number to Takkada. You use Broadcasts in Takkada for many shops, and you keep using WhatsApp Business on your phone for your chats.',
      },
      {
        q: 'Can my salesman send a broadcast?',
        a:
          'No. Only the owner or an admin can write a message, pick the shops and send. If you give salesmen the Broadcasts right, they can mark which of their shops agreed. They cannot send a broadcast.',
      },
      {
        q: 'My number is already connected. Can I send broadcasts?',
        a:
          'Yes, if you connected it with the Connect WhatsApp button. A number connected in the older way has to be moved first. WhatsApp settings tells you if yours is one of these. Contact support and we will move it.',
      },
    ],
    relatedPosts: [
      {
        slug: 'customers-who-stopped-buying-an-item',
        title: 'Customers Who Stopped Buying an Item: Find Them Before They Leave',
      },
      {
        slug: 'whatsapp-business-api-own-number-vs-third-party',
        title: 'WhatsApp Business API: Own Number vs Third Party, Explained for Distributors',
      },
      {
        slug: 'whatsapp-order-link-for-distributors',
        title: 'WhatsApp Order Link for Distributors: Customers Place Orders, You Convert in Tally',
      },
      {
        slug: 'dealer-scheme-management-tally',
        title: 'Dealer Scheme Management in Tally: Why the Season Never Settles Cleanly',
      },
    ],
    relatedPages: [
      {
        slug: 'own-whatsapp-number-tally',
        label: 'Own WhatsApp number',
      },
      {
        slug: 'price-list-tally',
        label: 'Price lists',
      },
      {
        slug: 'schemes-tally',
        label: 'Schemes',
      },
      {
        slug: 'order-booking-app-tally',
        label: 'Customer order link',
      },
    ],
    priority: 0.8,
  },
];
