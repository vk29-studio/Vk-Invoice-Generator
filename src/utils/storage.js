import { formatMoney } from '../data/presets';

const DRAFT_KEY = 'swiftbill_current_draft_v1';
const HISTORY_KEY = 'swiftbill_saved_invoices_v1';

// Load auto-saved draft on page refresh
export function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

// Auto-save current draft silently
export function saveDraft(invoice) {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(invoice));
    return { ok: true };
  } catch {
    return { ok: false, reason: 'quota' };
  }
}

// Load all saved invoices
export function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// Save or update an invoice in history
export function saveInvoiceToHistory(invoice, grandTotal) {
  try {
    const list = loadHistory();
    const existingIndex = list.findIndex((entry) => entry.id === invoice.id);
    const existingStatus = existingIndex >= 0 ? list[existingIndex].status : 'unpaid';

    const record = {
      id: invoice.id,
      invoiceNumber: invoice.invoiceNumber || 'INV-001',
      clientName: invoice.client?.name || 'Walk-in Client',
      issueDate: invoice.issueDate || '',
      dueDate: invoice.dueDate || '',
      currencyCode: invoice.currencyCode || 'INR',
      grandTotal: Number(grandTotal) || 0,
      status: existingStatus,
      updatedAt: new Date().toISOString(),
      data: invoice,
    };

    const nextList =
      existingIndex >= 0
        ? [record, ...list.filter((entry) => entry.id !== invoice.id)]
        : [record, ...list];

    localStorage.setItem(HISTORY_KEY, JSON.stringify(nextList));
    return { ok: true, history: nextList };
  } catch {
    return {
      ok: false,
      history: loadHistory(),
      reason: 'Storage full. Try removing large logos or deleting old invoices.',
    };
  }
}

// Delete an invoice from history
export function deleteFromHistory(id) {
  try {
    const nextList = loadHistory().filter((entry) => entry.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(nextList));
    return nextList;
  } catch {
    return loadHistory();
  }
}

// Toggle Paid / Unpaid status
export function toggleInvoiceStatus(id) {
  try {
    const nextList = loadHistory().map((entry) =>
      entry.id === id
        ? { ...entry, status: entry.status === 'paid' ? 'unpaid' : 'paid' }
        : entry
    );
    localStorage.setItem(HISTORY_KEY, JSON.stringify(nextList));
    return nextList;
  } catch {
    return loadHistory();
  }
}

// Auto-increment invoice number (e.g., INV-2026-001 -> INV-2026-002)
export function getNextInvoiceNumber(currentNumber = 'INV-2026-001') {
  const match = String(currentNumber).match(/^(.*?)(\d+)$/);
  if (!match) return `${currentNumber}-2`;
  const prefix = match[1];
  const digits = match[2];
  const nextNum = String(Number(digits) + 1).padStart(digits.length, '0');
  return `${prefix}${nextNum}`;
}

// Create a brand new invoice while keeping your business profile, logo, bank & tax settings
export function createFreshInvoiceKeepingProfile(currentInvoice, defaultTaxRate = 18) {
  const today = new Date().toISOString().split('T')[0];
  const due = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  return {
    ...currentInvoice,
    id: `inv_${Date.now()}`,
    invoiceNumber: getNextInvoiceNumber(currentInvoice.invoiceNumber),
    issueDate: today,
    dueDate: due,
    poNumber: '',
    client: {
      name: '',
      taxId: '',
      email: '',
      phone: '',
      address: '',
    },
    items: [
      {
        id: `item_${Date.now()}`,
        description: '',
        code: '',
        qty: 1,
        rate: 0,
        taxRate: defaultTaxRate,
      },
    ],
    discountValue: 0,
    shippingCharge: 0,
  };
}

// Generate crisp WhatsApp / Email payment summary text
export function buildShareSummary(invoice, calc) {
  const curr = invoice.currencyCode;
  const totalFormatted = formatMoney(calc.grandTotal, curr);
  const lines = [
    `*${invoice.documentTitle || 'INVOICE'} #${invoice.invoiceNumber || '001'}*`,
    `From: ${invoice.sender?.name || 'Business'}`,
    invoice.client?.name ? `To: ${invoice.client.name}` : null,
    `Amount Due: *${totalFormatted}*`,
    invoice.dueDate ? `Due Date: ${invoice.dueDate}` : null,
    invoice.paymentDetails?.upiOrPayLink
      ? `Pay via UPI / Link: ${invoice.paymentDetails.upiOrPayLink}`
      : null,
    '',
    'Please let us know once the payment is completed. Thank you!',
  ].filter((line) => line !== null);

  return lines.join('\n');
}