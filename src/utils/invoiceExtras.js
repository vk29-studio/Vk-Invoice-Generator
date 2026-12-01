import { ToWords } from 'to-words';

const CURRENCY_WORD_MAP = {
  INR: { name: 'Rupee', plural: 'Rupees', symbol: '₹', sub: 'Paisa', subPlural: 'Paise' },
  USD: { name: 'Dollar', plural: 'Dollars', symbol: '$', sub: 'Cent', subPlural: 'Cents' },
  EUR: { name: 'Euro', plural: 'Euros', symbol: '€', sub: 'Cent', subPlural: 'Cents' },
  GBP: { name: 'Pound', plural: 'Pounds', symbol: '£', sub: 'Penny', subPlural: 'Pence' },
  AED: { name: 'Dirham', plural: 'Dirhams', symbol: 'AED', sub: 'Fils', subPlural: 'Fils' },
  AUD: { name: 'Australian Dollar', plural: 'Australian Dollars', symbol: 'A$', sub: 'Cent', subPlural: 'Cents' },
  CAD: { name: 'Canadian Dollar', plural: 'Canadian Dollars', symbol: 'C$', sub: 'Cent', subPlural: 'Cents' },
  SGD: { name: 'Singapore Dollar', plural: 'Singapore Dollars', symbol: 'S$', sub: 'Cent', subPlural: 'Cents' },
};

// Converts amount to Indian (Lakhs/Crores) for INR, and International (Millions) for others
export function amountToWords(amount, currencyCode = 'INR') {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) return '';

  const cfg = CURRENCY_WORD_MAP[currencyCode] || CURRENCY_WORD_MAP.USD;
  const localeCode = currencyCode === 'INR' ? 'en-IN' : 'en-US';

  try {
    const converter = new ToWords({
      localeCode,
      converterOptions: {
        currency: true,
        ignoreDecimal: false,
        ignoreZeroCurrency: false,
        doNotAddOnly: false,
        currencyOptions: {
          name: cfg.name,
          plural: cfg.plural,
          symbol: cfg.symbol,
          fractionalUnit: {
            name: cfg.sub,
            plural: cfg.subPlural,
            symbol: '',
          },
        },
      },
    });
    return converter.convert(Number(num.toFixed(2)));
  } catch {
    return '';
  }
}

// Builds a scannable UPI QR link (India) or direct PayPal/Stripe URL (Global)
export function getPaymentQrValue(invoice, grandTotal) {
  const raw = (invoice.paymentDetails?.upiOrPayLink || '').trim();
  if (!raw) return '';

  // If it's a web payment link (PayPal, Stripe, Razorpay.me, etc.)
  if (/^https?:\/\//i.test(raw)) {
    return raw;
  }

  // If it's a UPI ID (contains @, no spaces)
  if (invoice.currencyCode === 'INR' && raw.includes('@') && !raw.includes(' ')) {
    const params = new URLSearchParams();
    params.set('pa', raw);
    params.set('pn', (invoice.sender?.name || 'Business').slice(0, 40));
    if (Number(grandTotal) > 0) {
      params.set('am', Number(grandTotal).toFixed(2));
    }
    params.set('cu', 'INR');
    if (invoice.invoiceNumber) {
      params.set('tn', `Invoice ${invoice.invoiceNumber}`);
    }
    return `upi://pay?${params.toString()}`;
  }

  return '';
}