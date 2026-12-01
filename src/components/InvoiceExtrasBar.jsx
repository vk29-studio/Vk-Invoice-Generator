import { QRCodeSVG } from 'qrcode.react';
import { amountToWords, getPaymentQrValue } from '../utils/invoiceExtras';

export default function InvoiceExtrasBar({
  invoice,
  calc,
  variant = 'card',
  compact = false,
}) {
  const accent = invoice.accentColor || '#3D638A';
  const words = amountToWords(calc.grandTotal, invoice.currencyCode);
  const qrValue = getPaymentQrValue(invoice, calc.grandTotal);
  const isUpi = qrValue.startsWith('upi://');

  if (!words && !qrValue) return null;

  const wrapperClass =
    variant === 'minimal'
      ? 'border-y border-[#E3EBF3] py-3.5 flex items-center justify-between gap-4'
      : `bg-[#F4F7FA] border border-[#DCE5F0] rounded-xl ${
          compact ? 'p-3' : 'p-3.5'
        } flex items-center justify-between gap-4`;

  return (
    <div className={wrapperClass}>
      {/* Left: Amount in Words */}
      <div className="flex-1 min-w-0">
        {words && (
          <>
            <p
              className="text-[9.5px] font-bold uppercase tracking-widest mb-0.5"
              style={{ color: accent }}
            >
              Amount in Words
            </p>
            <p
              className={`${
                compact ? 'text-[10.5px]' : 'text-[11.5px]'
              } font-semibold text-[#222834] leading-snug`}
            >
              {words}
            </p>
          </>
        )}
      </div>

      {/* Right: Auto UPI / Payment Link QR Code */}
      {qrValue && (
        <div className="shrink-0 flex items-center gap-2.5 bg-white border border-[#D5E0EC] rounded-xl p-2 shadow-2xs">
          <QRCodeSVG
            value={qrValue}
            size={compact ? 54 : 64}
            level="M"
            bgColor="#FFFFFF"
            fgColor="#222834"
          />
          <div className="pr-1 max-w-[92px]">
            <p
              className="text-[9px] font-bold uppercase tracking-wider leading-tight"
              style={{ color: accent }}
            >
              {isUpi ? 'Scan & Pay' : 'Pay Online'}
            </p>
            <p className="text-[9px] text-slate-500 leading-tight mt-0.5">
              {isUpi ? 'GPay · PhonePe · Paytm UPI' : 'Scan QR to open pay link'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}