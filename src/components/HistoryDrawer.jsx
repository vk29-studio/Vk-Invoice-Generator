import { useMemo, useState } from 'react';
import {
  X,
  Search,
  History,
  CheckCircle2,
  Clock,
  Copy,
  Trash2,
  Share2,
  FileText,
  ArrowUpRight,
} from 'lucide-react';
import { formatMoney } from '../data/presets';

export default function HistoryDrawer({
  isOpen,
  onClose,
  history,
  activeId,
  onLoad,
  onDuplicate,
  onDelete,
  onToggleStatus,
  onShare,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'paid' | 'unpaid'

  const counts = useMemo(() => {
    const paid = history.filter((item) => item.status === 'paid').length;
    return {
      all: history.length,
      paid,
      unpaid: history.length - paid,
    };
  }, [history]);

  const filteredHistory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return history.filter((item) => {
      const matchesStatus =
        statusFilter === 'all' || item.status === statusFilter;
      const matchesQuery =
        !q ||
        (item.invoiceNumber || '').toLowerCase().includes(q) ||
        (item.clientName || '').toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [history, searchQuery, statusFilter]);

  if (!isOpen) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end">
      {/* Dark Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#222834]/50 backdrop-blur-[2px] transition-opacity"
      />

      {/* Slide-over Panel */}
      <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl border-l border-[#D5E0EC] flex flex-col">
        {/* Matte Charcoal Header */}
        <div className="bg-[#222834] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#3D638A] flex items-center justify-center">
              <History className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="font-display font-bold text-base leading-tight">
                Saved Invoices
              </h2>
              <p className="text-[11px] text-slate-300">
                Stored locally in your browser · {counts.all} total
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-200 transition cursor-pointer"
            title="Close history"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="p-4 bg-[#F4F7FA] border-b border-[#DCE5F0] space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by invoice # or client name..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#D5E0EC] rounded-xl text-[#1E242B] placeholder:text-slate-400 focus:outline-none focus:border-[#3D638A] focus:ring-2 focus:ring-[#3D638A]/15"
            />
          </div>

          {/* Filter Pills */}
          <div className="grid grid-cols-3 gap-1.5 bg-white p-1 rounded-xl border border-[#DCE5F0]">
            {[
              { id: 'all', label: `All (${counts.all})` },
              { id: 'unpaid', label: `Unpaid (${counts.unpaid})` },
              { id: 'paid', label: `Paid (${counts.paid})` },
            ].map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`py-1.5 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#222834] text-white'
                      : 'text-slate-600 hover:bg-[#EDF2F7]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Saved Invoice List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#EDF2F7]/50">
          {filteredHistory.length === 0 ? (
            <div className="text-center py-14 px-4">
              <div className="w-12 h-12 rounded-2xl bg-[#E3EBF3] text-[#3D638A] flex items-center justify-center mx-auto mb-3">
                <FileText className="w-6 h-6" />
              </div>
              <p className="font-display font-bold text-sm text-[#222834]">
                {history.length === 0
                  ? 'No saved invoices yet'
                  : 'No matching invoices found'}
              </p>
              <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                {history.length === 0
                  ? 'Click "Save" in the top bar anytime to store invoices here for quick reuse and tracking.'
                  : 'Try clearing the search box or switching the Paid / Unpaid filter.'}
              </p>
            </div>
          ) : (
            filteredHistory.map((item) => {
              const isCurrent = item.id === activeId;
              const isPaid = item.status === 'paid';

              return (
                <div
                  key={item.id}
                  className={`bg-white rounded-2xl border p-3.5 shadow-xs transition ${
                    isCurrent
                      ? 'border-[#3D638A] ring-2 ring-[#3D638A]/15'
                      : 'border-[#DCE5F0] hover:border-[#A5BCD4]'
                  }`}
                >
                  {/* Top Row: Invoice # + Status Pill */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-display font-bold text-sm text-[#222834] truncate">
                          {item.invoiceNumber}
                        </span>
                        {isCurrent && (
                          <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full bg-[#EDF2F7] text-[#3D638A] border border-[#CBD8E6]">
                            Editing
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 truncate mt-0.5">
                        {item.clientName}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleStatus(item.id)}
                      title="Click to toggle Paid / Unpaid"
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide transition cursor-pointer shrink-0 ${
                        isPaid
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                          : 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                      }`}
                    >
                      {isPaid ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <Clock className="w-3 h-3" />
                      )}
                      {isPaid ? 'Paid' : 'Unpaid'}
                    </button>
                  </div>

                  {/* Middle Row: Dates + Total */}
                  <div className="mt-3 pt-2.5 border-t border-[#EDF2F7] flex items-center justify-between text-xs">
                    <div className="text-[11px] text-slate-400">
                      <span>Issued: {item.issueDate || '-'}</span>
                      {item.dueDate && (
                        <span className="ml-2">· Due: {item.dueDate}</span>
                      )}
                    </div>
                    <span className="font-display font-extrabold text-sm text-[#3D638A]">
                      {formatMoney(item.grandTotal, item.currencyCode)}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-3 flex items-center justify-between gap-1.5">
                    <button
                      type="button"
                      onClick={() => onLoad(item)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-xl text-xs font-semibold bg-[#222834] hover:bg-[#3D638A] text-white transition cursor-pointer"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      Open
                    </button>

                    <button
                      type="button"
                      onClick={() => onDuplicate(item)}
                      title="Duplicate as new invoice"
                      className="inline-flex items-center gap-1 py-1.5 px-2.5 rounded-xl text-xs font-medium text-[#222834] bg-[#EDF2F7] hover:bg-[#DCE5F0] transition cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Copy</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onShare(item)}
                      title="Copy WhatsApp / Email summary"
                      className="inline-flex items-center gap-1 py-1.5 px-2.5 rounded-xl text-xs font-medium text-[#3D638A] bg-[#F2F5F9] hover:bg-[#E3EBF3] border border-[#D5E0EC] transition cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(item.id)}
                      title="Delete invoice"
                      className="p-1.5 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
}