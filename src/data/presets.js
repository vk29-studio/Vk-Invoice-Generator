export const CURRENCIES = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee (INR)', locale: 'en-IN', numberSystem: 'indian' },
  { code: 'USD', symbol: '$', name: 'US Dollar (USD)', locale: 'en-US', numberSystem: 'international' },
  { code: 'EUR', symbol: '€', name: 'Euro (EUR)', locale: 'de-DE', numberSystem: 'international' },
  { code: 'GBP', symbol: '£', name: 'British Pound (GBP)', locale: 'en-GB', numberSystem: 'international' },
  { code: 'AED', symbol: 'AED ', name: 'UAE Dirham (AED)', locale: 'en-AE', numberSystem: 'international' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar (AUD)', locale: 'en-AU', numberSystem: 'international' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar (CAD)', locale: 'en-CA', numberSystem: 'international' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar (SGD)', locale: 'en-SG', numberSystem: 'international' },
];

export const TAX_REGIMES = [
  {
    id: 'IN_GST_INTRA',
    label: 'India GST (Intra-State: CGST + SGST)',
    shortLabel: 'India GST (Same State)',
    defaultCurrency: 'INR',
    taxIdLabel: 'GSTIN',
    itemCodeLabel: 'HSN/SAC',
    showItemCode: true,
    splitTax: true,
    tax1Label: 'CGST',
    tax2Label: 'SGST',
    defaultRate: 18,
  },
  {
    id: 'IN_GST_INTER',
    label: 'India GST (Inter-State: IGST)',
    shortLabel: 'India GST (Other State)',
    defaultCurrency: 'INR',
    taxIdLabel: 'GSTIN',
    itemCodeLabel: 'HSN/SAC',
    showItemCode: true,
    splitTax: false,
    tax1Label: 'IGST',
    defaultRate: 18,
  },
  {
    id: 'GLOBAL_VAT',
    label: 'UK / EU / Global VAT',
    shortLabel: 'VAT (UK / EU)',
    defaultCurrency: 'GBP',
    taxIdLabel: 'VAT No.',
    itemCodeLabel: 'SKU',
    showItemCode: false,
    splitTax: false,
    tax1Label: 'VAT',
    defaultRate: 20,
  },
  {
    id: 'UAE_VAT',
    label: 'UAE / GCC VAT (5%)',
    shortLabel: 'UAE VAT',
    defaultCurrency: 'AED',
    taxIdLabel: 'TRN',
    itemCodeLabel: 'Code',
    showItemCode: false,
    splitTax: false,
    tax1Label: 'VAT',
    defaultRate: 5,
  },
  {
    id: 'US_TAX',
    label: 'USA / Canada Sales Tax',
    shortLabel: 'Sales Tax (US/CA)',
    defaultCurrency: 'USD',
    taxIdLabel: 'EIN / Tax ID',
    itemCodeLabel: 'SKU',
    showItemCode: false,
    splitTax: false,
    tax1Label: 'Sales Tax',
    defaultRate: 8.25,
  },
  {
    id: 'NO_TAX',
    label: 'No Tax / Freelance / Export',
    shortLabel: 'No Tax (Simple)',
    defaultCurrency: 'USD',
    taxIdLabel: 'Tax / Reg ID',
    itemCodeLabel: 'Code',
    showItemCode: false,
    splitTax: false,
    tax1Label: 'Tax',
    defaultRate: 0,
  },
];

export const TEMPLATES = [
  {
    id: 'corporate-blue',
    name: 'Corporate Blue',
    badge: 'FREE',
    isPro: false,
    description: 'Clean light-blue header & crisp borders for agencies and GST billing.',
  },
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    badge: 'PRO',
    isPro: true,
    description: 'Airy Swiss-style global layout preferred by consultants & SaaS.',
  },
  {
    id: 'executive-stripe',
    name: 'Executive Split',
    badge: 'PRO',
    isPro: true,
    description: 'Bold left accent band with structured summary cards.',
  },
];

export const createInitialInvoice = () => {
  const today = new Date().toISOString().split('T')[0];
  const due = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  return {
    id: `inv_${Date.now()}`,
    documentTitle: 'TAX INVOICE',
    invoiceNumber: 'INV-2026-001',
    issueDate: today,
    dueDate: due,
    poNumber: '',
    taxRegimeId: 'IN_GST_INTRA',
    currencyCode: 'INR',
    templateId: 'corporate-blue',
    accentColor: '#3D638A',

    logoUrl: '',
    signatureUrl: '',

    sender: {
      name: 'Apex Digital Solutions',
      taxId: '33AABCA1234F1Z5',
      email: 'billing@apexdigital.in',
      phone: '+91 98765 43210',
      address: '42 Mount Road, Guindy\nChennai, Tamil Nadu 600032, India',
    },

    client: {
      name: 'BrightWave Technologies Pvt Ltd',
      taxId: '33BBBCD5678G1Z2',
      email: 'accounts@brightwave.co',
      phone: '+91 91234 56789',
      address: '18 Anna Salai, Teynampet\nChennai, Tamil Nadu 600018, India',
    },

    items: [
      {
        id: 'item_1',
        description: 'Web Application UI/UX Design & Frontend Development',
        code: '998314',
        qty: 1,
        rate: 25000,
        taxRate: 18,
      },
      {
        id: 'item_2',
        description: 'Monthly Cloud Maintenance & SEO Optimization',
        code: '998315',
        qty: 2,
        rate: 4500,
        taxRate: 18,
      },
    ],

    discountType: 'percent', // 'percent' | 'fixed'
    discountValue: 0,
    shippingCharge: 0,
    roundOff: true,

    paymentDetails: {
      bankName: 'HDFC Bank',
      accountName: 'Apex Digital Solutions',
      accountNumber: '50200012345678',
      routingCode: 'HDFC0001234', // IFSC / SWIFT / IBAN
      upiOrPayLink: 'apexdigital@okhdfcbank',
    },

    notes: 'Thank you for your business! Please quote the invoice number during bank transfer.',
    terms: 'Payment is due within 14 days of the invoice date. Late payments may attract 1.5% monthly interest.',
  };
};

export const formatMoney = (amount, currencyCode = 'INR') => {
  const curr = CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];
  const safeVal = Number.isFinite(Number(amount)) ? Number(amount) : 0;
  try {
    return new Intl.NumberFormat(curr.locale, {
      style: 'currency',
      currency: curr.code,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(safeVal);
  } catch {
    return `${curr.symbol}${safeVal.toFixed(2)}`;
  }
};