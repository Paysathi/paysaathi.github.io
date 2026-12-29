import { BarChart3, MapPin, MessageCircle, ShieldCheck, Smartphone, Truck } from 'lucide-react';
import ICPTemplate from '../components/ICPTemplate';
import { appLinks } from '../data/siteContent';

const data = {
  overline: 'FOR INDIAN DISTRIBUTORS',
  headline: 'The mobile Tally app built for distributors.',
  subheadline:
    'If you serve 30 to 300 retailers, raise 20+ invoices a day and run a team in the field, Takkada puts your Tally on every phone in the business.',
  waContext: 'icp-for-distributors',
  ctaPrimary: {
    text: 'Book a 15-min demo',
    href: appLinks.bookDemo,
  },
  ctaSecondary: { text: 'See pricing', href: '/#pricing' },
  capabilitiesHeading: 'The complete distributor workflow, from your phone',
  capabilities: [
    {
      icon: Smartphone,
      title: 'Mobile invoicing including e-invoice and e-way bill',
      body: 'Make sales bills, orders, challans, receipts and credit notes from your phone. Make the e-invoice and e-way bill from the same bill.',
    },
    {
      icon: BarChart3,
      title: 'Reports, stock and outstanding on your phone',
      body: '20+ Tally reports, godown-wise stock and party outstanding, for every company you run. Check them at the counter or at dinner, without the office desktop.',
    },
    {
      icon: MapPin,
      title: 'A route for each salesman',
      body: 'Make a route of shops and set its days and salesman. He sees only the parties you give him, takes orders and checks in with a photo that shows the place and time. Comes with Pro.',
      link: { to: '/salesman-app-tally', label: 'See the salesman app' },
    },
    {
      icon: Truck,
      title: 'Vans loaded from pending orders',
      body: 'Tick pending orders, add them to a van and print the loading sheet. Then make the bills for all the shops from one screen. Comes with Pro.',
      link: { to: '/dispatch-app-tally', label: 'See dispatch' },
    },
    {
      icon: ShieldCheck,
      title: 'Credit limits and follow-ups',
      body: 'Stop sales bills that cross a customer’s credit limit. With the Recovery dashboard add-on, save each call and see who promised to pay today.',
      link: { to: '/credit-control-tally', label: 'See credit control' },
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp invoices, reminders and UPI collection',
      body: 'Invoices and payment reminders go out on WhatsApp, automatically from your own number with a paid add-on. With Payment Collection, the retailer pays on a UPI link at 0% MDR and the receipt matches back into Tally.',
    },
  ],
  scenario:
    'You run a ₹12 crore annual distribution across three districts in Assam. You cover 140 retailers, have four salesmen and one senior accountant. Before Takkada, every bill, stock check and outstanding question waited for the office desktop. Now your salesmen bill at the counter, the van is loaded from a list built in the app, and you check stock and outstanding at dinner. Receipts match themselves, so your accountant leaves at 7.',
  testimonial: {
    quote:
      'We did not need a new accounting system. We needed Tally to reach our phones. Takkada did that, and then some.',
    author: 'Distributor, Dibrugarh',
  },
  faqs: [
    {
      q: 'What is the best software for distributors using Tally?',
      a: 'The right software depends on your workflow. Takkada is a complete ERP integrated with Tally, built for Indian distributors: workflow automation, salesman management, billing, reports, stock and dispatch, on the phone and in a browser.',
    },
    {
      q: 'Can distributor software integrate with Tally?',
      a: 'Yes. Takkada uses a two-way Tally Connector that keeps your existing TallyPrime or Tally ERP 9 installation and the app in step, so an entry made on either side shows up on the other.',
    },
    {
      q: 'Can salesmen use Takkada?',
      a: 'Yes. Each salesman gets his own login. He sees the shops on his route, checks in, takes orders and makes receipts. You choose what else he can open. Routes and check-in come with Pro. Each added login is charged yearly.',
    },
    {
      q: 'Can distributors collect payments through Takkada?',
      a: 'Yes. Takkada supports zero-MDR UPI payment collection attached to WhatsApp invoices and reminders, with automatic receipt posting back into Tally.',
    },
    {
      q: 'Which industries do you work with?',
      a: 'Any Tally-using distributor or wholesaler. Most of our customers are in FMCG, pharma, hardware, stationery, auto parts, and agri-inputs. The product is industry-agnostic: if your books are in Tally, Takkada fits.',
    },
    {
      q: 'How long does onboarding take?',
      a: '30 minutes for the Tally connector setup, 15 minutes for your team to learn the mobile app. Most customers are live in under an hour.',
    },
    {
      q: 'What happens to my existing Tally data?',
      a: 'Your Tally stays on your computer. Takkada reads from it and writes to it, and keeps a synced copy, so your phone works even when the computer is off. Your formats and numbering in Tally stay as they are.',
    },
    {
      q: 'Can I try before I pay?',
      a: 'Yes. You get a 7-day free trial, and no card is needed. It includes 10 document imports, such as supplier bills or bank statements. You can also book a demo first.',
    },
  ],
  breadcrumb: [
    { name: 'Home', url: 'https://takkada.com/' },
    { name: 'For Distributors', url: 'https://takkada.com/for-distributors/' },
  ],
  seo: {
    title: 'Distributor Management Software for Tally | Takkada',
    description:
      'Software for Indian distributors using Tally. Manage orders, invoices, stock, reports, salesmen, WhatsApp reminders and UPI collection from your phone.',
    canonical: 'https://takkada.com/for-distributors/',
  },
};

function ForDistributors() {
  return <ICPTemplate {...data} />;
}

export default ForDistributors;
