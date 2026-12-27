// checkImageBudgets — fail the build when a critical image grows past the size
// its position on the critical path can afford.
//
// A page's hero is its LCP element and roughly 70% of LCP is spent simply
// downloading it, so every hero on the critical path gets a budget here. The
// point of this guard is that a future re-export from a design tool cannot
// quietly put the bytes back.
//
// Since the 2026-09-18 revamp the HOMEPAGE hero is the playable phone, which
// serves public/assets/screens/home-720.webp (its row is further down). That
// one is regenerated with the rest of the screen set:
//   node scripts/exportScreens.mjs
//
// The older screenshot heroes are re-encoded by hand from their in-repo PNG
// source, e.g.:
//   cwebp -q 75 -m 6 -alpha_q 100 -sharp_yuv \
//     public/assets/screenshots/home-screen-framed.png \
//     -o public/assets/screenshots/home-screen-framed.webp
//
// Budgets are deliberately a little above current size: they exist to catch a
// doubling, not to force a re-encode every time a pixel changes.

import { statSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export const BUDGETS = [
  // path, max bytes, why
  // Was the homepage hero until the 2026-09-18 revamp. It is still the LCP
  // element on two feature pages and still cited in schema:screenshot, so the
  // file stays and keeps its budget; only its job changed.
  [
    'public/assets/screenshots/home-screen-framed.webp',
    56_000,
    'LCP element on /tally-on-mobile and /tally-on-mobile-without-remote-access',
  ],
  // Re-encoded 2026-08-08 from the PNG source at q68 (83,320 -> 53,584 bytes):
  //   cwebp -q 68 -m 6 -alpha_q 100 -sharp_yuv \
  //     public/assets/screenshots/field-visit-photo-mockup.png \
  //     -o public/assets/screenshots/field-visit-photo-mockup.webp
  ['public/assets/screenshots/field-visit-photo-mockup.webp', 60_000, 'LCP element on /salesman-app-tally'],
  // One hero per feature landing page. Each is that page's LCP element, so it
  // is budgeted for the same reason the homepage hero is: a re-export from a
  // design tool must not quietly double the bytes on the critical path. The
  // feature-page data test asserts every hero has an entry here.
  ['public/assets/screenshots/invoice-summary-mockup.webp', 52_000, 'LCP element on /e-invoice-from-phone'],
  ['public/assets/screenshots/payment-reminders.webp', 62_000, 'LCP element on /payment-reminder-tally'],
  ['public/assets/screenshots/whatsapp-dispatch-mockup.webp', 64_000, 'LCP element on /payment-collection-tally'],
  ['public/assets/screenshots/delivery-challans-mockup.webp', 56_000, 'LCP element on /e-way-bill-from-phone'],
  ['public/assets/screenshots/monthly-sales.webp', 56_000, 'LCP element on /tally-reports-on-mobile'],
  ['public/assets/screenshots/add-items-mockup.webp', 48_000, 'LCP element on /import-purchase-from-pdf'],
  // Second batch of feature pages (plan Phase 4). Several of these heroes are
  // shared across pages, which is fine: the budget is a property of the file on
  // the critical path, not of the page pointing at it.
  ['public/assets/screenshots/party-ledger-mockup.webp', 48_000, 'LCP element on /outstanding-receivables-on-mobile'],
  ['public/assets/screenshots/reports-screen.webp', 52_000, 'LCP element on /multi-company-tally-reports'],
  ['public/assets/screenshots/pending-orders-mockup.webp', 46_000, 'LCP element on /sales-orders-on-mobile'],
  ['public/assets/screenshots/settlements-mockup.webp', 28_000, 'LCP element on /bank-statement-import-tally'],
  ['public/assets/screenshots/smart-reminders-mockup.webp', 26_000, 'was the hero of the retired /send-payment-reminders-automatically'],
  // Phase 5 reuses heroes that are already budgeted above. settlement.webp was
  // briefly promoted to the /biz-analyst-alternative hero and pulled back the
  // same day: it is a real capture carrying a named individual and two real
  // bank UTRs, and it is not in the sanitised set. settlements-mockup.webp is
  // the demo capture of the same screen and is what ships.
  // Encoded 2026-08-11 from the operator-supplied mockup at q68 (42,970
  // bytes), same recipe as the field-visit entry above.
  ['public/assets/screenshots/order-link-buyer-mockup.webp', 50_000, 'LCP element on /order-booking-app-tally'],
  // The revamped homepage's LCP element is the phone in the hero, which serves
  // the 720w export of this screen. Exported by scripts/exportScreens.mjs at
  // q80 (50,544 bytes); drop that row's quality if a re-export pushes it over.
  ['public/assets/screens/home-720.webp', 64_000, 'homepage LCP element (playable phone)'],
  // The heaviest export in the set: a dense screen of itemised invoice lines,
  // which WebP spends a lot of bits on. Carried by the journey and the features
  // hub, so it is on the critical path of more than one page. The manifest row
  // sets "q": 66 for this slug alone (80 gave 74,152 bytes, 74 gave 66,498);
  // at 66 it is 62,570 and the text is still crisp.
  ['public/assets/screens/review-invoices-720.webp', 66_000, 'heaviest export; on the journey and the hub'],
  // Feature-page heroes, since 2026-09-19. The hero is the LCP element on a
  // feature page and it now serves a registry screen, so each one is budgeted
  // by the file it actually serves. 360w is what a phone fetches and 720w is
  // the 2x candidate the desktop hero picks at sizes="300px"; both are on the
  // critical path of at least one page. The exports sit at 16-26 KB (360w) and
  // 40-52 KB (720w) at q80; 32_000 / 60_000 leaves room for a re-capture of the
  // same screen but not for a quality regression.
  ['public/assets/screens/field-visits-360.webp', 32_000, 'feature-page hero (field-visits)'],
  ['public/assets/screens/field-visits-720.webp', 60_000, 'feature-page hero (field-visits)'],
  ['public/assets/screens/settlements-360.webp', 32_000, 'feature-page hero (settlements)'],
  ['public/assets/screens/settlements-720.webp', 60_000, 'feature-page hero (settlements)'],
  ['public/assets/screens/reminders-360.webp', 32_000, 'feature-page hero (reminders)'],
  ['public/assets/screens/reminders-720.webp', 60_000, 'feature-page hero (reminders)'],
  ['public/assets/screens/total-fy-360.webp', 32_000, 'feature-page hero (total-fy)'],
  ['public/assets/screens/total-fy-720.webp', 60_000, 'feature-page hero (total-fy)'],
  ['public/assets/screens/reports-hub-doors-360.webp', 32_000, 'feature-page hero (tally-reports-on-mobile)'],
  ['public/assets/screens/reports-hub-doors-720.webp', 60_000, 'feature-page hero (tally-reports-on-mobile)'],
  ['public/assets/screens/document-import-360.webp', 32_000, 'feature-page hero (document-import)'],
  ['public/assets/screens/document-import-720.webp', 60_000, 'feature-page hero (document-import)'],
  ['public/assets/screens/home-360.webp', 32_000, 'feature-page hero (home)'],
  ['public/assets/screens/party-list-360.webp', 32_000, 'feature-page hero (party-list)'],
  ['public/assets/screens/party-list-720.webp', 60_000, 'feature-page hero (party-list)'],
  ['public/assets/screens/statement-settings-360.webp', 32_000, 'feature-page hero (statement-settings)'],
  ['public/assets/screens/statement-settings-720.webp', 60_000, 'feature-page hero (statement-settings)'],
  ['public/assets/screens/receivables-report-360.webp', 32_000, 'feature-page hero (receivables-report)'],
  ['public/assets/screens/receivables-report-720.webp', 60_000, 'feature-page hero (receivables-report)'],
  ['public/assets/screens/reminder-schedule-360.webp', 32_000, 'feature-page hero (reminder-schedule)'],
  ['public/assets/screens/reminder-schedule-720.webp', 60_000, 'feature-page hero (reminder-schedule)'],
  ['public/assets/screens/godown-stock-360.webp', 32_000, 'feature-page hero (godown-stock)'],
  ['public/assets/screens/godown-stock-720.webp', 60_000, 'feature-page hero (godown-stock)'],
  ['public/assets/screens/pending-orders-360.webp', 32_000, 'feature-page hero (pending-orders)'],
  // The densest of the phone screens after review-invoices: a list of order
  // lines, one rupee figure per row. 60,754 bytes at q80, so it gets its own
  // ceiling rather than a quality drop that would smudge the figures.
  ['public/assets/screens/pending-orders-720.webp', 64_000, 'feature-page hero (pending-orders)'],
  ['public/assets/screens/barcode-scan-bill-360.webp', 32_000, 'feature-page hero (barcode-scan-bill)'],
  ['public/assets/screens/barcode-scan-bill-720.webp', 60_000, 'feature-page hero (barcode-scan-bill)'],
  ['public/assets/screens/dispatch-beats-360.webp', 32_000, 'feature-page hero (dispatch-beats)'],
  ['public/assets/screens/dispatch-beats-720.webp', 60_000, 'feature-page hero (dispatch-beats)'],
  ['public/assets/screens/party-selection-360.webp', 32_000, 'feature-page hero (party-selection)'],
  ['public/assets/screens/party-selection-720.webp', 60_000, 'feature-page hero (party-selection)'],
  ['public/assets/screens/customer-analytics-360.webp', 32_000, 'feature-page hero (customer-analytics)'],
  ['public/assets/screens/customer-analytics-720.webp', 60_000, 'feature-page hero (customer-analytics)'],
  ['public/assets/screens/payment-behaviour-360.webp', 32_000, 'feature-page hero (payment-behaviour)'],
  ['public/assets/screens/payment-behaviour-720.webp', 60_000, 'feature-page hero (payment-behaviour)'],
  ['public/assets/screens/sales-by-item-360.webp', 32_000, 'feature-page hero (sales-by-item)'],
  ['public/assets/screens/sales-by-item-720.webp', 60_000, 'feature-page hero (sales-by-item)'],
  ['public/assets/screens/maker-checker-360.webp', 32_000, 'feature-page hero (maker-checker)'],
  ['public/assets/screens/maker-checker-720.webp', 60_000, 'feature-page hero (maker-checker)'],
  // Feature-page heroes for the schemes-and-discount pages (2026-09-25): 360w is
  // what a phone fetches, 720w is the 2x candidate at sizes="300px". Same
  // ceilings as the other registry heroes; the scheme list and the inventory
  // screen are dense, so check the 720w size after export and raise to 64_000
  // with a reason if q80 lands over 60_000.
  ['public/assets/screens/scheme-free-noodles-360.webp', 32_000, 'feature-page hero (schemes-tally)'],
  ['public/assets/screens/scheme-free-noodles-720.webp', 60_000, 'feature-page hero (schemes-tally)'],
  ['public/assets/screens/fmcg-margin-sheet-360.webp', 32_000, 'feature-page hero (fmcg-module-tally)'],
  ['public/assets/screens/fmcg-margin-sheet-720.webp', 60_000, 'feature-page hero (fmcg-module-tally)'],
  ['public/assets/screens/auto-inventory-360.webp', 32_000, 'feature-page hero (autoparts-billing-tally)'],
  // The inventory list is the densest screen in the set: q80 exported at 84 KB,
  // so the manifest drops it to q50 (62 KB) and the ceiling is the 64_000 used
  // by the other dense heroes.
  ['public/assets/screens/auto-inventory-720.webp', 64_000, 'feature-page hero (autoparts-billing-tally)'],
  ['public/assets/screens/ladder-cart-360.webp', 32_000, 'feature-page hero (ladder-discount-tally)'],
  ['public/assets/screens/ladder-cart-720.webp', 60_000, 'feature-page hero (ladder-discount-tally)'],
  // Homepage customer video (2026-10-26, updated 2026-11-03). The poster is lazy, and the MP4 is
  // preload="none", so it costs nothing until Watch Story is tapped; the
  // ceiling stops a heavier re-export (or a non-faststart one) from slipping in.
  ['public/assets/testimonials/MeetPatelLatestThumbnail.jpeg', 160_000, 'homepage testimonial poster'],
  ['public/assets/videos/testimonials/MP_F.mp4', 12_500_000, 'homepage testimonial video (1:50, 576x1024)'],
  ['public/assets/testimonials/narmada-agencies-thumbnail.jpg', 160_000, 'homepage testimonial poster'],
  ['public/assets/videos/testimonials/narmada-agencies.mp4', 5_000_000, 'homepage testimonial video (1:01, 720x674)'],
  ['public/assets/testimonials/kewa-bearings-thumbnail.jpg', 80_000, 'homepage testimonial poster'],
  ['public/assets/videos/testimonials/kewa-bearings.mp4', 2_500_000, 'homepage testimonial video (0:39, 576x1024)'],
  ['public/assets/testimonials/sree-sai-mitra-thumbnail.jpg', 130_000, 'homepage testimonial cover (designed, text overlay)'],
  ['public/assets/videos/testimonials/sree-sai-mitra.mp4', 6_000_000, 'homepage testimonial video (1:10, 576x1024)'],
  ['public/assets/testimonials/amafhh-import-export-thumbnail.jpg', 130_000, 'homepage testimonial cover (designed, text overlay)'],
  ['public/assets/videos/testimonials/amafhh-import-export.mp4', 10_000_000, 'homepage testimonial video (2:50, 480x848)'],
  ['public/assets/screenshots/takkada-logo.webp', 16_000, 'loads on every page'],
  ['public/assets/screenshots/takkada-favicon.png', 20_000, 'loads on every page'],
  // The body face, and the heaviest font on the critical path by a wide margin:
  // one file answers all five weights (400–800) because it is a variable
  // subset, so a re-vendor that widens the unicode-range or loses the
  // subsetting shows up here first. 27,272 bytes today.
  ['public/assets/fonts/plus-jakarta-sans-latin.woff2', 30_000, 'body face: every page, weights 400-800'],
  ['public/assets/fonts/plus-jakarta-sans-latin-ext.woff2', 6_000, 'subset to U+20B9 only'],
  // IBM Plex Mono ships static cuts rather than one variable file, so each
  // weight is its own download and each one is budgeted on its own.
  ['public/assets/fonts/ibm-plex-mono-400-latin-ext.woff2', 6_000, 'subset to U+20B9 only'],
  ['public/assets/fonts/ibm-plex-mono-500-latin-ext.woff2', 6_000, 'subset to U+20B9 only'],
  ['public/assets/fonts/ibm-plex-mono-600-latin-ext.woff2', 6_000, 'subset to U+20B9 only'],
  ['public/assets/fonts/ibm-plex-mono-400-latin.woff2', 14_000, 'utility face: slip, time and stop labels'],
  ['public/assets/fonts/ibm-plex-mono-500-latin.woff2', 14_000, 'utility face: slip, time and stop labels'],
  ['public/assets/fonts/ibm-plex-mono-600-latin.woff2', 14_000, 'utility face: slip, time and stop labels'],
  ['public/assets/screens/invoice-summary-360.webp', 32_000, 'feature-page screen (invoice-summary)'],
  ['public/assets/screens/invoice-summary-720.webp', 60_000, 'feature-page screen (invoice-summary)'],
  ['public/assets/screens/invoice-summary-send-360.webp', 32_000, 'feature-page screen (invoice-summary-send)'],
  ['public/assets/screens/invoice-summary-send-720.webp', 60_000, 'feature-page screen (invoice-summary-send)'],
  ['public/assets/screens/party-detail-360.webp', 32_000, 'feature-page screen (party-detail)'],
  ['public/assets/screens/party-detail-720.webp', 60_000, 'feature-page screen (party-detail)'],
  ['public/assets/screens/van-loading-360.webp', 32_000, 'feature-page screen (van-loading)'],
  ['public/assets/screens/van-loading-720.webp', 60_000, 'feature-page screen (van-loading)'],
  ['public/assets/screens/sales-comparison-desktop-720.webp', 24_000, 'feature-page screen (sales-comparison-desktop)'],
  ['public/assets/screens/sales-comparison-desktop-1440.webp', 56_000, 'feature-page screen (sales-comparison-desktop)'],
  ['public/assets/screens/whatsapp-auto-send-invoice-360.webp', 32_000, 'feature-page screen (whatsapp-auto-send-invoice)'],
  ['public/assets/screens/whatsapp-auto-send-invoice-720.webp', 60_000, 'feature-page screen (whatsapp-auto-send-invoice)'],
  ['public/assets/screens/desktop-entry-actions-keys-720.webp', 24_000, 'feature-page screen (desktop-entry-actions-keys)'],
  ['public/assets/screens/desktop-entry-actions-keys-1440.webp', 56_000, 'feature-page screen (desktop-entry-actions-keys)'],
  ['public/assets/screens/email-connect-mailbox-360.webp', 32_000, 'feature-page screen (email-connect-mailbox)'],
  ['public/assets/screens/email-connect-mailbox-720.webp', 60_000, 'feature-page screen (email-connect-mailbox)'],
  ['public/assets/screens/barcode-link-maker-code-360.webp', 32_000, 'feature-page screen (barcode-link-maker-code)'],
  ['public/assets/screens/barcode-link-maker-code-720.webp', 60_000, 'feature-page screen (barcode-link-maker-code)'],
  ['public/assets/screens/barcode-overstock-360.webp', 32_000, 'feature-page screen (barcode-overstock)'],
  ['public/assets/screens/barcode-overstock-720.webp', 60_000, 'feature-page screen (barcode-overstock)'],
  ['public/assets/screens/barcode-grn-scan-360.webp', 32_000, 'feature-page screen (barcode-grn-scan)'],
  ['public/assets/screens/barcode-grn-scan-720.webp', 60_000, 'feature-page screen (barcode-grn-scan)'],
  ['public/assets/screens/stock-control-item-late-360.webp', 32_000, 'feature-page screen (stock-control-item-late)'],
  ['public/assets/screens/stock-control-item-late-720.webp', 60_000, 'feature-page screen (stock-control-item-late)'],
  ['public/assets/screens/van-print-options-360.webp', 32_000, 'feature-page screen (van-print-options)'],
  ['public/assets/screens/van-print-options-720.webp', 60_000, 'feature-page screen (van-print-options)'],
  ['public/assets/screens/pod-trip-navigate-360.webp', 32_000, 'feature-page screen (pod-trip-navigate)'],
  ['public/assets/screens/pod-trip-navigate-720.webp', 60_000, 'feature-page screen (pod-trip-navigate)'],
  ['public/assets/screens/pod-money-to-approve-360.webp', 32_000, 'feature-page screen (pod-money-to-approve)'],
  ['public/assets/screens/pod-money-to-approve-720.webp', 60_000, 'feature-page screen (pod-money-to-approve)'],
  ['public/assets/screens/pod-returns-to-decide-360.webp', 32_000, 'feature-page screen (pod-returns-to-decide)'],
  ['public/assets/screens/pod-returns-to-decide-720.webp', 60_000, 'feature-page screen (pod-returns-to-decide)'],
  ['public/assets/screens/stock-count-moved-360.webp', 32_000, 'feature-page screen (stock-count-moved)'],
  ['public/assets/screens/stock-count-moved-720.webp', 60_000, 'feature-page screen (stock-count-moved)'],
  ['public/assets/screens/collections-ageing-breakdown-360.webp', 32_000, 'feature-page screen (collections-ageing-breakdown)'],
  ['public/assets/screens/collections-ageing-breakdown-720.webp', 60_000, 'feature-page screen (collections-ageing-breakdown)'],
  ['public/assets/screens/insights-sales-lower-360.webp', 32_000, 'feature-page screen (insights-sales-lower)'],
  ['public/assets/screens/insights-sales-lower-720.webp', 60_000, 'feature-page screen (insights-sales-lower)'],
  ['public/assets/screens/insights-vanished-360.webp', 32_000, 'feature-page screen (insights-vanished)'],
  ['public/assets/screens/insights-vanished-720.webp', 60_000, 'feature-page screen (insights-vanished)'],
  ['public/assets/screens/sales-by-item-by-customer-360.webp', 32_000, 'feature-page screen (sales-by-item-by-customer)'],
  ['public/assets/screens/sales-by-item-by-customer-720.webp', 60_000, 'feature-page screen (sales-by-item-by-customer)'],
  ['public/assets/screens/party-bills-ticked-360.webp', 32_000, 'feature-page screen (party-bills-ticked)'],
  ['public/assets/screens/party-bills-ticked-720.webp', 60_000, 'feature-page screen (party-bills-ticked)'],
  ['public/assets/screens/party-share-statement-360.webp', 32_000, 'feature-page screen (party-share-statement)'],
  ['public/assets/screens/party-share-statement-720.webp', 60_000, 'feature-page screen (party-share-statement)'],
  ['public/assets/screens/party-ledger-entries-360.webp', 32_000, 'feature-page screen (party-ledger-entries)'],
  ['public/assets/screens/party-ledger-entries-720.webp', 60_000, 'feature-page screen (party-ledger-entries)'],
  ['public/assets/screens/cheque-pick-bills-360.webp', 32_000, 'feature-page screen (cheque-pick-bills)'],
  ['public/assets/screens/cheque-pick-bills-720.webp', 60_000, 'feature-page screen (cheque-pick-bills)'],
  ['public/assets/screens/challan-list-360.webp', 32_000, 'feature-page screen (challan-list)'],
  ['public/assets/screens/challan-list-720.webp', 60_000, 'feature-page screen (challan-list)'],
  ['public/assets/screens/challan-source-360.webp', 32_000, 'feature-page screen (challan-source)'],
  ['public/assets/screens/challan-source-720.webp', 60_000, 'feature-page screen (challan-source)'],
  ['public/assets/screens/invoice-settings-details-360.webp', 32_000, 'feature-page screen (invoice-settings-details)'],
  ['public/assets/screens/invoice-settings-details-720.webp', 60_000, 'feature-page screen (invoice-settings-details)'],
  ['public/assets/screens/order-import-menu-360.webp', 32_000, 'feature-page screen (order-import-menu)'],
  ['public/assets/screens/order-import-menu-720.webp', 60_000, 'feature-page screen (order-import-menu)'],
  ['public/assets/screens/ageing-periods-editor-360.webp', 32_000, 'feature-page screen (ageing-periods-editor)'],
  ['public/assets/screens/ageing-periods-editor-720.webp', 60_000, 'feature-page screen (ageing-periods-editor)'],
  ['public/assets/screens/gst-workbench-pick-month-360.webp', 32_000, 'feature-page screen (gst-workbench-pick-month)'],
  ['public/assets/screens/gst-workbench-pick-month-720.webp', 60_000, 'feature-page screen (gst-workbench-pick-month)'],
  ['public/assets/screens/import-purchase-menu-360.webp', 32_000, 'feature-page screen (import-purchase-menu)'],
  ['public/assets/screens/import-purchase-menu-720.webp', 60_000, 'feature-page screen (import-purchase-menu)'],
  ['public/assets/screens/invoice-print-blocks-360.webp', 32_000, 'feature-page screen (invoice-print-blocks)'],
  ['public/assets/screens/invoice-print-blocks-720.webp', 60_000, 'feature-page screen (invoice-print-blocks)'],
  ['public/assets/screens/sales-bill-eway-button-360.webp', 32_000, 'feature-page screen (sales-bill-eway-button)'],
  ['public/assets/screens/sales-bill-eway-button-720.webp', 60_000, 'feature-page screen (sales-bill-eway-button)'],
  ['public/assets/screens/e-invoice-login-360.webp', 32_000, 'feature-page screen (e-invoice-login)'],
  ['public/assets/screens/e-invoice-login-720.webp', 60_000, 'feature-page screen (e-invoice-login)'],
  ['public/assets/screens/credit-note-particulars-360.webp', 32_000, 'feature-page screen (credit-note-particulars)'],
  ['public/assets/screens/credit-note-particulars-720.webp', 60_000, 'feature-page screen (credit-note-particulars)'],
  ['public/assets/screens/stock-ledger-360.webp', 32_000, 'feature-page screen (stock-ledger)'],
  ['public/assets/screens/stock-ledger-720.webp', 60_000, 'feature-page screen (stock-ledger)'],
  ['public/assets/screens/item-batches-360.webp', 32_000, 'feature-page screen (item-batches)'],
  ['public/assets/screens/item-batches-720.webp', 60_000, 'feature-page screen (item-batches)'],
  ['public/assets/screens/order-link-items-360.webp', 32_000, 'feature-page screen (order-link-items)'],
  ['public/assets/screens/order-link-items-720.webp', 60_000, 'feature-page screen (order-link-items)'],
  ['public/assets/screens/batch-box-open-360.webp', 32_000, 'feature-page screen (batch-box-open)'],
  ['public/assets/screens/batch-box-open-720.webp', 60_000, 'feature-page screen (batch-box-open)'],
  ['public/assets/screens/challan-item-godown-360.webp', 32_000, 'feature-page screen (challan-item-godown)'],
  ['public/assets/screens/challan-item-godown-720.webp', 60_000, 'feature-page screen (challan-item-godown)'],
  ['public/assets/screens/todays-brief-360.webp', 32_000, 'feature-page screen (todays-brief)'],
  ['public/assets/screens/todays-brief-720.webp', 60_000, 'feature-page screen (todays-brief)'],
  ['public/assets/screens/po-assist-basket-360.webp', 32_000, 'feature-page screen (po-assist-basket)'],
  ['public/assets/screens/po-assist-basket-720.webp', 60_000, 'feature-page screen (po-assist-basket)'],
  ['public/assets/screens/sheet-salesman-720.webp', 24_000, 'feature-page screen (sheet-salesman)'],
  ['public/assets/screens/sheet-salesman-1440.webp', 56_000, 'feature-page screen (sheet-salesman)'],
  ['public/assets/screens/sheet-loading-720.webp', 24_000, 'feature-page screen (sheet-loading)'],
  ['public/assets/screens/sheet-loading-1440.webp', 56_000, 'feature-page screen (sheet-loading)'],
  ['public/assets/screens/invoice-margin-desktop-720.webp', 24_000, 'feature-page screen (invoice-margin-desktop)'],
  ['public/assets/screens/invoice-margin-desktop-1440.webp', 56_000, 'feature-page screen (invoice-margin-desktop)'],
  ['public/assets/screens/receipt-against-bills-360.webp', 32_000, 'feature-page screen (receipt-against-bills)'],
  ['public/assets/screens/receipt-against-bills-720.webp', 60_000, 'feature-page screen (receipt-against-bills)'],
  ['public/assets/screens/receipt-bills-split-360.webp', 32_000, 'feature-page screen (receipt-bills-split)'],
  ['public/assets/screens/receipt-bills-split-720.webp', 60_000, 'feature-page screen (receipt-bills-split)'],
  ['public/assets/screens/invoice-summary-eway-360.webp', 32_000, 'feature-page screen (invoice-summary-eway)'],
  ['public/assets/screens/invoice-summary-eway-720.webp', 60_000, 'feature-page screen (invoice-summary-eway)'],
  ['public/assets/screens/bill-kept-offline-360.webp', 32_000, 'feature-page screen (bill-kept-offline)'],
  ['public/assets/screens/bill-kept-offline-720.webp', 60_000, 'feature-page screen (bill-kept-offline)'],
  ['public/assets/screens/reports-hub-pinned-360.webp', 32_000, 'feature-page screen (reports-hub-pinned)'],
  ['public/assets/screens/reports-hub-pinned-720.webp', 60_000, 'feature-page screen (reports-hub-pinned)'],
  ['public/assets/screens/over-credit-limit-360.webp', 32_000, 'feature-page screen (over-credit-limit)'],
  ['public/assets/screens/over-credit-limit-720.webp', 60_000, 'feature-page screen (over-credit-limit)'],
  ['public/assets/screens/van-challans-made-360.webp', 32_000, 'feature-page screen (van-challans-made)'],
  ['public/assets/screens/van-challans-made-720.webp', 60_000, 'feature-page screen (van-challans-made)'],
  ['public/assets/screens/challan-detail-360.webp', 32_000, 'feature-page screen (challan-detail)'],
  ['public/assets/screens/challan-detail-720.webp', 60_000, 'feature-page screen (challan-detail)'],
  ['public/assets/screens/sales-order-partly-closed-360.webp', 32_000, 'feature-page screen (sales-order-partly-closed)'],
  ['public/assets/screens/sales-order-partly-closed-720.webp', 60_000, 'feature-page screen (sales-order-partly-closed)'],
  ['public/assets/screens/challan-pdf-preview-360.webp', 32_000, 'feature-page screen (challan-pdf-preview)'],
  ['public/assets/screens/challan-pdf-preview-720.webp', 60_000, 'feature-page screen (challan-pdf-preview)'],
  ['public/assets/screens/invoice-pdf-upi-qr-360.webp', 32_000, 'feature-page screen (invoice-pdf-upi-qr)'],
  ['public/assets/screens/invoice-pdf-upi-qr-720.webp', 60_000, 'feature-page screen (invoice-pdf-upi-qr)'],
  ['public/assets/screens/thermal-bill-slip-720.webp', 24_000, 'feature-page screen (thermal-bill-slip)'],
  ['public/assets/screens/thermal-bill-slip-1440.webp', 56_000, 'feature-page screen (thermal-bill-slip)'],
  ['public/assets/screens/thermal-bill-upi-qr-720.webp', 24_000, 'feature-page screen (thermal-bill-upi-qr)'],
  ['public/assets/screens/thermal-bill-upi-qr-1440.webp', 56_000, 'feature-page screen (thermal-bill-upi-qr)'],
  ['public/assets/screens/thermal-receipt-slip-720.webp', 24_000, 'feature-page screen (thermal-receipt-slip)'],
  ['public/assets/screens/thermal-receipt-slip-1440.webp', 56_000, 'feature-page screen (thermal-receipt-slip)'],
  ['public/assets/screens/price-level-rates-sent-360.webp', 32_000, 'feature-page screen (price-level-rates-sent)'],
  ['public/assets/screens/price-level-rates-sent-720.webp', 60_000, 'feature-page screen (price-level-rates-sent)'],
  ['public/assets/screens/voucher-names-vehicle-booking-360.webp', 32_000, 'feature-page screen (voucher-names-vehicle-booking)'],
  ['public/assets/screens/voucher-names-vehicle-booking-720.webp', 60_000, 'feature-page screen (voucher-names-vehicle-booking)'],
  ['public/assets/screens/add-items-360.webp', 32_000, 'feature-page screen (add-items)'],
  ['public/assets/screens/add-items-720.webp', 60_000, 'feature-page screen (add-items)'],
  ['public/assets/screens/invoice-settings-360.webp', 32_000, 'feature-page screen (invoice-settings)'],
  ['public/assets/screens/invoice-settings-720.webp', 60_000, 'feature-page screen (invoice-settings)'],
  ['public/assets/screens/collections-outstanding-360.webp', 32_000, 'feature-page screen (collections-outstanding)'],
  ['public/assets/screens/collections-outstanding-720.webp', 60_000, 'feature-page screen (collections-outstanding)'],
  ['public/assets/screens/beats-360.webp', 32_000, 'feature-page screen (beats)'],
  ['public/assets/screens/beats-720.webp', 60_000, 'feature-page screen (beats)'],
  ['public/assets/screens/credit-note-360.webp', 32_000, 'feature-page screen (credit-note)'],
  ['public/assets/screens/credit-note-720.webp', 60_000, 'feature-page screen (credit-note)'],
  ['public/assets/screens/credit-note-register-360.webp', 32_000, 'feature-page screen (credit-note-register)'],
  ['public/assets/screens/credit-note-register-720.webp', 60_000, 'feature-page screen (credit-note-register)'],
  ['public/assets/screens/purchase-review-360.webp', 32_000, 'feature-page screen (purchase-review)'],
  ['public/assets/screens/purchase-review-720.webp', 60_000, 'feature-page screen (purchase-review)'],
  ['public/assets/screens/godown-items-360.webp', 32_000, 'feature-page screen (godown-items)'],
  ['public/assets/screens/godown-items-720.webp', 60_000, 'feature-page screen (godown-items)'],
  ['public/assets/screens/godown-list-360.webp', 32_000, 'feature-page screen (godown-list)'],
  ['public/assets/screens/godown-list-720.webp', 60_000, 'feature-page screen (godown-list)'],
  ['public/assets/screens/import-picker-360.webp', 32_000, 'feature-page screen (import-picker)'],
  ['public/assets/screens/import-picker-720.webp', 60_000, 'feature-page screen (import-picker)'],
  ['public/assets/screens/import-detect-360.webp', 32_000, 'feature-page screen (import-detect)'],
  ['public/assets/screens/import-detect-720.webp', 60_000, 'feature-page screen (import-detect)'],
  ['public/assets/screens/import-item-match-360.webp', 32_000, 'feature-page screen (import-item-match)'],
  ['public/assets/screens/import-item-match-720.webp', 60_000, 'feature-page screen (import-item-match)'],
  ['public/assets/screens/member-permissions-360.webp', 32_000, 'feature-page screen (member-permissions)'],
  ['public/assets/screens/member-permissions-720.webp', 60_000, 'feature-page screen (member-permissions)'],
  ['public/assets/screens/member-permissions-registers-360.webp', 32_000, 'feature-page screen (member-permissions-registers)'],
  ['public/assets/screens/member-permissions-registers-720.webp', 60_000, 'feature-page screen (member-permissions-registers)'],
  ['public/assets/screens/member-permissions-scope-360.webp', 32_000, 'feature-page screen (member-permissions-scope)'],
  ['public/assets/screens/member-permissions-scope-720.webp', 60_000, 'feature-page screen (member-permissions-scope)'],
  ['public/assets/screens/order-link-settings-360.webp', 32_000, 'feature-page screen (order-link-settings)'],
  ['public/assets/screens/order-link-settings-720.webp', 68_000, 'feature-page screen (order-link-settings)'],
  ['public/assets/screens/report-export-360.webp', 32_000, 'feature-page screen (report-export)'],
  ['public/assets/screens/report-export-720.webp', 60_000, 'feature-page screen (report-export)'],
  ['public/assets/screens/bank-statement-review-360.webp', 32_000, 'feature-page screen (bank-statement-review)'],
  ['public/assets/screens/bank-statement-review-720.webp', 60_000, 'feature-page screen (bank-statement-review)'],
  ['public/assets/screens/bank-statement-resolve-360.webp', 32_000, 'feature-page screen (bank-statement-resolve)'],
  ['public/assets/screens/bank-statement-resolve-720.webp', 60_000, 'feature-page screen (bank-statement-resolve)'],
  ['public/assets/screens/sales-analytics-360.webp', 32_000, 'feature-page hero (tally-app-for-agri-input-distributors)'],
  ['public/assets/screens/sales-analytics-720.webp', 64_000, 'feature-page hero (tally-app-for-agri-input-distributors)'],
  ['public/assets/screens/purchase-analytics-360.webp', 32_000, 'feature-page screen (purchase-analytics)'],
  ['public/assets/screens/purchase-analytics-720.webp', 60_000, 'feature-page screen (purchase-analytics)'],
  ['public/assets/screens/purchases-by-item-360.webp', 32_000, 'feature-page screen (purchases-by-item)'],
  ['public/assets/screens/purchases-by-item-720.webp', 60_000, 'feature-page screen (purchases-by-item)'],
  ['public/assets/screens/followup-log-360.webp', 32_000, 'feature-page hero (ai-collection-calls)'],
  ['public/assets/screens/followup-log-720.webp', 60_000, 'feature-page hero (ai-collection-calls)'],
  // Round-three captures (2026-11-05, demo company 143).
  ['public/assets/screens/stock-control-reorder-360.webp', 32_000, 'feature-page hero (stock-control-tally)'],
  ['public/assets/screens/stock-control-reorder-720.webp', 60_000, 'feature-page hero (stock-control-tally)'],
  ['public/assets/screens/stock-control-reorder-list-360.webp', 32_000, 'feature-page screen (stock-control-reorder-list)'],
  ['public/assets/screens/stock-control-reorder-list-720.webp', 60_000, 'feature-page screen (stock-control-reorder-list)'],
  ['public/assets/screens/stock-control-basket-360.webp', 32_000, 'feature-page screen (stock-control-basket)'],
  ['public/assets/screens/stock-control-basket-720.webp', 60_000, 'feature-page screen (stock-control-basket)'],
  ['public/assets/screens/stock-control-supplier-performance-360.webp', 32_000, 'feature-page screen (stock-control-supplier-performance)'],
  ['public/assets/screens/stock-control-supplier-performance-720.webp', 60_000, 'feature-page screen (stock-control-supplier-performance)'],
  ['public/assets/screens/stock-control-season-plan-360.webp', 32_000, 'feature-page screen (stock-control-season-plan)'],
  ['public/assets/screens/stock-control-season-plan-720.webp', 60_000, 'feature-page screen (stock-control-season-plan)'],
  ['public/assets/screens/pod-driver-drops-360.webp', 32_000, 'feature-page hero (proof-of-delivery-app-tally)'],
  ['public/assets/screens/pod-driver-drops-720.webp', 60_000, 'feature-page hero (proof-of-delivery-app-tally)'],
  ['public/assets/screens/pod-photo-proof-360.webp', 32_000, 'feature-page screen (pod-photo-proof)'],
  ['public/assets/screens/pod-photo-proof-720.webp', 60_000, 'feature-page screen (pod-photo-proof)'],
  ['public/assets/screens/pod-cash-on-van-360.webp', 32_000, 'feature-page screen (pod-cash-on-van)'],
  ['public/assets/screens/pod-cash-on-van-720.webp', 60_000, 'feature-page screen (pod-cash-on-van)'],
  ['public/assets/screens/pod-office-approval-360.webp', 32_000, 'feature-page screen (pod-office-approval)'],
  ['public/assets/screens/pod-office-approval-720.webp', 60_000, 'feature-page screen (pod-office-approval)'],
  ['public/assets/screens/manufacturing-bom-360.webp', 32_000, 'feature-page screen (manufacturing-bom)'],
  ['public/assets/screens/manufacturing-bom-720.webp', 60_000, 'feature-page screen (manufacturing-bom)'],
  ['public/assets/screens/manufacturing-production-run-360.webp', 32_000, 'feature-page hero (manufacturing-in-tally-prime)'],
  ['public/assets/screens/manufacturing-production-run-720.webp', 60_000, 'feature-page hero (manufacturing-in-tally-prime)'],
  ['public/assets/screens/manufacturing-job-work-360.webp', 32_000, 'feature-page screen (manufacturing-job-work)'],
  ['public/assets/screens/manufacturing-job-work-720.webp', 60_000, 'feature-page screen (manufacturing-job-work)'],
  ['public/assets/screens/voucher-names-list-360.webp', 32_000, 'feature-page hero (custom-voucher-type-tally)'],
  ['public/assets/screens/voucher-names-list-720.webp', 60_000, 'feature-page hero (custom-voucher-type-tally)'],
  ['public/assets/screens/manufacturing-run-short-check-360.webp', 32_000, 'feature-page screen (manufacturing-run-short-check)'],
  ['public/assets/screens/manufacturing-run-short-check-720.webp', 60_000, 'feature-page screen (manufacturing-run-short-check)'],
  ['public/assets/screens/voucher-names-create-in-tally-360.webp', 32_000, 'feature-page screen (voucher-names-create-in-tally)'],
  ['public/assets/screens/voucher-names-create-in-tally-720.webp', 60_000, 'feature-page screen (voucher-names-create-in-tally)'],
  ['public/assets/screens/voucher-names-series-360.webp', 32_000, 'feature-page screen (voucher-names-series)'],
  ['public/assets/screens/voucher-names-series-720.webp', 60_000, 'feature-page screen (voucher-names-series)'],
  ['public/assets/screens/voucher-names-pick-at-billing-360.webp', 32_000, 'feature-page screen (voucher-names-pick-at-billing)'],
  ['public/assets/screens/voucher-names-pick-at-billing-720.webp', 60_000, 'feature-page screen (voucher-names-pick-at-billing)'],
  ['public/assets/screens/desktop-entry-invoice-720.webp', 24_000, 'feature-page hero (desktop-billing-tally), wide sheet'],
  ['public/assets/screens/desktop-entry-invoice-1440.webp', 56_000, 'feature-page hero (desktop-billing-tally), wide sheet 2x'],
  ['public/assets/screens/live-tracking-map-360.webp', 34_000, 'feature-page hero (salesman-location-tracking-app); map tiles, q64'],
  ['public/assets/screens/live-tracking-map-720.webp', 76_000, 'feature-page hero (salesman-location-tracking-app); map tiles are the heaviest round-three export even at q64'],
  ['public/assets/screens/email-invoices-360.webp', 32_000, 'feature-page hero (email-invoice-from-tally)'],
  ['public/assets/screens/email-invoices-720.webp', 60_000, 'feature-page hero (email-invoice-from-tally)'],
  ['public/assets/screens/desktop-entry-pull-order-720.webp', 24_000, 'feature-page screen (desktop-entry-pull-order), wide sheet'],
  ['public/assets/screens/desktop-entry-pull-order-1440.webp', 56_000, 'feature-page screen (desktop-entry-pull-order), wide sheet'],
  ['public/assets/screens/desktop-entry-saved-strip-720.webp', 24_000, 'feature-page screen (desktop-entry-saved-strip), wide sheet'],
  ['public/assets/screens/desktop-entry-saved-strip-1440.webp', 56_000, 'feature-page screen (desktop-entry-saved-strip), wide sheet'],
  ['public/assets/screens/desktop-entry-restored-draft-720.webp', 24_000, 'feature-page screen (desktop-entry-restored-draft), wide sheet'],
  ['public/assets/screens/desktop-entry-restored-draft-1440.webp', 56_000, 'feature-page screen (desktop-entry-restored-draft), wide sheet'],
  ['public/assets/screens/live-tracking-start-day-360.webp', 34_000, 'feature-page screen (live-tracking-start-day)'],
  ['public/assets/screens/live-tracking-start-day-720.webp', 76_000, 'feature-page screen (live-tracking-start-day)'],
  ['public/assets/screens/live-tracking-day-360.webp', 36_000, 'feature-page screen (live-tracking-day); map tiles, q64'],
  ['public/assets/screens/live-tracking-day-720.webp', 84_000, 'feature-page screen (live-tracking-day); map tiles, q64'],
  ['public/assets/screens/live-tracking-rules-360.webp', 34_000, 'feature-page screen (live-tracking-rules)'],
  ['public/assets/screens/live-tracking-rules-720.webp', 76_000, 'feature-page screen (live-tracking-rules)'],
  ['public/assets/screens/email-party-card-360.webp', 32_000, 'feature-page screen (email-party-card)'],
  ['public/assets/screens/email-party-card-720.webp', 60_000, 'feature-page screen (email-party-card)'],
  ['public/assets/screens/email-inbox-invoice-360.webp', 32_000, 'feature-page screen (email-inbox-invoice)'],
  ['public/assets/screens/email-inbox-invoice-720.webp', 60_000, 'feature-page screen (email-inbox-invoice)'],
  ['public/assets/screens/email-inbox-reminder-360.webp', 32_000, 'feature-page screen (email-inbox-reminder)'],
  ['public/assets/screens/email-inbox-reminder-720.webp', 60_000, 'feature-page screen (email-inbox-reminder)'],
  ['public/assets/screens/tally-drafts-360.webp', 34_000, 'feature-page hero (optional-voucher-tally-prime), q64'],
  ['public/assets/screens/tally-drafts-720.webp', 68_000, 'feature-page hero (optional-voucher-tally-prime), q64'],
  ['public/assets/screens/tally-drafts-detail-360.webp', 32_000, 'feature-page screen (tally-drafts-detail)'],
  ['public/assets/screens/tally-drafts-detail-720.webp', 60_000, 'feature-page screen (tally-drafts-detail)'],
  ['public/assets/screens/tally-drafts-post-360.webp', 32_000, 'feature-page screen (tally-drafts-post)'],
  ['public/assets/screens/tally-drafts-post-720.webp', 60_000, 'feature-page screen (tally-drafts-post)'],
  ['public/assets/screens/tally-drafts-reject-360.webp', 34_000, 'feature-page screen (tally-drafts-reject), q64'],
  ['public/assets/screens/tally-drafts-reject-720.webp', 68_000, 'feature-page screen (tally-drafts-reject), q64'],
  // Staff and Payroll heroes (2026-11-10), stage co7088 captures at q80.
  ['public/assets/screens/hrms-attendance-today-360.webp', 32_000, 'feature-page hero (staff-attendance-salary-app)'],
  ['public/assets/screens/hrms-attendance-today-720.webp', 60_000, 'feature-page hero (staff-attendance-salary-app)'],
  ['public/assets/screens/hrms-salary-run-tally-entry-360.webp', 32_000, 'feature-page hero (payroll-software-tally)'],
  ['public/assets/screens/hrms-salary-run-tally-entry-720.webp', 60_000, 'feature-page hero (payroll-software-tally)'],
  ['public/assets/screens/hrms-payslip-hindi-360.webp', 32_000, 'feature-page hero (salary-slip-in-hindi)'],
  ['public/assets/screens/hrms-payslip-hindi-720.webp', 60_000, 'feature-page hero (salary-slip-in-hindi)'],
  ['public/assets/screens/hrms-piece-rate-staff-360.webp', 32_000, 'feature-page hero (daily-wage-salary-app)'],
  ['public/assets/screens/hrms-piece-rate-staff-720.webp', 60_000, 'feature-page hero (daily-wage-salary-app)'],
  ['public/assets/screens/hrms-government-files-360.webp', 32_000, 'feature-page hero (pf-ecr-esi-file-from-salary)'],
  ['public/assets/screens/hrms-government-files-720.webp', 60_000, 'feature-page hero (pf-ecr-esi-file-from-salary)'],
  // Physical Stock Count heroes (2026-11-10), drawn screens at q80.
  ['public/assets/screens/stock-count-review-360.webp', 32_000, 'feature-page hero (physical-stock-verification-tally)'],
  ['public/assets/screens/stock-count-review-720.webp', 60_000, 'feature-page hero (physical-stock-verification-tally)'],
  ['public/assets/screens/stock-count-blind-entry-360.webp', 32_000, 'feature-page hero (stock-count-app)'],
  ['public/assets/screens/stock-count-blind-entry-720.webp', 60_000, 'feature-page hero (stock-count-app)'],
  // Custom Fields heroes (2026-11-10), drawn screens; the unit picker at q74.
  ['public/assets/screens/custom-fields-unit-picker-360.webp', 32_000, 'feature-page hero (serial-number-tracking-tally)'],
  ['public/assets/screens/custom-fields-unit-picker-720.webp', 60_000, 'feature-page hero (serial-number-tracking-tally)'],
  ['public/assets/screens/custom-fields-unit-rows-360.webp', 32_000, 'feature-page hero (imei-tracking-tally)'],
  ['public/assets/screens/custom-fields-unit-rows-720.webp', 60_000, 'feature-page hero (imei-tracking-tally)'],
  ['public/assets/screens/custom-fields-invoice-print-360.webp', 32_000, 'feature-page hero (chassis-number-tracking-tally)'],
  ['public/assets/screens/custom-fields-invoice-print-720.webp', 60_000, 'feature-page hero (chassis-number-tracking-tally)'],
  // New reports spoke heroes (2026-11-10), drawn screens; invoice-margin and
  // insights-sales at q72 (q80 landed at 65 KB on the 720w).
  ['public/assets/screens/sales-by-item-grouped-360.webp', 32_000, 'feature-page hero (party-wise-item-wise-sales-report-tally)'],
  ['public/assets/screens/sales-by-item-grouped-720.webp', 60_000, 'feature-page hero (party-wise-item-wise-sales-report-tally)'],
  ['public/assets/screens/sales-comparison-360.webp', 32_000, 'feature-page hero (sales-comparison-report-tally)'],
  ['public/assets/screens/sales-comparison-720.webp', 60_000, 'feature-page hero (sales-comparison-report-tally)'],
  ['public/assets/screens/invoice-margin-360.webp', 32_000, 'feature-page hero (invoice-wise-profit-tally)'],
  ['public/assets/screens/invoice-margin-720.webp', 60_000, 'feature-page hero (invoice-wise-profit-tally)'],
  ['public/assets/screens/insights-sales-360.webp', 32_000, 'feature-page hero (sales-insights-tally)'],
  ['public/assets/screens/insights-sales-720.webp', 60_000, 'feature-page hero (sales-insights-tally)'],
  ['public/assets/screens/ai-calls-automatic-360.webp', 32_000, 'feature-page screen (ai-calls-automatic)'],
  ['public/assets/screens/ai-calls-automatic-720.webp', 60_000, 'feature-page screen (ai-calls-automatic)'],
  ['public/assets/screens/ai-calls-missed-promises-360.webp', 32_000, 'feature-page screen (ai-calls-missed-promises)'],
  ['public/assets/screens/ai-calls-missed-promises-720.webp', 60_000, 'feature-page screen (ai-calls-missed-promises)'],
  ['public/assets/screens/ask-takkada-start-360.webp', 32_000, 'feature-page hero (ask-takkada)'],
  ['public/assets/screens/ask-takkada-start-720.webp', 60_000, 'feature-page hero (ask-takkada)'],
  ['public/assets/screens/barcode-batch-options-360.webp', 32_000, 'feature-page screen (barcode-batch-options)'],
  ['public/assets/screens/barcode-batch-options-720.webp', 60_000, 'feature-page screen (barcode-batch-options)'],
  ['public/assets/screens/barcode-grn-po-360.webp', 32_000, 'feature-page screen (barcode-grn-po)'],
  ['public/assets/screens/barcode-grn-po-720.webp', 60_000, 'feature-page screen (barcode-grn-po)'],
  ['public/assets/screens/barcode-purchase-print-360.webp', 32_000, 'feature-page screen (barcode-purchase-print)'],
  ['public/assets/screens/barcode-purchase-print-720.webp', 60_000, 'feature-page screen (barcode-purchase-print)'],
  ['public/assets/screens/batch-history-360.webp', 32_000, 'feature-page screen (batch-history)'],
  ['public/assets/screens/batch-history-720.webp', 60_000, 'feature-page screen (batch-history)'],
  ['public/assets/screens/batch-pick-sheet-360.webp', 32_000, 'feature-page hero (batch-expiry-tally)'],
  ['public/assets/screens/batch-pick-sheet-720.webp', 60_000, 'feature-page hero (batch-expiry-tally)'],
  ['public/assets/screens/bill-bags-rate-per-quintal-360.webp', 32_000, 'feature-page screen (bill-bags-rate-per-quintal)'],
  ['public/assets/screens/bill-bags-rate-per-quintal-720.webp', 60_000, 'feature-page screen (bill-bags-rate-per-quintal)'],
  ['public/assets/screens/bill-details-total-360.webp', 32_000, 'feature-page screen (bill-details-total)'],
  ['public/assets/screens/bill-details-total-720.webp', 60_000, 'feature-page screen (bill-details-total)'],
  ['public/assets/screens/cash-sale-buyer-360.webp', 32_000, 'feature-page screen (cash-sale-buyer)'],
  ['public/assets/screens/cash-sale-buyer-720.webp', 60_000, 'feature-page screen (cash-sale-buyer)'],
  ['public/assets/screens/cheque-record-360.webp', 32_000, 'feature-page hero (receipts-and-cheques-tally)'],
  ['public/assets/screens/cheque-record-720.webp', 60_000, 'feature-page hero (receipts-and-cheques-tally)'],
  ['public/assets/screens/collect-customers-360.webp', 32_000, 'feature-page screen (collect-customers)'],
  ['public/assets/screens/collect-customers-720.webp', 60_000, 'feature-page screen (collect-customers)'],
  ['public/assets/screens/collect-via-upi-360.webp', 32_000, 'feature-page screen (collect-via-upi)'],
  ['public/assets/screens/collect-via-upi-720.webp', 60_000, 'feature-page screen (collect-via-upi)'],
  ['public/assets/screens/create-sheet-360.webp', 32_000, 'feature-page screen (create-sheet)'],
  ['public/assets/screens/create-sheet-720.webp', 60_000, 'feature-page screen (create-sheet)'],
  ['public/assets/screens/credit-limit-check-360.webp', 32_000, 'feature-page screen (credit-limit-check)'],
  ['public/assets/screens/credit-limit-check-720.webp', 60_000, 'feature-page screen (credit-limit-check)'],
  ['public/assets/screens/credit-note-against-invoice-360.webp', 32_000, 'feature-page screen (credit-note-against-invoice)'],
  ['public/assets/screens/credit-note-against-invoice-720.webp', 60_000, 'feature-page screen (credit-note-against-invoice)'],
  ['public/assets/screens/customers-waiting-360.webp', 32_000, 'feature-page screen (customers-waiting)'],
  ['public/assets/screens/customers-waiting-720.webp', 60_000, 'feature-page screen (customers-waiting)'],
  ['public/assets/screens/desktop-entry-register-720.webp', 24_000, 'feature-page screen (desktop-entry-register)'],
  ['public/assets/screens/desktop-entry-register-1440.webp', 56_000, 'feature-page screen (desktop-entry-register)'],
  ['public/assets/screens/dispatch-key-back-360.webp', 32_000, 'feature-page screen (dispatch-key-back)'],
  ['public/assets/screens/dispatch-key-back-720.webp', 60_000, 'feature-page screen (dispatch-key-back)'],
  ['public/assets/screens/dispatch-to-buy-360.webp', 32_000, 'feature-page screen (dispatch-to-buy)'],
  ['public/assets/screens/dispatch-to-buy-720.webp', 60_000, 'feature-page screen (dispatch-to-buy)'],
  ['public/assets/screens/email-auto-switches-360.webp', 32_000, 'feature-page screen (email-auto-switches)'],
  ['public/assets/screens/email-auto-switches-720.webp', 60_000, 'feature-page screen (email-auto-switches)'],
  ['public/assets/screens/eway-bill-form-360.webp', 32_000, 'feature-page hero (e-way-bill-from-phone)'],
  ['public/assets/screens/eway-bill-form-720.webp', 60_000, 'feature-page hero (e-way-bill-from-phone)'],
  ['public/assets/screens/eway-bill-via-transporter-360.webp', 32_000, 'feature-page screen (eway-bill-via-transporter)'],
  ['public/assets/screens/eway-bill-via-transporter-720.webp', 60_000, 'feature-page screen (eway-bill-via-transporter)'],
  ['public/assets/screens/fmcg-config-group-360.webp', 32_000, 'feature-page screen (fmcg-config-group)'],
  ['public/assets/screens/fmcg-config-group-720.webp', 60_000, 'feature-page screen (fmcg-config-group)'],
  ['public/assets/screens/fmcg-config-item-360.webp', 32_000, 'feature-page screen (fmcg-config-item)'],
  ['public/assets/screens/fmcg-config-item-720.webp', 60_000, 'feature-page screen (fmcg-config-item)'],
  ['public/assets/screens/gst-workbench-issues-360.webp', 32_000, 'feature-page screen (gst-workbench-issues)'],
  ['public/assets/screens/gst-workbench-issues-720.webp', 60_000, 'feature-page screen (gst-workbench-issues)'],
  ['public/assets/screens/gst-workbench-month-360.webp', 32_000, 'feature-page hero (gst-workbench-tally)'],
  ['public/assets/screens/gst-workbench-month-720.webp', 60_000, 'feature-page hero (gst-workbench-tally)'],
  ['public/assets/screens/gst-workbench-send-360.webp', 32_000, 'feature-page screen (gst-workbench-send)'],
  ['public/assets/screens/gst-workbench-send-720.webp', 60_000, 'feature-page screen (gst-workbench-send)'],
  ['public/assets/screens/home-search-360.webp', 32_000, 'feature-page screen (home-search)'],
  ['public/assets/screens/home-search-720.webp', 60_000, 'feature-page screen (home-search)'],
  ['public/assets/screens/insights-below-cost-360.webp', 32_000, 'feature-page screen (insights-below-cost)'],
  ['public/assets/screens/insights-below-cost-720.webp', 60_000, 'feature-page screen (insights-below-cost)'],
  ['public/assets/screens/insights-purchase-360.webp', 32_000, 'feature-page screen (insights-purchase)'],
  ['public/assets/screens/insights-purchase-720.webp', 60_000, 'feature-page screen (insights-purchase)'],
  ['public/assets/screens/invoice-add-cost-360.webp', 32_000, 'feature-page screen (invoice-add-cost)'],
  ['public/assets/screens/invoice-add-cost-720.webp', 60_000, 'feature-page screen (invoice-add-cost)'],
  ['public/assets/screens/invoice-correct-menu-360.webp', 32_000, 'feature-page screen (invoice-correct-menu)'],
  ['public/assets/screens/invoice-correct-menu-720.webp', 60_000, 'feature-page screen (invoice-correct-menu)'],
  ['public/assets/screens/invoice-print-options-360.webp', 32_000, 'feature-page hero (custom-invoice-template-tally)'],
  ['public/assets/screens/invoice-print-options-720.webp', 60_000, 'feature-page hero (custom-invoice-template-tally)'],
  ['public/assets/screens/invoice-print-sheet-360.webp', 32_000, 'feature-page hero (thermal-printing-tally)'],
  ['public/assets/screens/invoice-print-sheet-720.webp', 60_000, 'feature-page hero (thermal-printing-tally)'],
  ['public/assets/screens/item-stock-by-godown-360.webp', 32_000, 'feature-page screen (item-stock-by-godown)'],
  ['public/assets/screens/item-stock-by-godown-720.webp', 60_000, 'feature-page screen (item-stock-by-godown)'],
  ['public/assets/screens/item-stock-free-to-sell-360.webp', 32_000, 'feature-page screen (item-stock-free-to-sell)'],
  ['public/assets/screens/item-stock-free-to-sell-720.webp', 60_000, 'feature-page screen (item-stock-free-to-sell)'],
  ['public/assets/screens/ledger-on-change-360.webp', 32_000, 'feature-page screen (ledger-on-change)'],
  ['public/assets/screens/ledger-on-change-720.webp', 60_000, 'feature-page screen (ledger-on-change)'],
  ['public/assets/screens/match-receipts-to-bills-360.webp', 32_000, 'feature-page screen (match-receipts-to-bills)'],
  ['public/assets/screens/match-receipts-to-bills-720.webp', 60_000, 'feature-page screen (match-receipts-to-bills)'],
  ['public/assets/screens/member-feature-access-360.webp', 32_000, 'feature-page screen (member-feature-access)'],
  ['public/assets/screens/member-feature-access-720.webp', 60_000, 'feature-page screen (member-feature-access)'],
  ['public/assets/screens/member-permissions-godowns-360.webp', 32_000, 'feature-page screen (member-permissions-godowns)'],
  ['public/assets/screens/member-permissions-godowns-720.webp', 60_000, 'feature-page screen (member-permissions-godowns)'],
  ['public/assets/screens/mis-drop-off-list-360.webp', 32_000, 'feature-page screen (mis-drop-off-list)'],
  ['public/assets/screens/mis-drop-off-list-720.webp', 60_000, 'feature-page screen (mis-drop-off-list)'],
  ['public/assets/screens/mis-gross-profit-bills-360.webp', 32_000, 'feature-page screen (mis-gross-profit-bills)'],
  ['public/assets/screens/mis-gross-profit-bills-720.webp', 60_000, 'feature-page screen (mis-gross-profit-bills)'],
  ['public/assets/screens/mis-orders-to-ship-360.webp', 32_000, 'feature-page screen (mis-orders-to-ship)'],
  ['public/assets/screens/mis-orders-to-ship-720.webp', 60_000, 'feature-page screen (mis-orders-to-ship)'],
  ['public/assets/screens/mis-sales-map-360.webp', 32_000, 'feature-page hero (mis-insights-tally)'],
  ['public/assets/screens/mis-sales-map-720.webp', 60_000, 'feature-page hero (mis-insights-tally)'],
  ['public/assets/screens/mis-trend-customer-items-360.webp', 32_000, 'feature-page screen (mis-trend-customer-items)'],
  ['public/assets/screens/mis-trend-customer-items-720.webp', 60_000, 'feature-page screen (mis-trend-customer-items)'],
  ['public/assets/screens/monthly-pl-bs-360.webp', 32_000, 'feature-page screen (monthly-pl-bs)'],
  ['public/assets/screens/monthly-pl-bs-720.webp', 60_000, 'feature-page screen (monthly-pl-bs)'],
  ['public/assets/screens/order-link-inbox-mockup-360.webp', 32_000, 'feature-page screen (order-link-inbox-mockup)'],
  ['public/assets/screens/order-link-inbox-mockup-720.webp', 60_000, 'feature-page screen (order-link-inbox-mockup)'],
  ['public/assets/screens/party-credit-limit-360.webp', 32_000, 'feature-page screen (party-credit-limit)'],
  ['public/assets/screens/party-credit-limit-720.webp', 60_000, 'feature-page screen (party-credit-limit)'],
  ['public/assets/screens/payment-supplier-bills-360.webp', 32_000, 'feature-page screen (payment-supplier-bills)'],
  ['public/assets/screens/payment-supplier-bills-720.webp', 60_000, 'feature-page screen (payment-supplier-bills)'],
  ['public/assets/screens/pending-cheques-360.webp', 32_000, 'feature-page screen (pending-cheques)'],
  ['public/assets/screens/pending-cheques-720.webp', 60_000, 'feature-page screen (pending-cheques)'],
  ['public/assets/screens/personal-order-link-settings-360.webp', 32_000, 'feature-page screen (personal-order-link-settings)'],
  ['public/assets/screens/personal-order-link-settings-720.webp', 60_000, 'feature-page screen (personal-order-link-settings)'],
  ['public/assets/screens/price-level-editor-360.webp', 32_000, 'feature-page hero (price-list-tally)'],
  ['public/assets/screens/price-level-editor-720.webp', 60_000, 'feature-page hero (price-list-tally)'],
  ['public/assets/screens/price-level-staff-switch-360.webp', 32_000, 'feature-page screen (price-level-staff-switch)'],
  ['public/assets/screens/price-level-staff-switch-720.webp', 60_000, 'feature-page screen (price-level-staff-switch)'],
  ['public/assets/screens/price-list-editor-360.webp', 32_000, 'feature-page hero (whatsapp-broadcast-tally)'],
  ['public/assets/screens/price-list-editor-720.webp', 60_000, 'feature-page hero (whatsapp-broadcast-tally)'],
  ['public/assets/screens/production-order-detail-360.webp', 32_000, 'feature-page screen (production-order-detail)'],
  ['public/assets/screens/production-order-detail-720.webp', 60_000, 'feature-page screen (production-order-detail)'],
  ['public/assets/screens/production-report-360.webp', 32_000, 'feature-page screen (production-report)'],
  ['public/assets/screens/production-report-720.webp', 60_000, 'feature-page screen (production-report)'],
  ['public/assets/screens/purchase-order-detail-360.webp', 32_000, 'feature-page hero (purchase-order-grn-tally)'],
  ['public/assets/screens/purchase-order-detail-720.webp', 60_000, 'feature-page hero (purchase-order-grn-tally)'],
  ['public/assets/screens/purchase-request-make-po-360.webp', 32_000, 'feature-page screen (purchase-request-make-po)'],
  ['public/assets/screens/purchase-request-make-po-720.webp', 60_000, 'feature-page screen (purchase-request-make-po)'],
  ['public/assets/screens/remind-age-group-360.webp', 32_000, 'feature-page screen (remind-age-group)'],
  ['public/assets/screens/remind-age-group-720.webp', 60_000, 'feature-page screen (remind-age-group)'],
  ['public/assets/screens/remind-many-360.webp', 32_000, 'feature-page screen (remind-many)'],
  ['public/assets/screens/remind-many-720.webp', 60_000, 'feature-page screen (remind-many)'],
  ['public/assets/screens/remind-many-ai-call-360.webp', 32_000, 'feature-page screen (remind-many-ai-call)'],
  ['public/assets/screens/remind-many-ai-call-720.webp', 60_000, 'feature-page screen (remind-many-ai-call)'],
  ['public/assets/screens/reminder-when-settings-360.webp', 32_000, 'feature-page screen (reminder-when-settings)'],
  ['public/assets/screens/reminder-when-settings-720.webp', 60_000, 'feature-page screen (reminder-when-settings)'],
  ['public/assets/screens/review-invoices-360.webp', 32_000, 'feature-page screen (review-invoices)'],
  ['public/assets/screens/sales-by-item-customers-360.webp', 32_000, 'feature-page screen (sales-by-item-customers)'],
  ['public/assets/screens/sales-by-item-customers-720.webp', 60_000, 'feature-page screen (sales-by-item-customers)'],
  ['public/assets/screens/sales-comparison-items-360.webp', 32_000, 'feature-page screen (sales-comparison-items)'],
  ['public/assets/screens/sales-comparison-items-720.webp', 60_000, 'feature-page screen (sales-comparison-items)'],
  ['public/assets/screens/sales-order-collect-advance-360.webp', 32_000, 'feature-page screen (sales-order-collect-advance)'],
  ['public/assets/screens/sales-order-collect-advance-720.webp', 60_000, 'feature-page screen (sales-order-collect-advance)'],
  ['public/assets/screens/sales-order-detail-360.webp', 32_000, 'feature-page screen (sales-order-detail)'],
  ['public/assets/screens/sales-order-detail-720.webp', 60_000, 'feature-page screen (sales-order-detail)'],
  ['public/assets/screens/salesman-route-today-360.webp', 32_000, 'feature-page screen (salesman-route-today)'],
  ['public/assets/screens/salesman-route-today-720.webp', 60_000, 'feature-page screen (salesman-route-today)'],
  ['public/assets/screens/salesman-summary-360.webp', 32_000, 'feature-page screen (salesman-summary)'],
  ['public/assets/screens/salesman-summary-720.webp', 60_000, 'feature-page screen (salesman-summary)'],
  ['public/assets/screens/scheme-clash-warning-360.webp', 32_000, 'feature-page screen (scheme-clash-warning)'],
  ['public/assets/screens/scheme-clash-warning-720.webp', 60_000, 'feature-page screen (scheme-clash-warning)'],
  ['public/assets/screens/scheme-free-rice-360.webp', 32_000, 'feature-page screen (scheme-free-rice)'],
  ['public/assets/screens/scheme-free-rice-720.webp', 60_000, 'feature-page screen (scheme-free-rice)'],
  ['public/assets/screens/scheme-list-kinds-360.webp', 32_000, 'feature-page screen (scheme-list-kinds)'],
  ['public/assets/screens/scheme-list-kinds-720.webp', 60_000, 'feature-page screen (scheme-list-kinds)'],
  ['public/assets/screens/stock-count-approve-360.webp', 32_000, 'feature-page screen (stock-count-approve)'],
  ['public/assets/screens/stock-count-approve-720.webp', 60_000, 'feature-page screen (stock-count-approve)'],
  ['public/assets/screens/stock-count-assign-360.webp', 32_000, 'feature-page screen (stock-count-assign)'],
  ['public/assets/screens/stock-count-assign-720.webp', 60_000, 'feature-page screen (stock-count-assign)'],
  ['public/assets/screens/stock-count-being-counted-360.webp', 32_000, 'feature-page screen (stock-count-being-counted)'],
  ['public/assets/screens/stock-count-being-counted-720.webp', 60_000, 'feature-page screen (stock-count-being-counted)'],
  ['public/assets/screens/stock-count-recount-360.webp', 32_000, 'feature-page screen (stock-count-recount)'],
  ['public/assets/screens/stock-count-recount-720.webp', 60_000, 'feature-page screen (stock-count-recount)'],
  ['public/assets/screens/supplier-deal-detail-360.webp', 32_000, 'feature-page screen (supplier-deal-detail)'],
  ['public/assets/screens/supplier-deal-detail-720.webp', 60_000, 'feature-page screen (supplier-deal-detail)'],
  ['public/assets/screens/sync-history-360.webp', 32_000, 'feature-page screen (sync-history)'],
  ['public/assets/screens/sync-history-720.webp', 60_000, 'feature-page screen (sync-history)'],
  ['public/assets/screens/thermal-printer-settings-360.webp', 32_000, 'feature-page screen (thermal-printer-settings)'],
  ['public/assets/screens/thermal-printer-settings-720.webp', 60_000, 'feature-page screen (thermal-printer-settings)'],
  ['public/assets/screens/whatsapp-number-connect-360.webp', 32_000, 'feature-page screen (whatsapp-number-connect)'],
  ['public/assets/screens/whatsapp-number-connect-720.webp', 60_000, 'feature-page screen (whatsapp-number-connect)'],
  ['public/assets/screens/whatsapp-send-settings-360.webp', 32_000, 'feature-page hero (own-whatsapp-number-tally)'],
  ['public/assets/screens/whatsapp-send-settings-720.webp', 60_000, 'feature-page hero (own-whatsapp-number-tally)'],
  ['public/assets/screens/recovery-team-360.webp', 32_000, 'feature-page hero (credit-control-tally)'],
  ['public/assets/screens/recovery-team-720.webp', 60_000, 'feature-page hero (credit-control-tally)'],
];

export function overBudget(entries, sizeOf) {
  return entries
    .map(([path, max, why]) => ({ path, max, why, size: sizeOf(path) }))
    .filter((e) => e.size != null && e.size > e.max);
}

function main() {
  const sizeOf = (p) => {
    const abs = resolve(repoRoot, p);
    return existsSync(abs) ? statSync(abs).size : null;
  };

  const missing = BUDGETS.filter(([p]) => sizeOf(p) == null).map(([p]) => p);
  if (missing.length > 0) {
    process.stderr.write(`checkImageBudgets: missing ${missing.join(', ')}\n`);
    process.exit(1);
  }

  const bad = overBudget(BUDGETS, sizeOf);
  if (bad.length > 0) {
    process.stderr.write(
      'checkImageBudgets: asset(s) over budget on the critical path.\n' +
        bad
          .map((e) => `  - ${e.path}: ${e.size} bytes > ${e.max} (${e.why})`)
          .join('\n') +
        '\nRe-encode, or raise the budget deliberately with a reason.\n'
    );
    process.exit(1);
  }

  process.stdout.write(`checkImageBudgets: OK (${BUDGETS.length} assets within budget)\n`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  main();
}
