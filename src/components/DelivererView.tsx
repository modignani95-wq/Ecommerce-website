import React, {useMemo, useState} from 'react';
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  ClipboardCopy,
  MapPin,
  Navigation,
  PackageCheck,
  QrCode,
  Truck,
} from 'lucide-react';
import {DELIVERER_NAME, STORE_NAME} from '../data/seed';
import {useStore} from '../context/StoreContext';
import {buildGoogleMapsDirectionsUrl, copyTextSafe, formatINR, formatRelative} from '../utils/format';
import {DeliveryMap} from './DeliveryMap';
import {OrderStatusBadge} from './StatusLabel';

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
function seedFromOrderId(id: string): number {
  let hash = 7;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) % 997;
  }
  return hash;
}

const DeliveryUpiQr: React.FC<{orderId: string; amount: number}> = ({orderId, amount}) => {
  const seed = seedFromOrderId(orderId);
  return (
    <div className="flex flex-col items-center rounded-xl bg-white border border-amber-200 p-4">
      <div className="p-2.5 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0]">
        <svg
          viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`}
          className="w-40 h-40 rounded-lg bg-white p-1"
          aria-label={`Payment QR code for order ${orderId}`}
        >
          <rect width={QR_SIZE} height={QR_SIZE} fill="#FFFFFF" />
          {Array.from({length: QR_SIZE}).map((_, r) =>
            Array.from({length: QR_SIZE}).map((__, c) => {
              const filled = isFinder(r, c)
                ? finderCell(r, c)
                : ((r * 13 + c * 7 + seed) % 3 === 0) ||
                  ((r + c * 5 + seed) % 7 === 1);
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
      <p className="mt-2.5 text-xs font-semibold text-[#1A2332]">
        {STORE_NAME} · Order #{orderId}
      </p>
      <p className="text-[11px] text-[#64748B]">Scan with PhonePe, GPay, or Paytm</p>
      <p className="mt-1 text-xl font-bold text-[#0A4D92] tabular-nums font-heading">
        {formatINR(amount)}
      </p>
      <span className="mt-1.5 text-[10px] font-bold uppercase tracking-wide bg-[#FEF5E3] text-amber-800 px-2.5 py-0.5 rounded-full">
        Test Mode QR
      </span>
    </div>
  );
};

export const DelivererView: React.FC<{quotaExceeded: boolean}> = ({quotaExceeded}) => {
  const {
    orders,
    delivererOnline,
    setDelivererOnline,
    startDelivery,
    collectCodCash,
    markDelivered,
    pushToast,
  } = useStore();

  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [codMode, setCodMode] = useState<'CASH' | 'QR'>('CASH');

  // Deliverer ONLY sees PACKED and OUT_FOR_DELIVERY jobs
  const activeJobs = useMemo(
    () => orders.filter((o) => o.status === 'PACKED' || o.status === 'OUT_FOR_DELIVERY'),
    [orders]
  );

  const selectedOrder = useMemo(
    () => activeJobs.find((o) => o.id === selectedOrderId) || null,
    [activeJobs, selectedOrderId]
  );

  const copyPhone = async (phone: string) => {
    const ok = await copyTextSafe(phone);
    pushToast(ok ? 'Customer phone copied' : 'Copy failed', phone, ok ? 'success' : 'warning');
  };

  return (
    <div className="max-w-[430px] mx-auto bg-[#F8F9FA] min-h-[calc(100vh-64px)] md:shadow-[0_0_40px_rgba(26,35,50,0.08)] md:border-x md:border-[#E2E8F0] pb-16">
      {/* Partner Toolbar */}
      <div className="bg-white border-b border-[#E2E8F0] px-4 py-3.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-base font-bold text-[#1A2332] font-heading truncate">
            ROYL Delivery Partner
          </h1>
          <p className="text-xs text-[#64748B] tabular-nums truncate">
            {DELIVERER_NAME} · {activeJobs.length} active packed{' '}
            {activeJobs.length === 1 ? 'job' : 'jobs'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setDelivererOnline(!delivererOnline)}
          className={`royl-btn-press inline-flex items-center gap-2 rounded-full px-3.5 h-9 text-xs font-semibold border whitespace-nowrap shrink-0 ${
            delivererOnline
              ? 'bg-green-50 text-[#15803D] border-green-200'
              : 'bg-[#F8F9FA] text-[#475569] border-[#E2E8F0]'
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
              delivererOnline ? 'bg-[#15803D]' : 'bg-[#64748B]'
            }`}
          />
          {delivererOnline ? 'Online' : 'Offline'}
        </button>
      </div>

      <div className="px-4 py-4">
        {/* Active Delivery Tasks List */}
        {!selectedOrder && (
          <div className="space-y-4">
            {!delivererOnline && (
              <div className="rounded-2xl bg-[#FEF5E3] border border-amber-200 px-4 py-3 text-xs font-semibold text-amber-800">
                You are currently Offline. Toggle Online above to accept packed deliveries.
              </div>
            )}

            {activeJobs.length === 0 ? (
              <div className="royl-card rounded-2xl py-14 px-6 text-center">
                <div className="w-14 h-14 rounded-2xl bg-[#EBF3FA] flex items-center justify-center mx-auto mb-3">
                  <PackageCheck className="w-6 h-6 text-[#0A4D92]" />
                </div>
                <h2 className="text-base font-bold text-[#1A2332] font-heading">
                  No packed orders waiting
                </h2>
                <p className="text-xs text-[#64748B] mt-1 max-w-xs mx-auto">
                  Only orders marked <strong>Packing Done</strong> by the store appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {activeJobs.map((order) => {
                  const bagCount = order.items.reduce((s, i) => s + i.qty, 0);
                  const isCod = order.payment_method === 'COD';
                  const cashPending = isCod && order.payment_status !== 'CASH_COLLECTED';

                  return (
                    <article
                      key={order.id}
                      className="royl-card royl-card-hover rounded-2xl p-4 flex flex-col gap-3.5"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#F1F5F9]">
                          <span className="text-base font-bold text-[#1A2332] tabular-nums font-heading">
                            #{order.id}
                          </span>
                          <OrderStatusBadge status={order.status} />
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-0.5">
                          <p className="text-sm font-bold text-[#1A2332]">
                            {order.customer_name}
                          </p>
                          <span className="rounded-md bg-[#EBF3FA] text-[#0A4D92] px-2 py-0.5 text-[11px] font-bold tabular-nums shrink-0">
                            {bagCount} {bagCount === 1 ? 'bag' : 'bags'}
                          </span>
                        </div>
                        <p className="text-xs text-[#475569] flex items-start gap-1.5 leading-relaxed">
                          <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#0A4D92]" />
                          <span>
                            <strong className="text-[#1A2332]">{order.landmark}</strong> — {order.delivery_address}
                          </span>
                        </p>
                        <p className="text-[11px] text-[#64748B] tabular-nums">
                          Updated {formatRelative(order.created_at)}
                        </p>

                        <div
                          className={`mt-2 rounded-xl px-3.5 py-2.5 text-xs font-extrabold tabular-nums border text-center ${
                            cashPending
                              ? 'bg-orange-50 text-[#C2410C] border-orange-200'
                              : isCod
                                ? 'bg-green-50 text-[#15803D] border-green-200'
                                : 'bg-[#E6F4F4] text-[#0D7377] border-teal-200'
                          }`}
                        >
                          {cashPending
                            ? `COLLECT CASH: ${formatINR(order.total_amount)}`
                            : isCod
                              ? `CASH COLLECTED: ${formatINR(order.total_amount)} (VERIFIED)`
                              : 'PREPAID — ₹0 TO COLLECT'}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setCodMode('CASH');
                          setSelectedOrderId(order.id);
                        }}
                        className="royl-btn-press w-full h-12 rounded-xl bg-[#0A4D92] hover:bg-[#07396D] text-white text-sm font-semibold"
                      >
                        Open Delivery &amp; Map
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Delivery Execution View */}
        {selectedOrder && (() => {
          const isCod = selectedOrder.payment_method === 'COD';
          const cashDone = !isCod || selectedOrder.payment_status === 'CASH_COLLECTED';
          const directionsUrl = buildGoogleMapsDirectionsUrl(
            selectedOrder.lat,
            selectedOrder.lng
          );

          return (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setSelectedOrderId(null)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A4D92] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Tasks ({activeJobs.length})
              </button>

              {/* Map Card */}
              <div className="royl-card rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-[#1A2332] tabular-nums font-heading">
                    Order #{selectedOrder.id} Route
                  </h2>
                  <OrderStatusBadge status={selectedOrder.status} />
                </div>
                <DeliveryMap
                  lat={selectedOrder.lat}
                  lng={selectedOrder.lng}
                  label={selectedOrder.customer_name}
                  address={selectedOrder.delivery_address}
                  quotaExceeded={quotaExceeded}
                  heightClassName="h-[240px]"
                />
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 rounded-xl bg-[#EBF3FA] hover:bg-blue-100 text-[#0A4D92] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  Open Turn-by-Turn in Google Maps
                </a>
              </div>

              {/* Customer Details Card */}
              <section className="royl-card rounded-2xl p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wide">
                      Customer Details
                    </p>
                    <h3 className="text-base font-bold text-[#1A2332] font-heading">
                      {selectedOrder.customer_name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyPhone(selectedOrder.customer_phone)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF3FA] hover:bg-blue-100 px-3 py-1.5 text-xs font-semibold text-[#0A4D92] tabular-nums shrink-0"
                  >
                    <ClipboardCopy className="w-3.5 h-3.5" />
                    {selectedOrder.customer_phone}
                  </button>
                </div>
                <p className="text-sm text-[#1A2332] leading-relaxed">
                  {selectedOrder.delivery_address}
                </p>
                <p className="text-xs text-[#64748B]">
                  Landmark: {selectedOrder.landmark}
                  {selectedOrder.alternate_phone
                    ? ` · Alt: ${selectedOrder.alternate_phone}`
                    : ''}
                </p>

                <div className="pt-2.5 border-t border-[#E2E8F0]">
                  <p className="text-[11px] font-bold text-[#64748B] uppercase tracking-wide mb-1.5">
                    Bags to Hand Over
                  </p>
                  <ul className="space-y-1 text-xs text-[#1A2332]">
                    {selectedOrder.items.map((item) => (
                      <li
                        key={`${item.product_id}-${item.name}`}
                        className="flex justify-between gap-2"
                      >
                        <span>
                          {item.qty} × {item.name} ({item.weight_label})
                        </span>
                        <span className="font-bold tabular-nums shrink-0">
                          {formatINR(item.qty * item.unit_price)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Execution Checklist */}
              <section className="royl-card rounded-2xl p-4 space-y-3">
                <p className="text-[11px] font-bold text-[#64748B] uppercase tracking-wide">
                  Execution Checklist
                </p>

                {selectedOrder.status === 'PACKED' && (
                  <button
                    type="button"
                    onClick={() => startDelivery(selectedOrder.id)}
                    className="royl-btn-press w-full h-12 rounded-xl bg-[#0A4D92] hover:bg-[#07396D] text-white text-sm font-semibold flex items-center justify-center gap-2"
                  >
                    <Truck className="w-4 h-4" />
                    Step 1: Start Delivery
                  </button>
                )}

                {selectedOrder.status === 'OUT_FOR_DELIVERY' && isCod && !cashDone && (
                  <div className="rounded-2xl bg-[#FEF5E3] border-2 border-[#F9B233] p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-[#1A2332] tabular-nums font-heading">
                          Collect {formatINR(selectedOrder.total_amount)} from Customer
                        </p>
                        <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">
                          Accept cash or show the payment QR code below to the customer.
                        </p>
                      </div>
                    </div>

                    {/* Cash vs UPI QR Toggle */}
                    <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-white border border-amber-200">
                      <button
                        type="button"
                        onClick={() => setCodMode('CASH')}
                        className={`h-9 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                          codMode === 'CASH'
                            ? 'bg-[#0A4D92] text-white shadow-xs'
                            : 'text-[#64748B] hover:text-[#1A2332]'
                        }`}
                      >
                        <Banknote className="w-3.5 h-3.5" />
                        Cash
                      </button>
                      <button
                        type="button"
                        onClick={() => setCodMode('QR')}
                        className={`h-9 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors ${
                          codMode === 'QR'
                            ? 'bg-[#0A4D92] text-white shadow-xs'
                            : 'text-[#64748B] hover:text-[#1A2332]'
                        }`}
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        Show UPI QR
                      </button>
                    </div>

                    {codMode === 'QR' && (
                      <DeliveryUpiQr
                        orderId={selectedOrder.id}
                        amount={selectedOrder.total_amount}
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => collectCodCash(selectedOrder.id)}
                      className="royl-btn-press w-full h-12 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-bold shadow-xs"
                    >
                      {codMode === 'QR'
                        ? 'QR Payment Received → OK'
                        : 'Cash Received → OK'}
                    </button>
                  </div>
                )}

                {selectedOrder.status === 'OUT_FOR_DELIVERY' && !isCod && (
                  <div className="rounded-xl bg-[#E6F4F4] border border-teal-200 px-4 py-3 text-xs font-semibold text-[#0D7377]">
                    PREPAID ({selectedOrder.transaction_ref || 'Test UPI'}) — ₹0 to collect.
                  </div>
                )}

                {selectedOrder.status === 'OUT_FOR_DELIVERY' && isCod && cashDone && (
                  <div className="rounded-xl bg-green-50 border border-green-200 px-4 py-3 text-xs font-semibold text-[#15803D] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    Cash {formatINR(selectedOrder.total_amount)} verified &amp; synced.
                  </div>
                )}

                {selectedOrder.status === 'OUT_FOR_DELIVERY' && (
                  <button
                    type="button"
                    disabled={!cashDone}
                    onClick={() => {
                      markDelivered(selectedOrder.id);
                      setSelectedOrderId(null);
                    }}
                    className="royl-btn-press w-full h-12 rounded-xl bg-[#15803D] hover:bg-[#166534] disabled:bg-slate-200 disabled:text-[#475569] disabled:cursor-not-allowed text-white text-sm font-bold flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Mark Order Delivered
                  </button>
                )}
              </section>
            </div>
          );
        })()}
      </div>
    </div>
  );
};
