import { useState } from 'react';
import {
  X,
  Crown,
  CheckCircle2,
  ExternalLink,
  KeyRound,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

// Edit your own Price, Payment Link & Access Codes here anytime
export const PRO_CONFIG = {
  priceINR: '₹199',
  priceUSD: '$5',
  planLabel: 'One-Time Lifetime Pass',
  // Paste your Razorpay Payment Page / Cosmofeed / Instamojo URL below
  paymentUrl: 'https://rzp.io/l/your-payment-link',
  // Give any one of these codes in your payment success email/message
  validCodes: ['VKINVOICE-PRO-2026', 'VKPRO199'],
};

export default function ProModal({
  isOpen,
  onClose,
  onUnlockSuccess,
  onSwitchToFree,
  templateName,
}) {
  const [codeInput, setCodeInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleVerifyCode = (e) => {
    e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase();
    if (!cleaned) {
      setErrorMsg('Please enter your Pro Access Code.');
      return;
    }

    const isValid = PRO_CONFIG.validCodes.some(
      (valid) => valid.toUpperCase() === cleaned
    );

    if (isValid) {
      setErrorMsg('');
      setCodeInput('');
      onUnlockSuccess();
    } else {
      setErrorMsg('Invalid access code. Please check your payment receipt email.');
    }
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#222834]/60 backdrop-blur-[2px]"
      />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl border border-[#D5E0EC] shadow-2xl overflow-hidden">
        {/* Matte Charcoal Header */}
        <div className="bg-[#222834] text-white px-6 py-5 relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-200 transition cursor-pointer"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#3D638A] text-white text-[10px] font-bold uppercase tracking-wider mb-3">
            <Crown className="w-3 h-3" />
            VK INVOICE Pro
          </div>

          <h2 className="font-display font-extrabold text-xl leading-snug">
            Unlock {templateName || 'Executive Pro Templates'}
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            Export unlimited watermark-free PDFs across all premium global layouts.
          </p>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Pricing Highlight */}
          <div className="bg-[#F4F7FA] border border-[#DCE5F0] rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#222834] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#3D638A]" />
                {PRO_CONFIG.planLabel}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                No monthly subscription · Instant unlock
              </p>
            </div>
            <div className="text-right">
              <span className="font-display font-extrabold text-2xl text-[#3D638A]">
                {PRO_CONFIG.priceINR}
              </span>
              <span className="block text-[10px] font-semibold text-slate-400">
                or {PRO_CONFIG.priceUSD} Global
              </span>
            </div>
          </div>

          {/* Perks List */}
          <ul className="space-y-2 text-xs text-slate-600">
            {[
              'Unlock Modern Minimal (Swiss) & Executive Split templates',
              'Unlimited crisp A4 PDF downloads with zero branding',
              'Global GST / VAT / Sales Tax + Scannable UPI QR support',
            ].map((perk) => (
              <li key={perk} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>

          {/* Primary Payment CTA */}
          <a
            href={PRO_CONFIG.paymentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 rounded-full bg-[#3D638A] hover:bg-[#2F5073] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition"
          >
            <span>Pay {PRO_CONFIG.priceINR} via UPI / Card</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          {/* Access Code Unlock Form */}
          <form
            onSubmit={handleVerifyCode}
            className="pt-4 border-t border-[#E3EBF3] space-y-2.5"
          >
            <label className="flex items-center gap-1.5 text-xs font-bold text-[#222834]">
              <KeyRound className="w-3.5 h-3.5 text-[#3D638A]" />
              Already paid? Enter your Pro Access Code
            </label>

            <div className="flex gap-2">
              <input
                type="text"
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="e.g. VKINVOICE-PRO-2026"
                className="flex-1 px-3 py-2 text-xs uppercase bg-[#F4F7FA] border border-[#D5E0EC] rounded-xl text-[#1E242B] placeholder:text-slate-400 focus:outline-none focus:border-[#3D638A] focus:bg-white"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#222834] hover:bg-[#3D638A] text-white text-xs font-bold transition cursor-pointer shrink-0"
              >
                Unlock
              </button>
            </div>

            {errorMsg && (
              <p className="text-[11px] font-medium text-red-600">{errorMsg}</p>
            )}
          </form>

          {/* Free Fallback Option */}
          <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
              Secure UPI & Card checkout
            </span>
            <button
              type="button"
              onClick={onSwitchToFree}
              className="font-semibold text-[#3D638A] hover:underline cursor-pointer"
            >
              Use Free Template instead
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}