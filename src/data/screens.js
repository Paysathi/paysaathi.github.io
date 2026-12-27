// Single registry of app screens used by the hero, the journey, the hub and
// feature pages. JSX-free so Node can load it from tests and scripts.
// Regenerate the files with: node scripts/exportScreens.mjs
//
// The alt text here is what somebody saw when they opened the source PNG, not
// what its filename claimed: the operator's names do not always match the screen
// (`Team Sales.png` is the "Review invoices" screen). scripts/screens.manifest.json
// records the same check next to the source it was made against, and the test
// pins the two together.
//
// The sizes are the intrinsic size of the exported file, read back off disk, so
// the browser reserves the right box and the page does not jump when the image
// lands. Every phone source is 2092x4331, which is 360x746 at the 360w export,
// so one height is honest for all of them; the two sheets carry their own.
const phone = (slug, alt) => ({
  slug,
  alt,
  width: 360,
  height: 746,
  src: `/assets/screens/${slug}-360.webp`,
  srcSet: `/assets/screens/${slug}-360.webp 360w, /assets/screens/${slug}-720.webp 720w`,
});
const sheet = (slug, alt, width, height) => ({
  slug,
  alt,
  width,
  height,
  src: `/assets/screens/${slug}-720.webp`,
  srcSet: `/assets/screens/${slug}-720.webp 720w, /assets/screens/${slug}-1440.webp 1440w`,
});

export const SCREENS = {
  home: phone('home', 'Takkada home with total payable, total receivable and quick actions'),
  'pending-orders': phone('pending-orders', 'Pending orders by shop, with the balance to collect and quantity still to send'),
  'review-invoices': phone('review-invoices', 'Three invoices from one van, checked together before they are created'),
  // einvoice-eway and van-loading were here until 2026-09-20. Both printed a
  // real number on a public page: "Invoice will be sent to 9573440784", and
  // "ronak / 919435977777". Deleted, not just unreferenced, because public/ is
  // copied into dist verbatim and an unreferenced file there is still a URL.
  // src/data/__tests__/journey.test.js holds the tombstone.
  reminders: phone('reminders', 'History of WhatsApp payment reminders, sent today and yesterday'),
  'reminder-schedule': phone('reminder-schedule', 'Payment reminder schedule set to every 3 days, sent at 5:30 pm'),
  'followup-log': phone('followup-log', 'Logging a follow-up call with a promise to pay by a date'),
  'recovery-team': phone('recovery-team', 'Team board with money recovered, outstanding and days for each person'),
  settlements: phone('settlements', 'Payments settled to the bank this week, each with its UTR and invoice'),
  'party-list': phone('party-list', 'Party list in Takkada with the amount to collect from each customer'),
  'document-import': phone('document-import', 'Imports list with supplier bills, an order and a bank statement to finish'),
  'godown-stock': phone('godown-stock', 'Two items in a sales bill with quantity, rate, discount and GST, ready to continue'),
  'salesman-summary': phone('salesman-summary', 'Salesman leaderboard with sales, collections, target and commission for the month'),
  'sales-analytics': phone('sales-analytics', "Sales month by month for the year, with each top customer's share"),
  'field-visits': phone(
    'field-visits',
    'Field visits feed listing each dealer call with who went, how long they stayed and the outcome'
  ),
  'receivables-report': phone('receivables-report', "One customer's open bills in age groups, with days past due"),
  // The filename says "Customer Analytics"; the screen is "Went Quiet".
  'customer-analytics': phone('customer-analytics', 'Customers who stopped ordering, with days silent and money at risk'),
  'payment-behaviour': phone('payment-behaviour', 'How many days each customer takes to pay, with collected and overdue'),
  'maker-checker': phone('maker-checker', "A staff sales order waiting for approval, with the party's dues and items"),
  'party-selection': phone(
    'party-selection',
    'Selecting a party while billing, each one showing its due amount and last invoice date'
  ),
  'total-fy': phone('total-fy', "Reports page with this year's sales, purchase, receipts and payments totals"),
  'sales-by-item': phone('sales-by-item', 'Item sales for the month with average price, purchase price and margin'),
  'dispatch-beats': phone('dispatch-beats', 'Orders of one beat ticked and ready to add to a van'),
  'statement-settings': phone('statement-settings', 'Choose Ledger Account or Pending Bills for customer statements'),
  'invoice-summary': phone('invoice-summary', 'Invoice summary with customer, due date, two items and the total before creating the bill'),
  'invoice-summary-send': phone('invoice-summary-send', 'End of the invoice screen with the total, e-invoice switch and Create Invoice button'),
  'party-detail': phone('party-detail', "One customer's balance, bills by age, last sale, last receipt and average payment days"),
  'van-loading': phone('van-loading', 'A van being loaded, with three drops in route order and the quantity for each item'),
  'add-items': phone('add-items', 'Adding items to a sales bill, with stock and rate shown against every item'),
  'invoice-settings': phone('invoice-settings', 'Invoice settings in Takkada: GST mode, round off, price level and rules for staff bills'),
  'collections-outstanding': phone('collections-outstanding', 'Outstanding by customer, split by how many days each bill is late'),
  'beats': phone('beats', "Beat list showing each route's salesman, dealers and days"),
  'credit-note': phone('credit-note', 'A saved credit note with two returned items, GST and the original invoice number and date'),
  'credit-note-register': phone('credit-note-register', 'Credit note register for this quarter with three customers, dates and amounts'),
  'purchase-review': phone('purchase-review', 'Imported supplier bill with freight, GST and amount payable, ready to save'),
  'godown-items': phone('godown-items', 'Items in one godown with quantity and value'),
  'godown-list': phone('godown-list', 'Three godowns with item count and value, and the total stock value'),
  'import-picker': phone(
    'import-picker',
    'The create sheet with Import a document: scan with camera, choose a photo or a PDF'
  ),
  'import-detect': phone('import-detect', 'What Takkada read from a supplier bill, with Yes, continue'),
  'import-item-match': phone('import-item-match', 'Supplier bill lines matched to stock items, one marked Check'),
  'member-permissions': phone('member-permissions', 'Choose what a salesman can do and send on WhatsApp'),
  'member-permissions-registers': phone('member-permissions-registers', 'Access level set for each register for one team member'),
  'member-permissions-scope': phone('member-permissions-scope', 'Limit a salesman to only some of your customers'),
  'order-link-settings': phone('order-link-settings', 'Order link settings with business name and the prices customers see'),
  'report-export': phone('report-export', 'Export a collections report to Excel or PDF'),
  'purchase-analytics': phone('purchase-analytics', "Purchases month by month, with each supplier's share of spend"),
  'purchases-by-item': phone('purchases-by-item', 'Item purchases last month with average price, sales price and margin'),
  // Schemes and discount pages (2026-09-25). Demo company; no numbers, no GSTIN.
  'scheme-free-noodles': phone('scheme-free-noodles', 'Bill with 5 cartons of biscuits and one case of instant noodles added free'),
  'scheme-list-kinds': phone('scheme-list-kinds', 'Choosing the kind of scheme in Takkada, from free item to supplier deal'),
  'scheme-free-rice': phone('scheme-free-rice', 'Bill with 10 bags of basmati rice and the 11th bag marked free'),
  'scheme-slab-applied': phone('scheme-slab-applied', 'Items in a bill with a 1% scheme taken off 10 tins of oil'),
  'scheme-buy-x-get-x': phone(
    'scheme-buy-x-get-x',
    'Scheme editor for buy X get X free: Tea Powder 12 plus 1, repeating, once a day per party'
  ),
  'scheme-buy-x-get-y': phone(
    'scheme-buy-x-get-y',
    'Scheme editor for buy X get Y free: 5 biscuit cartons earn 1 noodles case'
  ),
  'scheme-qty-slab': phone(
    'scheme-qty-slab',
    'Scheme editor for a quantity slab discount with three slabs'
  ),
  'scheme-invoice-value': phone(
    'scheme-invoice-value',
    'Scheme editor for an invoice value discount with bill value slabs'
  ),
  'scheme-parties': phone(
    'scheme-parties',
    'Scheme editor choosing items or a stock group and which parties the scheme is for'
  ),
  'fmcg-margin-sheet': phone('fmcg-margin-sheet', 'Discount sheet for one item with retailer margin, two discounts and the most allowed for each'),
  'fmcg-config-group': phone('fmcg-config-group', 'A group of items, each with its MRP, retailer margin, two discounts and commission set'),
  'fmcg-config-item': phone('fmcg-config-item', 'One item opened to show its MRP, retail margin, two discounts and salesman commission'),
  'auto-inventory': phone('auto-inventory', 'Spare parts with part number, last purchase cost and two selling prices'),
  'auto-markup-setup': phone('auto-markup-setup', 'AutoParts billing with a company default markup and markups for stock groups'),
  'auto-price-changes': phone('auto-price-changes', 'Old and new cost of each part after a purchase, with changes over 10% marked'),
  'auto-group-items': phone(
    'auto-group-items',
    'Items in a stock group inheriting SP1 and SP2 markup from the group'
  ),
  'ladder-cart': phone(
    'ladder-cart',
    'Cart line showing 10% + 5% + 4% with the total 17.92%'
  ),
  'ladder-sheet-empty': phone(
    'ladder-sheet-empty',
    'Item Discount sheet with the discount and two named step fields empty'
  ),
  'ladder-sheet-filled': phone('ladder-sheet-filled', 'Item Discount with 10, 5 and 4 typed, the price after each and the total 17.92%'),
  'ladder-step-names': phone('ladder-step-names', 'Discount step names with QD and CD typed'),
  'ladder-summary': phone('ladder-summary', 'Invoice summary with three discounts and the total discount on each line'),
  'bank-statement-review': phone('bank-statement-review', 'Bank statement read into lines, with the bank ledger picked and Resolve lines'),
  'bank-statement-resolve': phone('bank-statement-resolve', 'Bank statement lines marked Payment, Contra and Receipt, with a suggested party to confirm'),
  'sheet-loading': sheet('sheet-loading', 'Loading sheet for one van: items with tick boxes, group subtotals and drops', 720, 381),
  'sheet-salesman': sheet('sheet-salesman', "Team Sales sheet: each member's sales, receipts, collected and commission, with totals", 720, 281),
  // Barcode labels page (2026-10-25). Captured on stage demo companies and
  // composited from them, not from demo company 143; see the unproven
  // backlog in content/image-provenance.json for why they ship anyway.
  'barcode-scan-bill': phone('barcode-scan-bill', 'Scan labels sheet on a bill, each scanned sticker adding its box quantity'),
  'barcode-purchase-print': phone('barcode-purchase-print', 'Print labels from a purchase bill, with stickers counted for each item'),
  'barcode-batch-options': phone('barcode-batch-options', 'Print labels with an MRP box, and MRP, batch and dates switched on'),
  'barcode-overstock': phone('barcode-overstock', 'Scanning past the stock in a batch shows how many are left in it'),
  'barcode-link-maker-code': phone('barcode-link-maker-code', "A maker's barcode scanned, with the button to link it to an item"),
  'barcode-grn-po': phone('barcode-grn-po', 'Goods receipt filled from a purchase order with item quantities and rates'),
  'barcode-sticker-sheet': sheet('barcode-sticker-sheet', 'A4 sticker sheet with item name, box quantity, MRP, batch and dates above each barcode', 720, 617),
  // AI assistant page (2026-10-25). Drawn chat illustrations, not app captures:
  // see their unprovenAllowlist records in content/image-provenance.json.
  // Round-three feature pages (2026-11-05). Captured from demo company 143
  // (made-up data), 1080x2238 sources, so the 360w export is 360x746 like the
  // rest. Awaiting Ronak's review: each file sits on the unproven backlog in
  // content/image-provenance.json until he records it.
  'stock-control-reorder': phone('stock-control-reorder', "Stock Control with five items past their order-by date and tiles for order this week, lead time, on order and lost sales"),
  'stock-control-reorder-list': phone('stock-control-reorder-list', 'Reorder list with stock, order-by date and quantity to order for each item'),
  'stock-control-basket': phone('stock-control-basket', 'Reorder basket split by supplier, with quantities to check and a Create PO button'),
  'stock-control-supplier-performance': phone('stock-control-supplier-performance', "One supplier's usual delivery days, worst case and share of quantity that arrived"),
  'stock-control-season-plan': phone('stock-control-season-plan', "Season plan listing items by stock group with days out of stock, true demand, forecast and an order-by date for each"),
  'pod-driver-drops': phone('pod-driver-drops', "Driver's delivery list with three shops, their items, this bill and old dues"),
  'pod-photo-proof': phone('pod-photo-proof', 'Delivery proof on a bill: the photo, time, driver, returned quantity and place'),
  'pod-cash-on-van': phone('pod-cash-on-van', "Driver's screen with today's bill and two old bills ticked and paid in cash"),
  'pod-office-approval': phone('pod-office-approval', "Cash with drivers: each collection with its invoice, cash or UPI, a payment screenshot for UPI, and Approve or Reject"),
  'manufacturing-bom': phone('manufacturing-bom', 'Bill of materials with time to make and two components for a carton of masala mix'),
  'manufacturing-production-run': phone('manufacturing-production-run', 'One production run with two steps recorded, each with its estimated cost'),
  'manufacturing-job-work': phone('manufacturing-job-work', 'Job work order with 10 of 20 bags received and the material challans listed'),
  'voucher-names-list': phone('voucher-names-list', 'Custom voucher names list with three types ready, each with its next number'),
  'manufacturing-run-short-check': phone('manufacturing-run-short-check', 'New production run warning that one raw material is short before saving'),
  'voucher-names-create-in-tally': phone('voucher-names-create-in-tally', 'New Sales Invoice type with its own number prefix and Create in Tally'),
  'voucher-names-series': phone('voucher-names-series', 'New voucher type refused because another type already uses the same number prefix'),
  'voucher-names-pick-at-billing': phone('voucher-names-pick-at-billing', 'Starting a sales invoice asks which type: Service or Export Invoice'),
  // A desktop capture (2880x1800, the empty bottom strip cut to 2880x1712), so
  // a wide sheet at 720x428, not a phone.
  'desktop-entry-invoice': sheet('desktop-entry-invoice', 'New sales invoice on a computer with three items, a free-item scheme and the total', 720, 434),
  'live-tracking-map': phone('live-tracking-map', 'Field team screen with salesmen pinned on a map of Ahmedabad and who is on duty today'),
  'email-invoices': phone('email-invoices', "Email settings: sent as the company via Takkada, copies and replies to the business address, 5 of 34 customers with an email, and recent invoices marked sent"),
  // Third batch (2026-11-05). Desktop captures cut at the bottom (2880 wide,
  // so 720 x height/4 sheets); phone captures framed like the rest.
  'desktop-entry-pull-order': sheet('desktop-entry-pull-order', 'Open sales orders and a challan listed on a new invoice, ready to pull in', 720, 380),
  'desktop-entry-saved-strip': sheet('desktop-entry-saved-strip', 'Blue strip after saving a bill, with View, Print, Send and Credit Note, above a blank next bill', 720, 365),
  'desktop-entry-restored-draft': sheet('desktop-entry-restored-draft', 'A half-typed sales invoice brought back after the page was closed', 720, 385),
  'live-tracking-start-day': phone('live-tracking-start-day', "A salesman's home screen with the Start your day card: tap Start day when you go out for work, your location is shared only until you tap End day"),
  'live-tracking-day': phone('live-tracking-day', "A salesman's day: his route on the map, the gap with no location and his first visit"),
  'live-tracking-rules': phone('live-tracking-rules', 'Choosing how often phones on duty share their location: 2, 5, 10 or 15 minutes'),
  'email-party-card': phone('email-party-card', 'Adding an email address to a customer in Takkada'),
  'email-inbox-invoice': phone('email-inbox-invoice', "An invoice email in Gmail from Shreeji Traders via Takkada: amount, due date, a Pay now link and the invoice PDF attached"),
  'email-inbox-reminder': phone('email-inbox-reminder', "A payment reminder email in Gmail: amount overdue, the original due date, days overdue and a Pay now link"),
  // The four Tally drafts screens are stage captures (co111, made-up drafts),
  // not demo company 143: see their operatorException rows in the manifest.
  'tally-drafts': phone('tally-drafts', 'Optional vouchers from Tally with ledger lines, Reject and Approve'),
  'tally-drafts-detail': phone('tally-drafts-detail', 'One Tally draft with its party, amount, narration and ledger entries'),
  'tally-drafts-post': phone('tally-drafts-post', 'Question before a draft is posted to Tally as a regular sales invoice'),
  'tally-drafts-reject': phone('tally-drafts-reject', 'A rejected draft set aside in the app only, with Undo'),
  // Staff and Payroll add-on (2026-11-10). Stage co7088 captures with made-up
  // staff, not demo company 143 (the demo does not get the add-on): see their
  // operatorException rows in the manifest. Two phone screens are cut down to
  // one card and are not framed, so they carry their own height.
  'hrms-attendance-today': phone('hrms-attendance-today', "Today's staff attendance with present, absent and half day marks and Mark all present"),
  'hrms-attendance-in-out': phone('hrms-attendance-in-out', 'Staff attendance for one day with in and out times and overtime hours'),
  'hrms-add-staff-pay-type': phone('hrms-add-staff-pay-type', 'Add staff with Daily pay picked, overtime rate and PF, ESI and PT switches'),
  'hrms-piece-rate-staff': phone('hrms-piece-rate-staff', "Machine operator's page with days worked and pieces made this month"),
  'hrms-leave-request': phone('hrms-leave-request', 'Leave request waiting for the owner with days, reason, leave left and Approve'),
  'hrms-staff-notifications': phone('hrms-staff-notifications', 'Staff notifications in the Takkada app: leave approved for 13 to 14 November and the October salary slip ready with its net pay.'),
  'hrms-my-pay': phone('hrms-my-pay', "A staff member's own My pay page with attendance, leave, bills and ledger"),
  'hrms-payslip-english': phone('hrms-payslip-english', 'Payslip in English with the working shown under each earning and deduction'),
  'hrms-payslip-netpay-pf': phone('hrms-payslip-netpay-pf', "Payslip deductions with PF, ESI, professional tax, LWF and the employer's PF split"),
  'hrms-payslip-hindi': phone('hrms-payslip-hindi', 'The same payslip in Hindi with an English and Hindi switch and Download'),
  'hrms-payslip-hindi-daily-wage': phone('hrms-payslip-hindi-daily-wage', 'Hindi payslip of a daily-wage worker with paid days, day rate, overtime and ESI'),
  'hrms-salary-advance': phone('hrms-salary-advance', 'Give an advance to a daily-wage worker and take it back in monthly parts'),
  'hrms-loan-emi': phone('hrms-loan-emi', 'Staff loan EMI table with interest and balance left for each month'),
  'hrms-approve-bill-with-salary': phone('hrms-approve-bill-with-salary', 'Approve a staff bill to a Tally expense ledger and pay it with salary'),
  'hrms-salary-months-desktop': sheet('hrms-salary-months-desktop', 'Salary page on a computer with December as a draft and November confirmed', 720, 270),
  'hrms-government-files': phone('hrms-government-files', 'Government files for November with the PF ECR file and the ESI sheet'),
  'hrms-tax-declaration-review': phone('hrms-tax-declaration-review', 'Owner checks a staff tax declaration with 80C, 80D and home loan interest'),
  'hrms-tds-challan': phone('hrms-tds-challan', 'Add a TDS challan with BSR code, challan number, tax and the salary month'),
  // Physical Stock Count add-on (2026-11-10). Drawn from the app's own wording,
  // not captures: the add-on is not on demo company 143 and app captures are
  // night-only. See their operatorException rows in the manifest; swap for the
  // stage co7088 night capture when it exists.
  'stock-count-assign': phone('stock-count-assign', 'New stock count with two stock groups, a godown and a person picked'),
  'stock-count-blind-entry': phone('stock-count-blind-entry', 'Stock count on a phone with item names, units and empty count boxes'),
  'stock-count-being-counted': phone('stock-count-being-counted', 'Godown stock with items on an open count shown as Being counted'),
  'stock-count-review': phone('stock-count-review', 'Stock count review with system stock, counted stock, difference, Accept and Recount'),
  'stock-count-recount': phone('stock-count-recount', 'Two items sent back for a recount, with empty count boxes'),
  'stock-count-approve': phone('stock-count-approve', 'Approve box with the shortage and excess value before posting to Tally'),
  // Custom Fields add-on (serial number tracking, 2026-11-10). Drawn from the
  // app's own wording, not captures: no company has a custom-field unit yet,
  // demo company 143 has no batch-wise items and app captures are night-only.
  // See their operatorException rows in the manifest; swap for the stage
  // co7088 night capture when it exists.
  'custom-fields-setup': phone('custom-fields-setup', 'Fields kept for every unit of a stock group with chassis no as the unit number'),
  'custom-fields-unit-rows': phone('custom-fields-unit-rows', 'Purchase bill with one IMEI row per phone and a repeated number flagged'),
  'custom-fields-unit-picker': phone('custom-fields-unit-picker', 'Pick a unit on a sales bill from those in stock, narrowed to red'),
  'custom-fields-imei-picker': phone('custom-fields-imei-picker', 'Pick a phone on a sales bill from the IMEIs in stock in the godown'),
  'custom-fields-already-sold': phone('custom-fields-already-sold', "Sales bill refused because the phone's IMEI is already sold on another bill"),
  'custom-fields-invoice-print': sheet('custom-fields-invoice-print', 'Sales bill with chassis, motor, battery and charger numbers under the item', 720, 354),
  'custom-fields-units-by-detail': phone('custom-fields-units-by-detail', 'Scooters sold this month counted by colour'),
  'custom-fields-unit-history': phone('custom-fields-unit-history', 'Battery number traced to the scooter it went into and the bill it was sold on'),
  // New reports pages (2026-11-10). Drawn from the app's own wording, not
  // captures: the only captures of these reports are of a stage book copied
  // from a real business or of another brand's app, and app captures are
  // night-only. See their operatorException rows in the manifest; swap for
  // a demo company 143 night capture when it exists.
  'reports-hub-doors': phone('reports-hub-doors', 'Reports grouped under Sales and Customers & orders, one starred'),
  'sales-by-item-grouped': phone('sales-by-item-grouped', "Last month's sales by stock group, with items and customers in each"),
  'sales-by-item-customers': phone('sales-by-item-customers', "One item's customers with average price, money lost and profit for each"),
  'insights-sales': phone('insights-sales', 'Items selling less than last month and customers who stopped buying them'),
  'insights-vanished': phone('insights-vanished', 'Vanished customers list with the item each one stopped buying'),
  'insights-below-cost': phone('insights-below-cost', 'Two items sold below purchase price, with Excel and PDF export'),
  'insights-purchase': phone('insights-purchase', 'Items that cost more, were over-bought, or vary in rate by supplier'),
  'sales-comparison': phone('sales-comparison', 'Stock groups compared with the month before, biggest drop first'),
  'sales-comparison-items': phone('sales-comparison-items', 'One stock group opened into its items, in quantity, with the change'),
  'invoice-margin': phone('invoice-margin', 'Sales bill showing cost and margin on each line and the total known margin'),
  'invoice-add-cost': phone('invoice-add-cost', 'Add cost box for one bill line with cost per carton and line cost'),
  'customers-waiting': phone('customers-waiting', 'Items on order, one opened to show the customers waiting for it'),
  'stock-ledger': phone('stock-ledger', 'Stock ledger of one item with opening, inwards, outwards and closing'),
  'monthly-pl-bs': phone('monthly-pl-bs', "Profit and loss for December beside the year's total"),
  // December 2026 captures from the stage test site, demo company 112 (made-up
  // names and figures). Reviewed by nobody at Takkada yet: see their
  // operatorException rows in the manifest.
  'whatsapp-send-settings': phone('whatsapp-send-settings', 'WhatsApp settings with a switch for each kind of message'),
  'whatsapp-number-connect': phone('whatsapp-number-connect', 'WhatsApp number page with the Connect WhatsApp button'),
  'thermal-printer-settings': phone('thermal-printer-settings', 'Thermal printer settings with 80mm and 58mm paper and how the device prints'),
  'sync-history': phone('sync-history', 'Sync history setting with three choices for how far back to sync'),
  'supplier-deal-detail': phone('supplier-deal-detail', 'Supplier deal with earned, received and pending amounts and the pieces bought'),
  'scheme-clash-warning': phone('scheme-clash-warning', 'New scheme with a notice that the item is already in a running scheme'),
  'salesman-route-today': phone('salesman-route-today', "Today's shops on a salesman's phone with outstanding, last order and Take order"),
  'sales-order-detail': phone('sales-order-detail', 'A saved sales order with the edit pencil and Challan and Invoice buttons'),
  'sales-order-collect-advance': phone('sales-order-collect-advance', 'Sales order saved, with a Collect advance button'),
  'reminder-when-settings': phone('reminder-when-settings', 'Reminder settings with send time, no Sundays and Ask me before sending'),
  'remind-many-ai-call': phone('remind-many-ai-call', 'AI call confirm box with 4 customers, total overdue and the charge per minute'),
  'remind-many': phone('remind-many', 'Remind many with four overdue customers ticked and the total at the bottom'),
  'remind-age-group': phone('remind-age-group', 'Remind many with the 60-90 days group picked and three customers ticked'),
  'purchase-request-make-po': phone('purchase-request-make-po', 'Purchase order made from a purchase request, with two of three items ticked'),
  'purchase-order-detail': phone('purchase-order-detail', 'A purchase order with its supplier, date, items and total'),
  'production-report': phone('production-report', 'Production report listing three running orders with how much is made and how much is left'),
  'production-order-detail': phone('production-order-detail', 'A production order with its production date, cartons made and rejected, and Print'),
  'price-list-editor': phone('price-list-editor', 'A price list with items and two price columns, ready to send as a PDF'),
  'price-level-staff-switch': phone('price-level-staff-switch', 'Invoice settings with Only price level rates for staff and Price by batch turned on'),
  'price-level-editor': phone('price-level-editor', 'Price levels screen with the rate and discount of each item in one price level'),
  'personal-order-link-settings': phone('personal-order-link-settings', "One customer's order link with prices, schemes and a link discount"),
  'pending-cheques': phone('pending-cheques', 'Pending cheques list with three cheques, one past its date, and Clear and Reject buttons'),
  'payment-supplier-bills': phone('payment-supplier-bills', 'Choosing the supplier bill that a payment covers, with To pay on it'),
  'party-credit-limit': phone('party-credit-limit', 'Edit Party with a credit limit typed for one customer'),
  'order-link-inbox-mockup': phone('order-link-inbox-mockup', "Orders from customers with today's total and how many wait to be accepted"),
  'mis-trend-customer-items': phone('mis-trend-customer-items', 'Trend with one customer opened into stock groups and items'),
  'mis-sales-map': phone('mis-sales-map', 'Sales map of Gujarat by district, with counts of billed, inactive and lost customers'),
  'mis-orders-to-ship': phone('mis-orders-to-ship', 'Orders to ship: stock split across pending orders, with a button to make invoices'),
  'mis-gross-profit-bills': phone('mis-gross-profit-bills', 'Gross profit list with sales, cost and profit for each bill'),
  'mis-drop-off-list': phone('mis-drop-off-list', 'Customers who bought an item in October and not in November'),
  'member-permissions-godowns': phone('member-permissions-godowns', 'Member permissions with one godown ticked for a staff member'),
  'member-feature-access': phone('member-feature-access', 'Feature access switches for a salesman, with See profit and cost switched off'),
  'match-receipts-to-bills': phone('match-receipts-to-bills', 'Match receipts to bills, Adjust now and Adjustment history in settings'),
  'ledger-on-change': phone('ledger-on-change', 'Reminder settings with Send ledger when it changes'),
  'item-stock-free-to-sell': phone('item-stock-free-to-sell', 'Item page with current stock, stock on sales orders, incoming stock and free to sell'),
  'item-stock-by-godown': phone('item-stock-by-godown', 'Item page with its stock in each of three godowns'),
  'invoice-print-sheet': phone('invoice-print-sheet', 'Print choices for a sales bill: preview, print, 3 copies and thermal'),
  'invoice-print-options': phone('invoice-print-options', 'What the invoice prints: own design, text size and column switches'),
  'invoice-correct-menu': phone('invoice-correct-menu', 'Menu on a saved bill with Edit Invoice, Cancel and Delete'),
  'home-search': phone('home-search', 'Search results grouped by parties, stock items, purchase invoices and payments'),
  'gst-workbench-send': phone('gst-workbench-send', 'Send step with Excel and JSON downloads and the CA WhatsApp number box'),
  'gst-workbench-month': phone('gst-workbench-month', 'GST Workbench for a month with sales, tax, credit and net payable'),
  'gst-workbench-issues': phone('gst-workbench-issues', 'GST mistakes in purchases listed bill by bill, with Open on each line'),
  'eway-bill-via-transporter': phone('eway-bill-via-transporter', 'E-way bill with the transporter ID in place of a vehicle number'),
  'eway-bill-form': phone('eway-bill-form', 'E-way bill form with pincodes, blank distance and vehicle number'),
  'email-auto-switches': phone('email-auto-switches', 'Automatic email switches for invoices, receipts, credit notes and reminders'),
  'dispatch-to-buy': phone('dispatch-to-buy', 'To buy list with two short items opened to the customers waiting for them'),
  'dispatch-key-back': phone('dispatch-key-back', 'Entering what went on a van, with a reason picked for a short item'),
  'desktop-entry-register': sheet('desktop-entry-register', 'Sales register on a computer with 4 bills ticked to print or send', 720, 439),
  'credit-note-against-invoice': phone('credit-note-against-invoice', 'Credit note form with the original invoice number and date picked'),
  'credit-limit-check': phone('credit-limit-check', 'Credit limit check switch in invoice settings'),
  'create-sheet': phone('create-sheet', 'The + sheet with the kinds of entry you can make on the phone'),
  'collect-via-upi': phone('collect-via-upi', "UPI QR for a customer's outstanding amount with Share QR and Record receipt"),
  'collect-customers': phone('collect-customers', 'Collect with overdue customers, amounts and days past due'),
  'cheque-record': phone('cheque-record', 'Record cheque form with customer, amount, date and two bills picked'),
  'cash-sale-buyer': phone('cash-sale-buyer', "Cash sale form with the walk-in buyer's name, address and phone"),
  'bill-details-total': phone('bill-details-total', 'Bill details with items before GST, CGST, SGST, round off and total'),
  'bill-bags-rate-per-quintal': phone('bill-bags-rate-per-quintal', 'Bill line with quantity in bags and the rate per quintal'),
  'batch-pick-sheet': phone('batch-pick-sheet', 'Pick batches list with stock, MRP and expiry, nearest expiry first and one expired batch last'),
  'batch-history': phone('batch-history', 'Batch history listing each bill of one batch with party, quantity and balance'),
  'ask-takkada-start': phone('ask-takkada-start', 'Ask Takkada with example questions and a box to type or speak'),
  'ai-calls-missed-promises': phone('ai-calls-missed-promises', 'AI calls the customer again when a promised payment is missed'),
  'ai-calls-automatic': phone('ai-calls-automatic', 'Automatic AI calls switched on, with how often to call and Who gets chased'),
  'sales-comparison-desktop': sheet('sales-comparison-desktop', 'Stock groups with 6 months side by side and the change, on a computer', 720, 280),
  'whatsapp-auto-send-invoice': phone('whatsapp-auto-send-invoice', 'WhatsApp settings with automatic invoices on, only after the e-invoice is made'),
  'desktop-entry-actions-keys': sheet('desktop-entry-actions-keys', 'Actions panel on a new sales bill listing the keyboard keys', 720, 385),
  'email-connect-mailbox': phone('email-connect-mailbox', 'Connect your email form with an email address and an app password box'),
  'barcode-grn-scan': phone('barcode-grn-scan', 'Goods receipt filled by scanning, with a note of ordered lines not scanned'),
  'stock-control-item-late': phone('stock-control-item-late', "One item's reorder details with a late order and the supplier to chase"),
  'van-print-options': phone('van-print-options', 'What to print: Load list, Load grid and Drop slips for a van'),
  'pod-trip-navigate': phone('pod-trip-navigate', "Driver's trip with two shops, items, this bill, old dues and Navigate"),
  'pod-money-to-approve': phone('pod-money-to-approve', "Money to approve: a driver's payments ticked, with one Approve button and the total"),
  'pod-returns-to-decide': phone('pod-returns-to-decide', 'Returns: goods that came back and a bill not delivered, with Credit note and Cancel bill'),
  'stock-count-moved': phone('stock-count-moved', 'Stock count review with one item marked Moved after count'),
  'collections-ageing-breakdown': phone('collections-ageing-breakdown', 'Outstanding total split by age, from 0-30 to 90+ days'),
  'insights-sales-lower': phone('insights-sales-lower', 'Items sold below cost and the few items that make 80% of sales'),
  'sales-by-item-by-customer': phone('sales-by-item-by-customer', 'Sales by Item grouped by customer, with quantity in each unit'),
  'party-bills-ticked': phone('party-bills-ticked', 'Two of 4 bills ticked for one customer, with the WhatsApp buttons'),
  'party-share-statement': phone('party-share-statement', "Customer's page with the statement dates and the Share Statement button"),
  'party-ledger-entries': phone('party-ledger-entries', "Customer's ledger with invoices, receipts and credit notes by date"),
  'cheque-pick-bills': phone('cheque-pick-bills', 'Two unpaid bills ticked for a cheque, with the total at the bottom'),
  'challan-list': phone('challan-list', 'Delivery challans of this month with customer, date and amount'),
  'challan-source': phone('challan-source', 'New delivery challan from a sales order, a sales invoice or without a source'),
  'invoice-settings-details': phone('invoice-settings-details', 'Invoice settings with titles, terms, company logo and signature'),
  'order-import-menu': phone('order-import-menu', 'Sales orders with the menu open on Import from photo'),
  'ageing-periods-editor': phone('ageing-periods-editor', 'Ageing periods in Collections set to 45, 90 and 120 days'),
  'gst-workbench-pick-month': phone('gst-workbench-pick-month', 'Picking the month in GST Workbench'),
  'import-purchase-menu': phone('import-purchase-menu', 'Purchase bills with the menu open on Import from PDF, photo or Excel'),
  'invoice-print-blocks': phone('invoice-print-blocks', 'Invoice print switches for batch, part number, bank details, declaration and PAN'),
  'sales-bill-eway-button': phone('sales-bill-eway-button', 'A saved sales bill above 50,000 rupees with the E-Way Bill button'),
  'e-invoice-login': phone('e-invoice-login', 'E-invoice form with portal username, password and the Remember tick'),
  'credit-note-particulars': phone('credit-note-particulars', 'Credit note for a rate difference with a ledger, an amount and GST'),
  'item-batches': phone('item-batches', 'Item page with batches in a godown, expiry marks and a price on one batch'),
  'order-link-items': phone('order-link-items', 'Items tab of the order link with stock groups switched on or off'),
  'batch-box-open': phone('batch-box-open', 'Batch box open on a bill line, with stock, MRP and dates for each batch'),
  'challan-item-godown': phone('challan-item-godown', 'Challan items with a godown picked on each line'),
  'todays-brief': phone('todays-brief', "Today's brief with promises due, follow-ups due and top overdue customers"),
  'po-assist-basket': phone('po-assist-basket', 'PO assist with 2 items ticked and a purchase order for each supplier'),
  'invoice-margin-desktop': sheet('invoice-margin-desktop', 'Cost, margin and margin % on each line of a bill, on a computer', 720, 418),
  'receipt-against-bills': phone('receipt-against-bills', 'One receipt set against three bills, with the amount for each'),
  'receipt-bills-split': phone('receipt-bills-split', 'One receipt divided over 3 bills, with the amount on each'),
  'invoice-summary-eway': phone('invoice-summary-eway', 'New sales bill with Generate E-Way Bill switched on under Send bill'),
  'bill-kept-offline': phone('bill-kept-offline', 'Message that a sales bill saved with no internet is kept and will be sent later'),
  'reports-hub-pinned': phone('reports-hub-pinned', 'Reports with 3 starred reports kept on top under Pinned'),
  'over-credit-limit': phone('over-credit-limit', 'Over credit limit box refusing a sales bill, with the amount to collect'),
  'van-challans-made': phone('van-challans-made', "Delivery challans made for one van, with each shop's name and challan number"),
  'challan-detail': phone('challan-detail', 'A saved delivery challan with the Create Sales Invoice button'),
  'sales-order-partly-closed': phone('sales-order-partly-closed', 'Closing the balance of a part billed sales order with a reason'),
  'challan-pdf-preview': phone('challan-pdf-preview', 'Delivery challan PDF on the phone, ready to share with the customer'),
  'invoice-pdf-upi-qr': sheet('invoice-pdf-upi-qr', 'Bottom of an invoice PDF with bank details and a UPI QR beside them', 720, 322),
  'thermal-bill-slip': sheet('thermal-bill-slip', 'Thermal bill slip with items, discount, GST, round off and total', 720, 922),
  'thermal-bill-upi-qr': sheet('thermal-bill-upi-qr', 'Bottom of a thermal bill with the total and a UPI QR to pay it', 720, 645),
  'thermal-receipt-slip': sheet('thermal-receipt-slip', 'Thermal receipt slip with the amount, mode and the 3 bills it is against', 720, 921),
  'price-level-rates-sent': phone('price-level-rates-sent', 'New price level rates saved and being sent to Tally'),
  'voucher-names-vehicle-booking': phone('voucher-names-vehicle-booking', 'New sales order type Vehicle Booking with prefix VB- and first number VB-1'),
  'job-work-challan-eway': phone('job-work-challan-eway', 'Stock journal moving goods between two godowns, with Generate E-Way Bill'),
  'stock-journal-godown-transfer': phone('stock-journal-godown-transfer', 'Saved stock journal moving 30 bags from Main Store to Naroda Warehouse'),
  'purchase-request-detail': phone('purchase-request-detail', 'Purchase request with requested, ordered and pending quantity for each item'),
  'fmcg-margin-on-bill': phone('fmcg-margin-on-bill', 'Bill line at MRP with the retail margin taken off as a discount and the rate locked'),
  'fmcg-discount-over-maximum': phone('fmcg-discount-over-maximum', 'Item Discount refusing 7% because the maximum is 5%'),
  'agri-items-in-bill': phone('agri-items-in-bill', 'Bill with fertiliser, seed and crop protection items, with stock in view'),
  'bill-godown-stock': phone('bill-godown-stock', 'Sales bill with one godown picked and a different godown on one item'),
  'invoice-pdf-preview': phone('invoice-pdf-preview', 'Tax invoice PDF with buyer, items, HSN, rate, discount and amount'),
  'import-purchase-items': phone('import-purchase-items', 'Review of an imported supplier bill with items, HSN, quantity, rate and godown'),
  'bank-statement-in-tally': phone('bank-statement-in-tally', 'Three bank lines already in Tally, with Show and Remove them'),
  'bank-statement-party-bills': phone('bank-statement-party-bills', 'Bank lines with a suggested customer to confirm and bills to allocate'),
  'bank-statement-select': phone('bank-statement-select', 'Three bank statement lines ticked, with Confirm and Post at the bottom'),
  'desktop-owner-dashboard': sheet('desktop-owner-dashboard', "Owner's dashboard with supplier bills for the next four pay days and bank balance", 720, 450),
  'field-team-results': phone('field-team-results', 'Visits, orders and receipts for each salesman on the Field team page'),
  'salesman-day-visits': phone('salesman-day-visits', "A salesman's day: shop visited, time spent, orders, receipts and missed shops"),
  'field-visit-day-photo': phone('field-visit-day-photo', "A salesman's shop visit with its photo, time and verified location"),
  'customer-pay-page': phone('customer-pay-page', "Customer's payment page with the amount, the bills and a Pay now button"),
  'order-shop-page': phone('order-shop-page', 'Customer order page with item photos, rates and a Review order button'),
  'order-shop-place-order': phone('order-shop-place-order', "Customer's details, a note and the Place order button on the order page"),
  'tally-drafts-search': phone('tally-drafts-search', 'Tally drafts filtered to sales and searched by party name'),
  'settlement-detail': phone('settlement-detail', 'One settlement with net amount, bank account and UTR number'),
  'gst-workbench-changed': phone('gst-workbench-changed', 'GST month that changed after it was sent to the CA, with the change in sales and tax'),
  'tally-sync-attention': phone('tally-sync-attention', 'Tally Sync with two refused entries, the reason, and Retry and Remove'),
  'pharma-bill-batches': phone('pharma-bill-batches', 'Sales bill for a chemist with the batch and expiry of each medicine'),
  'hrms-tally-ledgers': phone('hrms-tally-ledgers', 'Tally ledgers for PF, ESI and professional tax, with Pick and Create'),
  'hrms-salary-run-total': phone('hrms-salary-run-total', 'November salary worked out for each staff member with the total to pay'),
  'hrms-salary-run-tally-entry': phone('hrms-salary-run-tally-entry', "The month's salary entry for Tally with balanced debit and credit lines"),
  'hrms-salary-confirmed-waiting': phone('hrms-salary-confirmed-waiting', 'Confirmed November salary with the entry waiting for Tally'),
  'hrms-daily-wage-line': phone('hrms-daily-wage-line', 'Daily-wage payslip with paid days times the day rate and overtime'),
  'hrms-pieces-entry': phone('hrms-pieces-entry', 'Pieces screen with a work type picked and pieces typed beside each name'),
  'hrms-slip-language-pick': phone('hrms-slip-language-pick', 'Edit staff screen with Hindi picked as the salary slip language'),
  'hrms-government-files-pt-lwf': phone('hrms-government-files-pt-lwf', 'ESI sheet, professional tax and labour welfare fund totals for the month'),
  'chassis-invoice-summary': phone('chassis-invoice-summary', "Sales bill summary with a scooter's chassis, motor and battery numbers"),
  'serial-units-history-list': phone('serial-units-history-list', 'Units listed by serial number with their state, dates, bills and parties'),
  'imei-unit-history': phone('imei-unit-history', 'Phones listed by IMEI with the bill each came in on and the bill one was sold on'),
  'imei-units-by-colour': phone('imei-units-by-colour', 'Phones in stock counted by colour with the item and godown'),
  'auto-bill-price-level': phone('auto-bill-price-level', 'Filters open while billing, with two AutoParts price levels to choose from'),
  'ladder-staff-lock': phone('ladder-staff-lock', 'Invoice settings with the rate and first discount locked for staff'),
  'ladder-bill-print': sheet('ladder-bill-print', 'Printed bill with a separate column for each of three discounts and the total', 720, 323),
  'approvals-inbox': phone('approvals-inbox', 'Staff entries waiting for approval, with party, amount and waiting time'),
  'approval-send-back': phone('approval-send-back', 'Sending a staff entry back with a note on what to change'),
  'voucher-approval-settings': phone('voucher-approval-settings', 'Voucher approval settings with the kinds that need approval ticked'),
  'approval-approved': phone('approval-approved', 'An approved sales order request with its party, amount and items'),
  'company-group-setup': phone('company-group-setup', 'New company group with two companies ticked and who else can see it'),
  'company-group-dashboard': phone('company-group-dashboard', 'Group dashboard with total receivable and payable, and two companies below'),
  'company-group-bills-receivable': phone('company-group-bills-receivable', 'Outstanding of two companies together, with customers who owe both marked 2 companies'),
  'company-group-profit-loss': phone('company-group-profit-loss', 'Profit & Loss of two companies with a button for each company and Total'),
  'company-group-combined-reminders': phone('company-group-combined-reminders', 'Company group with Combined payment reminders switched on'),
  'email-button-on-bill': phone('email-button-on-bill', 'Saved sales invoice with Share and Email invoice buttons'),
  'pharma-purchase-import': phone('pharma-purchase-import', 'Purchase bill filled from a supplier PDF, with medicine lines, quantity and rate'),
};

export function screen(slug) {
  const s = SCREENS[slug];
  if (!s) {
    throw new Error(
      `Unknown screen "${slug}". Add it to scripts/screens.manifest.json and src/data/screens.js.`
    );
  }
  return s;
}
