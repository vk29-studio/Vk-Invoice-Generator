import {
  Globe,
  Upload,
  X,
  Building2,
  User,
  Plus,
  Trash2,
  Copy,
  CreditCard,
  FileSignature,
  Percent,
} from 'lucide-react';
import { CURRENCIES, TAX_REGIMES, formatMoney } from '../data/presets';

const ACCENT_COLORS = [
  { name: 'Nordic Steel', value: '#3D638A' },
  { name: 'Matte Charcoal', value: '#222834' },
  { name: 'Deep Fjord', value: '#2F5073' },
  { name: 'Slate Mist', value: '#4E6B8A' },
  { name: 'Graphite Pro', value: '#374151' },
];
const DOC_TITLES = [
  'TAX INVOICE',
  'INVOICE',
  'COMMERCIAL INVOICE',
  'PROFORMA INVOICE',
  'ESTIMATE / QUOTE',
  'PAYMENT RECEIPT',
];

const inputClass =
  'w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 transition';

const labelClass = 'block text-xs font-semibold text-slate-600 mb-1.5';

export default function InvoiceForm({ invoice, setInvoice, calc }) {
  const { regime, isNoTax } = calc;

  const updateField = (field, value) => {
    setInvoice((prev) => ({ ...prev, [field]: value }));
  };

  const updateNested = (section, field, value) => {
    setInvoice((prev) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value },
    }));
  };

  const handleRegimeChange = (newRegimeId) => {
    const selected = TAX_REGIMES.find((r) => r.id === newRegimeId) || TAX_REGIMES[0];
    setInvoice((prev) => ({
      ...prev,
      taxRegimeId: selected.id,
      currencyCode: selected.defaultCurrency,
      documentTitle: selected.id === 'NO_TAX' ? 'INVOICE' : 'TAX INVOICE',
      items: prev.items.map((item) => ({
        ...item,
        taxRate: selected.defaultRate,
      })),
    }));
  };

  const handleImageUpload = (field, event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      alert('Please upload an image smaller than 1.5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateField(field, reader.result);
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleItemChange = (id, field, value) => {
    setInvoice((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addItem = () => {
    setInvoice((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: `item_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          description: '',
          code: '',
          qty: 1,
          rate: 0,
          taxRate: regime.defaultRate,
        },
      ],
    }));
  };

  const duplicateItem = (item) => {
    setInvoice((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          ...item,
          id: `item_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        },
      ],
    }));
  };

  const removeItem = (id) => {
    setInvoice((prev) => {
      if (prev.items.length <= 1) return prev;
      return { ...prev, items: prev.items.filter((item) => item.id !== id) };
    });
  };

  return (
    <div className="space-y-5">
      {/* 1. Global Tax, Currency & Theme Bar */}
      <section className="bg-white rounded-2xl border border-blue-100 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <Globe className="w-4 h-4"/>
          </div>
          <h2 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wide">
            Global Region, Tax & Brand Theme
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Country / Tax Mode</label>
            <select
              value={invoice.taxRegimeId}
              onChange={(e) => handleRegimeChange(e.target.value)}
              className={inputClass}
            >
              {TAX_REGIMES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Currency</label>
            <select
              value={invoice.currencyCode}
              onChange={(e) => updateField('currencyCode', e.target.value)}
              className={inputClass}
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.symbol} — {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Document Heading</label>
            <select
              value={invoice.documentTitle}
              onChange={(e) => updateField('documentTitle', e.target.value)}
              className={inputClass}
            >
              {DOC_TITLES.map((title) => (
                <option key={title} value={title}>
                  {title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Invoice Accent Color</label>
            <div className="flex items-center gap-2.5 pt-1">
              {ACCENT_COLORS.map((c) => {
                const active = invoice.accentColor === c.value;
                return (
                  <button
                    key={c.value}
                    type="button"
                    title={c.name}
                    onClick={() => updateField('accentColor', c.value)}
                    className={`w-7 h-7 rounded-full cursor-pointer transition ${
                      active ? 'ring-2 ring-offset-2 ring-blue-500 scale-110' : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.value }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Logo & Invoice Metadata */}
      <section className="bg-white rounded-2xl border border-blue-100 shadow-sm p-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {/* Logo Upload */}
          <div className="md:col-span-4">
            <label className={labelClass}>Company Logo</label>
            {invoice.logoUrl ? (
              <div className="relative border border-blue-100 bg-blue-50/40 rounded-xl p-3 flex items-center justify-center h-28">
                <img
                  src={invoice.logoUrl}
                  alt="Company Logo"
                  className="max-h-20 max-w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => updateField('logoUrl', '')}
                  className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white text-slate-500 hover:text-red-600 shadow border border-slate-200 flex items-center justify-center cursor-pointer"
                  title="Remove logo"
                >
                  <X className="w-3.5 h-3.5"/>
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center h-28 border-2 border-dashed border-blue-200 hover:border-blue-400 bg-blue-50/40 hover:bg-blue-50 rounded-xl cursor-pointer transition px-3 text-center">
                <Upload className="w-5 h-5 text-blue-600 mb-1.5"/>
                <span className="text-xs font-semibold text-blue-700">Upload Logo</span>
                <span className="text-[11px] text-slate-400 mt-0.5">PNG, JPG (max 1.5MB)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload('logoUrl', e)}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Invoice Numbers & Dates */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className={labelClass}>Invoice Number</label>
              <input
                type="text"
                value={invoice.invoiceNumber}
                onChange={(e) => updateField('invoiceNumber', e.target.value)}
                placeholder="INV-2026-001"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>PO / Reference # (Optional)</label>
              <input
                type="text"
                value={invoice.poNumber}
                onChange={(e) => updateField('poNumber', e.target.value)}
                placeholder="PO-9081"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Issue Date</label>
              <input
                type="date"
                value={invoice.issueDate}
                onChange={(e) => updateField('issueDate', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Due Date</label>
              <input
                type="date"
                value={invoice.dueDate}
                onChange={(e) => updateField('dueDate', e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sender & Client Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* From (Business) */}
        <section className="bg-white rounded-2xl border border-blue-100 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <Building2 className="w-4 h-4"/>
            </div>
            <h2 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wide">
              From (Your Business)
            </h2>
          </div>

          <div className="space-y-3">
            <div>
              <label className={labelClass}>Business / Freelancer Name</label>
              <input
                type="text"
                value={invoice.sender.name}
                onChange={(e) => updateNested('sender', 'name', e.target.value)}
                placeholder="Your Company Name"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>{regime.taxIdLabel} (Optional)</label>
              <input
                type="text"
                value={invoice.sender.taxId}
                onChange={(e) => updateNested('sender', 'taxId', e.target.value)}
                placeholder={`Enter ${regime.taxIdLabel}`}
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Email</label>
                <input
                  type="email"
                  value={invoice.sender.email}
                  onChange={(e) => updateNested('sender', 'email', e.target.value)}
                  placeholder="billing@company.com"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Phone</label>
                <input
                  type="text"
                  value={invoice.sender.phone}
                  onChange={(e) => updateNested('sender', 'phone', e.target.value)}
                  placeholder="+91 98765 43210"
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Address</label>
              <textarea
                rows={2}
                value={invoice.sender.address}
                onChange={(e) => updateNested('sender', 'address', e.target.value)}
                placeholder="Street, City, State, Postal Code, Country"
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* Bill To (Client) */}
        <section className="bg-white rounded-2xl border border-blue-100 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
              <User className="w-4 h-4"/>
            </div>
            <h2 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wide">
              Bill To (Client)
            </h2>
          </div>

          <div className="space-y-3">
            <div>
              <label className={labelClass}>Client / Company Name</label>
              <input
                type="text"
                value={invoice.client.name}
                onChange={(e) => updateNested('client', 'name', e.target.value)}
                placeholder="Client Name"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Client {regime.taxIdLabel} (Optional)</label>
              <input
                type="text"
                value={invoice.client.taxId}
                onChange={(e) => updateNested('client', 'taxId', e.target.value)}
                placeholder={`Client ${regime.taxIdLabel}`}
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Client Email</label>
                <input
                  type="email"
                  value={invoice.client.email}
                  onChange={(e) => updateNested('client', 'email', e.target.value)}
                  placeholder="client@company.com"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Client Phone</label>
                <input
                  type="text"
                  value={invoice.client.phone}
                  onChange={(e) => updateNested('client', 'phone', e.target.value)}
                  placeholder="+1 555 234 5678"
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Billing Address</label>
              <textarea
                rows={2}
                value={invoice.client.address}
                onChange={(e) => updateNested('client', 'address', e.target.value)}
                placeholder="Client Address"
                className={inputClass}
              />
            </div>
          </div>
        </section>
      </div>

      {/* 4. Line Items Builder */}
      <section className="bg-white rounded-2xl border border-blue-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wide">
            Line Items & Services
          </h2>
          <span className="text-xs font-medium text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
            {invoice.items.length} {invoice.items.length === 1 ? 'Item' : 'Items'}
          </span>
        </div>

        <div className="space-y-3">
          {invoice.items.map((item, idx) => {
            const computed = calc.items[idx];
            return (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80 hover:border-blue-200 transition space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <label className="text-[11px] font-semibold text-slate-500 mb-1 block">
                      Item #{idx + 1} Description
                    </label>
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                      placeholder="e.g., Website Design, Consulting Hours, Product Name"
                      className={inputClass}
                    />
                  </div>
                  <div className="flex items-center gap-1 pt-5">
                    <button
                      type="button"
                      onClick={() => duplicateItem(item)}
                      title="Duplicate item"
                      className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition cursor-pointer"
                    >
                      <Copy className="w-4 h-4"/>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      disabled={invoice.items.length <= 1}
                      title="Delete item"
                      className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4"/>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-12 gap-2.5 items-end">
                  {regime.showItemCode && (
                    <div className="col-span-2 sm:col-span-3">
                      <label className="text-[11px] font-semibold text-slate-500 mb-1 block">
                        {regime.itemCodeLabel}
                      </label>
                      <input
                        type="text"
                        value={item.code}
                        onChange={(e) => handleItemChange(item.id, 'code', e.target.value)}
                        placeholder="998314"
                        className={inputClass}
                      />
                    </div>
                  )}

                  <div className={regime.showItemCode ? 'col-span-1 sm:col-span-2' : 'col-span-1 sm:col-span-2'}>
                    <label className="text-[11px] font-semibold text-slate-500 mb-1 block">
                      Qty
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="any"
                      value={item.qty}
                      onChange={(e) => handleItemChange(item.id, 'qty', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div className={regime.showItemCode ? 'col-span-1 sm:col-span-3' : 'col-span-1 sm:col-span-4'}>
                    <label className="text-[11px] font-semibold text-slate-500 mb-1 block">
                      Unit Rate
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="any"
                      value={item.rate}
                      onChange={(e) => handleItemChange(item.id, 'rate', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  {!isNoTax && (
                    <div className="col-span-1 sm:col-span-2">
                      <label className="text-[11px] font-semibold text-slate-500 mb-1 block">
                        {regime.splitTax ? 'GST %' : `${regime.tax1Label} %`}
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        step="any"
                        value={item.taxRate}
                        onChange={(e) => handleItemChange(item.id, 'taxRate', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  )}

                  <div className="col-span-2 sm:col-span-2 text-right pb-1.5">
                    <span className="text-[11px] text-slate-400 block">Amount</span>
                    <span className="text-sm font-bold text-slate-900">
                      {formatMoney(computed?.lineTotal || 0, invoice.currencyCode)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={addItem}
          className="mt-4 w-full py-2.5 rounded-xl border-2 border-dashed border-blue-200 hover:border-blue-400 bg-blue-50/40 hover:bg-blue-50 text-blue-700 font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <Plus className="w-4 h-4"/>
          Add New Line Item
        </button>
      </section>

      {/* 5. Discount, Shipping & Round-off */}
      <section className="bg-white rounded-2xl border border-blue-100 shadow-sm p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <Percent className="w-4 h-4"/>
          </div>
          <h2 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wide">
            Discounts, Shipping & Totals
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <div>
            <label className={labelClass}>Discount</label>
            <div className="flex">
              <input
                type="number"
                min="0"
                step="any"
                value={invoice.discountValue}
                onChange={(e) => updateField('discountValue', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-l-lg text-slate-800 focus:outline-none focus:border-blue-500"
              />
              <select
                value={invoice.discountType}
                onChange={(e) => updateField('discountType', e.target.value)}
                className="px-2.5 py-2 text-sm bg-blue-50 border border-l-0 border-slate-200 rounded-r-lg font-semibold text-blue-700 focus:outline-none"
              >
                <option value="percent">%</option>
                <option value="fixed">Flat</option>
              </select>
            </div>
          </div>

          <div>
            <label className={labelClass}>Shipping / Extra Fee</label>
            <input
              type="number"
              min="0"
              step="any"
              value={invoice.shippingCharge}
              onChange={(e) => updateField('shippingCharge', e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="flex items-center justify-between bg-blue-50/50 border border-blue-100 rounded-lg px-3.5 py-2.5">
            <span className="text-xs font-semibold text-slate-700">Auto Round-Off</span>
            <input
              type="checkbox"
              checked={invoice.roundOff}
              onChange={(e) => updateField('roundOff', e.target.checked)}
              className="w-4 h-4 accent-blue-600 cursor-pointer"
            />
          </div>
        </div>
      </section>

      {/* 6. Payment Details, Signature & Notes */}
      <section className="bg-white rounded-2xl border border-blue-100 shadow-sm p-5 space-y-5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <CreditCard className="w-4 h-4"/>
          </div>
          <h2 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wide">
            Bank / Payment Details & Signature
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className={labelClass}>Bank Name</label>
            <input
              type="text"
              value={invoice.paymentDetails.bankName}
              onChange={(e) => updateNested('paymentDetails', 'bankName', e.target.value)}
              placeholder="HDFC Bank / Chase / Wise"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Account Holder Name</label>
            <input
              type="text"
              value={invoice.paymentDetails.accountName}
              onChange={(e) => updateNested('paymentDetails', 'accountName', e.target.value)}
              placeholder="Account Name"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Account Number / IBAN</label>
            <input
              type="text"
              value={invoice.paymentDetails.accountNumber}
              onChange={(e) => updateNested('paymentDetails', 'accountNumber', e.target.value)}
              placeholder="Account No. or IBAN"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>IFSC / SWIFT / Routing Code</label>
            <input
              type="text"
              value={invoice.paymentDetails.routingCode}
              onChange={(e) => updateNested('paymentDetails', 'routingCode', e.target.value)}
              placeholder="HDFC0001234 / SWIFT"
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>UPI ID (India) or Payment Link (PayPal / Stripe)</label>
            <input
              type="text"
              value={invoice.paymentDetails.upiOrPayLink}
              onChange={(e) => updateNested('paymentDetails', 'upiOrPayLink', e.target.value)}
              placeholder="yourname@okhdfcbank or https://paypal.me/yourname"
              className={inputClass}
            />
          </div>
        </div>

        {/* Digital Signature */}
        <div className="pt-2 border-t border-slate-100">
          <label className={labelClass}>Authorized Signature (Optional)</label>
          {invoice.signatureUrl ? (
            <div className="relative inline-flex items-center justify-center border border-blue-100 bg-blue-50/30 rounded-xl p-3 h-20 min-w-[200px]">
              <img
                src={invoice.signatureUrl}
                alt="Signature"
                className="max-h-14 object-contain"
              />
              <button
                type="button"
                onClick={() => updateField('signatureUrl', '')}
                className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white text-slate-500 hover:text-red-600 shadow border border-slate-200 flex items-center justify-center cursor-pointer"
              >
                <X className="w-3.5 h-3.5"/>
              </button>
            </div>
          ) : (
            <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-blue-300 bg-blue-50/40 hover:bg-blue-50 text-xs font-semibold text-blue-700 cursor-pointer transition">
              <FileSignature className="w-4 h-4"/>
              Upload Signature Image (PNG transparent best)
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload('signatureUrl', e)}
                className="hidden"
              />
            </label>
          )}
        </div>

        {/* Notes & Terms */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
          <div>
            <label className={labelClass}>Notes to Client</label>
            <textarea
              rows={2}
              value={invoice.notes}
              onChange={(e) => updateField('notes', e.target.value)}
              placeholder="Thank you for your business!"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Terms & Conditions</label>
            <textarea
              rows={2}
              value={invoice.terms}
              onChange={(e) => updateField('terms', e.target.value)}
              placeholder="Payment terms..."
              className={inputClass}
            />
          </div>
        </div>
      </section>
    </div>
  );
}