import React, {useMemo, useState} from 'react';
import {
  Bell,
  CheckCircle2,
  ClipboardCopy,
  ClipboardList,
  Edit3,
  Eye,
  EyeOff,
  IndianRupee,
  Package,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {IMAGE_PRESETS} from '../data/seed';
import {useStore} from '../context/StoreContext';
import type {NewProductInput, Order, OrderStatus, Product, RiceCategory} from '../types/royl';
import {copyTextSafe, formatDateTime, formatINR, formatRelative} from '../utils/format';
import {DeliveryMap} from './DeliveryMap';
import {ProductImage} from './ProductImage';
import {OrderStatusBadge, PaymentSummaryText} from './StatusLabel';

type OwnerSection = 'ORDERS' | 'INVENTORY' | 'LEDGER' | 'ALERTS';
type OrderTab = 'PLACED' | 'CONFIRMED' | 'PACKED' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED';

const ORDER_TABS: Array<{id: OrderTab; label: string}> = [
  {id: 'PLACED', label: 'New'},
  {id: 'CONFIRMED', label: 'Confirmed'},
  {id: 'PACKED', label: 'Packed'},
  {id: 'OUT_FOR_DELIVERY', label: 'Active Delivery'},
  {id: 'DELIVERED', label: 'Completed'},
  {id: 'CANCELLED', label: 'Cancelled'},
];

const CATEGORIES: RiceCategory[] = ['Sona Masoori', 'Basmati', 'Boiled', 'Health'];

const EMPTY_FORM: NewProductInput = {
  name: '',
  telugu_name: '',
  category: 'Sona Masoori',
  weight_label: '25 kg Bag',
  weight_kg: 25,
  price: 1400,
  stock_qty: 10,
  image_url: IMAGE_PRESETS[0].url,
  is_active: true,
  description: '',
};

export const OwnerView: React.FC<{quotaExceeded: boolean}> = ({quotaExceeded}) => {
  const {
    products,
    orders,
    notifications,
    confirmOrder,
    markPacked,
    cancelOrder,
    addProduct,
    updateProduct,
    toggleProductActive,
    deleteProduct,
    resetDemoData,
    pushToast,
  } = useStore();

  const [section, setSection] = useState<OwnerSection>('ORDERS');
  const [orderTab, setOrderTab] = useState<OrderTab>('PLACED');
  const [productQuery, setProductQuery] = useState('');

  // Product modal state (Add / Edit)
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState<NewProductInput>(EMPTY_FORM);
  const [productFormError, setProductFormError] = useState<string | null>(null);

  // Delete product confirmation modal
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  // Cancel order modal
  const [cancelTarget, setCancelTarget] = useState<Order | null>(null);
  const [cancelReason, setCancelReason] = useState('Outside Nellore delivery radius');

  const kpis = useMemo(() => {
    const newCount = orders.filter((o) => o.status === 'PLACED').length;
    const packingCount = orders.filter((o) => o.status === 'CONFIRMED').length;
    const outCount = orders.filter((o) => o.status === 'OUT_FOR_DELIVERY').length;
    const cashCollected = orders
      .filter((o) => o.payment_status === 'CASH_COLLECTED')
      .reduce((sum, o) => sum + o.total_amount, 0);
    const upiPaid = orders
      .filter((o) => o.payment_method === 'DUMMY_UPI' && o.payment_status === 'PAID')
      .reduce((sum, o) => sum + o.total_amount, 0);
    const pendingCash = orders
      .filter((o) => o.status !== 'CANCELLED' && o.payment_status === 'PENDING')
      .reduce((sum, o) => sum + o.total_amount, 0);
    return {newCount, packingCount, outCount, cashCollected, upiPaid, pendingCash};
  }, [orders]);

  const tabCounts = useMemo(() => {
    const counts: Record<OrderStatus, number> = {
      PLACED: 0,
      CONFIRMED: 0,
      PACKED: 0,
      OUT_FOR_DELIVERY: 0,
      DELIVERED: 0,
      CANCELLED: 0,
    };
    for (const o of orders) counts[o.status] += 1;
    return counts;
  }, [orders]);

  const visibleOrders = useMemo(
    () => orders.filter((o) => o.status === orderTab),
    [orders, orderTab]
  );

  const filteredProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.weight_label.toLowerCase().includes(q)
    );
  }, [products, productQuery]);

  const ownerAlerts = useMemo(
    () => notifications.filter((n) => n.target_role === 'OWNER' || n.target_role === 'ALL'),
    [notifications]
  );

  const ledgerOrders = useMemo(
    () => orders.filter((o) => o.status !== 'CANCELLED'),
    [orders]
  );

  const openAddProduct = () => {
    setEditingProductId(null);
    setProductForm(EMPTY_FORM);
    setProductFormError(null);
    setProductModalOpen(true);
  };

  const openEditProduct = (p: Product) => {
    setEditingProductId(p.id);
    setProductForm({
      name: p.name,
      telugu_name: p.telugu_name || '',
      category: p.category,
      weight_label: p.weight_label,
      weight_kg: p.weight_kg,
      price: p.price,
      stock_qty: p.stock_qty,
      image_url: p.image_url,
      is_active: p.is_active,
      description: p.description,
    });
    setProductFormError(null);
    setProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name.trim()) {
      setProductFormError('Product name is required.');
      return;
    }
    if (!productForm.weight_label.trim()) {
      setProductFormError('Weight label is required (e.g., 25 kg Bag).');
      return;
    }
    if (Number.isNaN(productForm.price) || productForm.price <= 0) {
      setProductFormError('Price must be greater than ₹0.');
      return;
    }
    if (Number.isNaN(productForm.stock_qty) || productForm.stock_qty < 0) {
      setProductFormError('Stock quantity cannot be negative.');
      return;
    }

    const cleaned: NewProductInput = {
      ...productForm,
      name: productForm.name.trim(),
      telugu_name: productForm.telugu_name?.trim() || undefined,
      weight_label: productForm.weight_label.trim(),
      weight_kg: Math.max(1, Number(productForm.weight_kg) || 5),
      price: Math.round(Number(productForm.price)),
      stock_qty: Math.round(Number(productForm.stock_qty)),
      description:
        productForm.description.trim() || 'Quality rice bag stocked fresh at ROYL Supermarket.',
    };

    if (editingProductId) {
      updateProduct(editingProductId, cleaned);
    } else {
      addProduct(cleaned);
    }
    setProductModalOpen(false);
  };

  const copyPhone = async (phone: string) => {
    const ok = await copyTextSafe(phone);
    pushToast(ok ? 'Phone copied' : 'Copy failed', phone, ok ? 'success' : 'warning');
  };

  const navItems: Array<{id: OwnerSection; label: string; icon: React.ReactNode; badge?: number}> = [
    {
      id: 'ORDERS',
      label: 'Orders Queue',
      icon: <ClipboardList className="w-4 h-4" />,
      badge: kpis.newCount || undefined,
    },
    {
      id: 'INVENTORY',
      label: 'Inventory (CRUD)',
      icon: <Package className="w-4 h-4" />,
    },
    {
      id: 'LEDGER',
      label: 'Cash & Ledger',
      icon: <IndianRupee className="w-4 h-4" />,
    },
    {
      id: 'ALERTS',
      label: 'Activity Alerts',
      icon: <Bell className="w-4 h-4" />,
      badge: ownerAlerts.filter((a) => !a.read).length || undefined,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-5 flex flex-col lg:flex-row gap-5 pb-16">
      {/* Left Rail Navigation */}
      <aside className="lg:w-60 shrink-0">
        <div className="royl-card rounded-2xl p-3 lg:sticky lg:top-[84px]">
          <div className="hidden lg:block px-3 pb-3 mb-2 border-b border-[#E2E8F0]">
            <p className="text-[11px] font-semibold text-[#0D7377]">Balaji Nagar Store</p>
            <h1 className="text-base font-bold text-[#1A2332] mt-0.5 font-heading">
              Owner Console
            </h1>
          </div>
          <nav
            className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar"
            aria-label="Owner dashboard sections"
          >
            {navItems.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#EBF3FA] text-[#0A4D92]'
                      : 'text-[#64748B] hover:bg-[#F8F9FA] hover:text-[#1A2332]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {item.badge ? (
                    <span
                      className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold tabular-nums ${
                        active ? 'bg-[#0A4D92] text-white' : 'bg-[#C2410C] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:block mt-4 pt-3 border-t border-[#E2E8F0] px-1">
            <button
              type="button"
              onClick={resetDemoData}
              className="w-full h-10 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F8F9FA] hover:bg-[#EBF3FA] border border-[#E2E8F0] text-xs font-semibold text-[#64748B] hover:text-[#0A4D92] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Demo Data
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-w-0 flex-1 space-y-5">
        {/* Top 4-Column KPI Strip */}
        <section className="grid grid-cols-2 xl:grid-cols-4 gap-3.5" aria-label="Operations summary">
          <div className="royl-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#475569]">New Orders</p>
              <span className="w-8 h-8 rounded-xl bg-[#EBF3FA] text-[#0A4D92] inline-flex items-center justify-center shrink-0">
                <ClipboardList className="w-4 h-4" />
              </span>
            </div>
            <p className="mt-2 text-2xl sm:text-3xl font-bold text-[#0A4D92] tabular-nums font-heading">
              {kpis.newCount}
            </p>
            <p className="text-[11px] text-[#64748B] mt-1">Awaiting confirmation</p>
          </div>
          <div className="royl-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#475569]">Packing Now</p>
              <span className="w-8 h-8 rounded-xl bg-[#FEF5E3] text-[#C2410C] inline-flex items-center justify-center shrink-0">
                <Package className="w-4 h-4" />
              </span>
            </div>
            <p className="mt-2 text-2xl sm:text-3xl font-bold text-[#C2410C] tabular-nums font-heading">
              {kpis.packingCount}
            </p>
            <p className="text-[11px] text-[#64748B] mt-1">Confirmed &amp; bagging</p>
          </div>
          <div className="royl-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#475569]">Out for Delivery</p>
              <span className="w-8 h-8 rounded-xl bg-[#E6F4F4] text-[#0D7377] inline-flex items-center justify-center shrink-0">
                <Truck className="w-4 h-4" />
              </span>
            </div>
            <p className="mt-2 text-2xl sm:text-3xl font-bold text-[#0D7377] tabular-nums font-heading">
              {kpis.outCount}
            </p>
            <p className="text-[11px] text-[#64748B] mt-1">Active partner trips</p>
          </div>
          <div className="royl-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#475569]">Cash Collected Today</p>
              <span className="w-8 h-8 rounded-xl bg-green-50 text-[#15803D] inline-flex items-center justify-center shrink-0">
                <IndianRupee className="w-4 h-4" />
              </span>
            </div>
            <p className="mt-2 text-2xl sm:text-3xl font-bold text-[#15803D] tabular-nums font-heading">
              {formatINR(kpis.cashCollected)}
            </p>
            <p className="text-[11px] text-[#64748B] mt-1 tabular-nums">
              UPI Paid: {formatINR(kpis.upiPaid)}
            </p>
          </div>
        </section>

        {/* === LIVE ORDERS QUEUE === */}
        {section === 'ORDERS' && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {ORDER_TABS.map((t) => {
                const active = orderTab === t.id;
                const count = tabCounts[t.id];
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setOrderTab(t.id)}
                    className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                      active
                        ? 'bg-[#0A4D92] text-white border-[#0A4D92] shadow-xs'
                        : 'bg-white text-[#64748B] border-[#E2E8F0] hover:bg-[#EBF3FA] hover:text-[#0A4D92]'
                    }`}
                  >
                    {t.label}
                    <span
                      className={`tabular-nums px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none ${
                        active ? 'bg-white/20 text-white' : 'bg-[#F8F9FA] text-[#1A2332]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {visibleOrders.length === 0 ? (
              <div className="royl-card rounded-2xl py-14 px-6 text-center">
                <div className="w-12 h-12 rounded-2xl bg-[#EBF3FA] flex items-center justify-center mx-auto mb-3">
                  <ClipboardList className="w-6 h-6 text-[#0A4D92]" />
                </div>
                <p className="text-sm font-bold text-[#1A2332] font-heading">
                  No orders in {ORDER_TABS.find((t) => t.id === orderTab)?.label}
                </p>
                <p className="text-xs text-[#64748B] mt-1">
                  Orders placed from the storefront appear live here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {visibleOrders.map((order) => (
                  <article key={order.id} className="royl-card rounded-2xl overflow-hidden">
                    {/* Header */}
                    <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 bg-[#F8F9FA]">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-sm font-bold text-[#1A2332] tabular-nums font-heading">
                          #{order.id}
                        </span>
                        <span className="text-xs text-[#64748B] tabular-nums">
                          {formatRelative(order.created_at)} · {formatDateTime(order.created_at)}
                        </span>
                        <OrderStatusBadge status={order.status} />
                      </div>
                      <div className="flex items-center gap-3">
                        <PaymentSummaryText
                          method={order.payment_method}
                          status={order.payment_status}
                        />
                        <span className="text-base font-extrabold text-[#1A2332] tabular-nums font-heading">
                          {formatINR(order.total_amount)}
                        </span>
                      </div>
                    </div>

                    {/* Body: Address + Map FIRST */}
                    <div className="p-5 grid grid-cols-1 xl:grid-cols-12 gap-5">
                      <div className="xl:col-span-6 space-y-3">
                        <div>
                          <p className="text-[11px] font-bold text-[#0A4D92] uppercase tracking-wide">
                            Verify Delivery Address &amp; Pin First
                          </p>
                          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                            <p className="text-base font-bold text-[#1A2332] font-heading">
                              {order.customer_name}
                            </p>
                            <button
                              type="button"
                              onClick={() => copyPhone(order.customer_phone)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A4D92] hover:underline tabular-nums"
                            >
                              <ClipboardCopy className="w-3.5 h-3.5" />
                              {order.customer_phone}
                            </button>
                          </div>
                          <p className="mt-1 text-sm text-[#1A2332] leading-relaxed">
                            {order.delivery_address}
                          </p>
                          <p className="text-xs text-[#64748B] mt-0.5">
                            Landmark: {order.landmark} ·{' '}
                            <span className="font-mono tabular-nums">
                              {order.lat.toFixed(4)}, {order.lng.toFixed(4)}
                            </span>
                          </p>
                        </div>

                        <DeliveryMap
                          lat={order.lat}
                          lng={order.lng}
                          label={`${order.customer_name} (#${order.id})`}
                          address={order.delivery_address}
                          quotaExceeded={quotaExceeded}
                          heightClassName="h-[190px]"
                          compact
                        />
                      </div>

                      <div className="xl:col-span-6 flex flex-col justify-between gap-4">
                        <div>
                          <p className="text-[11px] font-bold text-[#64748B] uppercase tracking-wide mb-2">
                            Ordered Rice Bags
                          </p>
                          <ul className="divide-y divide-[#E2E8F0] rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] overflow-hidden">
                            {order.items.map((item) => (
                              <li
                                key={`${order.id}-${item.product_id}-${item.name}`}
                                className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-sm"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <ProductImage
                                    src={item.image_url}
                                    alt={item.name}
                                    aspectClassName="w-11 h-9 rounded-lg shrink-0"
                                  />
                                  <div className="min-w-0">
                                    <p className="font-semibold text-[#1A2332] truncate">
                                      {item.qty} × {item.name}
                                    </p>
                                    <p className="text-xs text-[#64748B]">{item.weight_label}</p>
                                  </div>
                                </div>
                                <span className="font-bold text-[#1A2332] tabular-nums shrink-0">
                                  {formatINR(item.qty * item.unit_price)}
                                </span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-2.5 flex items-center justify-between text-xs text-[#64748B] tabular-nums px-1">
                            <span>
                              Subtotal {formatINR(order.subtotal)} · Delivery{' '}
                              {order.delivery_fee === 0 ? 'FREE' : formatINR(order.delivery_fee)}
                            </span>
                            {order.transaction_ref && (
                              <span className="font-mono text-[#0D7377] font-semibold">
                                {order.transaction_ref}
                              </span>
                            )}
                          </div>
                          {order.cancel_reason && (
                            <p className="mt-2.5 text-xs font-medium text-[#DC2626] bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                              Cancelled: {order.cancel_reason}
                            </p>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2.5">
                          {order.status === 'PLACED' && (
                            <>
                              <button
                                type="button"
                                onClick={() => confirmOrder(order.id)}
                                className="royl-btn-press flex-1 min-w-[160px] h-11 rounded-xl bg-[#0A4D92] hover:bg-[#07396D] text-white text-sm font-semibold"
                              >
                                Confirm Order
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setCancelTarget(order);
                                  setCancelReason('Outside Nellore delivery radius');
                                }}
                                className="royl-btn-press h-11 px-4 rounded-xl bg-red-50 border border-red-200 text-[#DC2626] hover:bg-red-100 text-sm font-semibold"
                              >
                                Reject / Cancel
                              </button>
                            </>
                          )}

                          {order.status === 'CONFIRMED' && (
                            <>
                              <button
                                type="button"
                                onClick={() => markPacked(order.id)}
                                className="royl-btn-press flex-1 min-w-[160px] h-11 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-semibold"
                              >
                                Mark Packing Done → Dispatch
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setCancelTarget(order);
                                  setCancelReason('Out of stock during packing');
                                }}
                                className="royl-btn-press h-11 px-4 rounded-xl bg-red-50 border border-red-200 text-[#DC2626] hover:bg-red-100 text-sm font-semibold"
                              >
                                Cancel
                              </button>
                            </>
                          )}

                          {order.status === 'PACKED' && (
                            <p className="text-xs font-semibold text-[#92400E] bg-[#FEF5E3] border border-amber-200 rounded-xl px-4 py-2.5">
                              Sent to Delivery Partner queue — awaiting pickup confirmation.
                            </p>
                          )}

                          {order.status === 'OUT_FOR_DELIVERY' && (
                            <p className="text-xs font-semibold text-[#0D7377] bg-[#E6F4F4] border border-teal-200 rounded-xl px-4 py-2.5">
                              In transit with {order.deliverer_name || 'delivery partner'}
                            </p>
                          )}

                          {order.status === 'DELIVERED' && (
                            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]">
                              <CheckCircle2 className="w-4 h-4" />
                              Order completed
                              {order.cash_collected_at
                                ? ` · Cash verified ${formatDateTime(order.cash_collected_at)}`
                                : ''}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* === INVENTORY (FULL CRUD + DELETE) === */}
        {section === 'INVENTORY' && (
          <section className="royl-card rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[#1A2332] font-heading">
                  Rice Bags Inventory ({products.length} SKUs)
                </h2>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Add, edit, hide, or permanently delete products. Updates sync live to the storefront.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    aria-label="Filter SKUs"
                    value={productQuery}
                    onChange={(e) => setProductQuery(e.target.value)}
                    placeholder="Filter SKUs..."
                    className="h-9 pl-9 pr-3 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-base sm:text-xs text-[#1A2332] placeholder:text-[#64748B] focus:bg-white focus:border-[#0A4D92] focus:outline-none w-44 transition-colors"
                  />
                </div>
                <button
                  type="button"
                  onClick={openAddProduct}
                  className="royl-btn-press inline-flex items-center gap-1.5 h-9 rounded-full bg-[#0A4D92] hover:bg-[#07396D] text-white px-4 text-xs font-semibold whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  Add Product
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F8F9FA] border-b border-[#E2E8F0] text-xs text-[#64748B]">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Product</th>
                    <th className="py-3 px-4 font-semibold">Category</th>
                    <th className="py-3 px-4 font-semibold">Weight</th>
                    <th className="py-3 px-4 font-semibold text-right">Price</th>
                    <th className="py-3 px-4 font-semibold text-right">Stock</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-xs text-[#64748B]">
                        No products found. Click <strong>Add Product</strong> to create a new SKU.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-[#F8F9FA] transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <ProductImage
                              src={p.image_url}
                              alt={p.name}
                              aspectClassName="w-12 h-9 rounded-lg shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="font-semibold text-[#1A2332] truncate max-w-[220px]">
                                {p.name}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-xs text-[#64748B] whitespace-nowrap">
                          {p.category}
                        </td>
                        <td className="py-3 px-4 text-xs text-[#64748B] whitespace-nowrap">
                          {p.weight_label}
                        </td>
                        <td className="py-3 px-4 text-right font-bold text-[#1A2332] tabular-nums whitespace-nowrap">
                          {formatINR(p.price)}
                        </td>
                        <td
                          className={`py-3 px-4 text-right font-bold tabular-nums whitespace-nowrap ${
                            p.stock_qty === 0
                              ? 'text-[#DC2626]'
                              : p.stock_qty <= 5
                                ? 'text-[#C2410C]'
                                : 'text-[#1A2332]'
                          }`}
                        >
                          {p.stock_qty}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => toggleProductActive(p.id)}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                              p.is_active
                                ? 'bg-[#E6F4F4] text-[#0D7377] hover:bg-teal-100'
                                : 'bg-[#F8F9FA] text-[#64748B] border border-[#E2E8F0] hover:bg-slate-100'
                            }`}
                          >
                            {p.is_active ? (
                              <Eye className="w-3 h-3" />
                            ) : (
                              <EyeOff className="w-3 h-3" />
                            )}
                            {p.is_active ? 'Visible' : 'Hidden'}
                          </button>
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditProduct(p)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#EBF3FA] hover:bg-blue-100 text-xs font-semibold text-[#0A4D92] transition-colors"
                              aria-label={`Edit ${p.name}`}
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteTarget(p)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-red-50 hover:bg-red-100 text-xs font-semibold text-[#DC2626] transition-colors"
                              aria-label={`Delete ${p.name}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* === CASH & PAYMENT LEDGER === */}
        {section === 'LEDGER' && (
          <section className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="royl-card rounded-2xl p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#475569]">Test UPI Paid</p>
                  <p className="text-2xl font-bold text-[#0D7377] tabular-nums mt-1 font-heading">
                    {formatINR(kpis.upiPaid)}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-xl bg-[#E6F4F4] text-[#0D7377] inline-flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </span>
              </div>
              <div className="royl-card rounded-2xl p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#475569]">COD Cash Collected</p>
                  <p className="text-2xl font-bold text-[#15803D] tabular-nums mt-1 font-heading">
                    {formatINR(kpis.cashCollected)}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-xl bg-green-50 text-[#15803D] inline-flex items-center justify-center shrink-0">
                  <IndianRupee className="w-5 h-5" />
                </span>
              </div>
              <div className="royl-card rounded-2xl p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#475569]">Pending Reconciliation</p>
                  <p className="text-2xl font-bold text-[#C2410C] tabular-nums mt-1 font-heading">
                    {formatINR(kpis.pendingCash)}
                  </p>
                </div>
                <span className="w-10 h-10 rounded-xl bg-[#FEF5E3] text-[#C2410C] inline-flex items-center justify-center shrink-0">
                  <ClipboardList className="w-5 h-5" />
                </span>
              </div>
            </div>

            <div className="royl-card rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-[#E2E8F0]">
                <h2 className="text-base font-bold text-[#1A2332] font-heading">
                  Cash &amp; Payment Ledger
                </h2>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Reconciles online test UPI references and verified COD cash handoffs.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F8F9FA] border-b border-[#E2E8F0] text-[#64748B]">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Order</th>
                      <th className="py-3 px-4 font-semibold">Customer</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                      <th className="py-3 px-4 font-semibold">Payment</th>
                      <th className="py-3 px-4 font-semibold">Ref / Cash Time</th>
                      <th className="py-3 px-4 font-semibold text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {ledgerOrders.map((o) => (
                      <tr key={o.id} className="hover:bg-[#F8F9FA]">
                        <td className="py-3 px-4 font-bold text-[#1A2332] tabular-nums whitespace-nowrap">
                          #{o.id}
                        </td>
                        <td className="py-3 px-4 text-[#1A2332] whitespace-nowrap">
                          {o.customer_name}
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <OrderStatusBadge status={o.status} />
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <PaymentSummaryText method={o.payment_method} status={o.payment_status} />
                        </td>
                        <td className="py-3 px-4 text-[#64748B] font-mono tabular-nums whitespace-nowrap">
                          {o.cash_collected_at
                            ? formatDateTime(o.cash_collected_at)
                            : o.transaction_ref || 'Awaiting collection'}
                        </td>
                        <td className="py-3 px-4 text-right font-bold text-[#1A2332] tabular-nums whitespace-nowrap">
                          {formatINR(o.total_amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* === ACTIVITY ALERTS === */}
        {section === 'ALERTS' && (
          <section className="royl-card rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E2E8F0]">
              <h2 className="text-base font-bold text-[#1A2332] font-heading">
                Audit Notifications Log
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Real-time chronological log of orders, packing events, and verified COD receipts.
              </p>
            </div>
            <div className="p-5 space-y-2.5">
              {ownerAlerts.length === 0 ? (
                <p className="text-xs text-[#64748B] py-8 text-center">No notifications logged yet.</p>
              ) : (
                ownerAlerts.map((n) => {
                  const isCash = n.type === 'SUCCESS' && n.title.toUpperCase().includes('CASH');
                  return (
                    <div
                      key={n.id}
                      className={`rounded-xl p-4 border flex items-start justify-between gap-3 ${
                        isCash
                          ? 'bg-green-50 border-green-200'
                          : n.type === 'DANGER'
                            ? 'bg-red-50 border-red-200'
                            : 'bg-[#F8F9FA] border-[#E2E8F0]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-bold ${
                            isCash
                              ? 'text-[#15803D]'
                              : n.type === 'DANGER'
                                ? 'text-[#DC2626]'
                                : 'text-[#1A2332]'
                          }`}
                        >
                          {n.title}
                        </p>
                        <p className="text-xs text-[#64748B] mt-0.5">{n.body}</p>
                      </div>
                      <span className="text-[11px] text-[#64748B] tabular-nums whitespace-nowrap shrink-0">
                        {formatDateTime(n.created_at)}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div
            className="absolute inset-0 bg-[#1A2332]/45 backdrop-blur-[2px]"
            onClick={() => setProductModalOpen(false)}
          />
          <form
            onSubmit={handleSaveProduct}
            className="relative w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white shadow-2xl overflow-hidden animate-fade-slide-up max-h-[90vh] flex flex-col"
          >
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1A2332] font-heading">
                {editingProductId ? 'Edit Product' : 'Add New Rice Product'}
              </h3>
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F8F9FA] border border-[#E2E8F0] text-[#64748B] hover:text-[#1A2332] inline-flex items-center justify-center"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-3.5 overflow-y-auto overscroll-contain">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#1A2332] mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    value={productForm.name}
                    onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                    placeholder="e.g., BPT Sona Masoori Old Rice"
                    className="w-full h-11 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] px-4 text-base sm:text-sm text-[#1A2332] placeholder:text-[#64748B] focus:bg-white focus:border-[#0A4D92] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1A2332] mb-1">Category</label>
                  <select
                    value={productForm.category}
                    onChange={(e) =>
                      setProductForm({...productForm, category: e.target.value as RiceCategory})
                    }
                    className="w-full h-11 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] px-3.5 text-base sm:text-sm text-[#1A2332] focus:bg-white focus:border-[#0A4D92] focus:outline-none transition-colors"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1A2332] mb-1">
                    Weight Label *
                  </label>
                  <input
                    type="text"
                    value={productForm.weight_label}
                    onChange={(e) => setProductForm({...productForm, weight_label: e.target.value})}
                    placeholder="25 kg Bag"
                    className="w-full h-11 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] px-4 text-base sm:text-sm text-[#1A2332] placeholder:text-[#64748B] focus:bg-white focus:border-[#0A4D92] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1A2332] mb-1">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={productForm.weight_kg}
                    onChange={(e) =>
                      setProductForm({...productForm, weight_kg: Number(e.target.value)})
                    }
                    className="w-full h-11 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] px-4 text-base sm:text-sm text-[#1A2332] tabular-nums focus:bg-white focus:border-[#0A4D92] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1A2332] mb-1">
                    Price (₹) *
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={productForm.price}
                    onChange={(e) => setProductForm({...productForm, price: Number(e.target.value)})}
                    className="w-full h-11 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] px-4 text-base sm:text-sm text-[#1A2332] tabular-nums focus:bg-white focus:border-[#0A4D92] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1A2332] mb-1">
                    Stock Qty *
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={productForm.stock_qty}
                    onChange={(e) =>
                      setProductForm({...productForm, stock_qty: Number(e.target.value)})
                    }
                    className="w-full h-11 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] px-4 text-base sm:text-sm text-[#1A2332] tabular-nums focus:bg-white focus:border-[#0A4D92] focus:outline-none transition-colors"
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#1A2332] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={productForm.is_active}
                      onChange={(e) => setProductForm({...productForm, is_active: e.target.checked})}
                      className="accent-[#0A4D92] w-4 h-4"
                    />
                    Visible on Storefront
                  </label>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#1A2332] mb-1">
                    Product Image Preset
                  </label>
                  <select
                    value={productForm.image_url}
                    onChange={(e) => setProductForm({...productForm, image_url: e.target.value})}
                    className="w-full h-11 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] px-3.5 text-sm text-[#1A2332] focus:bg-white focus:border-[#0A4D92] focus:ring-2 focus:ring-[#0A4D92]/15 focus:outline-none"
                  >
                    {IMAGE_PRESETS.map((img) => (
                      <option key={img.url} value={img.url}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#1A2332] mb-1">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={productForm.description}
                    onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                    placeholder="Short description shown on storefront cards..."
                    className="w-full rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] px-4 py-3 text-sm text-[#1A2332] focus:bg-white focus:border-[#0A4D92] focus:ring-2 focus:ring-[#0A4D92]/15 focus:outline-none"
                  />
                </div>
              </div>

              {productFormError && (
                <p className="text-xs font-semibold text-[#DC2626] bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                  {productFormError}
                </p>
              )}
            </div>

            <div className="px-6 py-4 border-t border-[#E2E8F0] bg-[#F8F9FA] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="h-10 px-4 rounded-xl bg-white border border-[#E2E8F0] text-xs font-semibold text-[#64748B] hover:text-[#1A2332]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-10 px-5 rounded-xl bg-[#0A4D92] hover:bg-[#07396D] text-white text-xs font-semibold transition-colors"
              >
                {editingProductId ? 'Save Changes' : 'Create Product'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Permanent Delete Product Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div
            className="absolute inset-0 bg-[#1A2332]/45 backdrop-blur-[2px]"
            onClick={() => setDeleteTarget(null)}
          />
          <div className="relative w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl bg-white shadow-2xl p-6 space-y-4 animate-fade-slide-up pb-safe">
            <div>
              <h3 className="text-base font-bold text-[#1A2332] font-heading">
                Delete Product Permanently?
              </h3>
              <p className="text-xs text-[#64748B] mt-1.5 leading-relaxed">
                This will remove <strong className="text-[#1A2332]">{deleteTarget.name}</strong> ({deleteTarget.weight_label}) from the catalog and any active shopping carts. Past order history remains intact.
              </p>
            </div>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="h-10 px-4 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] text-xs font-semibold text-[#64748B]"
              >
                Keep Product
              </button>
              <button
                type="button"
                onClick={() => {
                  deleteProduct(deleteTarget.id);
                  setDeleteTarget(null);
                }}
                className="h-10 px-4 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Order Modal */}
      {cancelTarget && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div
            className="absolute inset-0 bg-[#1A2332]/45 backdrop-blur-[2px]"
            onClick={() => setCancelTarget(null)}
          />
          <div className="relative w-full sm:max-w-sm rounded-t-3xl sm:rounded-2xl bg-white shadow-2xl p-6 space-y-4 animate-fade-slide-up pb-safe">
            <div>
              <h3 className="text-base font-bold text-[#1A2332] font-heading">
                Cancel Order #{cancelTarget.id}?
              </h3>
              <p className="text-xs text-[#64748B] mt-1">
                Stock will be restored automatically and the customer will be notified.
              </p>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1A2332] mb-1.5">
                Cancellation Reason
              </label>
              <input
                type="text"
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full h-11 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] px-4 text-sm text-[#1A2332] focus:bg-white focus:border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/15 focus:outline-none"
              />
            </div>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setCancelTarget(null)}
                className="h-10 px-4 rounded-xl bg-[#F8F9FA] border border-[#E2E8F0] text-xs font-semibold text-[#64748B]"
              >
                Keep Order
              </button>
              <button
                type="button"
                onClick={() => {
                  cancelOrder(cancelTarget.id, cancelReason, 'OWNER');
                  setCancelTarget(null);
                }}
                className="h-10 px-4 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold"
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
