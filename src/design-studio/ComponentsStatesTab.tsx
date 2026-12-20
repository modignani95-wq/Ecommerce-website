import React, {useState} from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Heart,
  Home,
  Minus,
  Plus,
  Search,
  ShoppingCart,
  Tag,
  User,
} from 'lucide-react';
import {OrderStatusBadge, PaymentSummaryText} from '../components/StatusLabel';
import {copyTextSafe} from '../utils/format';
import {
  buildButtonsStatesSvg,
  buildFilterTabsSvg,
  buildInputRadioStatesSvg,
  buildProductCardStatesSvg,
  buildStatusBadgesSvg,
} from './designSystemData';

type InteractiveState = 'DEFAULT' | 'SELECTED' | 'UNSELECTED' | 'DISABLED' | 'ERROR';

interface ComponentsStatesTabProps {
  onNotify: (title: string, detail?: string) => void;
}

export const ComponentsStatesTab: React.FC<ComponentsStatesTabProps> = ({onNotify}) => {
  const [globalState, setGlobalState] = useState<InteractiveState>('DEFAULT');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [demoQty, setDemoQty] = useState(2);
  const [demoSaved, setDemoSaved] = useState(true);
  const [demoChip, setDemoChip] = useState<'ALL' | '25KG' | '10KG'>('25KG');
  const [demoPay, setDemoPay] = useState<'UPI' | 'COD'>('UPI');

  const copySvg = async (id: string, svg: string, title: string) => {
    const ok = await copyTextSafe(svg);
    if (ok) {
      setCopiedId(id);
      onNotify(`${title} SVG copied`, 'Paste directly in Figma (Ctrl/Cmd + V) to inspect every state.');
      window.setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1600);
    }
  };

  const isSelected = globalState === 'SELECTED';
  const isUnselected = globalState === 'UNSELECTED';
  const isDisabled = globalState === 'DISABLED';
  const isError = globalState === 'ERROR';

  return (
    <div className="space-y-6">
      {/* Global State Inspector Bar */}
      <section className="royl-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[#1A2332] font-heading">
            Interactive Component State Matrix
          </h2>
          <p className="text-xs text-[#64748B]">
            Switch state globally to preview live behavior, or copy any component group as editable Figma SVG vectors.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Preview state">
          {(
            [
              {id: 'DEFAULT', label: 'Default'},
              {id: 'SELECTED', label: 'Selected / Active'},
              {id: 'UNSELECTED', label: 'Unselected'},
              {id: 'DISABLED', label: 'Disabled'},
              {id: 'ERROR', label: 'Error / Out of Stock'},
            ] as Array<{id: InteractiveState; label: string}>
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setGlobalState(s.id)}
              className={`royl-btn-press h-8 px-3.5 rounded-full text-xs font-semibold ${
                globalState === s.id
                  ? 'bg-[#0A4D92] text-white'
                  : 'bg-[#F8F9FA] border border-[#E2E8F0] text-[#475569] hover:text-[#1A2332]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </section>

      {/* 1. Buttons & Quantity Steppers */}
      <section className="royl-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
          <div>
            <h3 className="text-sm font-bold text-[#1A2332] font-heading">
              1. Buttons &amp; Quantity Steppers
            </h3>
            <p className="text-xs text-[#64748B]">
              Default, Hover, Pressed (`0.96x`), Selected Stepper, and Disabled states.
            </p>
          </div>
          <button
            type="button"
            onClick={() => copySvg('comp-btn', buildButtonsStatesSvg(), 'Buttons & Steppers')}
            className="royl-btn-press h-8 px-3.5 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            {copiedId === 'comp-btn' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            Copy SVG for Figma
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] p-4 space-y-2">
            <span className="text-[11px] font-semibold text-[#64748B]">Action Orange CTA</span>
            <div>
              <button
                type="button"
                disabled={isDisabled}
                className="royl-btn-press h-10 px-5 rounded-full bg-[#C2410C] hover:bg-[#9A3412] disabled:bg-[#E2E8F0] disabled:text-[#64748B] disabled:cursor-not-allowed text-white text-xs font-bold"
              >
                {isDisabled ? 'Sold (Disabled)' : '+ Add to Cart'}
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] p-4 space-y-2">
            <span className="text-[11px] font-semibold text-[#64748B]">Brand Blue Staff CTA</span>
            <div>
              <button
                type="button"
                disabled={isDisabled}
                className="royl-btn-press h-10 px-5 rounded-xl bg-[#0A4D92] hover:bg-[#07396D] disabled:bg-[#E2E8F0] disabled:text-[#64748B] disabled:cursor-not-allowed text-white text-xs font-semibold"
              >
                {isDisabled ? 'Disabled Action' : 'Confirm Order'}
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] p-4 space-y-2">
            <span className="text-[11px] font-semibold text-[#64748B]">Quantity Stepper</span>
            <div>
              <div
                className={`inline-flex items-center h-9 rounded-full overflow-hidden ${
                  isDisabled ? 'bg-[#E2E8F0] text-[#64748B]' : 'bg-[#0A4D92] text-white'
                }`}
              >
                <button
                  type="button"
                  disabled={isDisabled}
                  onClick={() => setDemoQty((q) => Math.max(1, q - 1))}
                  className="royl-btn-press w-8 h-full flex items-center justify-center hover:bg-[#07396D] disabled:opacity-50"
                  aria-label="Decrease demo quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="min-w-[24px] text-center text-xs font-bold tabular-nums">{demoQty}</span>
                <button
                  type="button"
                  disabled={isDisabled}
                  onClick={() => setDemoQty((q) => q + 1)}
                  className="royl-btn-press w-8 h-full flex items-center justify-center hover:bg-[#07396D] disabled:opacity-50"
                  aria-label="Increase demo quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] p-4 space-y-2">
            <span className="text-[11px] font-semibold text-[#64748B]">Success / Destructive</span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={isDisabled}
                className="royl-btn-press h-9 px-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] disabled:bg-[#E2E8F0] disabled:text-[#64748B] text-white text-xs font-bold"
              >
                Delivered
              </button>
              <button
                type="button"
                disabled={isDisabled}
                className="royl-btn-press h-9 px-3.5 rounded-xl bg-red-50 border border-red-200 text-[#DC2626] disabled:opacity-50 text-xs font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Card States */}
      <section className="royl-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
          <div>
            <h3 className="text-sm font-bold text-[#1A2332] font-heading">
              2. Product Card States (Default / Selected / Low Stock / Disabled Out of Stock)
            </h3>
            <p className="text-xs text-[#64748B]">
              Concentric 20px card frame with 10px image radius and interactive wishlist / stepper states.
            </p>
          </div>
          <button
            type="button"
            onClick={() => copySvg('comp-cards', buildProductCardStatesSvg(), 'Product Card States')}
            className="royl-btn-press h-8 px-3.5 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            {copiedId === 'comp-cards' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            Copy SVG for Figma
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: 'Default / Bestseller',
              name: 'Sona Masoori Raw Rice',
              weight: '25 kg Bag',
              stockText: '18 in stock',
              stockTone: 'text-[#15803D] font-semibold',
              price: '₹1,450',
              perKg: '₹58/kg',
              inCart: isSelected,
              saved: isSelected,
              out: isDisabled || isError,
              badge: 'Bestseller',
            },
            {
              title: 'Selected + Saved',
              name: 'Sona Masoori Steam Rice',
              weight: '10 kg Bag',
              stockText: '24 in stock',
              stockTone: 'text-[#15803D] font-semibold',
              price: '₹620',
              perKg: '₹62/kg',
              inCart: !isUnselected && !isDisabled,
              saved: !isUnselected && demoSaved,
              out: isDisabled,
              badge: '10 kg',
            },
            {
              title: 'Low Stock Warning',
              name: 'Kurnool Sona Masoori',
              weight: '25 kg Bag',
              stockText: 'Only 3 left',
              stockTone: 'text-[#C2410C] font-semibold',
              price: '₹1,380',
              perKg: '₹55/kg',
              inCart: false,
              saved: false,
              out: isDisabled,
              badge: '25 kg',
            },
            {
              title: 'Out of Stock (Disabled)',
              name: 'Daily Boiled Rice',
              weight: '25 kg Bag',
              stockText: 'Out of stock',
              stockTone: 'text-[#DC2626] font-semibold',
              price: '₹1,290',
              perKg: '₹52/kg',
              inCart: false,
              saved: false,
              out: true,
              badge: '25 kg',
            },
          ].map((card) => (
            <div key={card.title} className="space-y-1.5">
              <p className="text-[11px] font-semibold text-[#64748B]">{card.title}</p>
              <article
                className={`royl-card rounded-[20px] p-3 flex flex-col ${
                  card.out ? 'opacity-75' : card.inCart ? 'ring-2 ring-[#0A4D92]' : ''
                }`}
              >
                <div className="relative rounded-xl overflow-hidden bg-[#EBF3FA] aspect-[4/3] flex items-center justify-center">
                  <span className="text-xs font-bold text-[#0A4D92]/60">Rice Bag Photo</span>
                  <span
                    className={`absolute top-2 left-2 rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-[0.01em] ${
                      card.badge === 'Bestseller'
                        ? 'bg-[#0A4D92] text-white'
                        : 'bg-white/95 text-[#1A2332] ring-1 ring-inset ring-black/10'
                    }`}
                  >
                    {card.badge}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDemoSaved((s) => !s)}
                    className="royl-btn-press absolute top-2 right-2 w-8 h-8 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center"
                    aria-label="Toggle wishlist sample"
                  >
                    <Heart
                      className={`w-4 h-4 ${card.saved ? 'text-[#C2410C]' : 'text-[#475569]'}`}
                      fill={card.saved ? '#C2410C' : 'none'}
                    />
                  </button>
                </div>
                <div className="pt-3 flex flex-col gap-2">
                  <p className="text-[14px] font-bold text-[#1A2332] leading-snug truncate">{card.name}</p>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="rounded-md bg-[#F1F5F9] text-[#1A2332] px-2 py-0.5 font-semibold">
                      {card.weight}
                    </span>
                    <span className={card.stockTone}>{card.stockText}</span>
                  </div>
                  <div className="pt-2.5 border-t border-[#F1F5F9] flex items-center justify-between">
                    <div className="leading-tight">
                      <span className="text-[16px] font-extrabold text-[#1A2332] tabular-nums block">
                        {card.price}
                      </span>
                      <span className="text-[11px] text-[#475569] tabular-nums">{card.perKg}</span>
                    </div>
                    {card.out ? (
                      <span className="h-8 px-3 rounded-full bg-[#E2E8F0] text-[#64748B] text-xs font-bold inline-flex items-center">
                        Sold
                      </span>
                    ) : card.inCart ? (
                      <span className="h-8 px-3 rounded-full bg-[#0A4D92] text-white text-xs font-bold inline-flex items-center tabular-nums">
                        − {demoQty} +
                      </span>
                    ) : (
                      <span className="h-8 px-3.5 rounded-full bg-[#C2410C] text-white text-xs font-bold inline-flex items-center">
                        + Add
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Filter Chips & Navigation Tabs */}
      <section className="royl-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
          <div>
            <h3 className="text-sm font-bold text-[#1A2332] font-heading">
              3. Filter Chips, Order Tabs &amp; Bottom Navigation
            </h3>
            <p className="text-xs text-[#64748B]">Selected vs unselected pill tabs and badged cart tab.</p>
          </div>
          <button
            type="button"
            onClick={() => copySvg('comp-tabs', buildFilterTabsSvg(), 'Chips & Navigation Tabs')}
            className="royl-btn-press h-8 px-3.5 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            {copiedId === 'comp-tabs' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            Copy SVG for Figma
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <div className="space-y-2">
            <span className="text-[11px] font-semibold text-[#64748B]">Interactive Weight Filter Chips</span>
            <div className="flex flex-wrap gap-2">
              {(['ALL', '25KG', '10KG'] as const).map((id) => {
                const active = !isUnselected && (isSelected || demoChip === id);
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => setDemoChip(id)}
                    className={`royl-btn-press h-8 px-3.5 rounded-full text-xs font-semibold disabled:opacity-50 ${
                      active
                        ? 'bg-[#0A4D92] text-white'
                        : 'bg-white border border-[#E2E8F0] text-[#475569]'
                    }`}
                  >
                    {id === 'ALL' ? 'All Bags' : id === '25KG' ? '25 kg' : '10 kg'}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E2E8F0] grid grid-cols-4 h-16 px-2 items-center gap-1">
            {[
              {label: 'Home', icon: <Home className="w-4 h-4" />, active: !isUnselected},
              {label: 'Offers', icon: <Tag className="w-4 h-4" />, active: false},
              {label: 'Cart', icon: <ShoppingCart className="w-4 h-4" />, badge: 2, active: false},
              {label: 'Account', icon: <User className="w-4 h-4" />, active: false},
            ].map((tab) => (
              <div
                key={tab.label}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-2 rounded-2xl ${
                  tab.active ? 'bg-[#EBF3FA] text-[#0A4D92] font-bold' : 'text-[#64748B] font-medium'
                }`}
              >
                {tab.icon}
                <span className="text-[10.5px] leading-none">{tab.label}</span>
                {tab.badge && (
                  <span className="absolute top-1 right-4 min-w-[16px] h-4 px-1 rounded-full bg-[#C2410C] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                    {tab.badge}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Inputs & Payment Radios */}
      <section className="royl-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
          <div>
            <h3 className="text-sm font-bold text-[#1A2332] font-heading">
              4. Form Inputs &amp; Payment Radio Cards
            </h3>
            <p className="text-xs text-[#64748B]">Default, Focused, Error, Disabled, Selected, and Unselected states.</p>
          </div>
          <button
            type="button"
            onClick={() => copySvg('comp-inputs', buildInputRadioStatesSvg(), 'Inputs & Payment Radios')}
            className="royl-btn-press h-8 px-3.5 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            {copiedId === 'comp-inputs' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            Copy SVG for Figma
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="ds-sample-input" className="block text-xs font-semibold text-[#1A2332]">
              Search / Text Input ({globalState})
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="ds-sample-input"
                type="text"
                disabled={isDisabled}
                defaultValue={isError ? '9848' : isSelected ? 'Sona Masoori 25kg' : ''}
                placeholder="Search rice bags..."
                className={`w-full h-11 pl-10 pr-4 rounded-xl border text-sm transition-colors focus:outline-none ${
                  isError
                    ? 'bg-red-50 border-[#DC2626] text-[#DC2626]'
                    : isSelected
                      ? 'bg-white border-[#0A4D92] ring-2 ring-[#0A4D92]/15 text-[#1A2332]'
                      : 'bg-[#F8F9FA] border-[#E2E8F0] text-[#1A2332] disabled:opacity-60'
                }`}
              />
            </div>
            {isError && (
              <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626]">
                <AlertCircle className="w-3.5 h-3.5" />
                Please enter a valid 10-digit mobile number.
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(['UPI', 'COD'] as const).map((m) => {
              const selected = !isUnselected && (isSelected ? m === 'UPI' : demoPay === m);
              return (
                <button
                  key={m}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => setDemoPay(m)}
                  className={`royl-btn-press text-left rounded-xl p-3 border disabled:opacity-50 ${
                    selected
                      ? m === 'UPI'
                        ? 'bg-[#EBF3FA] border-[#0A4D92]'
                        : 'bg-[#FFF7ED] border-[#C2410C]'
                      : 'bg-[#F8F9FA] border-[#E2E8F0]'
                  }`}
                >
                  <p className="text-xs font-bold text-[#1A2332] flex items-center gap-1.5">
                    {selected ? <CheckCircle2 className="w-3.5 h-3.5 text-[#0A4D92]" /> : null}
                    {m === 'UPI' ? 'UPI / QR' : 'Cash on Delivery'}
                  </p>
                  <p className="text-[11px] text-[#64748B] mt-0.5">
                    {selected ? 'Selected' : 'Unselected'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Order Status Badges & Payment Summary */}
      <section className="royl-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
          <div>
            <h3 className="text-sm font-bold text-[#1A2332] font-heading">
              5. Order Status &amp; Payment Badges
            </h3>
            <p className="text-xs text-[#64748B]">All 6 order lifecycle states and 4 payment settlement states.</p>
          </div>
          <button
            type="button"
            onClick={() => copySvg('comp-badges', buildStatusBadgesSvg(), 'Status & Payment Badges')}
            className="royl-btn-press h-8 px-3.5 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            {copiedId === 'comp-badges' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            Copy SVG for Figma
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <OrderStatusBadge status="PLACED" />
          <OrderStatusBadge status="CONFIRMED" />
          <OrderStatusBadge status="PACKED" />
          <OrderStatusBadge status="OUT_FOR_DELIVERY" />
          <OrderStatusBadge status="DELIVERED" />
          <OrderStatusBadge status="CANCELLED" />
        </div>

        <div className="flex flex-wrap items-center gap-5 pt-2 border-t border-[#E2E8F0]">
          <PaymentSummaryText method="DUMMY_UPI" status="PAID" />
          <PaymentSummaryText method="DUMMY_UPI" status="PENDING" />
          <PaymentSummaryText method="COD" status="CASH_COLLECTED" />
          <PaymentSummaryText method="COD" status="PENDING" />
        </div>
      </section>
    </div>
  );
};
