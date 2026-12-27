// The 4 agents and the page that introduces them (28 December 2026). Every
// line was checked against the live app's code first. Add a customer story,
// result or number only when it is real and can be shown.
//
// Keep this file JSX-free and free of React imports.

/** @type {import('./featurePages.js').FeaturePage[]} */
export const AGENT_PAGES = [
  {
    slug: "takkada-agents",
    searchPhrase: "Takkada agents",
    overline: "TALLY ON MOBILE",
    headline: "Get help with 4 jobs you do every day.",
    subheadline: "Takkada can reply to payment messages, take WhatsApp orders, list what to buy and give you one page each morning. Take only the ones you need.",
    answerPoints: [
      "Let AI reply when customers ask for their balance",
      "Get WhatsApp orders ready to approve",
      "Know what to order in the morning",
      "Start the day with one page about your business",
      "Take only one, or take all 4"
    ],
    answer: "Takkada agents are 4 helpers in Takkada, the app that works with your Tally. The first replies to payment messages on WhatsApp. The second takes orders on WhatsApp. The third lists the items you need to buy. The fourth gives you one page each morning. You approve every order and bill. Each is an add-on.",
    waContext: "feature-takkada-agents",
    waMessage: "Hi, I use Tally and want to know about the 4 Takkada agents. Please show me how they work, help me choose one and tell me the price.",
    seo: {
      title: "4 Takkada Agents for Distributors Who Use Tally",
      description: "Takkada agents reply to payment messages, take WhatsApp orders, list what to buy and give you one page each morning, all from your Tally books."
    },
    llms: {
      section: "Features",
      title: "Takkada agents",
      summary: "4 add-ons for distributors who use Tally. Collections agent replies to payment messages and Sales agent takes orders, both with AI on your own WhatsApp number. Purchase agent lists what to buy and Owner's Assistant gives one page each morning, both without AI. The owner approves every order and bill. Switched on by Takkada."
    },
    footerLabel: "Takkada agents",
    author: "founder",
    datePublished: "2026-12-28",
    updated: "2026-12-28",
    walkthroughHeading: "Meet the 4 agents",
    comparison: {
      heading: "The same jobs with Tally and with the agents",
      takkadaLabel: "With the agents",
      othersLabel: "Tally alone",
      rows: [
        {
          feature: "A customer asks for the balance",
          takkada: "AI replies on WhatsApp",
          others: "Your staff opens Tally and replies"
        },
        {
          feature: "A shop sends an order",
          takkada: "AI fills it, and you approve it",
          others: "Your staff types it in Tally"
        },
        {
          feature: "Deciding what to buy",
          takkada: "A list in the morning",
          others: "You check stock and old bills"
        },
        {
          feature: "Checking the business",
          takkada: "One page at 8 am",
          others: "You open each report"
        }
      ],
      disclaimer: "Tally alone means TallyPrime without Takkada or any other add-on."
    },
    planPointer: {
      plan: "Growth",
      note: "Each agent is an add-on, so it costs extra. We share the price on the demo call. The price below is for the Growth plan alone."
    },
    faqs: [
      {
        q: "Which one should I take first?",
        a: "If customers keep asking for their balance, take the Collections agent. If shops send orders on WhatsApp, take the Sales agent. If items run out, take the Purchase agent. If you want one page each morning, take Owner's Assistant."
      },
      {
        q: "Will an agent do something without asking me?",
        a: "The Collections agent and the Sales agent reply to messages by themselves. If a customer writes Stop, payment reminders to them pause until you decide. All orders, bills and purchase orders wait for you. No agent makes a receipt or gives a discount."
      },
      {
        q: "Do I need my own WhatsApp number?",
        a: "Only for the Collections agent and the Sales agent. Your number must be connected to Takkada through Meta, which is a separate add-on. We help you with it. The Purchase agent and Owner's Assistant work without a WhatsApp number."
      },
      {
        q: "Which agents use AI?",
        a: "The Collections agent and the Sales agent use AI to read messages and reply. The buying list and the morning page do not use AI. They come from the entries in your Tally."
      },
      {
        q: "Can my staff see them?",
        a: "No. Only the owner and admins can open the chats, the orders that come on WhatsApp, the buying list and the morning page. Salesmen and other staff do not see them."
      },
      {
        q: "How do I start, and what does it cost?",
        a: "Message us on WhatsApp or book a demo. We turn on the agent you want for your company. Each agent is an add-on, and we share the price on the demo call. You can take one now and add another later."
      }
    ],
    relatedPosts: [
      {
        slug: "whatsapp-business-api-own-number-vs-third-party",
        title: "WhatsApp Business API: Own Number vs Third Party, Explained for Distributors"
      },
      {
        slug: "promise-to-pay-tracking-distributors",
        title: "Promise to Pay: Record It, Date It, Know When It Was Broken"
      },
      {
        slug: "orders-by-phone-vs-orders-by-link",
        title: "Orders by Phone Call vs Orders by Link"
      },
      {
        slug: "reorder-point-formula-for-distributors",
        title: "The Reorder Point Formula for Distributors (With a Worked Example)"
      }
    ],
    hero: {
      screen: "running-short-request"
    },
    walkthrough: [
      {
        icon: "Wallet",
        title: "Collections agent",
        body: "A customer asks \"How much is due?\" on WhatsApp. AI replies with the balance from your Tally, sends the ledger if asked, and saves the date the customer promises to pay.",
        screen: "agent-chat-balance-reply"
      },
      {
        icon: "MessageCircle",
        title: "Sales agent",
        body: "A shop sends its order on WhatsApp. AI finds the items and fills the last rate. You check it and tap Create order, and it goes to Tally.",
        screen: "agent-whatsapp-order"
      },
      {
        icon: "PackageCheck",
        title: "Purchase agent",
        body: "In the morning you get a list of items that will run out soon. Tick what you want to buy, and Takkada makes one order for each supplier.",
        screen: "running-short-list"
      },
      {
        icon: "ListChecks",
        title: "Owner's Assistant",
        body: "At 8 am you get one page. It shows what needs your answer, yesterday's sales and collections, and customers who have just become late to pay or order.",
        screen: "owners-assistant-brief"
      }
    ],
    relatedPages: [
      {
        slug: "whatsapp-collections-agent",
        label: "WhatsApp collections agent"
      },
      {
        slug: "whatsapp-sales-agent",
        label: "WhatsApp sales agent"
      },
      {
        slug: "purchase-agent-for-tally",
        label: "Purchase agent"
      },
      {
        slug: "owners-assistant",
        label: "Owner's Assistant"
      }
    ],
    priority: 0.8
  },
  {
    slug: "whatsapp-collections-agent",
    searchPhrase: "WhatsApp collections agent",
    overline: "PAYMENT COLLECTION",
    headline: "Let AI reply when customers ask for their balance.",
    subheadline: "Customers message you on WhatsApp for their balance or ledger. AI replies from your Tally books and saves the date they promise to pay.",
    answerPoints: [
      "Reply with the balance from your Tally",
      "Send the ledger PDF when a customer asks",
      "Save the date a customer promises to pay",
      "See complaints and payment screenshots in one list",
      "Open any chat and reply yourself"
    ],
    answer: "The WhatsApp collections agent is an AI helper in Takkada, the app that works with your Tally. A customer asks how much is due, and it replies with the balance. It can also send the ledger, or a payment link if you take online payments. If a message needs you, it comes to you. It is an add-on.",
    waContext: "feature-whatsapp-collections-agent",
    waMessage: "Hi, I use Tally and want AI to answer payment messages on my own WhatsApp number. Please show me the Collections agent and tell me the price.",
    seo: {
      title: "WhatsApp Collections Agent for Tally Dues | Takkada",
      description: "A WhatsApp collections agent for Tally users. Customers ask for their balance or ledger, AI replies from your books and saves the date they promise to pay."
    },
    llms: {
      section: "Features",
      title: "WhatsApp collections agent",
      summary: "AI that replies to customers' payment messages on the company's own WhatsApp number. It sends the balance, ledger PDF or payment link from Tally and saves the promised date. Complaints, payment screenshots and other messages come to the owner. It never writes first and never makes a receipt. Add-on, switched on by Takkada."
    },
    footerLabel: "WhatsApp collections agent",
    author: "founder",
    datePublished: "2026-12-28",
    updated: "2026-12-28",
    walkthroughHeading: "How the Collections agent works",
    comparison: {
      heading: "Replying to payment messages with Tally and with Takkada",
      takkadaLabel: "With Takkada",
      othersLabel: "Tally alone",
      rows: [
        {
          feature: "A customer asks for the balance",
          takkada: "AI replies from your Tally",
          others: "Your staff opens Tally and replies"
        },
        {
          feature: "A customer asks for the ledger",
          takkada: "AI sends the PDF",
          others: "Your staff makes the PDF and sends it"
        },
        {
          feature: "A customer promises a date",
          takkada: "The date is saved",
          others: "Your staff writes it down"
        },
        {
          feature: "A customer has a complaint",
          takkada: "It comes to you in one list",
          others: "Your staff finds it in the chat"
        }
      ],
      disclaimer: "Tally alone means TallyPrime without Takkada or any other add-on."
    },
    planPointer: {
      plan: "Growth",
      note: "This is an add-on, so it costs extra. We share its price on the demo call. The price below is for the Growth plan alone."
    },
    faqs: [
      {
        q: "Will it message my customers first?",
        a: "No. It only replies when a customer writes to you. Payment reminders and AI calls are separate from this. If a customer writes Stop, the reminders to that customer pause until you decide."
      },
      {
        q: "Can AI send a wrong balance?",
        a: "The amount comes from your Tally books, not from the AI. It is the balance from the last time Takkada read your Tally. If the number is not saved, or is saved for 2 customers, AI gives no amount and tells you."
      },
      {
        q: "Does a payment screenshot become a receipt?",
        a: "No. The screenshot comes to you. Check that the money has come and enter the receipt as you do now. The balance changes only after that."
      },
      {
        q: "Can it understand voice notes and photos?",
        a: "Yes, if you switch on Read voice notes, photos and PDFs. It understands voice notes in Hindi and Indian English, up to 2 minutes long. Google's AI reads the files. If you leave it off, these come to you."
      },
      {
        q: "When does it reply, and in which language?",
        a: "From 9 am to 9 pm every day, and you can change this. Night messages get a reply in the morning. It replies in Hindi, English or Hinglish. There is a monthly limit on use, and after that the messages come to you."
      },
      {
        q: "What do I need, and what does it cost?",
        a: "You need your own WhatsApp number connected to Takkada through Meta, and WhatsApp payment reminders switched on. We help you set this up. This agent and the Own WhatsApp number are 2 separate add-ons, and we share both prices on the demo call. Meta also bills you for messages sent from your number."
      }
    ],
    relatedPosts: [
      {
        slug: "promise-to-pay-tracking-distributors",
        title: "Promise to Pay: Record It, Date It, Know When It Was Broken"
      },
      {
        slug: "send-reminders-from-your-own-whatsapp-number",
        title: "Payment Reminder From Your Own WhatsApp Number: Why the Sender Decides If It Gets Read"
      },
      {
        slug: "whatsapp-payment-collection-playbook-india",
        title: "WhatsApp Payment Collection for Distributors: A Playbook"
      },
      {
        slug: "distributor-credit-policy-template",
        title: "Distributor Credit Policy: Terms, Limits, Penalty Template"
      }
    ],
    hero: {
      screen: "agent-chat-ledger-hinglish"
    },
    walkthrough: [
      {
        icon: "MessageCircle",
        title: "A customer asks, AI replies",
        body: "A customer writes \"How much is due from my side?\" on your WhatsApp number. AI replies with the total and how much is overdue. If the customer says \"I will pay on Friday\", AI saves the date.",
        screen: "agent-chat-balance-reply"
      },
      {
        icon: "ListChecks",
        title: "Other messages come to you",
        body: "Some messages need you, such as \"this bill is wrong\" or \"I have already paid\". You see them in Takkada, on a page called Agent requests. Read the message, check your books and tap Done.",
        screen: "agent-requests-inbox"
      },
      {
        icon: "Lock",
        title: "Hold orders when payment is late",
        body: "If a customer is more than 30 days late, Takkada asks if you want to hold new orders. Tap Approve, and that customer's new orders in Takkada cannot be billed until the old bills are paid or you tap Release.",
        screen: "sales-order-on-hold"
      },
      {
        icon: "CalendarClock",
        title: "Switch it on",
        body: "Message us, and we turn it on for your company. Then open Collect settings, tap WhatsApp replies and switch on Agent replies on WhatsApp. Choose the language and the hours for replies.",
        screen: "agent-whatsapp-replies-settings"
      }
    ],
    relatedPages: [
      {
        slug: "ai-collection-calls",
        label: "AI collection calls"
      },
      {
        slug: "own-whatsapp-number-tally",
        label: "Own WhatsApp number"
      },
      {
        slug: "payment-reminder-tally",
        label: "Payment reminders"
      },
      {
        slug: "whatsapp-sales-agent",
        label: "WhatsApp sales agent"
      },
      {
        slug: "takkada-agents",
        label: "Takkada agents"
      }
    ],
    priority: 0.8
  },
  {
    slug: "whatsapp-sales-agent",
    searchPhrase: "WhatsApp sales agent",
    overline: "CUSTOMER ORDERS",
    headline: "Get WhatsApp orders ready for you to approve.",
    subheadline: "A shop sends its order on WhatsApp. AI reads it, fills the items and rates, and shows it to you. Tap Create order, and it goes to Tally.",
    answerPoints: [
      "Read orders in Hindi, Hinglish or English",
      "Fill the shop's last rate for each item",
      "Ask the shop when an item is not clear",
      "Check the order and change what you want",
      "Send the final rates to the shop on WhatsApp"
    ],
    answer: "The WhatsApp sales agent is an AI helper in Takkada, the app that works with your Tally. It reads the orders shops send you on WhatsApp, and fills the items and rates. You check the order and tap Create order or Create invoice. No order or bill is made until you tap. It is an add-on.",
    waContext: "feature-whatsapp-sales-agent",
    waMessage: "Hi, I use Tally and shops send me orders on WhatsApp. Please show me how the Sales agent works and tell me the price.",
    seo: {
      title: "WhatsApp Sales Agent for Distributors on Tally | Takkada",
      description: "WhatsApp sales agent for distributors on Tally. A shop sends its order on WhatsApp, AI fills the items and rates, and you tap Create order."
    },
    llms: {
      section: "Features",
      title: "WhatsApp sales agent",
      summary: "AI that reads orders shops send to the company's own WhatsApp number, finds the items in the Tally list, fills the last rate and asks the shop about an unclear item. Every order waits for the owner, who taps Create order or Create invoice. Add-on, switched on by Takkada."
    },
    footerLabel: "WhatsApp sales agent",
    author: "founder",
    datePublished: "2026-12-28",
    updated: "2026-12-28",
    walkthroughHeading: "How the Sales agent works",
    comparison: {
      heading: "Taking WhatsApp orders with Tally and with Takkada",
      takkadaLabel: "With Takkada",
      othersLabel: "Tally alone",
      rows: [
        {
          feature: "Reading the order",
          takkada: "AI finds the items in your list",
          others: "Your staff reads the message"
        },
        {
          feature: "An item is not clear",
          takkada: "AI asks the shop",
          others: "Your staff calls the shop"
        },
        {
          feature: "Filling the rate",
          takkada: "The shop's last rate is filled in",
          others: "Your staff looks up the last bill"
        },
        {
          feature: "Making the order",
          takkada: "You check it and tap Create order",
          others: "Your staff types it in Tally"
        },
        {
          feature: "Telling the shop the total",
          takkada: "Sent on WhatsApp after you create it",
          others: "Your staff sends it"
        }
      ],
      disclaimer: "Tally alone means TallyPrime without Takkada or any other add-on."
    },
    planPointer: {
      plan: "Growth",
      note: "This is an add-on, so it costs extra. We share its price on the demo call. The price below is for the Growth plan alone."
    },
    faqs: [
      {
        q: "Will it make a bill without asking me?",
        a: "No. Every order waits for you. Only you or an admin can tap Create order or Create invoice. The shop gets the rates after that. Do it within 24 hours of the shop's message, because WhatsApp does not allow a reply later."
      },
      {
        q: "Which rate does it fill?",
        a: "The rate on the shop's last bill for that item. If there is none, it takes the selling price in your Tally. You can also use the price levels in your Tally. You see where each rate came from, and you can change it."
      },
      {
        q: "Can shops send a voice note or a photo of the order?",
        a: "Yes, if you switch on Read voice notes, photos and PDFs. After a voice note, the shop gets the list on WhatsApp and must say yes before the order comes to you. Google's AI reads the files."
      },
      {
        q: "What if AI cannot find an item?",
        a: "If more than one item fits, it asks the shop, up to 2 questions. If an item is still not clear, it comes to you with the words the shop wrote. You pick the item from your list or remove it, and then create the order."
      },
      {
        q: "What if the shop changes its order?",
        a: "The shop can write the change in the same chat until you create the order, and you see the new list. After that, a change comes as a second order. Check it first, or you may bill the same goods twice."
      },
      {
        q: "Does it answer questions about rate, stock or balance?",
        a: "No, it only takes orders. A question comes to you, and you reply. If a shop sends an order and a question together, only the order is taken, so read the chat for the question."
      },
      {
        q: "What do I need, and what does it cost?",
        a: "You need your own WhatsApp number connected to Takkada through Meta. We help you set this up. This agent and the Own WhatsApp number are 2 separate add-ons, and we share both prices on the demo call. Meta also bills you for messages sent from your number. There is a monthly limit on use."
      }
    ],
    relatedPosts: [
      {
        slug: "whatsapp-order-link-for-distributors",
        title: "WhatsApp Order Link for Distributors: Customers Place Orders, You Convert in Tally"
      },
      {
        slug: "orders-by-phone-vs-orders-by-link",
        title: "Orders by Phone Call vs Orders by Link"
      },
      {
        slug: "pending-orders-not-yet-invoiced-distributor",
        title: "Pending Orders: Every Order Not Yet Invoiced, in One List"
      }
    ],
    hero: {
      screen: "agent-order-rates"
    },
    walkthrough: [
      {
        icon: "MessageCircle",
        title: "A shop sends its order",
        body: "A shop asks for soap, wheat flour, tea, noodles and \"6 tin oil\". You sell 2 kinds of oil, so AI asks which one. The shop taps Groundnut, and gets the full list back to check.",
        screen: "agent-order-chat"
      },
      {
        icon: "ListChecks",
        title: "The order comes to you",
        body: "You get a notification, and the order waits in Agent requests. You see the number of items and the value. It also warns you if stock is low, or if the rate is from an old bill.",
        screen: "agent-requests-new-order"
      },
      {
        icon: "PackageCheck",
        title: "Check it and tap Create order",
        body: "Open the order to see what the shop wrote for each item, with the rate filled in. Change anything you want. Then tap Create order or Create invoice, and the shop gets the rates and total.",
        screen: "agent-whatsapp-order"
      },
      {
        icon: "CheckCheck",
        title: "Switch it on",
        body: "Message us, and we turn it on for your company. Then open Collect settings, tap WhatsApp orders and switch on Agent takes orders on WhatsApp. Choose which rates it should use.",
        screen: "whatsapp-orders-settings"
      }
    ],
    relatedPages: [
      {
        slug: "order-booking-app-tally",
        label: "Customer order link"
      },
      {
        slug: "handwritten-order-to-tally",
        label: "Order from a photo"
      },
      {
        slug: "own-whatsapp-number-tally",
        label: "Own WhatsApp number"
      },
      {
        slug: "sales-order-on-mobile",
        label: "Sales orders"
      },
      {
        slug: "takkada-agents",
        label: "Takkada agents"
      }
    ],
    priority: 0.8
  },
  {
    slug: "purchase-agent-for-tally",
    searchPhrase: "purchase agent for Tally",
    overline: "STOCK AND GODOWNS",
    headline: "Know what to order every morning.",
    subheadline: "Takkada checks your stock and sales and lists the items that will run out soon. Tick what you want, and it makes the purchase orders.",
    answerPoints: [
      "See the items that will run out soon",
      "Check how many days of stock are left",
      "Get your usual quantity and last rate filled in",
      "Make one purchase order for each supplier",
      "Share each order with the supplier yourself"
    ],
    answer: "A purchase agent for Tally tells you what to order before it runs out. It is a list in Takkada, the app that works with your Tally. It comes in the morning, Monday to Saturday, from your own stock and sales. You tick the items and tap one button to make the purchase orders. It is an add-on.",
    waContext: "feature-purchase-agent-for-tally",
    waMessage: "Hi, I use Tally and want the Purchase agent for my company. Please show me the Running short list and tell me the price.",
    seo: {
      title: "Purchase Agent for Tally: Items Running Short | Takkada",
      description: "A purchase agent for Tally lists the items that will run out soon, with your usual quantity and last rate. Tick them to make purchase orders."
    },
    llms: {
      section: "Features",
      title: "Purchase agent for Tally",
      summary: "A list each morning, Monday to Saturday, of items that will run out soon, worked out from stock, sales and purchase bills in Tally. The usual quantity and last rate are filled in. The owner ticks items and makes one purchase order for each supplier. Nothing is sent to suppliers by itself. No AI is used. Add-on, switched on by Takkada."
    },
    footerLabel: "Purchase agent",
    author: "founder",
    datePublished: "2026-12-28",
    updated: "2026-12-28",
    walkthroughHeading: "How the Purchase agent works",
    comparison: {
      heading: "Ordering stock with Tally and with Takkada",
      takkadaLabel: "With Takkada",
      othersLabel: "Tally alone",
      rows: [
        {
          feature: "Finding what is short",
          takkada: "A list in the morning",
          others: "You check the stock report"
        },
        {
          feature: "Deciding the quantity",
          takkada: "Your usual quantity is filled in",
          others: "You look at old bills"
        },
        {
          feature: "Choosing the supplier",
          takkada: "Past suppliers with their last rates",
          others: "You look at old purchase bills"
        },
        {
          feature: "Making the orders",
          takkada: "One button for all the ticked items",
          others: "Your staff types each order"
        }
      ],
      disclaimer: "Tally alone means TallyPrime without Takkada or any other add-on."
    },
    planPointer: {
      plan: "Growth",
      note: "This is an add-on, so it costs extra. We share its price on the demo call. The price below is for the Growth plan alone."
    },
    faqs: [
      {
        q: "Does it order by itself?",
        a: "No. Nothing is ordered until you tick the items and tap the button. Takkada does not message your suppliers. You share the order yourself. Only the owner and admins can see the list."
      },
      {
        q: "How does it know what is running short?",
        a: "It looks at your stock, how fast each item sells and how long your supplier takes to deliver. The list shows the items you buy regularly that you should order now. The list does not use AI."
      },
      {
        q: "What if my Tally is not up to date?",
        a: "If a purchase bill is not entered, those goods are not counted, and the item can still show as short. The top of the list shows the date of your last purchase bill. If you have already ordered an item, tap Already ordered to take it off."
      },
      {
        q: "How is this different from Stock Control?",
        a: "Purchase agent gives you a short list in the morning with the quantity you usually buy. Stock Control is another add-on, for planning ahead. It suggests quantities from your best month, measures how long suppliers take, and plans stock for a season."
      },
      {
        q: "Do the purchase orders go to Tally?",
        a: "Yes. If you have not made any purchase order in the last 90 days, you get an order list instead. It stays in Takkada, and you can share it with your supplier in the same way."
      },
      {
        q: "What do I need, and what does it cost?",
        a: "Message us, and we turn it on for your company. There is nothing for you to set up. Your sales and purchase bills in Tally must show each item, not only the total. It is an add-on, and we share the price on the demo call."
      }
    ],
    relatedPosts: [
      {
        slug: "reorder-point-formula-for-distributors",
        title: "The Reorder Point Formula for Distributors (With a Worked Example)"
      },
      {
        slug: "supplier-rate-comparison-same-item",
        title: "Supplier Rate Comparison for the Same Item: What Two Rates Cost You"
      },
      {
        slug: "days-of-inventory-cover-distributor",
        title: "Days of Cover: How Many Days Your Current Stock Lasts"
      },
      {
        slug: "stock-khatam-hone-se-pehle-kaise-pata-kare",
        title: "Stock Khatam Hone se Pehle Kaise Pata Kare (Hinglish)"
      }
    ],
    hero: {
      screen: "running-short-list"
    },
    walkthrough: [
      {
        icon: "CalendarClock",
        title: "Open the morning list",
        body: "When items are running short, you get a notification in the morning. It opens Agent requests, where you see how many items will finish within 3 days. Tap Check items to open the list.",
        screen: "running-short-request"
      },
      {
        icon: "ListChecks",
        title: "Tick what you want to buy",
        body: "Each item shows the stock, the days left and your last bill. Tick it, and your usual quantity is filled in. You can change it. If Takkada is not sure of the supplier, compare the last rates of past suppliers and pick one.",
        screen: "running-short-choose-supplier"
      },
      {
        icon: "Send",
        title: "Make the purchase orders",
        body: "Tap Make purchase order. Takkada makes one order for each supplier, and the orders go to Tally. Tap Share to send the PDF to the supplier. If you ordered on a call, tap Ordered by phone.",
        screen: "running-short-orders-made"
      }
    ],
    relatedPages: [
      {
        slug: "stock-control-tally",
        label: "Stock control"
      },
      {
        slug: "purchase-order-grn-tally",
        label: "Purchase orders and GRN"
      },
      {
        slug: "godown-wise-stock-on-mobile",
        label: "Godown wise stock"
      },
      {
        slug: "takkada-agents",
        label: "Takkada agents"
      }
    ],
    priority: 0.8
  },
  {
    slug: "owners-assistant",
    searchPhrase: "owner's assistant",
    overline: "INSIGHTS",
    headline: "Start the day with one page about your business.",
    subheadline: "At 8 am, Takkada shows you what needs your answer, yesterday's sales and collections, and which customers have just become late. It is ready Monday to Saturday.",
    answerPoints: [
      "See the orders and approvals waiting for you",
      "Check yesterday's sales, collections and payments",
      "Find customers who have just become overdue",
      "Find customers who are late to order",
      "See supplier bills due in the next 7 days"
    ],
    answer: "Owner's Assistant is a page you read each morning in Takkada, the app that works with your Tally. It shows what is waiting for you, yesterday's sales and collections, and customers who have just become late to pay or order. Tap a line to see the details. It is ready at 8 am, Monday to Saturday. It is an add-on.",
    waContext: "feature-owners-assistant",
    waMessage: "Hi, I use Tally and want Owner's Assistant morning brief for my company. Please show me how it works and tell me the price.",
    seo: {
      title: "Owner's Assistant: One Page Each Morning | Takkada",
      description: "Owner's Assistant gives you one page at 8 am: what needs your answer, yesterday's sales and collections, and customers who are late to pay or order."
    },
    llms: {
      section: "Features",
      title: "Owner's Assistant",
      summary: "One page in the Takkada app at 8 am, Monday to Saturday, for the owner and admins. It shows what is waiting for an answer, yesterday's sales, collections and payments, newly overdue customers, customers late to order and supplier bills due in 7 days. It sends nothing and uses no AI. Add-on, switched on by Takkada."
    },
    footerLabel: "Owner's Assistant",
    author: "founder",
    datePublished: "2026-12-28",
    updated: "2026-12-28",
    walkthroughHeading: "How Owner's Assistant works",
    comparison: {
      heading: "Your morning check with Tally and with Takkada",
      takkadaLabel: "With Takkada",
      othersLabel: "Tally alone",
      rows: [
        {
          feature: "Yesterday's sales and collections",
          takkada: "On one page",
          others: "You open each report"
        },
        {
          feature: "Customers who just became overdue",
          takkada: "Shown by name, with the amount",
          others: "You read the outstanding report"
        },
        {
          feature: "Customers who are late to order",
          takkada: "Shown by name, with the days",
          others: "You compare old bills"
        },
        {
          feature: "Supplier bills due this week",
          takkada: "Listed with amount and date",
          others: "You check the payables report"
        }
      ],
      disclaimer: "Tally alone means TallyPrime without Takkada or any other add-on."
    },
    planPointer: {
      plan: "Growth",
      note: "This is an add-on, so it costs extra. We share its price on the demo call. The price below is for the Growth plan alone."
    },
    faqs: [
      {
        q: "Does it come on WhatsApp, or do anything by itself?",
        a: "No. You open the page in the Takkada app, on your phone or computer. It only shows you the information. It sends nothing to customers, suppliers or staff, and writes nothing in Tally. It does not use AI."
      },
      {
        q: "Will I get an alert on my phone?",
        a: "Yes, if you ask us to turn it on. You get one alert in the morning with the number of things waiting. You then stop getting 2 other alerts: Bills to pay, which also covers overdue supplier bills, and AI calls that nobody answered."
      },
      {
        q: "What is not on the page?",
        a: "Supplier bills that are already overdue, profit, cash and bank balance, stock and GST are not on this page. Keep checking those in your reports as you do now."
      },
      {
        q: "What if Tally has not synced?",
        a: "The top of the page shows the time of the last sync. If Tally has not synced for 48 hours, the page tells you, and does not show sales and dues, so that you do not read old figures."
      },
      {
        q: "I have more than one business. What will I see?",
        a: "Each business has its own page. From one page you can see how many things are waiting in the others and open them. Each business needs the add-on, and the amounts are not added together."
      },
      {
        q: "What do I need, and what does it cost?",
        a: "You need an active Takkada plan. You do not need a WhatsApp number. It is an add-on, and we share the price on the demo call. You see lines such as approvals and targets only if you use them in Takkada."
      }
    ],
    relatedPosts: [
      {
        slug: "daily-collection-brief-for-distributor-owners",
        title: "The Morning Collection Brief: What to Look at Before the First Call"
      },
      {
        slug: "tally-reports-for-distributors-daily-checklist",
        title: "The Reports a Distributor Should Open Every Day (and Which Ones Live on the Phone)"
      },
      {
        slug: "daily-sales-report-tally-mobile",
        title: "Daily Sales Report from Tally on Your Phone"
      },
      {
        slug: "payment-due-date-tracking-tally",
        title: "Payment Due-Date Tracking in Tally So Nothing Slips"
      }
    ],
    hero: {
      screen: "owners-assistant-brief"
    },
    walkthrough: [
      {
        icon: "ListChecks",
        title: "Open it from Home",
        body: "A card on the first screen of Takkada tells you how many things need your answer, such as a new order or an approval. Tap it to open the page. Only you and your admins can see it.",
        screen: "owners-assistant-home-card"
      },
      {
        icon: "CalendarClock",
        title: "See what has changed",
        body: "See who has just become overdue, with the amount. \"16 days, usually 10\" means the customer usually orders every 10 days, but has not ordered for 16. Supplier bills due in the next 7 days are here too.",
        screen: "owners-assistant-new-since-yesterday"
      },
      {
        icon: "ShieldCheck",
        title: "Switch it on",
        body: "Message us, and we turn it on for your company. Then open Settings, tap Owner's Assistant and switch it on. Your first page comes by the next 8 am, Monday to Saturday.",
        copyOnly: true
      }
    ],
    relatedPages: [
      {
        slug: "takkada-agents",
        label: "Takkada agents"
      },
      {
        slug: "voucher-approval-before-tally",
        label: "Voucher approval"
      },
      {
        slug: "mis-insights-tally",
        label: "MIS Insights"
      },
      {
        slug: "multi-company-tally-reports",
        label: "Multi-company"
      }
    ],
    priority: 0.8
  }
];
