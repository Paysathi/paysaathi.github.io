// Hub and spoke model (operator, 2026-12-31). Two main hubs and two industry
// sub-hubs. Each topic points at an existing page; a topic with `path: null`
// lists its pages in `links` instead. Posts are assigned in hubPosts.js.
// Keep this file free of React: scripts/checkHubMap.mjs loads it in Node.

const t = (id, label, path, links) => ({ id, label, path, links });

export const HUBS = [
  {
    id: 'mobile',
    label: 'Tally on Mobile',
    path: '/tally-on-mobile',
    topics: [
      t('access', 'Access and setup', '/tally-on-mobile-without-remote-access'),
      t('reports', 'Reports', '/tally-reports-on-mobile'),
      t('outstanding', 'Outstanding and ledgers', '/outstanding-receivables-on-mobile'),
      t('billing', 'Billing and GST', '/sales-bill-from-phone'),
      t('stock', 'Stock', '/stock-control-tally'),
      t('purchases-bank', 'Purchases and bank', '/import-purchase-from-pdf'),
      t('comparisons', 'Comparisons', '/tally-mobile-app-comparison'),
      t('barcode', 'Barcode and serial numbers', '/barcode-in-tally-prime'),
      t('payroll', 'Staff and payroll', '/payroll-software-tally'),
      t('industries', 'Other industries', null, [
        { label: 'Pharma', path: '/tally-app-for-pharma-distributors' },
        { label: 'Auto parts', path: '/autoparts-billing-tally' },
      ]),
    ],
  },
  {
    id: 'salesman',
    label: 'Manage Your Salesman / Automate Your Workflow',
    path: '/salesman-app-tally',
    topics: [
      t('visits', 'Salesman visits and beats', '/salesman-location-tracking-app'),
      t('orders', 'Orders', '/order-booking-app-tally'),
      t('team', 'Team control', '/team-permissions-tally'),
      t('dispatch', 'Dispatch and delivery', '/dispatch-app-tally'),
      t('messages', 'Auto messages', '/payment-reminder-tally'),
      t('payments', 'Payments', '/payment-collection-tally'),
    ],
  },
  {
    id: 'fmcg',
    label: 'FMCG',
    path: '/tally-app-for-fmcg-distributors',
    topics: [
      t('fmcg-billing', 'FMCG billing', '/fmcg-module-tally'),
      t('fmcg-schemes', 'Schemes and ladder discount', '/blog/ladder-discount-fmcg-company-schemes'),
      t('fmcg-dispatch', 'Beat vans and dispatch', '/blog/dispatch-load-fmcg-beat-vans'),
      t('fmcg-orders', 'Retailer order links', '/blog/order-links-fmcg-retailer-orders'),
      t('fmcg-recovery', 'Retailer recovery', '/blog/recovery-tracking-fmcg-distributors-field-collectors'),
    ],
  },
  {
    id: 'agri',
    label: 'Agri Inputs',
    path: '/tally-app-for-agri-input-distributors',
    topics: [
      t('agri-batch', 'Batch and expiry billing', '/blog/batch-expiry-billing-agri-inputs'),
      t('agri-schemes', 'Season schemes', '/blog/season-scheme-settlement-agri-input'),
      t('agri-dispatch', 'Peak-season dispatch', '/blog/dispatch-planning-agri-input-peak-season'),
      t('agri-orders', 'Village retailer orders', '/blog/order-links-agri-input-village-retailers'),
      t('agri-recovery', 'Post-harvest recovery', '/blog/recovery-tracking-agri-input-dealers'),
    ],
  },
];

// Linking rule 4: an industry post carries one link to the matching feature.
export const INDUSTRY_FEATURE = {
  'fmcg-billing': { label: 'Sales bill from phone', path: '/sales-bill-from-phone' },
  'fmcg-schemes': { label: 'Schemes', path: '/schemes-tally' },
  'fmcg-dispatch': { label: 'Dispatch', path: '/dispatch-app-tally' },
  'fmcg-orders': { label: 'Customer order link', path: '/order-booking-app-tally' },
  'fmcg-recovery': { label: 'Payment reminders', path: '/payment-reminder-tally' },
  'agri-batch': { label: 'Batch and expiry', path: '/batch-expiry-tally' },
  'agri-schemes': { label: 'Schemes', path: '/schemes-tally' },
  'agri-dispatch': { label: 'Dispatch', path: '/dispatch-app-tally' },
  'agri-orders': { label: 'Customer order link', path: '/order-booking-app-tally' },
  'agri-recovery': { label: 'Payment reminders', path: '/payment-reminder-tally' },
};

const byTopic = new Map(HUBS.flatMap((hub) => hub.topics.map((topic) => [topic.id, { hub, topic }])));

export const findTopic = (id) => byTopic.get(id) ?? null;
export const hubForPage = (path) => HUBS.find((hub) => hub.path === path) ?? null;
export const topicForPage = (path) =>
  [...byTopic.values()].find(({ topic }) => topic.path === path) ?? null;
