// AI agent page (2026-10-25). Same engine and same contract as the other
// batches; read the header of src/data/featurePages.js first.
//
// The search phrase is one Google India autocompletes for "ai for tally prime",
// "tally prime ai" and "ai agent for tally" on 2026-10-25. The FAQs take the
// neighbouring completions.
//
// Copy is grounded in what the live assistant does. Every entry and message is
// a preview until the user confirms, and an undo cancels, never deletes. What
// needs an add-on says so here.
//
// Claude is the only AI this page and /ai-assistant name, and neither gives an
// address or explains the connection (owner, 2026-12-27). Change both together.
//
// Claims discipline: the AI assistant is a separately billed add-on (partner
// price list, "AI integration"), so planPointer names the entry plan and the
// note sends the reader to a partner. No rupee figures in this file.
//
// The screens are drawn chat illustrations, not captures. Each carries an
// honest unproven-backlog record in content/image-provenance.json.

/** @type {import('./featurePages').FeaturePage[]} */
export const AI_AGENT = [
  {
    slug: 'ai-agent-for-tally-prime',
    searchPhrase: 'AI agent for Tally Prime',
    overline: 'AI ASSISTANT',
    headline: 'Ask Claude about your Tally books.',
    subheadline:
      'Connect Takkada to Claude and ask about dues, sales, stock or dispatch. Claude can also prepare bills, quotations and reminders, and you reply confirm before anything is saved or sent.',
    answerPoints: [
      'Ask who owes more than 1 lakh',
      'Check sales of one brand or item group',
      'Make a quotation, order or bill by chat',
      'Import supplier bills and bank statements in one chat',
      'Reply confirm before anything is saved or sent',
    ],
    answer:
      'Takkada works as an AI agent for Tally Prime inside Claude. It answers from the synced copy of your Tally: dues, sales, stock, dispatch and full bills. Ask it to prepare entries, imports and WhatsApp reminders too. You see a preview first, and nothing is saved or sent until you reply confirm. It is free until 1 April 2027.',
    waContext: 'feature-ai-agent-for-tally-prime',
    waMessage:
      'Hi, I want to ask Claude about my Tally books and send reminders from there. Can you show me how to connect Takkada?',
    seo: {
      title: 'AI Agent for Tally Prime Inside Claude | Takkada',
      description:
        'Connect Tally Prime to Claude through Takkada. Ask about dues, sales and stock, make quotations, import bills and send reminders. You confirm each one first.',
    },
    llms: {
      section: 'Features',
      title: 'AI agent for Tally Prime (works with Claude)',
      summary:
        "Takkada works with Claude. It reads the synced copy of Tally: receivables and payables with ageing, party statements, daybook, registers, full vouchers, trial balance, P&L and balance sheet, item and brand sales, godown stock, dispatch and the day's collections. Gross profit and month by month trends need the MIS Insights add-on. It prepares receipts, payments, journals, invoices, orders, quotations, credit and debit notes, new parties and items, supplier bill and bank statement imports, e-invoice, e-way bill, WhatsApp reminders, payment links and statements, which run only after the user confirms. Bills, orders, notes, receipts, payments and whole imports can be undone by cancellation. Business admins only. Free for every company until 1 April 2027.",
    },
    footerLabel: 'AI agent for Tally',
    // The chat pictures here were drawn, not captured, so they came off. Owed: a real recorded Claude chat.
    pendingScreens: ['claude-chat-owes'],
    author: 'founder',
    datePublished: '2026-10-25',
    updated: '2026-12-27',
    walkthroughHeading: 'What you can do from Claude',
    walkthrough: [
      {
        icon: 'MessageCircle',
        title: 'Ask about dues, sales or stock',
        body:
          'Ask who owes more than 1 lakh and has not paid in 30 days. Claude lists each customer with the amount and days late. You can also ask for October sales of one brand, the stock in one godown, or everything on one bill.',
        copyOnly: true,
      },
      {
        icon: 'CalendarClock',
        title: 'See whom to call today',
        body:
          'Ask what is due today. You get payments promised for today, promises missed, follow-ups due, customers to chase and what came in yesterday. This needs the Recovery dashboard add-on.',
        copyOnly: true,
      },
      {
        icon: 'Send',
        title: 'Send reminders to late customers',
        body:
          'Ask Claude to remind every customer more than 60 days late. The preview lists each customer, the amount and anyone left out. Reply confirm and the reminders go on WhatsApp. This needs the Own WhatsApp number add-on.',
        copyOnly: true,
      },
      {
        icon: 'FileCheck2',
        title: 'Import supplier bills',
        body:
          'Attach supplier bills as PDFs or photos, several in one chat. Each bill is matched to your supplier and items, and its total is checked. If an item is not clear, Claude asks you. A bill you have already saved is refused.',
        copyOnly: true,
      },
      {
        icon: 'Wallet',
        title: 'Import bank statements',
        body:
          "Attach a statement of up to 300 lines. Claude prepares receipts, payments and contra entries, and asks you about lines it can't match. If you import the wrong statement, ask Claude to undo it. Every entry from that import is cancelled.",
        copyOnly: true,
      },
    ],
    comparison: {
      heading: 'The same work in Tally and in Claude',
      takkadaLabel: 'With Takkada',
      othersLabel: 'Tally alone',
      rows: [
        {
          feature: 'Customers not paid in 30 days',
          takkada: 'Ask Claude and get the list',
          others: 'Open the ageing report in Tally',
        },
        {
          feature: 'Reminding late customers',
          takkada: 'Check the preview, then reply confirm',
          others: 'Print or send reminders from Tally',
        },
        {
          feature: 'A quotation for a customer',
          takkada: 'Tell Claude the items, quantity and rate',
          others: 'Type the voucher',
        },
        {
          feature: 'Supplier bills in PDF',
          takkada: 'Attach them and answer the questions',
          others: 'Type each line into a purchase voucher',
        },
        {
          feature: 'Undoing a wrong bill',
          takkada: 'Ask Claude to undo it, then confirm',
          others: 'Find the voucher and cancel it',
        },
      ],
      disclaimer:
        'Tally alone means TallyPrime without Takkada or any other add-on. Answers are as of your last Tally sync.',
    },
    planPointer: {
      plan: 'Growth',
      note:
        'The AI assistant is free for every company on Growth and Pro until 1 April 2027. After that it is an add-on, and we share the price on the demo call.',
    },
    faqs: [
      {
        q: 'How do I connect Tally to Claude?',
        a:
          "Ask us for the setup steps, on WhatsApp or on a demo call. When you connect, you sign in with your Takkada mobile number and a one-time code. You don't install anything inside Tally. Only the business admin of the company can connect it.",
      },
      {
        q: "What if I don't use Claude?",
        a:
          'Use Ask Takkada inside the app. The business admin taps AI in the search bar and types or speaks a question. It needs no setup and no Claude account. It can also prepare receipts, payments, bills and orders, and you check each one before you save it.',
      },
      {
        q: 'Can I ask about profit?',
        a:
          'Yes, if your company has the MIS Insights add-on. Ask for gross profit by customer, item, bill or month, for up to 13 months at a time. It takes sales before GST and subtracts the average purchase cost. We share the add-on price on the demo call.',
      },
      {
        q: 'Which entries can Claude make?',
        a:
          "It can make receipts, payments, contra, expenses, journals, sales and purchase bills, orders, quotations, and credit and debit notes. You can add a party too, or an item with its selling price and MRP. It can't add a line discount, service charge or batch number yet, so make those bills in the app.",
      },
      {
        q: 'Can I undo what Claude saved?',
        a:
          "You can undo a bill, order, credit or debit note, receipt, payment or a whole import. It is cancelled in Takkada and in Tally, and nothing is deleted. A single journal, contra, expense or quotation can't be undone from Claude yet. Nor can a bill that has an e-invoice or e-way bill.",
      },
      {
        q: 'Does it work when the office computer is off?',
        a:
          'Yes. Your Tally stays on your computer. Takkada keeps a synced copy, so your phone works even when the computer is off. Entries you confirm wait in Takkada and go to Tally when the computer is on again.',
      },
    ],
    relatedPosts: [
      {
        slug: 'does-takkada-change-my-tally',
        title: 'Does Takkada Change or Touch My Tally Data?',
      },
      {
        slug: 'how-to-check-party-outstanding-tally-mobile',
        title: 'How to Check Party Outstanding in Tally on Mobile',
      },
      {
        slug: 'import-purchase-bills-into-tally-photo-pdf',
        title: 'Import Purchase Bills into Tally from a Photo or PDF',
      },
    ],
    seeAlso: {
      lead: 'Who can connect and what you can ask are on one page.',
      to: '/ai-assistant',
      label: 'See the AI assistant page',
    },
    relatedPages: [
      {
        slug: 'ask-takkada',
        label: 'Ask Takkada',
      },
      {
        slug: 'import-purchase-from-pdf',
        label: 'Import purchase from PDF',
      },
      {
        slug: 'bank-statement-import-tally',
        label: 'Bank statement import',
      },
    ],
    priority: 0.8,
  },
];
