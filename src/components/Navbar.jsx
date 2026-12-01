import {
  FileText,
  RotateCcw,
  Printer,
  Globe,
  Save,
  FilePlus2,
  History,
  CheckCircle2,
} from 'lucide-react';

export default function Navbar({
  onNewInvoice,
  onSave,
  onOpenHistory,
  onReset,
  onPrint,
  historyCount,
  autoSaved,
  currencyCode,
  regimeShortLabel,
}) {
  return (
    <header className="no-print sticky top-0 z-30 shadow-[0_2px_12px_rgba(34,40,52,0.06)]">
      {/* Top Matte Charcoal Utility Strip */}
      <div className="bg-[#222834] text-slate-300 text-[11px]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-8 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 truncate">
            <Globe className="w-3.5 h-3.5 text-[#7CA0C4] shrink-0" />
            <span className="truncate">Global Invoice & GST Studio</span>
            {autoSaved && (
              <span className="hidden md:inline-flex items-center gap-1 text-[10px] text-emerald-300 ml-2">
                <CheckCircle2 className="w-3 h-3" />
                Draft auto-saved
              </span>
            )}
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#3D638A] text-white font-semibold tracking-wide text-[10px] shrink-0">
            {regimeShortLabel} · {currencyCode}
          </span>
        </div>
      </div>

      {/* Main Pure White Navigation Bar */}
      <div className="bg-white border-b border-[#DCE5F0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-full bg-[#222834] text-white flex items-center justify-center shadow-sm">
              <FileText className="w-4 h-4 text-[#93B4D6]" />
            </div>
            <div>
              <span className="font-display font-extrabold text-xl tracking-tight text-[#1E242B]">
                VK Invoice<span className="text-[#3D638A]">.</span>
              </span>
              <p className="text-[11px] text-slate-500 hidden lg:block -mt-0.5">
                Clean Executive Billing
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onNewInvoice}
              title="New Invoice (keeps your company logo & bank info)"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-[#222834] bg-[#EDF2F7] hover:bg-[#E0E8F1] border border-[#D5E0EC] transition cursor-pointer"
            >
              <FilePlus2 className="w-3.5 h-3.5 text-[#3D638A]" />
              <span className="hidden md:inline">New</span>
            </button>

            <button
              type="button"
              onClick={onSave}
              title="Save invoice to browser history"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-[#222834] bg-[#EDF2F7] hover:bg-[#E0E8F1] border border-[#D5E0EC] transition cursor-pointer"
            >
              <Save className="w-3.5 h-3.5 text-[#3D638A]" />
              <span className="hidden sm:inline">Save</span>
            </button>

            <button
              type="button"
              onClick={onOpenHistory}
              title="Open saved invoices history"
              className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-[#222834] bg-[#EDF2F7] hover:bg-[#E0E8F1] border border-[#D5E0EC] transition cursor-pointer"
            >
              <History className="w-3.5 h-3.5 text-[#3D638A]" />
              <span className="hidden sm:inline">History</span>
              {historyCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#222834] text-white text-[10px] font-bold">
                  {historyCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onReset}
              title="Reset sample data"
              className="inline-flex items-center justify-center p-2 rounded-full text-slate-500 hover:text-[#222834] hover:bg-[#EDF2F7] transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onPrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#3D638A] hover:bg-[#2F5073] active:scale-[0.99] shadow-sm transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden xs:inline sm:inline">Download PDF</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}