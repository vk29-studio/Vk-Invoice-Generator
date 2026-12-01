import { formatMoney } from '../data/presets';
import InvoiceExtrasBar from './InvoiceExtrasBar';
export default function CorporateBlueTemplate({ invoice, calc }) {
  const { regime, isNoTax } = calc;
  const accent = invoice.accentColor || '#3D638A';
  const curr = invoice.currencyCode;

  const hasBankInfo =
    invoice.paymentDetails.bankName ||
    invoice.paymentDetails.accountNumber ||
    invoice.paymentDetails.upiOrPayLink;

  return (
    <div className="print-area bg-white text-[#1E242B] w-full rounded-2xl border border-[#D5E0EC] shadow-[0_10px_30px_rgba(34,40,52,0.08)] overflow-hidden text-[12px] leading-relaxed">
      {/* Top Matte Charcoal Executive Strip */}
      <div className="bg-[#222834] px-7 py-2.5 flex items-center justify-between text-[10px] tracking-wider uppercase text-slate-300">
        <span className="font-semibold text-white/90">
          {invoice.sender.name || 'Your Business Name'}
        </span>
        <span className="px-2.5 py-0.5 rounded-full text-white font-semibold" style={{ backgroundColor: accent }}>
          {regime.shortLabel}
        </span>
      </div>

      {/* Main Pure White Header */}
      <div className="px-7 pt-6 pb-5 bg-white border-b border-[#E3EBF3] flex flex-wrap justify-between items-start gap-4">
        {/* Left: Logo & Business Details */}
        <div className="max-w-[58%] space-y-2">
          {invoice.logoUrl ? (
            <img
              src={invoice.logoUrl}
              alt="Company Logo"
              className="max-h-14 max-w-[180px] object-contain mb-2"
            />
          ) : (
            <div className="inline-flex items-center gap-2 mb-1">
              <div
                className="w-8 h-8 rounded-full text-white font-display font-bold text-xs flex items-center justify-center uppercase"
                style={{ backgroundColor: accent }}
              >
                {(invoice.sender.name || 'SB').slice(0, 2)}
              </div>
              <span className="font-display font-extrabold text-lg text-[#1E242B] tracking-tight">
                {invoice.sender.name || 'Your Business Name'}
              </span>
            </div>
          )}

          {invoice.logoUrl && (
            <h1 className="font-display font-extrabold text-lg text-[#1E242B] leading-tight">
              {invoice.sender.name || 'Your Business Name'}
            </h1>
          )}

          {invoice.sender.taxId && (
            <p className="text-[11px] font-semibold" style={{ color: accent }}>
              {regime.taxIdLabel}: {invoice.sender.taxId}
            </p>
          )}

          <div className="text-[11px] text-slate-500 space-y-0.5 whitespace-pre-line">
            {invoice.sender.address && <p>{invoice.sender.address}</p>}
            {(invoice.sender.email || invoice.sender.phone) && (
              <p className="text-slate-600 font-medium">
                {[invoice.sender.email, invoice.sender.phone].filter(Boolean).join('  ·  ')}
              </p>
            )}
          </div>
        </div>

        {/* Right: Invoice Heading & Meta Card */}
        <div className="text-right ml-auto">
          <h2 className="font-display font-extrabold text-2xl tracking-tight uppercase text-[#222834]">
            {invoice.documentTitle || 'INVOICE'}
          </h2>
          <div className="mt-1 inline-flex items-center px-3 py-0.5 rounded-full bg-[#EDF2F7] border border-[#D5E0EC] text-[11px] font-bold text-[#222834]">
            # {invoice.invoiceNumber || 'INV-001'}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-1 text-[11px] bg-[#F4F7FA] border border-[#E3EBF3] rounded-xl px-4 py-2.5 text-left">
            <span className="text-slate-400 font-medium">Issue Date</span>
            <span className="font-semibold text-[#1E242B] text-right">
              {invoice.issueDate || '-'}
            </span>

            <span className="text-slate-400 font-medium">Due Date</span>
            <span className="font-semibold text-[#1E242B] text-right">
              {invoice.dueDate || '-'}
            </span>

            {invoice.poNumber && (
              <>
                <span className="text-slate-400 font-medium">PO / Ref</span>
                <span className="font-semibold text-[#1E242B] text-right">
                  {invoice.poNumber}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Body Section */}
      <div className="px-7 py-6 space-y-6">
        {/* Bill To (Ice Mist Card) + Amount Due (Matte Charcoal Contrast Card) */}
        <div className="grid grid-cols-12 gap-4 items-stretch">
          <div className="col-span-7 bg-[#F4F7FA] border border-[#DCE5F0] rounded-xl p-4">
            <p
              className="text-[10px] font-bold uppercase tracking-widest mb-1.5"
              style={{ color: accent }}
            >
              Billed To
            </p>
            <p className="font-display font-bold text-sm text-[#1E242B]">
              {invoice.client.name || 'Client Name'}
            </p>
            {invoice.client.taxId && (
              <p className="text-[11px] font-semibold text-slate-600 mt-0.5">
                {regime.taxIdLabel}: {invoice.client.taxId}
              </p>
            )}
            {invoice.client.address && (
              <p className="text-[11px] text-slate-500 whitespace-pre-line mt-1">
                {invoice.client.address}
              </p>
            )}
            {(invoice.client.email || invoice.client.phone) && (
              <p className="text-[11px] text-slate-600 mt-1.5">
                {[invoice.client.email, invoice.client.phone].filter(Boolean).join('  ·  ')}
              </p>
            )}
          </div>

          <div className="col-span-5 bg-[#222834] rounded-xl p-4 text-white flex flex-col justify-between text-right relative overflow-hidden">
            <div
              className="absolute top-0 left-0 w-1.5 h-full"
              style={{ backgroundColor: accent }}
            />
            <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
              Amount Due ({curr})
            </span>
            <span className="font-display font-extrabold text-2xl tracking-tight text-white my-1">
              {formatMoney(calc.grandTotal, curr)}
            </span>
            <span className="text-[10px] text-slate-300">
              Due by {invoice.dueDate || 'On Receipt'}
            </span>
          </div>
        </div>

        {/* Line Items Table */}
        <div className="border border-[#DCE5F0] rounded-xl overflow-hidden">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr
                className="text-white text-[10px] font-bold uppercase tracking-wider"
                style={{ backgroundColor: accent }}
              >
                <th className="py-2.5 px-3 w-8 text-center">#</th>
                <th className="py-2.5 px-3">Item & Description</th>
                {regime.showItemCode && (
                  <th className="py-2.5 px-2.5 text-center w-20">{regime.itemCodeLabel}</th>
                )}
                <th className="py-2.5 px-2.5 text-right w-14">Qty</th>
                <th className="py-2.5 px-2.5 text-right w-24">Rate</th>
                {!isNoTax && (
                  <th className="py-2.5 px-2.5 text-right w-16">
                    {regime.splitTax ? 'GST %' : `${regime.tax1Label} %`}
                  </th>
                )}
                <th className="py-2.5 px-3 text-right w-28">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EEF5]">
              {calc.items.map((item, idx) => (
                <tr key={item.id} className={idx % 2 === 1 ? 'bg-[#F7FAFC]' : 'bg-white'}>
                  <td className="py-2.5 px-3 text-center text-slate-400 font-medium">
                    {idx + 1}
                  </td>
                  <td className="py-2.5 px-3 font-medium text-[#1E242B]">
                    {item.description || 'Untitled Item'}
                  </td>
                  {regime.showItemCode && (
                    <td className="py-2.5 px-2.5 text-center text-slate-500">
                      {item.code || '-'}
                    </td>
                  )}
                  <td className="py-2.5 px-2.5 text-right text-slate-700">{item.qty}</td>
                  <td className="py-2.5 px-2.5 text-right text-slate-700">
                    {formatMoney(item.rate, curr)}
                  </td>
                  {!isNoTax && (
                    <td className="py-2.5 px-2.5 text-right text-slate-600">
                      {item.taxRate}%
                    </td>
                  )}
                  <td className="py-2.5 px-3 text-right font-semibold text-[#1E242B]">
                    {formatMoney(item.lineTotal, curr)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Payment Details & Totals Grid */}
        <div className="grid grid-cols-12 gap-5 items-start">
          {/* Left: Bank & Notes */}
          <div className="col-span-7 space-y-3">
            {hasBankInfo && (
              <div className="bg-[#F4F7FA] border border-[#DCE5F0] rounded-xl p-3.5 text-[11px] space-y-1">
                <p
                  className="text-[10px] font-bold uppercase tracking-widest mb-1.5"
                  style={{ color: accent }}
                >
                  Payment Information
                </p>
                {invoice.paymentDetails.bankName && (
                  <p>
                    <span className="text-slate-500">Bank:</span>{' '}
                    <span className="font-semibold text-[#1E242B]">
                      {invoice.paymentDetails.bankName}
                    </span>
                  </p>
                )}
                {invoice.paymentDetails.accountName && (
                  <p>
                    <span className="text-slate-500">Account Name:</span>{' '}
                    <span className="font-semibold text-[#1E242B]">
                      {invoice.paymentDetails.accountName}
                    </span>
                  </p>
                )}
                {invoice.paymentDetails.accountNumber && (
                  <p>
                    <span className="text-slate-500">Account / IBAN:</span>{' '}
                    <span className="font-semibold text-[#1E242B]">
                      {invoice.paymentDetails.accountNumber}
                    </span>
                  </p>
                )}
                {invoice.paymentDetails.routingCode && (
                  <p>
                    <span className="text-slate-500">IFSC / SWIFT:</span>{' '}
                    <span className="font-semibold text-[#1E242B]">
                      {invoice.paymentDetails.routingCode}
                    </span>
                  </p>
                )}
                {invoice.paymentDetails.upiOrPayLink && (
                  <p className="pt-1.5 mt-1.5 border-t border-[#DCE5F0]">
                    <span className="text-slate-500">UPI / Pay Link:</span>{' '}
                    <span className="font-semibold break-all" style={{ color: accent }}>
                      {invoice.paymentDetails.upiOrPayLink}
                    </span>
                  </p>
                )}
              </div>
            )}

            {invoice.notes && (
              <div className="text-[11px] px-1">
                <p className="font-bold text-[#222834] text-[10.5px] uppercase tracking-wider mb-0.5">
                  Notes
                </p>
                <p className="text-slate-500 whitespace-pre-line">{invoice.notes}</p>
              </div>
            )}
          </div>

          {/* Right: Totals Card */}
          <div className="col-span-5 bg-[#F4F7FA] border border-[#DCE5F0] rounded-xl overflow-hidden">
            <div className="p-4 space-y-2 text-[11.5px]">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-[#1E242B]">
                  {formatMoney(calc.subtotal, curr)}
                </span>
              </div>

              {calc.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount</span>
                  <span className="font-semibold">
                    - {formatMoney(calc.discountAmount, curr)}
                  </span>
                </div>
              )}

              {!isNoTax && regime.splitTax && (
                <>
                  <div className="flex justify-between text-slate-600">
                    <span>{regime.tax1Label}</span>
                    <span className="font-medium text-[#1E242B]">
                      {formatMoney(calc.tax1Amount, curr)}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>{regime.tax2Label}</span>
                    <span className="font-medium text-[#1E242B]">
                      {formatMoney(calc.tax2Amount, curr)}
                    </span>
                  </div>
                </>
              )}

              {!isNoTax && !regime.splitTax && (
                <div className="flex justify-between text-slate-600">
                  <span>{regime.tax1Label}</span>
                  <span className="font-medium text-[#1E242B]">
                    {formatMoney(calc.tax1Amount, curr)}
                  </span>
                </div>
              )}

              {calc.shippingCharge > 0 && (
                <div className="flex justify-between text-slate-600">
                  <span>Shipping / Extra</span>
                  <span className="font-medium text-[#1E242B]">
                    {formatMoney(calc.shippingCharge, curr)}
                  </span>
                </div>
              )}

              {invoice.roundOff && Math.abs(calc.roundOffAmount) > 0.001 && (
                <div className="flex justify-between text-slate-500 text-[11px]">
                  <span>Round Off</span>
                  <span>
                    {calc.roundOffAmount > 0 ? '+' : ''}
                    {formatMoney(calc.roundOffAmount, curr)}
                  </span>
                </div>
              )}
            </div>

            {/* Grand Total Pill Footer */}
            <div
              className="px-4 py-3 text-white flex justify-between items-center"
              style={{ backgroundColor: accent }}
            >
              <span className="font-display font-bold text-[11px] uppercase tracking-wider text-white/90">
                Grand Total
              </span>
              <span className="font-display font-extrabold text-base tracking-tight">
                {formatMoney(calc.grandTotal, curr)}
              </span>
            </div>
          </div>
        </div>
<InvoiceExtrasBar invoice={invoice} calc={calc} />
        {/* Footer: Terms & Signature */}
        <div className="pt-4 border-t border-[#E3EBF3] flex items-end justify-between gap-6">
          <div className="max-w-[62%] text-[10.5px] text-slate-500">
            {invoice.terms && (
              <>
                <p className="font-bold text-[#222834] uppercase tracking-wider text-[10px] mb-0.5">
                  Terms & Conditions
                </p>
                <p className="whitespace-pre-line">{invoice.terms}</p>
              </>
            )}
          </div>

          <div className="text-center min-w-[140px]">
            {invoice.signatureUrl ? (
              <img
                src={invoice.signatureUrl}
                alt="Authorized Signature"
                className="max-h-12 mx-auto object-contain mb-1"
              />
            ) : (
              <div className="h-10" />
            )}
            <div className="border-t border-slate-300 pt-1">
              <p className="text-[10px] font-bold text-[#222834]">
                Authorized Signatory
              </p>
              <p className="text-[9.5px] text-slate-400">
                {invoice.sender.name || 'Company'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}