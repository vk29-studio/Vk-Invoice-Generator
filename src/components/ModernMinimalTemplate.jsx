import { formatMoney } from '../data/presets';
import InvoiceExtrasBar from './InvoiceExtrasBar';
export default function ModernMinimalTemplate({ invoice, calc }) {
  const { regime, isNoTax } = calc;
  const accent = invoice.accentColor || '#3D638A';
  const curr = invoice.currencyCode;

  const hasBankInfo =
    invoice.paymentDetails.bankName ||
    invoice.paymentDetails.accountNumber ||
    invoice.paymentDetails.upiOrPayLink;

  return (
    <div className="print-area bg-white text-[#1E242B] w-full rounded-2xl border border-[#D5E0EC] shadow-[0_10px_30px_rgba(34,40,52,0.08)] overflow-hidden text-[12px] leading-relaxed">
      {/* Subtle Minimal Top Bar */}
      <div className="h-1.5 w-full" style={{ backgroundColor: accent }} />

      <div className="p-8 space-y-7">
        {/* Header: Ultra-Clean Split */}
        <div className="flex flex-wrap justify-between items-start gap-6 pb-6 border-b border-[#E3EBF3]">
          <div className="space-y-2 max-w-[55%]">
            {invoice.logoUrl ? (
              <img
                src={invoice.logoUrl}
                alt="Company Logo"
                className="max-h-12 max-w-[160px] object-contain mb-2"
              />
            ) : (
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-display font-bold text-xs uppercase mb-2"
                style={{ backgroundColor: accent }}
              >
                {(invoice.sender.name || 'SB').slice(0, 2)}
              </div>
            )}

            <h1 className="font-display font-bold text-lg text-[#222834] tracking-tight">
              {invoice.sender.name || 'Your Business Name'}
            </h1>
            {invoice.sender.taxId && (
              <p className="text-[11px] font-medium text-slate-500">
                {regime.taxIdLabel}: <span className="text-[#222834] font-semibold">{invoice.sender.taxId}</span>
              </p>
            )}
            <p className="text-[11px] text-slate-500 whitespace-pre-line">
              {invoice.sender.address}
            </p>
            {(invoice.sender.email || invoice.sender.phone) && (
              <p className="text-[11px] text-slate-500">
                {[invoice.sender.email, invoice.sender.phone].filter(Boolean).join('  ·  ')}
              </p>
            )}
          </div>

          <div className="text-right ml-auto space-y-3">
            <div>
              <p
                className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1"
                style={{ color: accent }}
              >
                {regime.shortLabel}
              </p>
              <h2 className="font-display font-extrabold text-3xl tracking-tight text-[#222834] uppercase">
                {invoice.documentTitle || 'INVOICE'}
              </h2>
            </div>

            <div className="inline-grid grid-cols-2 gap-x-6 gap-y-1 text-[11px] text-left pt-1">
              <span className="text-slate-400">Invoice No.</span>
              <span className="font-bold text-[#222834] text-right">
                {invoice.invoiceNumber || 'INV-001'}
              </span>

              <span className="text-slate-400">Issued</span>
              <span className="font-medium text-[#1E242B] text-right">
                {invoice.issueDate || '-'}
              </span>

              <span className="text-slate-400">Due Date</span>
              <span className="font-medium text-[#1E242B] text-right">
                {invoice.dueDate || '-'}
              </span>

              {invoice.poNumber && (
                <>
                  <span className="text-slate-400">Reference</span>
                  <span className="font-medium text-[#1E242B] text-right">
                    {invoice.poNumber}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Client & Balance Strip */}
        <div className="grid grid-cols-12 gap-6 items-end">
          <div className="col-span-7 space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
              Billed To
            </p>
            <p className="font-display font-bold text-base text-[#222834]">
              {invoice.client.name || 'Client Name'}
            </p>
            {invoice.client.taxId && (
              <p className="text-[11px] text-slate-600">
                {regime.taxIdLabel}: <span className="font-semibold">{invoice.client.taxId}</span>
              </p>
            )}
            {invoice.client.address && (
              <p className="text-[11px] text-slate-500 whitespace-pre-line">
                {invoice.client.address}
              </p>
            )}
            {(invoice.client.email || invoice.client.phone) && (
              <p className="text-[11px] text-slate-500">
                {[invoice.client.email, invoice.client.phone].filter(Boolean).join('  ·  ')}
              </p>
            )}
          </div>

          <div className="col-span-5 text-right border-l-2 pl-4" style={{ borderColor: accent }}>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
              Balance Due ({curr})
            </p>
            <p
              className="font-display font-extrabold text-3xl tracking-tight mt-0.5"
              style={{ color: accent }}
            >
              {formatMoney(calc.grandTotal, curr)}
            </p>
          </div>
        </div>

        {/* Minimal Open-Grid Line Items Table */}
        <div>
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-y-2 border-[#222834] text-[10px] font-bold uppercase tracking-wider text-[#222834]">
                <th className="py-2.5 pr-3">Description</th>
                {regime.showItemCode && (
                  <th className="py-2.5 px-2 text-center w-20">{regime.itemCodeLabel}</th>
                )}
                <th className="py-2.5 px-2 text-right w-14">Qty</th>
                <th className="py-2.5 px-2 text-right w-24">Rate</th>
                {!isNoTax && (
                  <th className="py-2.5 px-2 text-right w-16">
                    {regime.splitTax ? 'GST' : regime.tax1Label}
                  </th>
                )}
                <th className="py-2.5 pl-2 text-right w-28">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EEF5]">
              {calc.items.map((item) => (
                <tr key={item.id}>
                  <td className="py-3 pr-3 font-medium text-[#1E242B]">
                    {item.description || 'Untitled Item'}
                  </td>
                  {regime.showItemCode && (
                    <td className="py-3 px-2 text-center text-slate-500">
                      {item.code || '-'}
                    </td>
                  )}
                  <td className="py-3 px-2 text-right text-slate-600">{item.qty}</td>
                  <td className="py-3 px-2 text-right text-slate-600">
                    {formatMoney(item.rate, curr)}
                  </td>
                  {!isNoTax && (
                    <td className="py-3 px-2 text-right text-slate-500">
                      {item.taxRate}%
                    </td>
                  )}
                  <td className="py-3 pl-2 text-right font-semibold text-[#222834]">
                    {formatMoney(item.lineTotal, curr)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary & Payment */}
        <div className="grid grid-cols-12 gap-6 items-start pt-2">
          {/* Left: Bank & Notes */}
          <div className="col-span-6 space-y-4 text-[11px]">
            {hasBankInfo && (
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 mb-1.5">
                  Payment Methods
                </p>
                {invoice.paymentDetails.bankName && (
                  <p className="text-slate-600">
                    Bank: <span className="font-semibold text-[#222834]">{invoice.paymentDetails.bankName}</span>
                  </p>
                )}
                {invoice.paymentDetails.accountName && (
                  <p className="text-slate-600">
                    Account: <span className="font-semibold text-[#222834]">{invoice.paymentDetails.accountName}</span>
                  </p>
                )}
                {invoice.paymentDetails.accountNumber && (
                  <p className="text-slate-600">
                    No. / IBAN: <span className="font-semibold text-[#222834]">{invoice.paymentDetails.accountNumber}</span>
                  </p>
                )}
                {invoice.paymentDetails.routingCode && (
                  <p className="text-slate-600">
                    IFSC / SWIFT: <span className="font-semibold text-[#222834]">{invoice.paymentDetails.routingCode}</span>
                  </p>
                )}
                {invoice.paymentDetails.upiOrPayLink && (
                  <p className="text-slate-600 pt-1">
                    UPI / Pay:{' '}
                    <span className="font-semibold break-all" style={{ color: accent }}>
                      {invoice.paymentDetails.upiOrPayLink}
                    </span>
                  </p>
                )}
              </div>
            )}

            {invoice.notes && (
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 mb-1">
                  Notes
                </p>
                <p className="text-slate-500 whitespace-pre-line">{invoice.notes}</p>
              </div>
            )}
          </div>

          {/* Right: Clean Minimal Totals */}
          <div className="col-span-6 space-y-2 text-[11.5px]">
            <div className="flex justify-between text-slate-600 py-0.5">
              <span>Subtotal</span>
              <span className="font-semibold text-[#222834]">
                {formatMoney(calc.subtotal, curr)}
              </span>
            </div>

            {calc.discountAmount > 0 && (
              <div className="flex justify-between text-emerald-700 py-0.5">
                <span>Discount</span>
                <span className="font-semibold">
                  - {formatMoney(calc.discountAmount, curr)}
                </span>
              </div>
            )}

            {!isNoTax && regime.splitTax && (
              <>
                <div className="flex justify-between text-slate-600 py-0.5">
                  <span>{regime.tax1Label}</span>
                  <span>{formatMoney(calc.tax1Amount, curr)}</span>
                </div>
                <div className="flex justify-between text-slate-600 py-0.5">
                  <span>{regime.tax2Label}</span>
                  <span>{formatMoney(calc.tax2Amount, curr)}</span>
                </div>
              </>
            )}

            {!isNoTax && !regime.splitTax && (
              <div className="flex justify-between text-slate-600 py-0.5">
                <span>{regime.tax1Label}</span>
                <span>{formatMoney(calc.tax1Amount, curr)}</span>
              </div>
            )}

            {calc.shippingCharge > 0 && (
              <div className="flex justify-between text-slate-600 py-0.5">
                <span>Shipping / Extra</span>
                <span>{formatMoney(calc.shippingCharge, curr)}</span>
              </div>
            )}

            {invoice.roundOff && Math.abs(calc.roundOffAmount) > 0.001 && (
              <div className="flex justify-between text-slate-400 text-[11px] py-0.5">
                <span>Round Off</span>
                <span>
                  {calc.roundOffAmount > 0 ? '+' : ''}
                  {formatMoney(calc.roundOffAmount, curr)}
                </span>
              </div>
            )}

            <div className="pt-3 mt-2 border-t-2 border-[#222834] flex justify-between items-baseline">
              <span className="font-display font-bold text-xs uppercase tracking-wider text-[#222834]">
                Total ({curr})
              </span>
              <span
                className="font-display font-extrabold text-xl tracking-tight"
                style={{ color: accent }}
              >
                {formatMoney(calc.grandTotal, curr)}
              </span>
            </div>
          </div>
        </div>
<InvoiceExtrasBar invoice={invoice} calc={calc} variant="minimal" />
        {/* Footer: Terms & Signature */}
        <div className="pt-5 border-t border-[#E3EBF3] flex items-end justify-between gap-6">
          <div className="max-w-[65%] text-[10.5px] text-slate-400">
            {invoice.terms && (
              <>
                <p className="font-bold text-slate-600 uppercase tracking-wider text-[9.5px] mb-0.5">
                  Terms & Conditions
                </p>
                <p className="whitespace-pre-line">{invoice.terms}</p>
              </>
            )}
          </div>

          <div className="text-right min-w-[135px]">
            {invoice.signatureUrl ? (
              <img
                src={invoice.signatureUrl}
                alt="Signature"
                className="max-h-11 ml-auto object-contain mb-1"
              />
            ) : (
              <div className="h-9" />
            )}
            <div className="border-t border-slate-300 pt-1">
              <p className="text-[10px] font-semibold text-[#222834]">
                Authorized Signatory
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}