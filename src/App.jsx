import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Eye,
  Edit3,
  Printer,
  Maximize2,
  Minimize2,
  LayoutTemplate,
  Crown,
  Lock,
  Share2,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { TEMPLATES, createInitialInvoice } from './data/presets';
import { calculateInvoice } from './utils/calculations';
import {
  loadDraft,
  saveDraft,
  loadHistory,
  saveInvoiceToHistory,
  deleteFromHistory,
  toggleInvoiceStatus,
  getNextInvoiceNumber,
  createFreshInvoiceKeepingProfile,
  buildShareSummary,
} from './utils/storage';
import Navbar from './components/Navbar';
import InvoiceForm from './components/InvoiceForm';
import CorporateBlueTemplate from './components/CorporateBlueTemplate';
import ModernMinimalTemplate from './components/ModernMinimalTemplate';
import ExecutiveSplitTemplate from './components/ExecutiveSplitTemplate';
import HistoryDrawer from './components/HistoryDrawer';
import ProModal from './components/ProModal';
import FooterAndPolicies from './components/FooterAndPolicies';

const PRO_UNLOCK_KEY = 'swiftbill_pro_unlocked_v1';

function loadProStatus() {
  try {
    return localStorage.getItem(PRO_UNLOCK_KEY) === 'true';
  } catch {
    return false;
  }
}

export default function App() {
  const [invoice, setInvoice] = useState(() => loadDraft() || createInitialInvoice());
  const [history, setHistory] = useState(() => loadHistory());
  const [historyOpen, setHistoryOpen] = useState(false);
  const [isProUnlocked, setIsProUnlocked] = useState(() => loadProStatus());
  const [proModalOpen, setProModalOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState('edit'); // 'edit' | 'preview'
  const [fullPreview, setFullPreview] = useState(false);
  const [autoSaved, setAutoSaved] = useState(true);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  const calc = useMemo(() => calculateInvoice(invoice), [invoice]);

  const activeTemplate =
    TEMPLATES.find((t) => t.id === invoice.templateId) || TEMPLATES[0];

  const isCurrentTemplateLocked = activeTemplate.isPro && !isProUnlocked;

  const showToast = (message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast('');
    }, 3000);
  };

  // Auto-save current draft silently to browser localStorage
  useEffect(() => {
    setAutoSaved(false);
    const timer = setTimeout(() => {
      const res = saveDraft(invoice);
      if (res.ok) setAutoSaved(true);
    }, 400);
    return () => clearTimeout(timer);
  }, [invoice]);

  const handleSaveInvoice = () => {
    const res = saveInvoiceToHistory(invoice, calc.grandTotal);
    setHistory(res.history);
    if (res.ok) {
      showToast(`Saved ${invoice.invoiceNumber || 'Invoice'} to History`);
    } else {
      showToast(res.reason || 'Could not save invoice');
    }
  };

  const handleNewInvoice = () => {
    const fresh = createFreshInvoiceKeepingProfile(invoice, calc.regime.defaultRate);
    setInvoice(fresh);
    showToast(`Created ${fresh.invoiceNumber} (Your business profile kept)`);
  };

  const handleReset = () => {
    if (window.confirm('Reset editor back to sample invoice data?')) {
      setInvoice(createInitialInvoice());
      showToast('Reset to sample invoice');
    }
  };

  const handleTemplateChange = (templateId) => {
    setInvoice((prev) => ({ ...prev, templateId }));
  };

  const handleUnlockSuccess = () => {
    try {
      localStorage.setItem(PRO_UNLOCK_KEY, 'true');
    } catch {
      // Ignore storage errors in private mode
    }
    setIsProUnlocked(true);
    setProModalOpen(false);
    showToast('SwiftBill Pro Unlocked! All executive templates are ready.');
  };

  const handleSwitchToFree = () => {
    setInvoice((prev) => ({ ...prev, templateId: 'corporate-blue' }));
    setProModalOpen(false);
    showToast('Switched to Free Corporate Blue template');
  };

  const copySummaryText = async (targetInvoice, targetCalc) => {
    const text = buildShareSummary(targetInvoice, targetCalc);
    try {
      await navigator.clipboard.writeText(text);
      showToast('Invoice summary copied! Ready to paste in WhatsApp / Email');
    } catch {
      window.prompt('Copy invoice summary:', text);
    }
  };

  const handleWhatsAppShare = () => {
    const text = buildShareSummary(invoice, calc);
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleLoadFromHistory = (item) => {
    setInvoice(item.data);
    setHistoryOpen(false);
    showToast(`Opened ${item.invoiceNumber}`);
  };

  const handleDuplicateFromHistory = (item) => {
    const today = new Date().toISOString().split('T')[0];
    const due = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split('T')[0];
    const nextNumber = getNextInvoiceNumber(item.data.invoiceNumber);

    setInvoice({
      ...item.data,
      id: `inv_${Date.now()}`,
      invoiceNumber: nextNumber,
      issueDate: today,
      dueDate: due,
    });
    setHistoryOpen(false);
    showToast(`Duplicated as ${nextNumber}`);
  };

  const handleDeleteFromHistory = (id) => {
    if (!window.confirm('Delete this saved invoice from history?')) return;
    setHistory(deleteFromHistory(id));
    showToast('Invoice deleted from history');
  };

  const handleToggleHistoryStatus = (id) => {
    setHistory(toggleInvoiceStatus(id));
  };

  const handleShareFromHistory = (item) => {
    const itemCalc = calculateInvoice(item.data);
    copySummaryText(item.data, itemCalc);
  };

  const handlePrint = () => {
    // Gate PDF download if a Pro template is active and not yet unlocked
    if (isCurrentTemplateLocked) {
      setProModalOpen(true);
      return;
    }

    const prevTitle = document.title;
    const cleanInvNo = (invoice.invoiceNumber || 'Invoice').replace(
      /[^a-zA-Z0-9-_]/g,
      ''
    );
    const cleanClient = (invoice.client.name || '')
      .trim()
      .replace(/[^a-zA-Z0-9-_]+/g, '_');
    document.title = cleanClient ? `${cleanInvNo}_${cleanClient}` : cleanInvNo;

    window.print();

    setTimeout(() => {
      document.title = prevTitle;
    }, 500);
  };

  const renderTemplate = () => {
    switch (invoice.templateId) {
      case 'modern-minimal':
        return <ModernMinimalTemplate invoice={invoice} calc={calc} />;
      case 'executive-stripe':
        return <ExecutiveSplitTemplate invoice={invoice} calc={calc} />;
      case 'corporate-blue':
      default:
        return <CorporateBlueTemplate invoice={invoice} calc={calc} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#EDF2F7] print:bg-white">
      <Navbar
        autoSaved={autoSaved}
        currencyCode={invoice.currencyCode}
        historyCount={history.length}
        onNewInvoice={handleNewInvoice}
        onOpenHistory={() => setHistoryOpen(true)}
        onPrint={handlePrint}
        onReset={handleReset}
        onSave={handleSaveInvoice}
        regimeShortLabel={calc.regime.shortLabel}
      />

      {/* Mobile / Tablet Switcher Bar */}
      <div className="no-print xl:hidden sticky top-24 z-20 bg-[#EDF2F7]/95 backdrop-blur-sm border-b border-[#D5E0EC] px-4 py-2.5">
        <div className="max-w-md mx-auto grid grid-cols-2 bg-white p-1 rounded-full border border-[#D5E0EC] shadow-xs">
          <button
            type="button"
            onClick={() => setMobileTab('edit')}
            className={`flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
              mobileTab === 'edit'
                ? 'bg-[#222834] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#222834]'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit Details
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('preview')}
            className={`flex items-center justify-center gap-1.5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
              mobileTab === 'preview'
                ? 'bg-[#3D638A] text-white shadow-xs'
                : 'text-slate-600 hover:text-[#222834]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Live A4 Preview
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 print:max-w-none print:p-0 print:m-0">
        <div
          className={`grid grid-cols-1 ${
            fullPreview ? 'xl:grid-cols-1' : 'xl:grid-cols-12'
          } gap-6 items-start print:block`}
        >
          {/* Left Column: Invoice Editor */}
          {!fullPreview && (
            <div
              className={`no-print xl:col-span-6 ${
                mobileTab === 'edit' ? 'block' : 'hidden xl:block'
              }`}
            >
              <InvoiceForm
                calc={calc}
                invoice={invoice}
                setInvoice={setInvoice}
              />
            </div>
          )}

          {/* Right Column: Template Switcher + Live A4 Preview */}
          <section
            className={`${
              fullPreview
                ? 'max-w-[840px] mx-auto w-full'
                : 'xl:col-span-6 xl:sticky xl:top-28'
            } ${
              mobileTab === 'preview' ? 'block' : 'hidden xl:block'
            } print:block print:static print:w-full print:max-w-none print:m-0`}
          >
            {/* Template Switcher & Quick Share Toolbar */}
            <div className="no-print mb-3 bg-white border border-[#D5E0EC] rounded-2xl p-3 shadow-xs space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2">
                  <LayoutTemplate className="w-4 h-4 text-[#3D638A]" />
                  <span className="text-xs font-bold text-[#222834] uppercase tracking-wider">
                    Template
                  </span>
                  {isProUnlocked ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                      <Crown className="w-3 h-3" />
                      Pro Active
                    </span>
                  ) : (
                    <span className="hidden sm:inline text-[11px] text-slate-400">
                      · {activeTemplate.name}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => copySummaryText(invoice, calc)}
                    title="Copy invoice payment summary"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold text-[#222834] bg-[#EDF2F7] hover:bg-[#E0E8F1] border border-[#D5E0EC] transition cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5 text-[#3D638A]" />
                    <span className="hidden sm:inline">Copy</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppShare}
                    title="Send invoice summary on WhatsApp"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFullPreview((prev) => !prev)}
                    className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold text-[#222834] bg-[#EDF2F7] hover:bg-[#E0E8F1] border border-[#D5E0EC] transition cursor-pointer"
                  >
                    {fullPreview ? (
                      <>
                        <Minimize2 className="w-3.5 h-3.5" />
                        Split
                      </>
                    ) : (
                      <>
                        <Maximize2 className="w-3.5 h-3.5" />
                        Zoom
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-white bg-[#3D638A] hover:bg-[#2F5073] transition cursor-pointer"
                  >
                    {isCurrentTemplateLocked ? (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        Unlock PDF
                      </>
                    ) : (
                      <>
                        <Printer className="w-3.5 h-3.5" />
                        PDF
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* 3 Template Selector Pills */}
              <div className="grid grid-cols-3 gap-2">
                {TEMPLATES.map((tpl) => {
                  const isActive = invoice.templateId === tpl.id;
                  const showLock = tpl.isPro && !isProUnlocked;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => handleTemplateChange(tpl.id)}
                      className={`text-left px-3 py-2 rounded-xl border transition cursor-pointer ${
                        isActive
                          ? 'bg-[#222834] text-white border-[#222834] shadow-sm'
                          : 'bg-[#F4F7FA] text-[#1E242B] border-[#DCE5F0] hover:border-[#3D638A] hover:bg-[#EDF2F7]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold truncate">
                          {tpl.name}
                        </span>
                        <span
                          className={`inline-flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase ${
                            tpl.isPro
                              ? isProUnlocked
                                ? isActive
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : 'bg-emerald-100 text-emerald-700'
                                : isActive
                                  ? 'bg-[#3D638A] text-white'
                                  : 'bg-[#222834] text-white'
                              : isActive
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {showLock ? (
                            <Lock className="w-2.5 h-2.5" />
                          ) : tpl.isPro ? (
                            <Crown className="w-2.5 h-2.5" />
                          ) : null}
                          {tpl.badge}
                        </span>
                      </div>
                      <p
                        className={`text-[10px] mt-0.5 truncate ${
                          isActive ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {tpl.id === 'corporate-blue'
                          ? 'Nordic Classic'
                          : tpl.id === 'modern-minimal'
                            ? 'Swiss Clean'
                            : 'Charcoal Sidebar'}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Subtle Pro Preview Upgrade Strip */}
              {isCurrentTemplateLocked && (
                <div className="bg-[#222834] text-white rounded-xl px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="text-slate-200 flex items-center gap-1.5">
                    <Crown className="w-3.5 h-3.5 text-[#93B4D6] shrink-0" />
                    Previewing <strong className="text-white">{activeTemplate.name}</strong> — Unlock Lifetime Pro to export PDF.
                  </span>
                  <button
                    type="button"
                    onClick={() => setProModalOpen(true)}
                    className="px-3 py-1 rounded-full bg-[#3D638A] hover:bg-[#4E749C] text-white font-bold text-[10.5px] transition cursor-pointer shrink-0"
                  >
                    Unlock Pro
                  </button>
                </div>
              )}
            </div>

            {/* Active A4 Sheet Render */}
            {renderTemplate()}
          </section>
        </div>
      </main>
<FooterAndPolicies onOpenPro={() => setProModalOpen(true)} />
      {/* Slide-over Saved Invoices Drawer */}
      <HistoryDrawer
        activeId={invoice.id}
        history={history}
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        onDelete={handleDeleteFromHistory}
        onDuplicate={handleDuplicateFromHistory}
        onLoad={handleLoadFromHistory}
        onShare={handleShareFromHistory}
        onToggleStatus={handleToggleHistoryStatus}
      />

      {/* Freemium Pro Unlock Modal */}
      <ProModal
        isOpen={proModalOpen}
        onClose={() => setProModalOpen(false)}
        onSwitchToFree={handleSwitchToFree}
        onUnlockSuccess={handleUnlockSuccess}
        templateName={activeTemplate.name}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="no-print fixed bottom-5 right-5 z-50 bg-[#222834] text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg border border-white/10 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}