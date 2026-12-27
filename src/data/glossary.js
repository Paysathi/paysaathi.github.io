// Terms shown on /glossary. `to` points at the page that covers the term.
const t = (term, meaning, to) => ({ term, meaning, to });

export const GLOSSARY_GROUPS = [
  {
    id: 'sales-team',
    title: 'Sales team and field work',
    terms: [
      t('Beat', 'A fixed route of shops that a salesman visits on set days.', '/blog/what-is-a-beat-in-distribution-sales'),
      t('Beat plan', 'The list of which salesman covers which beat on which day.', '/blog/beat-plan-kya-hota-hai'),
      t('Visit check-in', 'A record made at the shop with the time, the place and a photo.', '/salesman-app-tally'),
      t('Live tracking', 'Location of a salesman’s Android phone, recorded between Start day and End day.', '/salesman-location-tracking-app'),
      t('Target', 'The sales or collection figure a salesman is expected to reach in a period.'),
      t('Commission', 'The amount a salesman earns on what was billed or collected.', '/blog/salesman-targets-and-commission-from-tally'),
    ],
  },
  {
    id: 'orders-and-stock',
    title: 'Orders, stock and dispatch',
    terms: [
      t('Sales order', 'A customer’s confirmed request for goods, recorded before the bill is made.', '/sales-order-on-mobile'),
      t('Customer order link', 'A link a retailer opens to place an order without installing an app.', '/order-booking-app-tally'),
      t('Delivery challan', 'A document that travels with goods when the invoice is not yet raised.', '/delivery-challan-from-mobile'),
      t('Dispatch load sheet', 'The total quantity of each item to load on a van, followed by the list for each shop.', '/blog/dispatch-load-sheet-for-distributors'),
      t('Proof of delivery', 'A record that the customer received the goods.', '/proof-of-delivery-app-tally'),
      t('Godown', 'A warehouse or storage location.', '/godown-wise-stock-on-mobile'),
      t('Batch', 'A lot of an item made together, often carrying its own expiry date and MRP.'),
      t('Physical stock count', 'Counting the goods on the shelf and comparing them with the books.', '/physical-stock-verification-tally'),
      t('Dead stock', 'Items that have not sold for a long time.', '/blog/dead-stock-identification-tally-distributor'),
      t('Reorder point', 'The stock level at which you order again so that you do not run out.', '/blog/reorder-point-formula-for-distributors'),
    ],
  },
  {
    id: 'money',
    title: 'Money and collections',
    terms: [
      t('Receivables', 'Money customers owe you.', '/outstanding-receivables-on-mobile'),
      t('Payables', 'Money you owe suppliers.'),
      t('Ledger', 'The account of one party or one head, showing every entry and the balance.'),
      t('Sundry debtors', 'The accounting group for customers who have bought on credit.'),
      t('Sundry creditors', 'The accounting group for suppliers you have bought from on credit.'),
      t('Ageing report', 'Unpaid bills sorted by how old they are.', '/debtor-ageing-report-on-phone'),
      t('Bill-wise accounting', 'Matching each payment to the bill it pays.'),
      t('DSO (days sales outstanding)', 'The average number of days it takes to collect payment after a sale.', '/blog/days-sales-outstanding-distributor-india'),
      t('Credit limit', 'The highest amount you allow a customer to owe at one time.', '/blog/credit-limit-for-retailers'),
      t('UTR number', 'The reference number a bank gives a transfer, used to trace a payment.', '/blog/what-is-utr-number-tally-payment'),
      t('MDR', 'Merchant Discount Rate, the fee charged to a business for accepting a digital payment.'),
      t('Bank reconciliation', 'Checking your books against the bank statement.', '/bank-statement-import-tally'),
    ],
  },
  {
    id: 'gst',
    title: 'GST and billing',
    terms: [
      t('GSTIN', 'The 15-character GST registration number of a business.'),
      t('HSN code', 'The code that classifies goods for GST.'),
      t('E-invoice', 'A B2B invoice registered on the government’s Invoice Registration Portal. It applies above a turnover limit set by the government.', '/e-invoice-from-phone'),
      t('IRN', 'Invoice Reference Number, the unique number an e-invoice receives from the portal.'),
      t('E-way bill', 'The GST document for moving goods, generally needed when the value is above ₹50,000.', '/e-way-bill-from-phone'),
      t('Credit note', 'A document that reduces what a customer owes, for example after a return.', '/credit-note-from-phone'),
      t('Debit note', 'A document that increases what a party owes, or records a return to a supplier.'),
      t('Voucher', 'A single accounting entry, such as a sale, purchase, receipt or payment.'),
    ],
  },
  {
    id: 'pricing',
    title: 'Schemes and pricing',
    terms: [
      t('Scheme', 'An offer such as free quantity or extra discount on buying a set amount.', '/schemes-tally'),
      t('Ladder discount', 'Discounts applied one after another, each on the amount left by the one before.', '/ladder-discount-tally'),
      t('MRP', 'Maximum Retail Price, the highest price at which a packed item may be sold.'),
      t('Price level', 'A separate rate list for a type of customer, such as wholesale or retail.'),
    ],
  },
  {
    id: 'software',
    title: 'Software',
    terms: [
      t('ERP', 'One system that runs sales, stock, accounts and team work together.', '/customised-erp'),
      t('Tally', 'Accounting software widely used by Indian businesses. Takkada works with it and without it.'),
      t('Tally Connector', 'The program on your computer that keeps Tally and Takkada in step.'),
      t('Role-based access', 'Deciding what each user can see and do.'),
    ],
  },
];
