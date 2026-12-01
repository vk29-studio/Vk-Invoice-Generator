import { TAX_REGIMES } from '../data/presets';

export function calculateInvoice(invoice) {
  const regime =
    TAX_REGIMES.find((r) => r.id === invoice.taxRegimeId) || TAX_REGIMES[0];
  const isNoTax = regime.id === 'NO_TAX';

  const items = (invoice.items || []).map((item) => {
    const qty = Math.max(0, Number(item.qty) || 0);
    const rate = Math.max(0, Number(item.rate) || 0);
    const taxRate = isNoTax ? 0 : Math.max(0, Number(item.taxRate) || 0);
    const lineSubtotal = qty * rate;
    return {
      ...item,
      qty,
      rate,
      taxRate,
      lineSubtotal,
    };
  });

  const subtotal = items.reduce((sum, item) => sum + item.lineSubtotal, 0);

  // Discount calculation
  const rawDiscount = Math.max(0, Number(invoice.discountValue) || 0);
  let discountAmount = 0;
  if (invoice.discountType === 'percent') {
    const clampedPct = Math.min(100, rawDiscount);
    discountAmount = (subtotal * clampedPct) / 100;
  } else {
    discountAmount = Math.min(subtotal, rawDiscount);
  }

  const taxableTotal = Math.max(0, subtotal - discountAmount);
  const discountRatio = subtotal > 0 ? taxableTotal / subtotal : 1;

  // Tax calculation (applied proportionally after discount, matching Tally/GST rules)
  const itemsWithTax = items.map((item) => {
    const discountedBase = item.lineSubtotal * discountRatio;
    const taxAmount = isNoTax ? 0 : (discountedBase * item.taxRate) / 100;
    const lineTotal = discountedBase + taxAmount;
    return {
      ...item,
      discountedBase,
      taxAmount,
      lineTotal,
    };
  });

  const totalTax = itemsWithTax.reduce((sum, item) => sum + item.taxAmount, 0);
  const tax1Amount = regime.splitTax ? totalTax / 2 : totalTax;
  const tax2Amount = regime.splitTax ? totalTax / 2 : 0;

  const shippingCharge = Math.max(0, Number(invoice.shippingCharge) || 0);
  const rawGrandTotal = taxableTotal + totalTax + shippingCharge;

  const grandTotal = invoice.roundOff ? Math.round(rawGrandTotal) : rawGrandTotal;
  const roundOffAmount = invoice.roundOff ? grandTotal - rawGrandTotal : 0;

  return {
    regime,
    isNoTax,
    items: itemsWithTax,
    subtotal,
    discountAmount,
    taxableTotal,
    totalTax,
    tax1Amount,
    tax2Amount,
    shippingCharge,
    rawGrandTotal,
    roundOffAmount,
    grandTotal,
  };
}