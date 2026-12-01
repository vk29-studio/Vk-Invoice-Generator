import { formatMoney } from '../data/presets';
import InvoiceExtrasBar from './InvoiceExtrasBar';
export default function ExecutiveSplitTemplate({ invoice, calc }) {
  const { regime, isNoTax } = calc;
  const accent = invoice.accentColor || '#3D638A';
  const curr = invoice.currencyCode;

  const hasBankInfo =
    invoice.paymentDetails.bankName ||
    invoice.paymentDetails.accountNumber ||
    invoice.paymentDetails.upiOrPayLink;

  return (
    <div className="print-area bg-white text-[#1E242B] w-full rounded-2xl border border-[#D5E0EC] shadow-[0_10px_30px_rgba(34,40,52,0.08)] overflow-hidden text-[11.5px] leading-relaxed">
      <div className="grid grid-cols-12 min-h-[760px]">
        {/* Left Sidebar: Matte Charcoal Executive Band */}
        <aside className="col-span-4 bg-[#222834] text-slate-200 p-6 flex flex-col justify-between relative">
          {/* Vertical Accent Stripe */}
          <div
            className="absolute top-0 left-0 bottom-0 w-1.5"
            style={{ backgroundColor: accent }}
          />

          <div className="space-y-6 pl-1">
            {/* Logo & Sender Brand */}
            <div className="space-y-2.5">
              {invoice.logoUrl ? (
                <div className="bg-white/95 rounded-xl p-2.5 inline-block">
                  <img
                    src={invoice.logoUrl}
                    alt="Company Logo"
                    className="max-h-11 max-w-[130px] object-contain"
                  />
                </div>
              ) : (
                <div
                  className="w-10 h-10 rounded-xl text-white font-display font-extrabold text-sm flex items-center justify-center uppercase shadow-sm"
                  style={{ backgroundColor: accent }}
                >
                  {(invoice.sender.name || 'SB').slice(0, 2)}
                </div>
              )}

              <div>
                <h1 className="font-display font-bold text-base text-white leading-snug">
                  {invoice.sender.name || 'Your Business Name'}
                </h1>
                {invoice.sender.taxId && (
                  <p className="text-[10.5px] font-semibold text-[#93B4D6] mt-0.5">
                    {regime.taxIdLabel}: {invoice.sender.taxId}
                  </p>
                )}
              </div>

              <div className="text-[10.5px] text-slate-300/90 space-y-1 whitespace-pre-line">
                {invoice.sender.address && <p>{invoice.sender.address}</p>}
                {invoice.sender.email && (
                  <p className="text-slate-200 break-all">{invoice.sender.email}</p>
                )}
                {invoice.sender.phone && <p className="text-slate-200">{invoice.sender.phone}</p>}
              </div>
            </div>

            {/* Invoice Meta Info */}
            <div className="pt-4 border-t border-white/10 space-y-2.5 text-[10.5px]">
              <p className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#93B4D6]">
                Invoice Details
              </p>

              <div className="space-y-1.5">
                <div>
                  <span className="text-slate-400 block text-[9.5px]">Invoice Number</span>
                  <span className="font-bold text-white text-xs">
                    {invoice.invoiceNumber || 'INV-001'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div>
                    <span className="text-slate-400 block text-[9.5px]">Issue Date</span>
                    <span className="font-semibold text-white">{invoice.issueDate || '-'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9.5px]">Due Date</span>
                    <span className="font-semibold text-white">{invoice.dueDate || '-'}</span>
                  </div>
                </div>

                {invoice.poNumber && (
                  <div className="pt-1">
                    <span className="text-slate-400 block text-[9.5px]">PO / Reference</span>
                    <span className="font-semibold text-white">{invoice.poNumber}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Payment Details inside Dark Card */}
            {hasBankInfo && (
              <div className="pt-4 border-t border-white/10 space-y-1.5 text-[10.5px]">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#93B4D6] mb-1">
                  Payment Info
                </p>
                {invoice.paymentDetails.bankName && (
                  <p className="text-slate-300">
                    <span className="text-slate-400">Bank:</span> {invoice.paymentDetails.bankName}
                  </p>
                )}
                {invoice.paymentDetails.accountName && (
                  <p className="text-slate-300">
                    <span className="text-slate-400">Name:</span> {invoice.paymentDetails.accountName}
                  </p>
                )}
                {invoice.paymentDetails.accountNumber && (
                  <p className="text-slate-300 break-all">
                    <span className="text-slate-400">A/C / IBAN:</span>{' '}
                    <span className="text-white font-medium">
                      {invoice.paymentDetails.accountNumber}
                    </span>
                  </p>
                )}
                {invoice.paymentDetails.routingCode && (
                  <p className="text-slate-300">
                    <span className="text-slate-400">IFSC / SWIFT:</span>{' '}
                    <span className="text-white font-medium">
                      {invoice.paymentDetails.routingCode}
                    </span>
                  </p>
                )}
                {invoice.paymentDetails.upiOrPayLink && (
                  <div className="mt-2 pt-2 border-t border-white/10">
                    <span className="text-slate-400 block text-[9.5px]">UPI / Pay Link</span>
                    <span className="text-[#93B4D6] font-semibold break-all">
                      {invoice.paymentDetails.upiOrPayLink}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom Sidebar Badge */}
          <div className="pt-6 pl-1">
            <span
              className="inline-block px-2.5 py-1 rounded-full text-[9.5px] font-bold uppercase tracking-wider text-white"
              style={{ backgroundColor: accent }}
            >
              {regime.shortLabel} · {curr}
            </span>
          </div>
        </aside>

        {/* Right Main Panel: Crisp Pure White */}
        <div className="col-span-8 p-6 flex flex-col justify-between bg-white">
          <div className="space-y-5">
            {/* Top Heading & Amount Due Card */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E3EBF3]">
              <div>
                <p
                  className="text-[10px] font-bold uppercase tracking-[0.18em]"
                  style={{ color: accent }}
                >
                  Official Statement
                </p>
                <h2 className="font-display font-extrabold text-2xl text-[#222834] tracking-tight uppercase mt-0.5">
                  {invoice.documentTitle || 'INVOICE'}
                </h2>
              </div>

              <div
                className="rounded-xl px-4 py-2.5 text-white text-right min-w-[155px]"
                style={{ backgroundColor: accent }}
              >
                <span className="text-[9.5px] uppercase tracking-wider text-white/80 block font-semibold">
                  Total Due ({curr})
                </span>
                <span className="font-display font-extrabold text-lg tracking-tight">
                  {formatMoney(calc.grandTotal, curr)}
                </span>
              </div>
            </div>

            {/* Billed To Card */}
            <div className="bg-[#F4F7FA] border border-[#DCE5F0] rounded-xl p-3.5">
              <p
                className="text-[9.5px] font-bold uppercase tracking-[0.18em] mb-1"
                style={{ color: accent }}
              >
                Billed To
              </p>
              <p className="font-display font-bold text-sm text-[#1E242B]">
                {invoice.client.name || 'Client Name'}
              </p>
              {invoice.client.taxId && (
                <p className="text-[10.5px] font-semibold text-slate-600 mt-0.5">
                  {regime.taxIdLabel}: {invoice.client.taxId}
                </p>
              )}
              {invoice.client.address && (
                <p className="text-[10.5px] text-slate-500 whitespace-pre-line mt-1">
                  {invoice.client.address}
                </p>
              )}
              {(invoice.client.email || invoice.client.phone) && (
                <p className="text-[10.5px] text-slate-600 mt-1">
                  {[invoice.client.email, invoice.client.phone].filter(Boolean).join('  ·  ')}
                </p>
              )}
            </div>

            {/* Line Items Table */}
            <div className="border border-[#DCE5F0] rounded-xl overflow-hidden">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-[#EDF2F7] border-b border-[#D5E0EC] text-[9.5px] font-bold uppercase tracking-wider text-[#222834]">
                    <th className="py-2.5 px-3">Item Description</th>
                    {regime.showItemCode && (
                      <th className="py-2.5 px-2 text-center w-16">{regime.itemCodeLabel}</th>
                    )}
                    <th className="py-2.5 px-2 text-right w-10">Qty</th>
                    <th className="py-2.5 px-2 text-right w-20">Rate</th>
                    {!isNoTax && (
                      <th className="py-2.5 px-2 text-right w-12">
                        {regime.splitTax ? 'GST' : regime.tax1Label}
                      </th>
                    )}
                    <th className="py-2.5 px-3 text-right w-24">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8EEF5] text-[11px]">
                  {calc.items.map((item) => (
                    <tr key={item.id}>
                      <td className="py-2.5 px-3 font-medium text-[#1E242B]">
                        {item.description || 'Untitled Item'}
                      </td>
                      {regime.showItemCode && (
                        <td className="py-2.5 px-2 text-center text-slate-500">
                          {item.code || '-'}
                        </td>
                      )}
                      <td className="py-2.5 px-2 text-right text-slate-700">{item.qty}</td>
                      <td className="py-2.5 px-2 text-right text-slate-700">
                        {formatMoney(item.rate, curr)}
                      </td>
                      {!isNoTax && (
                        <td className="py-2.5 px-2 text-right text-slate-500">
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

            {/* Totals Right-Aligned Box */}
            <div className="flex justify-end">
              <div className="w-full max-w-[260px] bg-[#F4F7FA] border border-[#DCE5F0] rounded-xl p-3.5 space-y-1.5 text-[11px]">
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
                      <span>{formatMoney(calc.tax1Amount, curr)}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>{regime.tax2Label}</span>
                      <span>{formatMoney(calc.tax2Amount, curr)}</span>
                    </div>
                  </>
                )}

                {!isNoTax && !regime.splitTax && (
                  <div className="flex justify-between text-slate-600">
                    <span>{regime.tax1Label}</span>
                    <span>{formatMoney(calc.tax1Amount, curr)}</span>
                  </div>
                )}

                {calc.shippingCharge > 0 && (
                  <div className="flex justify-between text-slate-600">
                    <span>Shipping / Extra</span>
                    <span>{formatMoney(calc.shippingCharge, curr)}</span>
                  </div>
                )}

                {invoice.roundOff && Math.abs(calc.roundOffAmount) > 0.001 && (
                  <div className="flex justify-between text-slate-500 text-[10.5px]">
                    <span>Round Off</span>
                    <span>
                      {calc.roundOffAmount > 0 ? '+' : ''}
                      {formatMoney(calc.roundOffAmount, curr)}
                    </span>
                  </div>
                )}

                <div className="pt-2 mt-1.5 border-t border-[#CBD8E6] flex justify-between items-center">
                  <span className="font-display font-bold text-[#222834] uppercase text-[11px]">
                    Grand Total
                  </span>
                  <span
                    className="font-display font-extrabold text-sm"
                    style={{ color: accent }}
                  >
                    {formatMoney(calc.grandTotal, curr)}
                  </span>
                </div>
              </div>
            </div>
            <InvoiceExtrasBar invoice={invoice} calc={calc} compact />
          </div>

          {/* Bottom Notes, Terms & Signature */}
          <div className="pt-5 mt-6 border-t border-[#E3EBF3] space-y-4">
            {invoice.notes && (
              <div className="text-[10.5px]">
                <p className="font-bold text-[#222834] uppercase tracking-wider text-[9.5px] mb-0.5">
                  Notes
                </p>
                <p className="text-slate-500 whitespace-pre-line">{invoice.notes}</p>
              </div>
            )}

            <div className="flex items-end justify-between gap-4">
              <div className="max-w-[60%] text-[10px] text-slate-400">
                {invoice.terms && (
                  <>
                    <p className="font-bold text-slate-600 uppercase tracking-wider text-[9.5px] mb-0.5">
                      Terms & Conditions
                    </p>
                    <p className="whitespace-pre-line">{invoice.terms}</p>
                  </>
                )}
              </div>

              <div className="text-center min-w-[125px]">
                {invoice.signatureUrl ? (
                  <img
                    src={invoice.signatureUrl}
                    alt="Authorized Signature"
                    className="max-h-11 mx-auto object-contain mb-1"
                  />
                ) : (
                  <div className="h-9" />
                )}
                <div className="border-t border-slate-300 pt-1">
                  <p className="text-[9.5px] font-bold text-[#222834]">
                    Authorized Signatory
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}