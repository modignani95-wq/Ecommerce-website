import React from 'react';
import {AlertCircle, CheckCircle2, Clock, ShieldCheck, X} from 'lucide-react';
import {STORE_NAME} from '../data/seed';
import {formatINR} from '../utils/format';

interface DummyUpiModalProps {
  open: boolean;
  amount: number;
  onClose: () => void;
  onSimulateSuccess: (txnId: string) => void;
  onSimulatePending: (txnId: string) => void;
  onSimulateFailure: () => void;
}

// Deterministic decorative matrix styled like a UPI QR code (pure SVG, zero external assets).
const QR_SIZE = 19;
function isFinder(r: number, c: number): boolean {
  const inBox = (br: number, bc: number) =>
    r >= br && r < br + 5 && c >= bc && c < bc + 5;
  return inBox(0, 0) || inBox(0, QR_SIZE - 5) || inBox(QR_SIZE - 5, 0);
}
function finderCell(r: number, c: number): boolean {
  const lr = r >= QR_SIZE - 5 ? r - (QR_SIZE - 5) : r;
  const lc = c >= QR_SIZE - 5 ? c - (QR_SIZE - 5) : c;
  if (lr === 0 || lr === 4 || lc === 0 || lc === 4) return true;
  return lr === 2 && lc === 2;
}

export const DummyUpiModal: React.FC<DummyUpiModalProps> = ({
  open,
  amount,
  onClose,
  onSimulateSuccess,
  onSimulatePending,
  onSimulateFailure,
}) => {
  if (!open) return null;

  const makeTxn = () => `DUMMY_TXN_${Date.now().toString().slice(-6)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:p-4">
      <div
        className="absolute inset-0 bg-[#1A2332]/50 backdrop-blur-[2px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="ROYL Test Payment Gateway"
        className="relative w-full sm:max-w-[430px] rounded-t-3xl sm:rounded-3xl bg-white border border-[#E2E8F0] shadow-2xl overflow-hidden animate-fade-slide-up pb-safe"
      >
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <span className="w-10 h-1 rounded-full bg-[#CBD5E1]" />
        </div>

        <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-[#1A2332]">ROYL Test Payment</h3>
              <span className="text-[10px] font-bold uppercase tracking-wide bg-[#FEF5E3] text-amber-800 px-2 py-0.5 rounded-full">
                Test Mode
              </span>
            </div>
            <p className="text-xs text-[#64748B] mt-0.5">
              Simulated UPI / QR · No real money charged
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[#64748B] hover:text-[#1A2332] inline-flex items-center justify-center"
            aria-label="Close payment modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 flex flex-col items-center">
          <div className="p-3.5 rounded-2xl bg-[#F8F9FA] border border-[#E2E8F0]">
            <svg viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`} className="w-40 h-40 rounded-xl bg-white p-1" aria-label="Simulated UPI QR code">
              <rect width={QR_SIZE} height={QR_SIZE} fill="#FFFFFF" />
              {Array.from({length: QR_SIZE}).map((_, r) =>
                Array.from({length: QR_SIZE}).map((__, c) => {
                  const filled = isFinder(r, c)
                    ? finderCell(r, c)
                    : (r * 13 + c * 7 + r * c) % 3 === 0 || (r + c * 5) % 7 === 1;
                  if (!filled) return null;
                  return (
                    <rect
                      key={`${r}-${c}`}
                      x={c + 0.08}
                      y={r + 0.08}
                      width={0.84}
                      height={0.84}
                      rx={0.14}
                      fill={isFinder(r, c) ? '#0A4D92' : '#1A2332'}
                    />
                  );
                })
              )}
            </svg>
          </div>

          <p className="mt-3 text-xs font-medium text-[#64748B]">
            Merchant: <strong className="text-[#1A2332]">{STORE_NAME}</strong> · PhonePe / GPay / Paytm
          </p>
          <p className="mt-1 text-3xl font-bold text-[#1A2332] tabular-nums tracking-tight">
            {formatINR(amount)}
          </p>

          <div className="w-full mt-5 space-y-2.5">
            <button
              type="button"
              onClick={() => onSimulateSuccess(makeTxn())}
              className="w-full h-11 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <CheckCircle2 className="w-4 h-4" />
              Simulate Payment Success (PAID)
            </button>

            <button
              type="button"
              onClick={() => onSimulatePending(makeTxn())}
              className="w-full h-11 rounded-full bg-[#F9B233] hover:bg-[#E5A022] text-[#1A2332] text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Clock className="w-4 h-4" />
              Simulate Payment Pending
            </button>

            <button
              type="button"
              onClick={onSimulateFailure}
              className="w-full h-11 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <AlertCircle className="w-4 h-4" />
              Simulate Payment Failed
            </button>
          </div>

          <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-[#64748B]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0D7377]" />
            Phase 2 connects Razorpay / PhonePe signed webhooks.
          </p>
        </div>
      </div>
    </div>
  );
};
