import { useEffect, useState } from 'react';
import { X, ShieldCheck, Mail, Crown, FileText } from 'lucide-react';
import { PRO_CONFIG } from './ProModal';

// Update your real support email & business info here before KYC submission
const BUSINESS_INFO = {
  brandName: 'VK Invoice Generator',
  legalName: 'Vasanthakumar K',
  supportEmail: 'vkstudmate29@gmail.com',
  location: 'Chennai, India',
  responseTime: '24–48 business hours',
};
const POLICY_TABS = [
  { id: 'about', label: 'About' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms of Service' },
  { id: 'refund', label: 'Refund Policy' },
  { id: 'contact', label: 'Contact Us' },
];

export default function FooterAndPolicies({ onOpenPro }) {
  const [activePolicy, setActivePolicy] = useState(null);

  // Support direct hash links like https://yourapp.pages.dev/#refund for Payment Gateway KYC
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (POLICY_TABS.some((tab) => tab.id === hash)) {
        setActivePolicy(hash);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openPolicy = (id) => {
    setActivePolicy(id);
    window.history.replaceState(null, '', `#${id}`);
  };

  const closePolicy = () => {
    setActivePolicy(null);
    window.history.replaceState(null, '', window.location.pathname);
  };

  const renderPolicyBody = () => {
    switch (activePolicy) {
      case 'about':
        return (
          <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
            <p>
              <strong className="text-[#222834]">{BUSINESS_INFO.brandName}</strong> is a
              browser-first global invoicing and GST/VAT billing web application built for
              freelancers, agencies, and small businesses.
            </p>
            <p>
              Create tax-compliant invoices supporting Indian GST (CGST/SGST/IGST), UK/EU VAT,
              UAE VAT, US Sales Tax, multi-currency formatting, amount-in-words, and scannable
              payment QR codes without mandatory account creation.
            </p>
          </div>
        );

      case 'pricing':
        return (
          <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#F4F7FA] border border-[#DCE5F0]">
                <p className="font-bold text-[#222834] text-sm">Free Starter</p>
                <p className="font-display font-extrabold text-xl text-[#222834] mt-1">₹0</p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Corporate Blue A4 template, unlimited PDF exports, GST/VAT engine, auto-save,
                  and WhatsApp summary sharing.
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#222834] text-white">
                <p className="font-bold text-sm flex items-center gap-1.5">
                  <Crown className="w-3.5 h-3.5 text-[#93B4D6]" />
                  Pro Lifetime Pass
                </p>
                <p className="font-display font-extrabold text-xl text-[#93B4D6] mt-1">
                  {PRO_CONFIG.priceINR} / {PRO_CONFIG.priceUSD}
                </p>
                <p className="text-[11px] text-slate-300 mt-1">
                  One-time payment. Unlocks Modern Minimal & Executive Split templates with
                  unlimited PDF exports.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                closePolicy();
                onOpenPro();
              }}
              className="w-full py-2.5 rounded-full bg-[#3D638A] hover:bg-[#2F5073] text-white font-semibold text-xs transition cursor-pointer"
            >
              Upgrade to Pro ({PRO_CONFIG.priceINR})
            </button>
          </div>
        );

      case 'privacy':
        return (
          <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
            <p>
              <strong className="text-[#222834]">Local-First Privacy:</strong> All invoice data,
              client details, logos, signatures, and saved history are stored strictly inside
              your own browser&apos;s LocalStorage. We do not upload or store your invoices on
              external servers.
            </p>
            <p>
              <strong className="text-[#222834]">Payments:</strong> Pro upgrades are processed
              securely through third-party payment gateways (such as Razorpay / Instamojo). We do
              not store your card, UPI PIN, or banking credentials.
            </p>
            <p>
              <strong className="text-[#222834]">Data Deletion:</strong> Clearing your browser
              site data or clicking Reset permanently removes your locally stored drafts and
              history.
            </p>
          </div>
        );

      case 'terms':
        return (
          <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
            <p>
              By using <strong className="text-[#222834]">{BUSINESS_INFO.brandName}</strong>, you
              agree that you are solely responsible for verifying tax rates, GSTIN/VAT numbers,
              and invoice calculations before issuing documents to clients or filing tax returns.
            </p>
            <p>
              <strong className="text-[#222834]">Digital License:</strong> The Pro Pass grants a
              personal or single-business license to unlock premium templates within this web
              application. Redistributing or reselling access codes is prohibited.
            </p>
            <p>
              The service is provided &quot;as is&quot; without warranties regarding uninterrupted
              uptime or legal tax compliance advice.
            </p>
          </div>
        );

      case 'refund':
        return (
          <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
            <p>
              <strong className="text-[#222834]">Digital Delivery:</strong> VK Invoice Pro is a
              digital software unlock delivered immediately upon payment confirmation via an
              access code. There is no physical shipping.
            </p>
            <p>
              <strong className="text-[#222834]">Cancellations &amp; Refunds:</strong> Since this
              is a one-time digital license with live free preview prior to purchase, completed
              purchases are generally non-refundable once the Pro access code is issued.
            </p>
            <p>
              <strong className="text-[#222834]">Exceptions:</strong> In case of duplicate
              payment, technical failure, or non-receipt of your access code, contact{' '}
              <a
                href={`mailto:${BUSINESS_INFO.supportEmail}`}
                className="text-[#3D638A] font-semibold underline"
              >
                {BUSINESS_INFO.supportEmail}
              </a>{' '}
              within 7 days with your payment receipt. Verified refund requests are processed
              back to the original payment method within 5–7 business days.
            </p>
          </div>
        );

      case 'contact':
        return (
          <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
            <p>
              Need help with Pro activation, lost access code, billing receipts, or feature
              requests? Reach out directly:
            </p>
            <div className="p-4 rounded-xl bg-[#F4F7FA] border border-[#DCE5F0] space-y-2">
              <p>
                <span className="text-slate-400">Operator:</span>{' '}
                <strong className="text-[#222834]">{BUSINESS_INFO.legalName}</strong>
              </p>
              <p className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#3D638A]" />
                <a
                  href={`mailto:${BUSINESS_INFO.supportEmail}`}
                  className="font-semibold text-[#3D638A] hover:underline"
                >
                  {BUSINESS_INFO.supportEmail}
                </a>
              </p>
              <p>
                <span className="text-slate-400">Location:</span>{' '}
                <span className="font-medium text-[#222834]">{BUSINESS_INFO.location}</span>
              </p>
              <p>
                <span className="text-slate-400">Support Hours:</span> Mon – Sat, response within{' '}
                {BUSINESS_INFO.responseTime}.
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const activeTitle =
    POLICY_TABS.find((t) => t.id === activePolicy)?.label || '';

  return (
    <>
      {/* Clean Corporate Footer (Hidden in PDF Print) */}
      <footer className="no-print mt-10 bg-[#222834] text-slate-300 border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-[#3D638A] text-white flex items-center justify-center">
              <FileText className="w-3.5 h-3.5" />
            </div>
            <div className="text-xs">
              <span className="font-display font-bold text-white">
                {BUSINESS_INFO.brandName}
              </span>
              <span className="text-slate-400 ml-2">
                © {new Date().getFullYear()} · Local-first private invoicing
              </span>
            </div>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px]">
            {POLICY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => openPolicy(tab.id)}
                className="text-slate-300 hover:text-white transition cursor-pointer"
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </footer>

      {/* Policy Modal */}
      {activePolicy && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={closePolicy}
            className="fixed inset-0 bg-[#222834]/60 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl border border-[#D5E0EC] shadow-2xl overflow-hidden">
            <div className="bg-[#222834] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#93B4D6]" />
                <h3 className="font-display font-bold text-base">{activeTitle}</h3>
              </div>
              <button
                type="button"
                onClick={closePolicy}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-200 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 max-h-[75vh] overflow-y-auto">
              {renderPolicyBody()}
            </div>
          </div>
        </div>
      )}
    </>
  );
}