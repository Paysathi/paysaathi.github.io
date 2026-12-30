import { HubTrail } from '../components/HubLinks';
import Link from '../components/SiteLink.jsx';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import ComparisonSection from '../components/ComparisonSection';
import WhatsAppCTA from '../components/WhatsAppCTA';
import CalendarCTA from '../components/CalendarCTA';
import Breadcrumb from '../components/Breadcrumb';
import { softwareApplicationSchema, breadcrumbSchema } from '../data/schema';

// Standalone landing for comparison-shopper intent ("best Tally mobile app",
// listicle referrals). Renders the same comparisonSection matrix as home —
// one data source, no fork. Framing stays pricing-agnostic and fair per
// docs/seo/competitor-pages-audit-2026-06-21.md; the per-competitor
// "alternative" posts below own the head-to-head intent, so this page
// cross-links them instead of duplicating them.
const SEO = {
  title: 'Best Tally Mobile App Comparison (2027) | Takkada',
  description:
    'Takkada vs Biz Analyst vs Livekeeping, feature by feature: orders, billing, stock, ledgers, WhatsApp reminders and zero-MDR UPI collection.',
  path: '/tally-mobile-app-comparison/',
};

// The first two are landing pages, not posts. Both blog articles that used to
// sit here were retired on 2026-08-08 and 301'd to these URLs, because two
// pages answering "biz analyst alternative" split the query between them.
// Leaving the old hrefs would have pointed this page at a redirect at best and
// a 404 at worst, and no test on the corpus would have noticed: the internal
// link guard reads content/blog, and these links live in a component.
const relatedPosts = [
  {
    to: '/biz-analyst-alternative/',
    label: 'Biz Analyst alternative',
    line: 'Vouchers, reminders, e-invoice and price, row by row.',
  },
  {
    to: '/livekeeping-alternative/',
    label: 'Livekeeping alternative',
    line: 'Vouchers, e-invoice, supplier bills and UPI collection, row by row.',
  },
  {
    to: '/blog/credflow-alternative-tally-native/',
    label: 'CredFlow alternative',
    line: 'A Tally-native take on collections, compared with a standalone collections tool.',
  },
  {
    to: '/blog/mybillbook-alternative-for-distributors/',
    label: 'myBillBook alternative',
    line: 'Why a distributor already on Tally rarely needs a second billing system.',
  },
  {
    to: '/blog/billbook-alternative-for-distributors/',
    label: 'Bill book app alternative',
    line: 'Moving from a bill book app to invoicing that posts straight into Tally.',
  },
];

// Refreshed 2026-08-08 against pitch-deck/competitor-analysis-2026-08.md. The
// middle card used to say only Takkada and Livekeeping create GST documents
// from mobile. Biz Analyst does too, founder-confirmed, so all three now do
// and the honest dividing line has moved one step later in the workflow.
const decisionGuide = [
  {
    title: 'You only want to see your books from your phone',
    body:
      'All three apps in the matrix show your Tally data on mobile and send payment reminders. If viewing and reminding is genuinely all you need, any of them will do that job, and the one with a support person in your town is a fair way to choose.',
  },
  {
    title: 'Your team raises invoices outside the office',
    body:
      'All three create vouchers from mobile, and all three generate an e-invoice and an e-way bill. Takkada makes over 15 voucher types and Livekeeping lists 14, both with credit and debit notes. Biz Analyst’s manual does not list credit or debit notes. In Takkada you can also limit a person to chosen parties and godowns.',
  },
  {
    title: 'You have to cancel or change a GST document',
    body:
      'Takkada and Livekeeping both cancel an e-invoice from the phone within 24 hours. If you use Takkada, change the vehicle on an e-way bill or extend it on the e-way bill portal. Biz Analyst’s pages do not mention cancelling.',
  },
  {
    title: 'You want customers to pay online',
    body:
      'With the UPI payment collection add-on, Takkada puts a UPI link on every bill at zero MDR and posts the receipt into Tally when the money comes. Biz Analyst’s store page lists payment by UPI, cards and wallets, but does not mention the receipt in Tally. Livekeeping’s pages do not mention online payment.',
  },
];

// The front-loaded answer block, the same pattern the feature pages use. Around
// 44% of AI-search citations come from the first 30% of a page, and this page
// answers a question ("which Tally mobile app") that gets asked of an assistant
// far more often than it gets typed into a search box.
const ANSWER =
  'Takkada, Biz Analyst and Livekeeping all show Tally on a phone, create vouchers and make e-invoices and e-way bills. Takkada and Livekeeping also cancel an e-invoice from the phone. Takkada also loads vans from pending orders, collects on UPI at zero MDR, and posts the receipt into Tally.';

function TallyMobileComparison() {
  return (
    <>
      <Seo
        title={SEO.title}
        description={SEO.description}
        path={SEO.path}
        ogImage="/assets/og/takkada-og-comparison.png"
        schemas={[
          softwareApplicationSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Tally Mobile App Comparison', path: '/tally-mobile-app-comparison/' },
          ]),
        ]}
      />

      {/* ── Hero ── */}
      <section className="hero icp-hero" id="hero">
        <div className="container">
          <div className="hero-content icp-hero-content">
            <Breadcrumb
              trail={[
                { name: 'Home', url: 'https://takkada.com/' },
                { name: 'Tally Mobile App Comparison', url: 'https://takkada.com/tally-mobile-app-comparison/' },
              ]}
            />
            <span className="section-label hero-overline">2027 Comparison</span>
            <h1 className="hero-title icp-hero-title">
              Compare 3 Tally mobile apps, feature by feature.
            </h1>
            <p className="hero-subtitle icp-hero-subtitle">
              Takkada, Biz Analyst and Livekeeping all show your Tally on a phone. The table
              shows what each one can do after that. We checked their pages on 27 December 2026.
            </p>
            <p className="feature-answer">{ANSWER}</p>
            <div className="hero-ctas">
              <WhatsAppCTA context="comparison" />
              <CalendarCTA context="comparison" />
            </div>
          </div>
        </div>
      </section>

      <HubTrail path="/tally-mobile-app-comparison" />

      {/* ── The matrix (same data source as home) ── */}
      <ComparisonSection />

      {/* ── How to choose ── */}
      <section className="tally-section" id="how-to-choose">
        <div className="container">
          <div className="section-header">
            <span className="section-label">How to Choose</span>
            <h2 className="section-title">Match the app to your actual problem</h2>
          </div>
          <div className="tally-grid comparison-guide-grid">
            {decisionGuide.map((item) => (
              <div key={item.title} className="tally-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Head-to-head deep dives ── */}
      <section className="grid-section" id="head-to-head">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Head-to-Head Reads</span>
            <h2 className="section-title">Comparing against one app in particular</h2>
          </div>
          <div className="feature-grid-wrap home-audience-grid">
            {relatedPosts.map((post) => (
              <Link key={post.to} to={post.to} className="grid-card home-audience-card">
                <div>
                  <h3 className="grid-card-title">{post.label}</h3>
                  <p className="grid-card-desc">{post.line}</p>
                </div>
                <ArrowRight size={18} className="home-audience-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA band ── */}
      <section className="final-cta" id="final-cta">
        <div className="container">
          <div className="final-cta-content">
            <h2>
              See Takkada
              <br />
              on your own Tally.
            </h2>
            <p>
              A <span className="tabular-nums">15-minute</span> demo with your own parties and bills.
            </p>
            <div className="final-cta-actions">
              <WhatsAppCTA context="comparison" variant="dark" />
              <CalendarCTA context="comparison" variant="link" className="final-cta-secondary-link">
                or book a <span className="tabular-nums">15-min</span> demo <ArrowRight size={16} />
              </CalendarCTA>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default TallyMobileComparison;
