// The playable phone in the hero: the real home screen with linked areas over
// the tiles a visitor would tap first. A hotspot is { key, label, box, href }.
//
// The boxes are percentages of the whole home screen asset (public/assets/
// screens/home-720.webp, 720 x 1491 including the phone frame), so they survive
// any resize of that same file and nothing needs re-measuring when the hero
// changes size. They were measured off the pixels, not eyeballed: the file was
// converted to BMP with `sips`, and the card rectangles were read as runs of
// non-background pixels. Measured again on 2026-12-27 for the new capture: the
// quick action cards land at x 53-246 / 262-455 / 471-664 and y 609-724 /
// 742-878 / 898-1012 (the middle row is taller, Reminders says On); the five
// bottom nav items centre on 14.0% / 31.8% / 49.7% / 67.8% / 85.6% of the width
// across y 1345-1416. journey.test.js keeps every box inside the phone and stops
// two boxes from overlapping, so one tap can only mean one thing.
//
// The grid on the screen is, row by row: Daybook / GST / Import, then
// Reminders / Stock / Team, then Pending / Dispatch / Orders, then Production.
// Daybook, GST, Orders and Production are not hotspots.
//
// Hero copy (owner, 2026-10-31): the headline, then the tap instruction on
// its own line as before (Ronak, 2026-09-20: at body weight "most people will
// ignore" it), then the owner's positioning line.
export const HERO_HOME = {
  headline: 'Complete ERP, integrated with Tally.',
  tap: 'Tap any tile with a yellow dot.',
  tagline: 'Two-way sync with Tally. Automate your workflows and manage your salesmen.',
};

const tile = (col, row) => ({
  left: ['7.4%', '36.4%', '65.4%'][col],
  top: ['40.8%', '49.8%', '60.2%'][row],
  width: '26.8%',
  height: ['7.8%', '9.1%', '7.7%'][row],
});
const nav = (left) => ({ left, top: '89.5%', width: '16%', height: '6.3%' });

export const HOTSPOTS = [
  {
    key: 'import',
    label: 'Import',
    box: tile(2, 0),
    href: '/import-purchase-from-pdf',
  },
  {
    key: 'reminders',
    label: 'Reminders',
    box: tile(0, 1),
    href: '/payment-reminder-tally',
  },
  {
    key: 'stock',
    label: 'Stock',
    box: tile(1, 1),
    href: '/godown-wise-stock-on-mobile',
  },
  {
    key: 'team',
    label: 'Team',
    box: tile(2, 1),
    href: '/salesman-app-tally',
  },
  {
    key: 'pending',
    label: 'Pending',
    box: tile(0, 2),
    href: '/order-booking-app-tally',
  },
  {
    key: 'dispatch',
    label: 'Dispatch',
    box: tile(1, 2),
    href: '/dispatch-app-tally',
  },
  {
    key: 'parties',
    label: 'Parties',
    box: nav('24%'),
    href: '/outstanding-receivables-on-mobile',
  },
  {
    key: 'collect',
    label: 'Collect',
    box: nav('60%'),
    href: '/payment-collection-tally',
  },
  {
    key: 'reports',
    label: 'Reports',
    box: nav('78%'),
    href: '/tally-reports-on-mobile',
  },
];

// The six jobs beside the phone (Ronak, 2026-09-20). Mostly a shortcut to a
// tile, so a job and the tile above it can never point at different pages: the
// `key` is the hotspot's and the href comes from it. A job for something the
// home screen has no tile for carries its own `href` instead, which is how AI
// calling gets in. Reminders and AI calls sit together and in that order,
// because the second one is what you do when the first is ignored, but each
// hint still reads on its own: a row that only makes sense next to its
// neighbour is a row a screen reader reads without its antecedent.
export const JOBS = [
  { key: 'team', label: 'Team', hint: 'Salesman summary' },
  { key: 'reminders', label: 'Reminders', hint: 'WhatsApp with a pay link' },
  { label: 'AI calls', hint: 'For bills the reminder missed', href: '/ai-collection-calls' },
  { key: 'dispatch', label: 'Dispatch', hint: 'Load the van' },
  { key: 'stock', label: 'Stock', hint: 'Godown wise' },
  { key: 'reports', label: 'Reports', hint: 'Sales analytics' },
];

/** Where a job goes: its own href, or the tile it shares a key with. */
export const jobHref = (job) => job.href ?? HOTSPOTS.find((h) => h.key === job.key)?.href;
