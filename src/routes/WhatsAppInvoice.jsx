import { Clock, FileText, ListChecks, ShieldCheck, Users, Wallet } from 'lucide-react';
import ICPTemplate from '../components/ICPTemplate';
import { appLinks, formatInr, pricing } from '../data/siteContent';

// Derived, never typed: a hand-typed copy drifts from the rate card (drift episode #2).
const pro = pricing.plans.find((p) => p.plan === 'Pro');
const ownNumber = pricing.addons.find((a) => a.label === 'Own WhatsApp number');

const data = {
  overline: 'WHATSAPP INVOICES',
  headline: 'Send Tally invoices on WhatsApp automatically.',
  subheadline:
    'Each new bill goes to your customer on WhatsApp with its PDF, from your own number. Receipts and credit notes can go by themselves too.',
  answer:
    'WhatsApp invoices from Tally go out by themselves on the Pro plan with the Own WhatsApp number add-on. When a bill is made in Takkada or comes in from Tally, the customer gets its PDF. Receipts and credit notes are 2 more add-ons. On any plan, you can share a PDF yourself from your own WhatsApp, free.',
  waContext: 'icp-whatsapp-invoice',
  ctaPrimary: {
    text: 'Book a 15-min demo',
    href: appLinks.bookDemo,
  },
  ctaSecondary: { text: 'See how to make the bill on your phone', href: '/sales-bill-from-phone/' },
  capabilitiesHeading: 'What goes out and what is held back',
  capabilities: [
    {
      icon: FileText,
      title: 'Send each new bill',
      body: "In Settings, WhatsApp, switch on Auto-send invoice via WhatsApp. A new bill then goes to the customer's mobile number with its PDF, whether you made it in Takkada or in Tally.",
    },
    {
      icon: Wallet,
      title: 'Send receipts and credit notes',
      body: 'Each has its own switch. A new receipt or credit note from Tally goes to the customer with its PDF. These are 2 separate add-ons, and we share the price on the demo call.',
    },
    {
      icon: ListChecks,
      title: 'Choose which sales to send',
      body: 'Open Sales accounts to send and tick the accounts you want. Bills from other sales accounts are not sent automatically, and you can still send them yourself.',
    },
    {
      icon: ShieldCheck,
      title: 'Wait for the e-invoice',
      body: 'Switch on Only after e-invoice or e-way bill, and a bill goes only after that document is made. Bills without one are not sent automatically.',
    },
    {
      icon: Clock,
      title: 'Hold back old entries',
      body: 'Only bills, receipts and credit notes dated today or yesterday go automatically. If you enter an older bill late, the customer does not get it. Each bill goes in one message.',
    },
    {
      icon: Users,
      title: 'Decide who can send',
      body: 'Under What your business sends, switch each kind of paper on or off for everyone. New staff can send is for people you invite from now on. For present staff, change it under Team.',
    },
  ],
  testimonial: {
    quote:
      "My salesman used to write the order on paper and the accountant would enter it the next day. Now it goes straight to Tally from the field. We close the day clean.",
    author: 'Wholesale distributor, Tezpur',
  },
  faqs: [
    {
      q: 'Which bills are not sent automatically?',
      a: 'A bill dated before yesterday, a bill from a sales account you did not tick, and a bill for a customer with no mobile number. Bills with no e-invoice or e-way bill also wait, if you have switched that on. A bill that you import from a photo or save without internet is not sent either.',
    },
    {
      q: 'Do I need my own WhatsApp number?',
      a: 'Yes, for automatic sending. It goes from your own WhatsApp number, which is an add-on. Meta charges for the messages, and you pay Meta directly. Sharing a PDF yourself from the WhatsApp on your phone needs no add-on and is free.',
    },
    {
      q: 'Do bills made in Tally go too?',
      a: 'Yes. When a bill made in Tally comes into Takkada, it goes to the customer the same way. Your Tally computer and the Takkada connector must be on for that. A bill made in the Takkada app goes when you save it.',
    },
    {
      q: 'Can I send one bill myself?',
      a: 'Yes. Open the bill, tap Share, choose Share PDF and pick WhatsApp. If you work on a computer with the Desktop Entry add-on, you can tick many bills in the register and press Send on WhatsApp. That button needs your own WhatsApp number.',
    },
    {
      q: 'Does the message have a payment link?',
      a: 'It does when you have the UPI payment collection add-on. You can switch the link off for any customer, and that customer gets the PDF without it. If you do not have the add-on, bills go with the PDF alone.',
    },
    {
      q: 'Can I stop one kind of paper completely?',
      a: 'Yes. Switch it off under What your business sends. Then nobody in the business, you included, can send that kind on WhatsApp. Anything made while it is off is not sent later, even if you switch it on again.',
    },
    {
      q: 'Which plan do I need?',
      a: `You need Pro (${formatInr(pro.annualPrice)} a year + GST) and the Own WhatsApp number add-on (${formatInr(ownNumber.annualPrice)} a year + GST) for automatic invoices. Automatic receipts and credit notes are separate add-ons, and we share their price on the demo call. Growth does not send invoices automatically.`,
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
    {
      slug: 'whatsapp-invoice-format-tally',
      title: 'WhatsApp Invoice Format for Tally: How Distributors Send Invoices That Actually Get Paid',
    },
  ],
  breadcrumb: [
    { name: 'Home', url: 'https://takkada.com/' },
    { name: 'WhatsApp invoices', url: 'https://takkada.com/whatsapp-invoice-tally/' },
  ],
  seo: {
    title: 'WhatsApp Invoices From Tally, Sent by Themselves | Takkada',
    description:
      'WhatsApp invoices from Tally go to customers with the PDF, from your own number. Choose which sales to send. Receipts and credit notes too.',
    canonical: 'https://takkada.com/whatsapp-invoice-tally/',
  },
};

function WhatsAppInvoice() {
  return <ICPTemplate {...data} />;
}

export default WhatsAppInvoice;
