import CompanyPageLayout from '../components/CompanyPageLayout';
import Seo from '../components/Seo';
import { breadcrumbSchema } from '../data/schema';
import { contactInfo } from '../data/siteContent';

// Public page on using Takkada with Claude. Claude's app directory links here, so
// every line below must be live for customers (checked 2026-12-27). It gives no
// address: people ask us for the setup steps (owner, 2026-12-27).

function AiAssistant() {
  return (
    <CompanyPageLayout>
      <Seo
        title="Connect Takkada to Claude"
        description="Connect Takkada to Claude and ask about your Tally books. What you can ask, which entries it can make, and what needs your confirm."
        path="/ai-assistant"
        schemas={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'AI assistant', path: '/ai-assistant' },
          ]),
        ]}
      />
      <article className="company-article">
        <h1>Ask Claude about your Tally books</h1>
        <p className="company-meta tabular-nums">AI assistant &bull; Updated December 27, 2026</p>
        <p className="company-lead">
          Connect Takkada once and you can ask Claude what a customer owes, when they last paid and which bill is oldest. The answer comes from the synced copy of your Tally.
        </p>

        <h2>Who can connect</h2>
        <ul>
          <li>The <strong>business admin</strong> of a Takkada company. Staff and salesman logins are refused.</li>
          <li>The AI assistant is <strong>switched on and free</strong> for every company until 1 April 2027. If yours is off, write to <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>.</li>
          <li>You sign in with your Takkada mobile number and a one-time code. There is no password to remember.</li>
          <li>If you don&rsquo;t use Claude, tap <strong>AI</strong> in the search bar of the Takkada app and ask there. It needs no setup.</li>
        </ul>

        <h2>Connect in Claude</h2>
        <ol>
          <li>Ask us for the setup steps. Write to <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a> or call <span className="tabular-nums">{contactInfo.phone}</span>.</li>
          <li>When you connect, the Takkada sign-in page opens. Enter your mobile number, tap <strong>Send OTP</strong>, enter the code, then tap <strong>Approve &amp; connect</strong>.</li>
          <li>In a Claude chat, turn Takkada on and ask: &ldquo;Which of my customers owe me the most?&rdquo;</li>
        </ol>

        <h2>What you can ask</h2>
        <ul>
          <li>Who owes you, how much, how old each bill is, and when each customer last paid. Filters like &ldquo;more than <span className="tabular-nums" data-not-a-price>&#8377;1 lakh</span>&rdquo; or &ldquo;not paid in 30 days&rdquo; work.</li>
          <li>A customer&rsquo;s or supplier&rsquo;s ledger statement, with the items on each invoice if you want them.</li>
          <li>Sales and purchase invoices by number, party, status or date; the daybook; register totals for the year.</li>
          <li>Trial balance, profit and loss, and balance sheet.</li>
          <li>Stock by item, group or godown, and who bought or supplied an item and at what rate.</li>
          <li>Sales of one item, brand or stock group for any dates, with returns taken off.</li>
          <li>What you owe suppliers.</li>
          <li>Payments promised for today, promises missed and follow-ups due, if you have the Recovery dashboard add-on.</li>
          <li>Any one voucher in full, by its number.</li>
          <li>Orders to send, vans out and the shops each driver covered, if you use Dispatch.</li>
          <li>Customers who have stopped buying, items that are not selling and what to reorder.</li>
          <li>Gross profit by customer, item, bill or month, if your company has the MIS Insights add-on.</li>
          <li>Whether the reminders and statements you sent were delivered.</li>
        </ul>

        <h2>What it can do for you</h2>
        <ul>
          <li><strong>Make entries:</strong> receipts, payments, contra, expenses, journals, sales and purchase invoices, orders, quotations, credit and debit notes, new parties and items, and edits to a party&rsquo;s phone, email or address.</li>
          <li><strong>Import files:</strong> attach supplier bills or a bank statement of up to 300 lines. It matches the party and items, and asks you about the rest.</li>
          <li><strong>GST documents:</strong> make an e-invoice or e-way bill for a sales invoice.</li>
          <li><strong>Send on WhatsApp:</strong> payment reminders, payment links, and ledger statements. This needs the Own WhatsApp number add-on, and payment links also need UPI payment collection.</li>
          <li><strong>Call customers:</strong> AI calls asking for payment, up to 20 customers at a time. This needs the AI calling add-on.</li>
        </ul>
        <p>
          Every entry and every message is shown to you as a preview first. Nothing is saved or sent until you reply &ldquo;confirm&rdquo;. A bill, order, note, receipt or payment the assistant made can be undone: it is cancelled, the cancellation reaches Tally too, and nothing is deleted. You can also undo a whole import. A journal, contra, expense or quotation cannot be undone from the assistant yet, and neither can a bill with an e-invoice or e-way bill. Confirmed entries reach Tally through the Takkada desktop connector, the same way entries made in the Takkada app do.
        </p>

        <h2>Good questions to start with</h2>
        <ul>
          <li>&ldquo;What does Sharma Traders owe, and when did they last pay?&rdquo;</li>
          <li>&ldquo;Which customers owe more than <span className="tabular-nums" data-not-a-price>&#8377;1 lakh</span> and haven&rsquo;t paid in 30 days?&rdquo;</li>
          <li>&ldquo;Has bill 1024 been paid?&rdquo;</li>
          <li>&ldquo;Who buys Mudguard from us, and at what rate?&rdquo;</li>
          <li>&ldquo;Which items are at zero or negative stock?&rdquo;</li>
          <li>&ldquo;Record a cash receipt of <span className="tabular-nums" data-not-a-price>&#8377;5,000</span> from Sharma Traders today.&rdquo;</li>
        </ul>

        <h2>Your data</h2>
        <ul>
          <li>The assistant sees only what it fetches to answer the question you asked, and only for companies where you are the business admin.</li>
          <li>Answers are as of your last Tally sync, and every answer says when that was.</li>
          <li>Takkada records which action was requested, when, and whether it worked, for security and support. We do not store your conversation.</li>
          <li>To disconnect, remove Takkada in Claude, or write to us and we will switch it off. See our <a href="/privacy-policy/">privacy policy</a>.</li>
        </ul>

        <h2>If something goes wrong</h2>
        <ul>
          <li><strong>&ldquo;The takkada AI add-on is not active for this company&rdquo;:</strong> the AI assistant is switched off for that company. Write to us and we will check.</li>
          <li><strong>An error about a token:</strong> remove Takkada in Claude, then ask us for the setup steps and connect it again.</li>
          <li><strong>Sign-in refused:</strong> only business admins can connect.</li>
        </ul>

        <div className="company-contact-block">
          <h3>Need help connecting?</h3>
          <p>Write to <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a> or call <span className="tabular-nums">{contactInfo.phone}</span>.</p>
        </div>
      </article>
    </CompanyPageLayout>
  );
}

export default AiAssistant;
